import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import { scrapedTenders, tenderSources, scrapingLogs } from '../drizzle/schema';

const DB_URL = process.env.DATABASE_URL;

async function main() {
  const connection = await mysql.createConnection(DB_URL!);
  const db = drizzle(connection);
  
  // Count tenders
  const tenders = await db.select().from(scrapedTenders);
  console.log(`Total scraped tenders: ${tenders.length}`);
  
  // Show first 5
  if (tenders.length > 0) {
    console.log('\nFirst 5 tenders:');
    tenders.slice(0, 5).forEach((t, i) => {
      console.log(`${i + 1}. ${t.externalId}: ${t.title.substring(0, 60)}...`);
    });
  }
  
  // Check sources
  const sources = await db.select().from(tenderSources);
  console.log(`\nTender sources: ${sources.length}`);
  sources.forEach(s => {
    console.log(`- ${s.name} (${s.sourceType}): ${s.status}, last scraped: ${s.lastScraped}`);
  });
  
  // Check logs
  const logs = await db.select().from(scrapingLogs);
  console.log(`\nScraping logs: ${logs.length}`);
  logs.forEach(l => {
    console.log(`- Source ${l.sourceId}: ${l.status}, found ${l.tendersFound}, new ${l.tendersNew}, updated ${l.tendersUpdated}`);
  });
  
  await connection.end();
}

main();
