import { describe, expect, it } from "vitest";
import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import { projects, projectContacts, scrapedTenders } from '../drizzle/schema';
import { eq } from 'drizzle-orm';

const DB_URL = process.env.DATABASE_URL;

describe("Tender-to-Project Conversion", () => {
  it("should have created new projects from scraped tenders", async () => {
    const connection = await mysql.createConnection(DB_URL!);
    const db = drizzle(connection);
    
    const allProjects = await db.select().from(projects);
    
    // Should have at least 2 new projects from AusTender
    expect(allProjects.length).toBeGreaterThanOrEqual(39);
    
    // Check for Campbell Barracks project
    const campbellProject = allProjects.find(p => p.title.includes('Campbell Barracks'));
    expect(campbellProject).toBeDefined();
    
    // Check for Palmer Barracks project
    const palmerProject = allProjects.find(p => p.title.includes('Palmer Barracks'));
    expect(palmerProject).toBeDefined();
    
    await connection.end();
  });

  it("should have linked tender source URLs to projects", async () => {
    const connection = await mysql.createConnection(DB_URL!);
    const db = drizzle(connection);
    
    const allProjects = await db.select().from(projects);
    const tenderProjects = allProjects.filter(p => 
      p.title.includes('Campbell Barracks') || p.title.includes('Palmer Barracks')
    );
    
    // All tender-based projects should have source URLs
    for (const project of tenderProjects) {
      expect(project.sourceUrl).toBeDefined();
      expect(project.sourceUrl).toContain('tenders.gov.au');
    }
    
    await connection.end();
  });

  it("should have generated 3-5 contacts per new project", async () => {
    const connection = await mysql.createConnection(DB_URL!);
    const db = drizzle(connection);
    
    const allProjects = await db.select().from(projects);
    const tenderProjects = allProjects.filter(p => 
      p.title.includes('Campbell Barracks') || p.title.includes('Palmer Barracks')
    );
    
    for (const project of tenderProjects) {
      const contacts = await db.select().from(projectContacts).where(eq(projectContacts.projectId, project.id));
      
      expect(contacts.length).toBeGreaterThanOrEqual(3);
      expect(contacts.length).toBeLessThanOrEqual(5);
      
      // Verify contact structure
      for (const contact of contacts) {
        expect(contact.name).toBeDefined();
        expect(contact.title).toBeDefined();
        expect(contact.email).toBeDefined();
        expect(contact.linkedinUrl).toBeDefined();
        expect(contact.email).toContain('@');
        expect(contact.linkedinUrl).toContain('linkedin.com');
      }
    }
    
    await connection.end();
  });

  it("should have set correct project status for tender-based projects", async () => {
    const connection = await mysql.createConnection(DB_URL!);
    const db = drizzle(connection);
    
    const allProjects = await db.select().from(projects);
    const tenderProjects = allProjects.filter(p => 
      p.title.includes('Campbell Barracks') || p.title.includes('Palmer Barracks')
    );
    
    // Tender-based projects should be in 'awarded' status
    for (const project of tenderProjects) {
      expect(project.status).toBe('awarded');
    }
    
    await connection.end();
  });

  it("should have calculated AI scores for new projects", async () => {
    const connection = await mysql.createConnection(DB_URL!);
    const db = drizzle(connection);
    
    const allProjects = await db.select().from(projects);
    const tenderProjects = allProjects.filter(p => 
      p.title.includes('Campbell Barracks') || p.title.includes('Palmer Barracks')
    );
    
    for (const project of tenderProjects) {
      // Should have AI score
      expect(project.aiScore).toBeDefined();
      expect(['hot', 'warm']).toContain(project.aiScore);
      
      // Should have numerical score
      expect(project.aiScoreValue).toBeDefined();
      expect(project.aiScoreValue).toBeGreaterThanOrEqual(0);
      expect(project.aiScoreValue).toBeLessThanOrEqual(100);
      
      // Should have score breakdown
      expect(project.scoreBreakdown).toBeDefined();
      const breakdown = JSON.parse(project.scoreBreakdown!);
      expect(breakdown.signalStrength).toBeDefined();
      expect(breakdown.timingUrgency).toBeDefined();
      expect(breakdown.budgetFit).toBeDefined();
      expect(breakdown.procurementStage).toBeDefined();
    }
    
    await connection.end();
  });

  it("should have set correct industry and location for WA projects", async () => {
    const connection = await mysql.createConnection(DB_URL!);
    const db = drizzle(connection);
    
    const allProjects = await db.select().from(projects);
    const tenderProjects = allProjects.filter(p => 
      p.title.includes('Campbell Barracks') || p.title.includes('Palmer Barracks')
    );
    
    for (const project of tenderProjects) {
      // Should have valid industry
      expect(['mining', 'construction', 'energy']).toContain(project.industry);
      
      // Should be in WA
      expect(project.state).toBe('WA');
      expect(project.location).toBeDefined();
    }
    
    await connection.end();
  });

  it("should have scraped tenders stored in database", async () => {
    const connection = await mysql.createConnection(DB_URL!);
    const db = drizzle(connection);
    
    const tenders = await db.select().from(scrapedTenders);
    
    // Should have 99 tenders from AusTender
    expect(tenders.length).toBe(99);
    
    // All tenders should have required fields
    for (const tender of tenders) {
      expect(tender.externalId).toBeDefined();
      expect(tender.title).toBeDefined();
      expect(tender.sourceUrl).toBeDefined();
      expect(tender.sourceId).toBe(1); // AusTender source
    }
    
    await connection.end();
  });

  it("should not create duplicate projects when conversion runs multiple times", async () => {
    const connection = await mysql.createConnection(DB_URL!);
    const db = drizzle(connection);
    
    const allProjects = await db.select().from(projects);
    
    // Count Campbell Barracks projects
    const campbellProjects = allProjects.filter(p => p.title.includes('Campbell Barracks'));
    expect(campbellProjects.length).toBe(1); // Should only have one
    
    // Count Palmer Barracks projects
    const palmerProjects = allProjects.filter(p => p.title.includes('Palmer Barracks'));
    expect(palmerProjects.length).toBe(1); // Should only have one
    
    await connection.end();
  });
});
