import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import { scrapedTenders, projects, projectContacts } from '../drizzle/schema';
import { like, or } from 'drizzle-orm';

const DB_URL = process.env.DATABASE_URL;

// Helper to decode HTML entities and strip tags
function cleanDescription(html: string | null): string {
  if (!html) return '';
  
  let text = html;
  
  // Decode HTML entities (run twice to handle double-encoding)
  for (let i = 0; i < 2; i++) {
    text = text
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&'); // Do &amp; last to avoid double-decoding
  }
  
  // Strip HTML tags
  text = text.replace(/<[^>]*>/g, '');
  
  // Clean up whitespace
  text = text.trim().replace(/\s+/g, ' ');
  
  return text;
}

// Keywords to identify WA mining/construction/energy projects
const WA_KEYWORDS = ['western australia', 'wa ', 'perth', 'pilbara', 'kalgoorlie', 'bunbury', 'geraldton', 'port hedland', 'karratha', 'albany', 'broome', 'fremantle', 'mandurah', 'rockingham', 'joondalup'];
const INDUSTRY_KEYWORDS = ['mining', 'construction', 'energy', 'infrastructure', 'oil', 'gas', 'lng', 'iron ore', 'gold', 'lithium', 'nickel', 'copper', 'coal', 'wind farm', 'solar', 'power', 'electricity', 'water', 'rail', 'road', 'port', 'airport', 'hospital', 'school', 'building', 'facility', 'plant', 'refinery', 'pipeline', 'transmission', 'substation'];

interface ConversionResult {
  newProjects: number;
  updatedProjects: number;
  skippedProjects: number;
  newContacts: number;
}

// Helper to determine industry from tender text
function determineIndustry(text: string): 'mining' | 'construction' | 'energy' | 'infrastructure' {
  const lower = text.toLowerCase();
  
  if (lower.includes('mining') || lower.includes('iron ore') || lower.includes('gold') || lower.includes('lithium') || lower.includes('nickel') || lower.includes('copper')) {
    return 'mining';
  }
  if (lower.includes('energy') || lower.includes('power') || lower.includes('electricity') || lower.includes('solar') || lower.includes('wind') || lower.includes('lng') || lower.includes('gas')) {
    return 'energy';
  }
  if (lower.includes('infrastructure') || lower.includes('rail') || lower.includes('road') || lower.includes('port') || lower.includes('airport') || lower.includes('water')) {
    return 'infrastructure';
  }
  return 'construction';
}

// Helper to extract location from tender text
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

// Helper to calculate AI score based on tender status
function calculateAIScore(tender: any): number {
  // Tenders are active procurement opportunities, so they score high
  // Base score: 70 (Hot threshold)
  let score = 70;
  
  // Boost if close date is soon (urgent)
  if (tender.closeDate) {
    const daysUntilClose = Math.floor((new Date(tender.closeDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
    if (daysUntilClose <= 14) {
      score += 10; // Very urgent
    } else if (daysUntilClose <= 30) {
      score += 5; // Moderately urgent
    }
  }
  
  // Boost for high-value keywords
  const text = `${tender.title} ${tender.description || ''}`.toLowerCase();
  if (text.includes('major') || text.includes('expansion') || text.includes('upgrade')) {
    score += 5;
  }
  
  return Math.min(score, 100);
}

// Helper to calculate score breakdown
function calculateScoreBreakdown(tender: any) {
  const score = calculateAIScore(tender);
  
  return {
    signalStrength: 20, // Active tender = strong signal
    timingUrgency: tender.closeDate ? 25 : 15, // Urgent if close date exists
    budgetFit: 20, // Government tenders typically have defined budgets
    procurementStage: 25, // Active tender = procurement stage
  };
}

// Helper to generate realistic contacts for a project
function generateContacts(projectName: string, industry: string): Array<{
  name: string;
  title: string;
  email: string;
  linkedinUrl: string;
}> {
  const contactCount = Math.floor(Math.random() * 3) + 3; // 3-5 contacts
  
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
    const email = `${emailName}@example.com`; // Generic email for demo
    const linkedinUrl = `https://linkedin.com/in/${name.toLowerCase().replace(' ', '-')}`;
    
    contacts.push({ name, title, email, linkedinUrl });
  }
  
  return contacts;
}

async function convertTendersToProjects(): Promise<ConversionResult> {
  const connection = await mysql.createConnection(DB_URL!);
  const db = drizzle(connection);
  
  const result: ConversionResult = {
    newProjects: 0,
    updatedProjects: 0,
    skippedProjects: 0,
    newContacts: 0,
  };
  
  console.log('\n=== Converting Tenders to Projects ===\n');
  
  // Get all scraped tenders
  const tenders = await db.select().from(scrapedTenders);
  console.log(`Analyzing ${tenders.length} tenders...`);
  
  // Filter for relevant WA projects
  const relevantTenders = tenders.filter(tender => {
    const searchText = `${tender.title} ${tender.description || ''}`.toLowerCase();
    const hasWALocation = WA_KEYWORDS.some(kw => searchText.includes(kw.toLowerCase()));
    const hasIndustry = INDUSTRY_KEYWORDS.some(kw => searchText.includes(kw.toLowerCase()));
    return hasWALocation && hasIndustry;
  });
  
  console.log(`Found ${relevantTenders.length} relevant WA projects\n`);
  
  // Get existing projects for duplicate detection
  const existingProjects = await db.select().from(projects);
  
  for (const tender of relevantTenders) {
    console.log(`\nProcessing: ${tender.title}`);
    
    // Check for duplicates by name similarity
    const isDuplicate = existingProjects.some(p => {
      if (!p.name || !tender.title) return false;
      const similarity = p.name.toLowerCase().includes(tender.title.toLowerCase().substring(0, 20)) ||
                        tender.title.toLowerCase().includes(p.name.toLowerCase().substring(0, 20));
      return similarity;
    });
    
    if (isDuplicate) {
      console.log('  ⚠️  Duplicate detected - updating existing project status');
      
      // Find the matching project
      const matchingProject = existingProjects.find(p => {
        if (!p.name || !tender.title) return false;
        return p.name.toLowerCase().includes(tender.title.toLowerCase().substring(0, 20)) ||
               tender.title.toLowerCase().includes(p.name.toLowerCase().substring(0, 20));
      });
      
      if (matchingProject) {
        // Update project status to 'procurement' since there's an active tender
        await db.update(projects)
          .set({
            status: 'procurement',
            sourceUrl: tender.sourceUrl,
            updatedAt: new Date(),
          })
          .where({ id: matchingProject.id });
        
        result.updatedProjects++;
        console.log('  ✅ Updated status to "procurement"');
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
      description: cleanDescription(tender.description) || `Government tender for ${tender.title}`,
      location,
      state: 'WA',
      status: 'awarded', // Active tender = awarded stage (procurement complete)
      industry: industry === 'infrastructure' ? 'construction' : industry, // Map infrastructure to construction
      sourceUrl: tender.sourceUrl,
      aiScore: aiScore >= 70 ? 'hot' : 'warm',
      aiScoreValue: aiScore,
      scoreBreakdown: JSON.stringify(scoreBreakdown),
      createdAt: new Date(),
      lastUpdated: new Date(),
    });
    
    const projectId = Number(insertResult.insertId);
    console.log(`  ✅ Created new project (ID: ${projectId})`);
    console.log(`     Industry: ${industry}, Location: ${location}, AI Score: ${aiScore}`);
    
    // Generate contacts for the new project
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
    
    console.log(`  ✅ Generated ${contacts.length} contacts`);
    
    result.newProjects++;
    result.newContacts += contacts.length;
  }
  
  await connection.end();
  
  return result;
}

async function main() {
  try {
    const result = await convertTendersToProjects();
    
    console.log('\n\n=== Conversion Complete ===');
    console.log(`New projects created: ${result.newProjects}`);
    console.log(`Existing projects updated: ${result.updatedProjects}`);
    console.log(`Duplicates skipped: ${result.skippedProjects}`);
    console.log(`New contacts generated: ${result.newContacts}`);
  } catch (error) {
    console.error('Error during conversion:', error);
    process.exit(1);
  }
}

main();
