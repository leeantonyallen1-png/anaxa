import { describe, expect, it } from "vitest";
import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import { scrapingLogs, tenderSources, scrapedTenders, projects } from '../drizzle/schema';
import { desc } from 'drizzle-orm';

const DB_URL = process.env.DATABASE_URL;

describe("Daily Tender Automation System", () => {
  it("should have automation status API endpoint working", async () => {
    const response = await fetch('http://localhost:3000/api/automation-status');
    expect(response.ok).toBe(true);
    
    const data = await response.json();
    expect(data.success).toBe(true);
    expect(data.data).toBeDefined();
    expect(data.data.lastRun).toBeDefined();
    expect(data.data.statistics).toBeDefined();
    expect(data.data.sources).toBeDefined();
    expect(data.data.recentLogs).toBeDefined();
  });

  it("should have recorded successful scraping runs", async () => {
    const connection = await mysql.createConnection(DB_URL!);
    const db = drizzle(connection);
    
    const logs = await db.select()
      .from(scrapingLogs)
      .orderBy(desc(scrapingLogs.startedAt))
      .limit(10);
    
    // Should have at least one successful run
    const successfulRuns = logs.filter(log => log.status === 'success');
    expect(successfulRuns.length).toBeGreaterThan(0);
    
    // Latest successful run should have found tenders
    const latestSuccess = successfulRuns[0];
    expect(latestSuccess.tendersFound).toBeGreaterThan(0);
    
    await connection.end();
  });

  it("should have AusTender source configured", async () => {
    const connection = await mysql.createConnection(DB_URL!);
    const db = drizzle(connection);
    
    const sources = await db.select().from(tenderSources);
    
    // Should have at least one source
    expect(sources.length).toBeGreaterThanOrEqual(1);
    
    // Should have AusTender
    const austender = sources.find(s => s.name === 'AusTender');
    expect(austender).toBeDefined();
    expect(austender?.sourceType).toBe('government');
    expect(austender?.status).toBe('active');
    
    await connection.end();
  });

  it("should have scraped tenders in database", async () => {
    const connection = await mysql.createConnection(DB_URL!);
    const db = drizzle(connection);
    
    const tenders = await db.select().from(scrapedTenders);
    
    // Should have scraped tenders
    expect(tenders.length).toBeGreaterThan(0);
    
    // All tenders should have required fields
    for (const tender of tenders) {
      expect(tender.externalId).toBeDefined();
      expect(tender.title).toBeDefined();
      expect(tender.sourceUrl).toBeDefined();
      expect(tender.sourceId).toBe(1); // AusTender
    }
    
    await connection.end();
  });

  it("should have updated existing projects from tender activity", async () => {
    const connection = await mysql.createConnection(DB_URL!);
    const db = drizzle(connection);
    
    const allProjects = await db.select().from(projects);
    
    // Find projects that were updated from tenders
    const tenderProjects = allProjects.filter(p => 
      p.title.includes('Campbell Barracks') || p.title.includes('Palmer Barracks')
    );
    
    // Should have found and updated the barracks projects
    expect(tenderProjects.length).toBeGreaterThanOrEqual(2);
    
    // These projects should have status 'awarded' (updated from tender activity)
    for (const project of tenderProjects) {
      expect(project.status).toBe('awarded');
      expect(project.sourceUrl).toBeDefined();
      expect(project.sourceUrl).toContain('tenders.gov.au');
    }
    
    await connection.end();
  });

  it("should not create duplicate projects", async () => {
    const connection = await mysql.createConnection(DB_URL!);
    const db = drizzle(connection);
    
    const allProjects = await db.select().from(projects);
    
    // Count projects with similar names
    const campbellProjects = allProjects.filter(p => p.title.includes('Campbell Barracks'));
    const palmerProjects = allProjects.filter(p => p.title.includes('Palmer Barracks'));
    
    // Should not have duplicates (allowing for slight variations)
    expect(campbellProjects.length).toBeLessThanOrEqual(2);
    expect(palmerProjects.length).toBeLessThanOrEqual(2);
    
    await connection.end();
  });

  it("should track scraping duration and completion times", async () => {
    const connection = await mysql.createConnection(DB_URL!);
    const db = drizzle(connection);
    
    const logs = await db.select()
      .from(scrapingLogs)
      .orderBy(desc(scrapingLogs.startedAt))
      .limit(5);
    
    for (const log of logs) {
      expect(log.startedAt).toBeDefined();
      
      if (log.status === 'success') {
        // Successful runs should have completion time
        expect(log.completedAt).toBeDefined();
        
        // Completion should be after start
        if (log.completedAt) {
          expect(log.completedAt.getTime()).toBeGreaterThanOrEqual(log.startedAt.getTime());
        }
      }
    }
    
    await connection.end();
  });

  it("should store error messages for failed runs", async () => {
    const connection = await mysql.createConnection(DB_URL!);
    const db = drizzle(connection);
    
    const logs = await db.select()
      .from(scrapingLogs)
      .orderBy(desc(scrapingLogs.startedAt))
      .limit(10);
    
    const failedRuns = logs.filter(log => log.status === 'failed');
    
    if (failedRuns.length > 0) {
      // Failed runs should have error messages
      for (const log of failedRuns) {
        expect(log.errors).toBeDefined();
        expect(log.errors).not.toBe('');
      }
    }
    
    await connection.end();
  });

  it("should calculate correct success rate statistics", async () => {
    const response = await fetch('http://localhost:3000/api/automation-status');
    const data = await response.json();
    
    const stats = data.data.statistics;
    
    // Success rate should be between 0 and 100
    expect(stats.successRate).toBeGreaterThanOrEqual(0);
    expect(stats.successRate).toBeLessThanOrEqual(100);
    
    // Total runs should equal successful + failed
    expect(stats.totalRuns).toBe(stats.successfulRuns + stats.failedRuns);
    
    // If there are runs, success rate should match calculation
    if (stats.totalRuns > 0) {
      const expectedRate = Math.round((stats.successfulRuns / stats.totalRuns) * 100);
      expect(stats.successRate).toBe(expectedRate);
    }
  });
});
