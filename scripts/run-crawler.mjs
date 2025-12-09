import mysql from 'mysql2/promise';
import { ASXScraper } from './scrapers/ASXScraper.mjs';

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error('DATABASE_URL environment variable is not set');
  process.exit(1);
}

/**
 * Main crawler orchestrator
 * Runs all scrapers and updates database with new/updated projects
 */
class Crawler {
  constructor() {
    this.scrapers = [
      new ASXScraper(),
      // Add more scrapers here as they're implemented
    ];
    this.stats = {
      scraped: 0,
      inserted: 0,
      updated: 0,
      errors: 0,
    };
  }

  log(message) {
    console.log(`[CRAWLER] ${message}`);
  }

  error(message, err) {
    console.error(`[CRAWLER] ERROR: ${message}`, err);
  }

  /**
   * Check if project already exists in database
   */
  async findExistingProject(db, project) {
    const [rows] = await db.execute(
      'SELECT * FROM projects WHERE title = ? AND contractor = ?',
      [project.title, project.contractor]
    );
    return rows[0] || null;
  }

  /**
   * Log project history
   */
  async logHistory(db, projectId, changeType, oldValue, newValue, description) {
    await db.execute(
      `INSERT INTO projectHistory (projectId, changeType, oldValue, newValue, description)
       VALUES (?, ?, ?, ?, ?)`,
      [
        projectId,
        changeType,
        oldValue ? JSON.stringify(oldValue) : null,
        newValue ? JSON.stringify(newValue) : null,
        description,
      ]
    );
  }

  /**
   * Insert new project into database
   */
  async insertProject(db, project) {
    const [result] = await db.execute(
      `INSERT INTO projects (
        title, description, industry, location, state, status,
        estimatedValue, contractor, aiScore, aiScoreValue, scoreBreakdown,
        sourceUrl, startDate, completionDate, lastUpdated
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        project.title,
        project.description,
        project.industry,
        project.location,
        project.state,
        project.status,
        project.estimatedValue,
        project.contractor,
        project.aiScore,
        project.aiScoreValue,
        project.scoreBreakdown,
        project.sourceUrl,
        project.startDate,
        project.completionDate,
        project.lastUpdated,
      ]
    );
    return result.insertId;
  }

  /**
   * Update existing project in database
   */
  async updateProject(db, existingProject, newProject) {
    // Only update if there are meaningful changes
    const hasChanges = 
      existingProject.status !== newProject.status ||
      existingProject.estimatedValue !== newProject.estimatedValue ||
      existingProject.aiScoreValue !== newProject.aiScoreValue ||
      existingProject.description !== newProject.description;

    if (!hasChanges) {
      return false; // No update needed
    }

    await db.execute(
      `UPDATE projects SET
        status = ?,
        estimatedValue = ?,
        description = ?,
        aiScore = ?,
        aiScoreValue = ?,
        scoreBreakdown = ?,
        lastUpdated = ?
      WHERE id = ?`,
      [
        newProject.status,
        newProject.estimatedValue,
        newProject.description,
        newProject.aiScore,
        newProject.aiScoreValue,
        newProject.scoreBreakdown,
        newProject.lastUpdated,
        existingProject.id,
      ]
    );

    this.log(`Updated project: ${newProject.title} (${existingProject.status} → ${newProject.status})`);
    return true;
  }

  /**
   * Insert contacts for a project
   */
  async insertContacts(db, projectId, contacts) {
    // Clear existing contacts
    await db.execute('DELETE FROM projectContacts WHERE projectId = ?', [projectId]);

    // Insert new contacts
    for (const contact of contacts) {
      await db.execute(
        'INSERT INTO projectContacts (projectId, name, title, email, linkedinUrl) VALUES (?, ?, ?, ?, ?)',
        [projectId, contact.name, contact.title, contact.email, contact.linkedinUrl]
      );
    }
  }

  /**
   * Run all scrapers and update database
   */
  async run() {
    this.log('Starting AI Crawler...');
    const startTime = Date.now();

    const connection = await mysql.createConnection(DATABASE_URL);

    try {
      // Run all scrapers
      for (const scraper of this.scrapers) {
        try {
          const projects = await scraper.scrape();
          this.stats.scraped += projects.length;

          // Process each project
          for (const project of projects) {
            try {
              const existing = await this.findExistingProject(connection, project);

              if (existing) {
                // Update existing project
                const updated = await this.updateProject(connection, existing, project);
                if (updated) {
                  this.stats.updated++;
                  
                  // Log changes in history
                  const changes = [];
                  if (existing.status !== project.status) {
                    changes.push(`Phase: ${existing.status} → ${project.status}`);
                    await this.logHistory(
                      connection,
                      existing.id,
                      'phase_change',
                      { status: existing.status },
                      { status: project.status },
                      `Project phase changed from ${existing.status} to ${project.status}`
                    );
                  }
                  if (existing.aiScoreValue !== project.aiScoreValue) {
                    changes.push(`Score: ${existing.aiScoreValue} → ${project.aiScoreValue}`);
                    await this.logHistory(
                      connection,
                      existing.id,
                      'score_change',
                      { score: existing.aiScoreValue, label: existing.aiScore },
                      { score: project.aiScoreValue, label: project.aiScore },
                      `AI score updated from ${existing.aiScoreValue} to ${project.aiScoreValue}`
                    );
                  }
                  if (existing.estimatedValue !== project.estimatedValue) {
                    changes.push(`Budget updated`);
                  }
                  
                  if (changes.length > 0) {
                    this.log(`  Changes: ${changes.join(', ')}`);
                  }
                  
                  // Update contacts
                  await this.insertContacts(connection, existing.id, project.contacts);
                }
              } else {
                // Insert new project
                const projectId = await this.insertProject(connection, project);
                this.stats.inserted++;
                this.log(`Inserted new project: ${project.title}`);
                
                // Log creation in history
                await this.logHistory(
                  connection,
                  projectId,
                  'created',
                  null,
                  { title: project.title, status: project.status, score: project.aiScoreValue },
                  `Project discovered: ${project.title} (${project.status}, Score: ${project.aiScoreValue})`
                );
                
                // Insert contacts
                await this.insertContacts(connection, projectId, project.contacts);
              }
            } catch (err) {
              this.error(`Failed to process project: ${project.title}`, err);
              this.stats.errors++;
            }
          }
        } catch (err) {
          this.error(`Scraper ${scraper.name} failed`, err);
          this.stats.errors++;
        }
      }

      const duration = ((Date.now() - startTime) / 1000).toFixed(2);
      
      this.log('='.repeat(60));
      this.log('Crawler completed successfully!');
      this.log(`Duration: ${duration}s`);
      this.log(`Scraped: ${this.stats.scraped} projects`);
      this.log(`Inserted: ${this.stats.inserted} new projects`);
      this.log(`Updated: ${this.stats.updated} existing projects`);
      this.log(`Errors: ${this.stats.errors}`);
      this.log('='.repeat(60));

    } finally {
      await connection.end();
    }
  }
}

// Run crawler
const crawler = new Crawler();
crawler.run().catch((error) => {
  console.error('[CRAWLER] Fatal error:', error);
  process.exit(1);
});
