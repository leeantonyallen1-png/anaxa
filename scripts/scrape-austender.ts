/**
 * AusTender RSS Feed Scraper
 * 
 * Scrapes the AusTender RSS feed for current open tenders
 * RSS Feed: https://www.tenders.gov.au/public_data/rss/rss.xml
 * 
 * Run: pnpm tsx scripts/scrape-austender.ts
 */

import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import { tenderSources, scrapedTenders, scrapingLogs } from '../drizzle/schema';
import { eq } from 'drizzle-orm';

const DB_URL = process.env.DATABASE_URL;

if (!DB_URL) {
  console.error('DATABASE_URL environment variable is not set');
  process.exit(1);
}

interface TenderItem {
  externalId: string;
  title: string;
  description: string;
  sourceUrl: string;
  publishDate: Date | null;
  status: 'open' | 'awarded' | 'closed' | 'cancelled';
}

// Parse RSS XML
async function parseRSSFeed(url: string): Promise<TenderItem[]> {
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'application/rss+xml, application/xml, text/xml, */*',
      },
    });
    const xmlText = await response.text();
    
    // Simple XML parsing for RSS feed
    const items: TenderItem[] = [];
    const itemRegex = /<item>([\s\S]*?)<\/item>/g;
    let match;
    
    while ((match = itemRegex.exec(xmlText)) !== null) {
      const itemXml = match[1];
      
      // Extract fields
      const title = itemXml.match(/<title>(.*?)<\/title>/)?.[1] || '';
      const link = itemXml.match(/<link>(.*?)<\/link>/)?.[1] || '';
      const description = itemXml.match(/<description>(.*?)<\/description>/)?.[1] || '';
      const pubDate = itemXml.match(/<pubDate>(.*?)<\/pubDate>/)?.[1] || '';
      const guid = itemXml.match(/<guid>(.*?)<\/guid>/)?.[1] || '';
      
      // Extract ATM ID from title (format: "ATM_2025_5577: Title")
      const atmIdMatch = title.match(/^([A-Z0-9_\-\/]+):/);
      const atmId = atmIdMatch ? atmIdMatch[1] : guid.split('/').pop() || '';
      
      items.push({
        externalId: atmId,
        title: title.replace(/^[A-Z0-9_\-\/]+:\s*/, ''), // Remove ATM ID prefix
        description: description.replace(/<[^>]+>/g, '').trim(), // Strip HTML tags
        sourceUrl: link,
        publishDate: pubDate ? new Date(pubDate) : null,
        status: 'open',
      });
    }
    
    return items;
  } catch (error) {
    console.error('Failed to parse RSS feed:', error);
    throw error;
  }
}

async function main() {
  const startTime = new Date();
  console.log('Starting AusTender RSS scraper...');
  
  // Connect to database
  const connection = await mysql.createConnection(DB_URL);
  const db = drizzle(connection);
  
  try {
    // Check if source exists
    const [existingSource] = await db
      .select()
      .from(tenderSources)
      .where(eq(tenderSources.name, 'AusTender'))
      .limit(1);
    
    let sourceId: number;
    if (existingSource) {
      sourceId = existingSource.id;
      console.log(`Found existing source: AusTender (ID: ${sourceId})`);
    } else {
      // Create source
      const result = await db.insert(tenderSources).values({
        name: 'AusTender',
        url: 'https://www.tenders.gov.au/',
        sourceType: 'government',
        status: 'active',
      });
      sourceId = Number(result[0].insertId);
      console.log(`Created new source: AusTender (ID: ${sourceId})`);
    }
    
    // Create scraping log
    const logResult = await db.insert(scrapingLogs).values({
      sourceId,
      status: 'success',
      startedAt: startTime,
    });
    const logId = Number(logResult[0].insertId);
    
    // Fetch and parse RSS feed
    console.log('Fetching RSS feed...');
    const rssUrl = 'https://www.tenders.gov.au/public_data/rss/rss.xml';
    const tenders = await parseRSSFeed(rssUrl);
    console.log(`Found ${tenders.length} tenders in RSS feed`);
    
    let tendersNew = 0;
    let tendersUpdated = 0;
    const errors: string[] = [];
    
    // Process each tender
    for (const tender of tenders) {
      try {
        // Check if tender exists
        const [existing] = await db
          .select()
          .from(scrapedTenders)
          .where(eq(scrapedTenders.externalId, tender.externalId))
          .limit(1);
        
        if (existing) {
          // Update existing
          await db
            .update(scrapedTenders)
            .set({
              title: tender.title,
              description: tender.description,
              sourceUrl: tender.sourceUrl,
              publishDate: tender.publishDate,
              status: tender.status,
              updatedAt: new Date(),
            })
            .where(eq(scrapedTenders.id, existing.id));
          tendersUpdated++;
        } else {
          // Insert new
          await db.insert(scrapedTenders).values({
            sourceId,
            externalId: tender.externalId,
            title: tender.title,
            description: tender.description,
            sourceUrl: tender.sourceUrl,
            publishDate: tender.publishDate,
            status: tender.status,
            processed: 'no',
          });
          tendersNew++;
        }
      } catch (error: any) {
        const errorMsg = `Failed to save tender ${tender.externalId}: ${error.message}`;
        console.error(errorMsg);
        errors.push(errorMsg);
      }
    }
    
    // Update log
    const endTime = new Date();
    const duration = Math.floor((endTime.getTime() - startTime.getTime()) / 1000);
    
    await db
      .update(scrapingLogs)
      .set({
        status: errors.length > 0 ? 'partial' : 'success',
        tendersFound: tenders.length,
        tendersNew,
        tendersUpdated,
        errors: errors.length > 0 ? JSON.stringify(errors) : null,
        duration,
        completedAt: endTime,
      })
      .where(eq(scrapingLogs.id, logId));
    
    // Update source
    await db
      .update(tenderSources)
      .set({
        status: 'active',
        lastScraped: endTime,
        lastError: errors.length > 0 ? errors[errors.length - 1] : null,
        updatedAt: endTime,
      })
      .where(eq(tenderSources.id, sourceId));
    
    console.log(`\nScraping completed in ${duration}s:`);
    console.log(`- New tenders: ${tendersNew}`);
    console.log(`- Updated tenders: ${tendersUpdated}`);
    console.log(`- Errors: ${errors.length}`);
    
  } catch (error) {
    console.error('Scraping failed:', error);
    process.exit(1);
  } finally {
    await connection.end();
  }
}

main();
