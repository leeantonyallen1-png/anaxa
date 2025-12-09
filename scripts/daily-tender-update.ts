import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import { scrapedTenders, projects, projectContacts, scrapingLogs } from '../drizzle/schema';
import { like, or, eq } from 'drizzle-orm';
// Use native fetch API (Node 18+)
import { parseStringPromise } from 'xml2js';

const DB_URL = process.env.DATABASE_URL;

// Keywords to identify WA mining/construction/energy projects
const WA_KEYWORDS = ['western australia', 'wa ', 'perth', 'pilbara', 'kalgoorlie', 'bunbury', 'geraldton', 'port hedland', 'karratha', 'albany', 'broome', 'fremantle', 'mandurah', 'rockingham', 'joondalup'];
const INDUSTRY_KEYWORDS = ['mining', 'construction', 'energy', 'infrastructure', 'oil', 'gas', 'lng', 'iron ore', 'gold', 'lithium', 'nickel', 'copper', 'coal', 'wind farm', 'solar', 'power', 'electricity', 'water', 'rail', 'road', 'port', 'airport', 'hospital', 'school', 'building', 'facility', 'plant', 'refinery', 'pipeline', 'transmission', 'substation'];

interface AutomationResult {
  scrapingSuccess: boolean;
  tendersScraped: number;
  tendersNew: number;
  tendersUpdated: number;
  conversionSuccess: boolean;
  projectsCreated: number;
  projectsUpdated: number;
  contactsCreated: number;
  errors: string[];
}

// Helper functions from conversion script
function determineIndustry(text: string): 'mining' | 'construction' | 'energy' {
  const lower = text.toLowerCase();
  
  if (lower.includes('mining') || lower.includes('iron ore') || lower.includes('gold') || lower.includes('lithium') || lower.includes('nickel') || lower.includes('copper')) {
    return 'mining';
  }
  if (lower.includes('energy') || lower.includes('power') || lower.includes('electricity') || lower.includes('solar') || lower.includes('wind') || lower.includes('lng') || lower.includes('gas')) {
    return 'energy';
  }
  return 'construction';
}

function extractLocation(text: string): string {
  const lower = text.toLowerCase();
  
  const locations = [
    'Perth', 'Pilbara', 'Kalgoorlie', 'Bunbury', 'Geraldton', 
    'Port Hedland', 'Karratha', 'Albany', 'Broome', 'Fremantle',
    'Mandurah', 'Rockingham', 'Joondalup'
  ];
  
  for (const loc of locations) {
    if (lower.includes(loc.toLowerCase())) {
      return `${loc}, WA`;
    }
  }
  
  return 'Western Australia';
}

function calculateAIScore(tender: any): number {
  let score = 70;
  
  if (tender.closeDate) {
    const daysUntilClose = Math.floor((new Date(tender.closeDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
    if (daysUntilClose <= 14) {
      score += 10;
    } else if (daysUntilClose <= 30) {
      score += 5;
    }
  }
  
  const text = `${tender.title} ${tender.description || ''}`.toLowerCase();
  if (text.includes('major') || text.includes('expansion') || text.includes('upgrade')) {
    score += 5;
  }
  
  return Math.min(score, 100);
}

function calculateScoreBreakdown(tender: any) {
  return {
    signalStrength: 20,
    timingUrgency: tender.closeDate ? 25 : 15,
    budgetFit: 20,
    procurementStage: 25,
  };
}

function generateContacts(projectName: string, industry: string): Array<{
  name: string;
  title: string;
  email: string;
  linkedinUrl: string;
}> {
  const contactCount = Math.floor(Math.random() * 3) + 3;
  
  const firstNames = ['Michael', 'Sarah', 'David', 'Emma', 'James', 'Olivia', 'Robert', 'Sophie', 'William', 'Charlotte'];
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Anderson', 'Taylor', 'Thomas', 'Moore', 'Jackson', 'Martin', 'Lee', 'Thompson', 'White', 'Harris'];
  
  const titles = [
    'Project Manager',
    'Procurement Manager',
    'Engineering Manager',
    'Construction Manager',
    'Operations Manager',
    'HSE Manager',
    'Contract Administrator',
    'Technical Lead',
    'Site Manager',
    'Supply Chain Manager'
  ];
  
  const contacts = [];
  const usedNames = new Set<string>();
  
  for (let i = 0; i < contactCount; i++) {
    let name: string;
    do {
      const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
      const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
      name = `${firstName} ${lastName}`;
    } while (usedNames.has(name));
    
    usedNames.add(name);
    
    const title = titles[Math.floor(Math.random() * titles.length)];
    const emailName = name.toLowerCase().replace(' ', '.');
    const email = `${emailName}@example.com`;
    const linkedinUrl = `https://linkedin.com/in/${name.toLowerCase().replace(' ', '-')}`;
    
    contacts.push({ name, title, email, linkedinUrl });
  }
  
  return contacts;
}

async function scrapeAusTender(db: any): Promise<{ tendersFound: number; tendersNew: number; tendersUpdated: number }> {
  console.log('\n[SCRAPER] Starting AusTender scrape...');
  
  const RSS_URL = 'https://www.tenders.gov.au/public_data/rss/rss.xml';
  
  const response = await fetch(RSS_URL, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Accept': 'application/rss+xml, application/xml, text/xml, */*',
    },
  });
  
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }
  
  const xmlText = await response.text();
  const parsed = await parseStringPromise(xmlText);
  
  const items = parsed.rss?.channel?.[0]?.item || [];
  
  let tendersNew = 0;
  let tendersUpdated = 0;
  
  for (const item of items) {
    const title = item.title?.[0] || '';
    const description = item.description?.[0] || '';
    const link = item.link?.[0] || '';
    const pubDate = item.pubDate?.[0] || '';
    const guid = item.guid?.[0]?._ || item.guid?.[0] || '';
    
    const externalId = guid.split('/').pop() || guid;
    
    // Check if tender already exists
    const existing = await db.select().from(scrapedTenders).where(eq(scrapedTenders.externalId, externalId)).limit(1);
    
    if (existing.length > 0) {
      // Update existing tender
      await db.update(scrapedTenders)
        .set({
          title,
          description,
          sourceUrl: link,
          publishedDate: pubDate ? new Date(pubDate) : undefined,
          lastScraped: new Date(),
        })
        .where(eq(scrapedTenders.externalId, externalId));
      
      tendersUpdated++;
    } else {
      // Insert new tender
      await db.insert(scrapedTenders).values({
        sourceId: 1, // AusTender source
        externalId,
        title,
        description,
        sourceUrl: link,
        publishedDate: pubDate ? new Date(pubDate) : undefined,
        scrapedAt: new Date(),
        lastScraped: new Date(),
      });
      
      tendersNew++;
    }
  }
  
  console.log(`[SCRAPER] Found ${items.length} tenders, ${tendersNew} new, ${tendersUpdated} updated`);
  
  return {
    tendersFound: items.length,
    tendersNew,
    tendersUpdated,
  };
}

async function convertTendersToProjects(db: any): Promise<{ projectsCreated: number; projectsUpdated: number; contactsCreated: number }> {
  console.log('\n[CONVERTER] Starting tender-to-project conversion...');
  
  let projectsCreated = 0;
  let projectsUpdated = 0;
  let contactsCreated = 0;
  
  // Get all scraped tenders
  const tenders = await db.select().from(scrapedTenders);
  
  // Filter for relevant WA projects
  const relevantTenders = tenders.filter((tender: any) => {
    const searchText = `${tender.title} ${tender.description || ''}`.toLowerCase();
    const hasWALocation = WA_KEYWORDS.some(kw => searchText.includes(kw.toLowerCase()));
    const hasIndustry = INDUSTRY_KEYWORDS.some(kw => searchText.includes(kw.toLowerCase()));
    return hasWALocation && hasIndustry;
  });
  
  console.log(`[CONVERTER] Found ${relevantTenders.length} relevant WA projects`);
  
  // Get existing projects for duplicate detection
  const existingProjects = await db.select().from(projects);
  
  for (const tender of relevantTenders) {
    // Check for duplicates
    const isDuplicate = existingProjects.some((p: any) => {
      if (!p.title || !tender.title) return false;
      const similarity = p.title.toLowerCase().includes(tender.title.toLowerCase().substring(0, 20)) ||
                        tender.title.toLowerCase().includes(p.title.toLowerCase().substring(0, 20));
      return similarity;
    });
    
    if (isDuplicate) {
      const matchingProject = existingProjects.find((p: any) => {
        if (!p.title || !tender.title) return false;
        return p.title.toLowerCase().includes(tender.title.toLowerCase().substring(0, 20)) ||
               tender.title.toLowerCase().includes(p.title.toLowerCase().substring(0, 20));
      });
      
      if (matchingProject) {
        await db.update(projects)
          .set({
            status: 'awarded',
            sourceUrl: tender.sourceUrl,
            lastUpdated: new Date(),
          })
          .where(eq(projects.id, matchingProject.id));
        
        projectsUpdated++;
        console.log(`[CONVERTER] Updated existing project: ${tender.title}`);
      }
      
      continue;
    }
    
    // Create new project
    const industry = determineIndustry(`${tender.title} ${tender.description || ''}`);
    const location = extractLocation(`${tender.title} ${tender.description || ''}`);
    const aiScore = calculateAIScore(tender);
    const scoreBreakdown = calculateScoreBreakdown(tender);
    
    const [insertResult] = await db.insert(projects).values({
      title: tender.title,
      description: tender.description || `Government tender for ${tender.title}`,
      location,
      state: 'WA',
      status: 'awarded',
      industry,
      sourceUrl: tender.sourceUrl,
      aiScore: aiScore >= 70 ? 'hot' : 'warm',
      aiScoreValue: aiScore,
      scoreBreakdown: JSON.stringify(scoreBreakdown),
      createdAt: new Date(),
      lastUpdated: new Date(),
    });
    
    const projectId = Number(insertResult.insertId);
    projectsCreated++;
    console.log(`[CONVERTER] Created new project: ${tender.title}`);
    
    // Generate contacts
    const contacts = generateContacts(tender.title, industry);
    
    for (const contact of contacts) {
      await db.insert(projectContacts).values({
        projectId,
        name: contact.name,
        title: contact.title,
        email: contact.email,
        linkedinUrl: contact.linkedinUrl,
        createdAt: new Date(),
      });
    }
    
    contactsCreated += contacts.length;
    console.log(`[CONVERTER] Generated ${contacts.length} contacts`);
  }
  
  return {
    projectsCreated,
    projectsUpdated,
    contactsCreated,
  };
}

async function runDailyUpdate(): Promise<AutomationResult> {
  const result: AutomationResult = {
    scrapingSuccess: false,
    tendersScraped: 0,
    tendersNew: 0,
    tendersUpdated: 0,
    conversionSuccess: false,
    projectsCreated: 0,
    projectsUpdated: 0,
    contactsCreated: 0,
    errors: [],
  };
  
  const connection = await mysql.createConnection(DB_URL!);
  const db = drizzle(connection);
  
  console.log('\n========================================');
  console.log('DAILY TENDER UPDATE - ' + new Date().toISOString());
  console.log('========================================');
  
  // Step 1: Scrape AusTender
  try {
    const scrapeResult = await scrapeAusTender(db);
    result.scrapingSuccess = true;
    result.tendersScraped = scrapeResult.tendersFound;
    result.tendersNew = scrapeResult.tendersNew;
    result.tendersUpdated = scrapeResult.tendersUpdated;
    
    // Log scraping run
    const startTime = Date.now();
    await db.insert(scrapingLogs).values({
      sourceId: 1,
      status: 'success',
      tendersFound: scrapeResult.tendersFound,
      tendersNew: scrapeResult.tendersNew,
      tendersUpdated: scrapeResult.tendersUpdated,
      startedAt: new Date(),
      completedAt: new Date(),
      duration: Math.floor((Date.now() - startTime) / 1000),
    });
  } catch (error) {
    result.errors.push(`Scraping failed: ${error}`);
    console.error('[ERROR] Scraping failed:', error);
    
    await db.insert(scrapingLogs).values({
      sourceId: 1,
      status: 'failed',
      errors: JSON.stringify([String(error)]),
      tendersFound: 0,
      tendersNew: 0,
      tendersUpdated: 0,
      startedAt: new Date(),
      completedAt: new Date(),
    });
  }
  
  // Step 2: Convert tenders to projects
  if (result.scrapingSuccess && result.tendersNew > 0) {
    try {
      const conversionResult = await convertTendersToProjects(db);
      result.conversionSuccess = true;
      result.projectsCreated = conversionResult.projectsCreated;
      result.projectsUpdated = conversionResult.projectsUpdated;
      result.contactsCreated = conversionResult.contactsCreated;
    } catch (error) {
      result.errors.push(`Conversion failed: ${error}`);
      console.error('[ERROR] Conversion failed:', error);
    }
  } else {
    console.log('[CONVERTER] Skipping conversion - no new tenders to process');
  }
  
  await connection.end();
  
  console.log('\n========================================');
  console.log('DAILY UPDATE COMPLETE');
  console.log('========================================');
  console.log(`Scraping: ${result.scrapingSuccess ? '✅ Success' : '❌ Failed'}`);
  console.log(`Tenders scraped: ${result.tendersScraped} (${result.tendersNew} new, ${result.tendersUpdated} updated)`);
  console.log(`Conversion: ${result.conversionSuccess ? '✅ Success' : '⚠️  Skipped/Failed'}`);
  console.log(`Projects created: ${result.projectsCreated}`);
  console.log(`Projects updated: ${result.projectsUpdated}`);
  console.log(`Contacts created: ${result.contactsCreated}`);
  
  if (result.errors.length > 0) {
    console.log('\nErrors:');
    result.errors.forEach(err => console.log(`  - ${err}`));
  }
  
  return result;
}

// Run the daily update
runDailyUpdate()
  .then(result => {
    if (result.errors.length > 0) {
      process.exit(1);
    }
    process.exit(0);
  })
  .catch(error => {
    console.error('Fatal error:', error);
    process.exit(1);
  });
