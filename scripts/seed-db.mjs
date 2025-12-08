import mysql from 'mysql2/promise';
import bcrypt from 'bcryptjs';

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error('DATABASE_URL environment variable is not set');
  process.exit(1);
}

async function seed() {
  console.log('[SEED] Connecting to database...');
  
  const connection = await mysql.createConnection(DATABASE_URL);

  console.log('[SEED] Clearing existing test data...');
  
  // Clear tables in correct order
  await connection.execute('DELETE FROM projects');
  await connection.execute('DELETE FROM subscriptions');
  await connection.execute('DELETE FROM users WHERE email LIKE "%test%"');

  console.log('[SEED] Creating test users...');
  
  // Create test users
  const hashedPassword = await bcrypt.hash('password123', 10);
  
  const [starterUserResult] = await connection.execute(
    'INSERT INTO users (email, password, name, loginMethod, role) VALUES (?, ?, ?, ?, ?)',
    ['starter@test.com', hashedPassword, 'Starter User', 'email', 'user']
  );
  
  const [proUserResult] = await connection.execute(
    'INSERT INTO users (email, password, name, loginMethod, role) VALUES (?, ?, ?, ?, ?)',
    ['pro@test.com', hashedPassword, 'Pro User', 'email', 'user']
  );

  const starterUserId = starterUserResult.insertId;
  const proUserId = proUserResult.insertId;

  console.log(`[SEED] Created users: Starter (ID: ${starterUserId}), Pro (ID: ${proUserId})`);

  console.log('[SEED] Creating subscriptions...');
  
  // Create subscriptions
  await connection.execute(
    'INSERT INTO subscriptions (userId, tier, status, projectLimit) VALUES (?, ?, ?, ?)',
    [starterUserId, 'starter', 'active', 5]
  );
  
  await connection.execute(
    'INSERT INTO subscriptions (userId, tier, status, projectLimit) VALUES (?, ?, ?, ?)',
    [proUserId, 'pro', 'active', 50]
  );

  console.log('[SEED] Creating sample projects...');
  
  // Sample WA mining and construction projects
  const sampleProjects = [
    {
      title: 'Pilbara Iron Ore Expansion',
      description: 'Major expansion of iron ore mining operations in the Pilbara region. Includes new processing facilities and infrastructure upgrades.',
      industry: 'mining',
      location: 'Port Hedland',
      state: 'WA',
      status: 'construction',
      estimatedValue: 850000000,
      contractor: 'Rio Tinto',
      contactName: 'Sarah Mitchell',
      contactEmail: 'sarah.mitchell@riotinto.com',
      contactPhone: '+61 8 9327 9000',
      aiScore: 'hot',
      aiScoreValue: 85,
      scoreBreakdown: JSON.stringify({ signal: 23, timing: 24, budget: 20, procurement: 18 }),
      sourceUrl: 'https://www.riotinto.com/news/releases/2024-pilbara-expansion',
    },
    {
      title: 'Kalgoorlie Gold Mine Development',
      description: 'New underground gold mining operation with modern extraction technology and environmental management systems.',
      industry: 'mining',
      location: 'Kalgoorlie',
      state: 'WA',
      status: 'approved',
      estimatedValue: 420000000,
      contractor: 'Northern Star Resources',
      contactName: 'James Chen',
      contactEmail: 'j.chen@nsrltd.com',
      contactPhone: '+61 8 6188 2100',
      aiScore: 'warm',
      aiScoreValue: 62,
      scoreBreakdown: JSON.stringify({ signal: 14, timing: 18, budget: 16, procurement: 14 }),
      sourceUrl: 'https://www.asx.com.au/asxpdf/20241015/pdf/46dkl8qzm2vjqx.pdf',
    },
    {
      title: 'Perth Stadium Precinct Upgrade',
      description: 'Major infrastructure and commercial development around Perth Stadium, including retail and hospitality facilities.',
      industry: 'construction',
      location: 'Burswood',
      state: 'WA',
      status: 'construction',
      estimatedValue: 320000000,
      contractor: 'Multiplex',
      contactName: 'David Wong',
      contactEmail: 'david.wong@multiplex.global',
      contactPhone: '+61 8 9215 0000',
      aiScore: 'hot',
      aiScoreValue: 78,
      scoreBreakdown: JSON.stringify({ signal: 20, timing: 22, budget: 18, procurement: 18 }),
      sourceUrl: 'https://www.businessnews.com.au/article/perth-stadium-precinct-development',
    },
    {
      title: 'Fremantle Port Expansion',
      description: 'Expansion of container terminal facilities and logistics infrastructure to increase port capacity.',
      industry: 'construction',
      location: 'Fremantle',
      state: 'WA',
      status: 'planning',
      estimatedValue: 560000000,
      contractor: 'Fremantle Ports',
      contactName: 'Lisa Thompson',
      contactEmail: 'l.thompson@fremantleports.com.au',
      contactPhone: '+61 8 9430 3555',
      aiScore: 'warm',
      aiScoreValue: 58,
      scoreBreakdown: JSON.stringify({ signal: 12, timing: 16, budget: 15, procurement: 15 }),
      sourceUrl: 'https://www.fremantleports.com.au/news/expansion-announcement',
    },
    {
      title: 'Woodside LNG Processing Facility',
      description: 'New liquefied natural gas processing and export facility with state-of-the-art environmental controls.',
      industry: 'energy',
      location: 'Karratha',
      state: 'WA',
      status: 'construction',
      estimatedValue: 1200000000,
      contractor: 'Woodside Energy',
      contactName: 'Michael Roberts',
      contactEmail: 'm.roberts@woodside.com.au',
      contactPhone: '+61 8 9348 4000',
      aiScore: 'hot',
      aiScoreValue: 92,
      scoreBreakdown: JSON.stringify({ signal: 25, timing: 25, budget: 22, procurement: 20 }),
      sourceUrl: 'https://www.woodside.com/news/2024-lng-facility-update',
    },
    {
      title: 'Collie Coal Mine Rehabilitation',
      description: 'Environmental rehabilitation and mine closure project with renewable energy integration.',
      industry: 'mining',
      location: 'Collie',
      state: 'WA',
      status: 'planning',
      estimatedValue: 180000000,
      contractor: 'Griffin Coal',
      contactName: 'Emma Davis',
      contactEmail: 'e.davis@griffincoal.com.au',
      contactPhone: '+61 8 9734 4444',
      aiScore: 'warm',
      aiScoreValue: 54,
      scoreBreakdown: JSON.stringify({ signal: 10, timing: 14, budget: 12, procurement: 18 }),
      sourceUrl: 'https://www.wa.gov.au/dmirs/collie-mine-closure-plan',
    },
    {
      title: 'Geraldton Wind Farm',
      description: 'Large-scale wind energy generation project with 50+ turbines and grid connection infrastructure.',
      industry: 'energy',
      location: 'Geraldton',
      state: 'WA',
      status: 'approved',
      estimatedValue: 380000000,
      contractor: 'Bright Energy Investments',
      contactName: 'Tom Anderson',
      contactEmail: 't.anderson@brightenergy.com.au',
      contactPhone: '+61 8 9956 6000',
      aiScore: 'hot',
      aiScoreValue: 74,
      scoreBreakdown: JSON.stringify({ signal: 19, timing: 20, budget: 17, procurement: 18 }),
      sourceUrl: 'https://www.afr.com/companies/energy/geraldton-wind-farm-approved',
    },
    {
      title: 'Bunbury Waterfront Development',
      description: 'Mixed-use commercial and residential development with marina facilities and public spaces.',
      industry: 'construction',
      location: 'Bunbury',
      state: 'WA',
      status: 'construction',
      estimatedValue: 290000000,
      contractor: 'Cedar Woods',
      contactName: 'Rachel Green',
      contactEmail: 'r.green@cedarwoods.com.au',
      contactPhone: '+61 8 9480 1500',
      aiScore: 'hot',
      aiScoreValue: 81,
      scoreBreakdown: JSON.stringify({ signal: 21, timing: 23, budget: 18, procurement: 19 }),
      sourceUrl: 'https://www.cedarwoods.com.au/projects/bunbury-waterfront',
    },
  ];

  for (const project of sampleProjects) {
    await connection.execute(
      `INSERT INTO projects (
        title, description, industry, location, state, status, estimatedValue,
        contractor, contactName, contactEmail, contactPhone, aiScore, aiScoreValue, scoreBreakdown, sourceUrl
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
        project.contactName,
        project.contactEmail,
        project.contactPhone,
        project.aiScore,
        project.aiScoreValue,
        project.scoreBreakdown,
        project.sourceUrl,
      ]
    );
  }

  console.log(`[SEED] Created ${sampleProjects.length} sample projects`);

  await connection.end();

  console.log('[SEED] ✓ Database seeded successfully!');
  console.log('\n[SEED] Test accounts:');
  console.log('  Starter tier: starter@test.com / password123 (5 projects limit)');
  console.log('  Pro tier: pro@test.com / password123 (50 projects limit)');
}

seed().catch((error) => {
  console.error('[SEED] Error:', error);
  process.exit(1);
});
