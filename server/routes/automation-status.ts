import { Router } from 'express';
import { drizzle } from 'drizzle-orm/mysql2';
import { scrapingLogs, tenderSources } from '../../drizzle/schema';
import { desc } from 'drizzle-orm';
import { createMysqlConnection } from '../db';

const router = Router();
const DB_URL = process.env.DATABASE_URL;

/**
 * GET /api/automation-status
 * Returns the status of the daily tender automation system
 */
router.get('/automation-status', async (req, res) => {
  try {
    const connection = await createMysqlConnection(DB_URL);
    const db = drizzle(connection);
    
    // Get last 10 scraping runs
    const recentLogs = await db.select()
      .from(scrapingLogs)
      .orderBy(desc(scrapingLogs.startedAt))
      .limit(10);
    
    // Get tender sources
    const sources = await db.select().from(tenderSources);
    
    // Calculate statistics
    const totalRuns = recentLogs.length;
    const successfulRuns = recentLogs.filter(log => log.status === 'success').length;
    const failedRuns = recentLogs.filter(log => log.status === 'failed').length;
    const successRate = totalRuns > 0 ? Math.round((successfulRuns / totalRuns) * 100) : 0;
    
    const lastRun = recentLogs[0];
    const lastRunStatus = lastRun ? {
      timestamp: lastRun.startedAt,
      completedAt: lastRun.completedAt,
      status: lastRun.status,
      tendersFound: lastRun.tendersFound,
      tendersNew: lastRun.tendersNew,
      tendersUpdated: lastRun.tendersUpdated,
      errors: lastRun.errors,
      duration: lastRun.duration,
    } : null;
    
    // Calculate total tenders processed
    const totalTendersFound = recentLogs.reduce((sum, log) => sum + (log.tendersFound || 0), 0);
    const totalTendersNew = recentLogs.reduce((sum, log) => sum + (log.tendersNew || 0), 0);
    const totalTendersUpdated = recentLogs.reduce((sum, log) => sum + (log.tendersUpdated || 0), 0);
    
    await connection.end();
    
    res.json({
      success: true,
      data: {
        lastRun: lastRunStatus,
        statistics: {
          totalRuns,
          successfulRuns,
          failedRuns,
          successRate,
          totalTendersFound,
          totalTendersNew,
          totalTendersUpdated,
        },
        sources: sources.map(s => ({
          id: s.id,
          name: s.name,
          type: s.sourceType,
          status: s.status,
          lastScraped: s.lastScraped,
        })),
        recentLogs: recentLogs.map(log => ({
          timestamp: log.startedAt,
          completedAt: log.completedAt,
          status: log.status,
          tendersFound: log.tendersFound,
          tendersNew: log.tendersNew,
          tendersUpdated: log.tendersUpdated,
          errors: log.errors,
          duration: log.duration,
        })),
      },
    });
  } catch (error) {
    console.error('Error fetching automation status:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch automation status',
    });
  }
});

export default router;
