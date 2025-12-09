import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import { scrapedTenders } from '../drizzle/schema';

const DB_URL = process.env.DATABASE_URL;

// Keywords to identify WA mining/construction/energy projects
const WA_KEYWORDS = ['western australia', 'wa ', 'perth', 'pilbara', 'kalgoorlie', 'bunbury', 'geraldton', 'port hedland', 'karratha', 'albany', 'broome', 'fremantle', 'mandurah', 'rockingham', 'joondalup'];
const INDUSTRY_KEYWORDS = ['mining', 'construction', 'energy', 'infrastructure', 'oil', 'gas', 'lng', 'iron ore', 'gold', 'lithium', 'nickel', 'copper', 'coal', 'wind farm', 'solar', 'power', 'electricity', 'water', 'rail', 'road', 'port', 'airport', 'hospital', 'school', 'building', 'facility', 'plant', 'refinery', 'pipeline', 'transmission', 'substation'];

async function main() {
  const connection = await mysql.createConnection(DB_URL!);
  const db = drizzle(connection);
  
  const tenders = await db.select().from(scrapedTenders);
  console.log(`\n=== Analyzing ${tenders.length} scraped tenders ===\n`);
  
  const relevant: typeof tenders = [];
  
  for (const tender of tenders) {
    const searchText = `${tender.title} ${tender.description || ''}`.toLowerCase();
    
    // Check for WA location
    const hasWALocation = WA_KEYWORDS.some(kw => searchText.includes(kw.toLowerCase()));
    
    // Check for industry relevance
    const hasIndustry = INDUSTRY_KEYWORDS.some(kw => searchText.includes(kw.toLowerCase()));
    
    if (hasWALocation && hasIndustry) {
      relevant.push(tender);
    }
  }
  
  console.log(`Found ${relevant.length} relevant WA mining/construction/energy tenders:\n`);
  
  relevant.forEach((t, i) => {
    console.log(`${i + 1}. ${t.title}`);
    console.log(`   ID: ${t.externalId}`);
    console.log(`   Published: ${t.publishedDate}`);
    console.log(`   Closes: ${t.closeDate || 'N/A'}`);
    console.log(`   URL: ${t.sourceUrl}`);
    if (t.description) {
      console.log(`   Description: ${t.description.substring(0, 150)}...`);
    }
    console.log('');
  });
  
  await connection.end();
}

main();
