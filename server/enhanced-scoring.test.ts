import { describe, it, expect, beforeAll } from 'vitest';
import { appRouter } from './routers';
import { getDb } from './db';
import bcrypt from 'bcryptjs';

// Test context helper
function createAuthContext(userId: number) {
  return {
    ctx: {
      user: { id: userId },
      session: { userId },
    },
  };
}

describe('Enhanced AI Scoring System', () => {
  beforeAll(async () => {
    // Ensure test data exists
    const db = await getDb();
    if (!db) throw new Error('Database not available');
  });

  describe('Numerical Score Display', () => {
    it('returns projects with numerical scores (0-100)', async () => {
      const { ctx } = createAuthContext(2130001); // Starter user
      const caller = appRouter.createCaller(ctx);

      const response = await caller.projects.list({});
      const projects = response.projects;

      expect(projects.length).toBeGreaterThan(0);
      
      // Every project should have a numerical score
      projects.forEach((project) => {
        expect(project.aiScoreValue).toBeDefined();
        expect(typeof project.aiScoreValue).toBe('number');
        expect(project.aiScoreValue).toBeGreaterThanOrEqual(0);
        expect(project.aiScoreValue).toBeLessThanOrEqual(100);
      });
    });

    it('correctly labels hot leads (70+) and warm leads (50-69)', async () => {
      const { ctx } = createAuthContext(2130001);
      const caller = appRouter.createCaller(ctx);

      const response = await caller.projects.list({});
      const projects = response.projects;

      projects.forEach((project) => {
        if (project.aiScoreValue >= 70) {
          expect(project.aiScore).toBe('hot');
        } else if (project.aiScoreValue >= 50) {
          expect(project.aiScore).toBe('warm');
        }
      });
    });

    it('includes both hot and warm projects in seed data', async () => {
      const { ctx } = createAuthContext(2130001);
      const caller = appRouter.createCaller(ctx);

      const response = await caller.projects.list({});
      const projects = response.projects;

      const hotProjects = projects.filter((p) => p.aiScore === 'hot');
      const warmProjects = projects.filter((p) => p.aiScore === 'warm');

      expect(hotProjects.length).toBeGreaterThan(0);
      expect(warmProjects.length).toBeGreaterThan(0);
    });
  });

  describe('Score Breakdown for Pro Tier', () => {
    it('stores score breakdown as JSON with 4 categories', async () => {
      const { ctx } = createAuthContext(2130002); // Pro user
      const caller = appRouter.createCaller(ctx);

      const response = await caller.projects.list({});
      const projects = response.projects;

      projects.forEach((project) => {
        expect(project.scoreBreakdown).toBeDefined();
        
        if (project.scoreBreakdown) {
          const breakdown = JSON.parse(project.scoreBreakdown);
          
          // Should have all 4 categories
          expect(breakdown).toHaveProperty('signal');
          expect(breakdown).toHaveProperty('timing');
          expect(breakdown).toHaveProperty('budget');
          expect(breakdown).toHaveProperty('procurement');

          // Each category should be 0-25
          expect(breakdown.signal).toBeGreaterThanOrEqual(0);
          expect(breakdown.signal).toBeLessThanOrEqual(25);
          expect(breakdown.timing).toBeGreaterThanOrEqual(0);
          expect(breakdown.timing).toBeLessThanOrEqual(25);
          expect(breakdown.budget).toBeGreaterThanOrEqual(0);
          expect(breakdown.budget).toBeLessThanOrEqual(25);
          expect(breakdown.procurement).toBeGreaterThanOrEqual(0);
          expect(breakdown.procurement).toBeLessThanOrEqual(25);

          // Sum should approximately equal aiScoreValue (allowing for rounding)
          const sum = breakdown.signal + breakdown.timing + breakdown.budget + breakdown.procurement;
          expect(Math.abs(sum - project.aiScoreValue)).toBeLessThanOrEqual(2);
        }
      });
    });

    it('hot leads have higher breakdown scores than warm leads', async () => {
      const { ctx } = createAuthContext(2130002); // Pro user
      const caller = appRouter.createCaller(ctx);

      const response = await caller.projects.list({});
      const projects = response.projects;

      const hotProjects = projects.filter((p) => p.aiScore === 'hot');
      const warmProjects = projects.filter((p) => p.aiScore === 'warm');

      // Calculate average scores
      const avgHotScore = hotProjects.reduce((sum, p) => sum + p.aiScoreValue, 0) / hotProjects.length;
      const avgWarmScore = warmProjects.reduce((sum, p) => sum + p.aiScoreValue, 0) / warmProjects.length;

      expect(avgHotScore).toBeGreaterThan(avgWarmScore);
      expect(avgHotScore).toBeGreaterThanOrEqual(70);
      expect(avgWarmScore).toBeLessThan(70);
    });
  });

  describe('Scoring Criteria Validation', () => {
    it('highest scoring project should be Woodside LNG (active construction, major capex)', async () => {
      const { ctx } = createAuthContext(2130001);
      const caller = appRouter.createCaller(ctx);

      const response = await caller.projects.list({});
      const projects = response.projects;
      const woodside = projects.find((p) => p.title.includes('Woodside LNG'));

      expect(woodside).toBeDefined();
      expect(woodside!.aiScoreValue).toBeGreaterThanOrEqual(85);
      expect(woodside!.aiScore).toBe('hot');
    });

    it('warm leads should include planning phase projects', async () => {
      const { ctx } = createAuthContext(2130001);
      const caller = appRouter.createCaller(ctx);

      const response = await caller.projects.list({});
      const projects = response.projects;
      const warmProjects = projects.filter((p) => p.aiScore === 'warm');

      // Check that warm projects include planning/early phase
      const planningProjects = warmProjects.filter(
        (p) => p.status.toLowerCase().includes('planning') || 
               p.status.toLowerCase().includes('approved') ||
               p.status.toLowerCase().includes('design')
      );

      expect(planningProjects.length).toBeGreaterThan(0);
    });
  });

  describe('Score Consistency', () => {
    it('all projects have consistent score data', async () => {
      const { ctx } = createAuthContext(2130001);
      const caller = appRouter.createCaller(ctx);

      const response = await caller.projects.list({});
      const projects = response.projects;

      projects.forEach((project) => {
        // Must have label, value, and breakdown
        expect(project.aiScore).toBeDefined();
        expect(project.aiScoreValue).toBeDefined();
        expect(project.scoreBreakdown).toBeDefined();

        // Label must match value
        if (project.aiScoreValue >= 70) {
          expect(project.aiScore).toBe('hot');
        } else {
          expect(project.aiScore).toBe('warm');
        }
      });
    });
  });
});
