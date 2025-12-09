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
    'INSERT INTO users (email, password, name, loginMethod, role, openId) VALUES (?, ?, ?, ?, ?, ?)',
    ['starter@test.com', hashedPassword, 'Starter User', 'email', 'user', 'local-starter']
  );
  
  const [proUserResult] = await connection.execute(
    'INSERT INTO users (email, password, name, loginMethod, role, openId) VALUES (?, ?, ?, ?, ?, ?)',
    ['pro@test.com', hashedPassword, 'Pro User', 'email', 'user', 'local-pro']
  );
  
  const [professionalUserResult] = await connection.execute(
    'INSERT INTO users (email, password, name, loginMethod, role, openId) VALUES (?, ?, ?, ?, ?, ?)',
    ['professional@test.com', hashedPassword, 'Professional User', 'email', 'user', 'local-professional']
  );

  const starterUserId = starterUserResult.insertId;
  const proUserId = proUserResult.insertId;
  const professionalUserId = professionalUserResult.insertId;

  console.log(`[SEED] Created users: Starter (ID: ${starterUserId}), Pro (ID: ${proUserId}), Professional (ID: ${professionalUserId})`);

  console.log('[SEED] Creating subscriptions...');
  
  // Create subscriptions with correct lead view limits
  await connection.execute(
    'INSERT INTO subscriptions (userId, tier, status, projectLimit) VALUES (?, ?, ?, ?)',
    [starterUserId, 'starter', 'active', 10]  // 10 leads/month
  );
  
  await connection.execute(
    'INSERT INTO subscriptions (userId, tier, status, projectLimit) VALUES (?, ?, ?, ?)',
    [proUserId, 'pro', 'active', 50]  // 50 leads/month
  );
  
  await connection.execute(
    'INSERT INTO subscriptions (userId, tier, status, projectLimit) VALUES (?, ?, ?, ?)',
    [professionalUserId, 'professional', 'active', 200]  // 200 leads/month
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
    {
      title: 'BHP South Flank Iron Ore Mine',
      description: 'Major iron ore mining project replacing Yandi mine. Includes processing plant, rail infrastructure, and accommodation village.',
      industry: 'mining',
      location: 'Newman',
      state: 'WA',
      status: 'construction',
      estimatedValue: 2100000000,
      contractor: 'BHP',
      contactName: 'Michael Roberts',
      contactEmail: 'm.roberts@bhp.com',
      contactPhone: '+61 8 9424 3333',
      aiScore: 'hot',
      aiScoreValue: 92,
      scoreBreakdown: JSON.stringify({ signal: 25, timing: 24, budget: 23, procurement: 20 }),
      sourceUrl: 'https://www.bhp.com/news/prospects/2024/south-flank-iron-ore',
    },
    {
      title: 'Fortescue Metals Eliwana Mine',
      description: 'New iron ore mine and rail project in the Pilbara, targeting 30Mtpa production capacity.',
      industry: 'mining',
      location: 'Tom Price',
      state: 'WA',
      status: 'construction',
      estimatedValue: 1400000000,
      contractor: 'Fortescue Metals Group',
      contactName: 'Lisa Thompson',
      contactEmail: 'l.thompson@fmgl.com.au',
      contactPhone: '+61 8 6218 8888',
      aiScore: 'hot',
      aiScoreValue: 88,
      scoreBreakdown: JSON.stringify({ signal: 24, timing: 23, budget: 21, procurement: 20 }),
      sourceUrl: 'https://www.fmgl.com.au/in-the-news/media-releases/eliwana-mine-update',
    },
    {
      title: 'Alcoa Wagerup Refinery Expansion',
      description: 'Alumina refinery capacity expansion and efficiency upgrades with new environmental controls.',
      industry: 'mining',
      location: 'Wagerup',
      state: 'WA',
      status: 'approved',
      estimatedValue: 680000000,
      contractor: 'Alcoa of Australia',
      contactName: 'David Kumar',
      contactEmail: 'd.kumar@alcoa.com.au',
      contactPhone: '+61 8 9367 5000',
      aiScore: 'warm',
      aiScoreValue: 67,
      scoreBreakdown: JSON.stringify({ signal: 16, timing: 19, budget: 17, procurement: 15 }),
      sourceUrl: 'https://www.alcoa.com/australia/en/news/releases/wagerup-expansion',
    },
    {
      title: 'Metronet Forrestfield Airport Link',
      description: 'New rail line connecting Perth Airport to the rail network with three new stations.',
      industry: 'construction',
      location: 'Forrestfield',
      state: 'WA',
      status: 'construction',
      estimatedValue: 1860000000,
      contractor: 'Salini Impregilo',
      contactName: 'Angela Martinez',
      contactEmail: 'a.martinez@salini-impregilo.com',
      contactPhone: '+61 8 6557 0200',
      aiScore: 'hot',
      aiScoreValue: 86,
      scoreBreakdown: JSON.stringify({ signal: 23, timing: 22, budget: 21, procurement: 20 }),
      sourceUrl: 'https://www.metronet.wa.gov.au/projects/forrestfield-airport-link',
    },
    {
      title: 'Chevron Wheatstone LNG Expansion',
      description: 'Additional LNG processing train and offshore gas field development.',
      industry: 'energy',
      location: 'Onslow',
      state: 'WA',
      status: 'planning',
      estimatedValue: 1800000000,
      contractor: 'Chevron Australia',
      contactName: 'Patricia Wong',
      contactEmail: 'p.wong@chevron.com',
      contactPhone: '+61 8 9216 4000',
      aiScore: 'warm',
      aiScoreValue: 71,
      scoreBreakdown: JSON.stringify({ signal: 17, timing: 20, budget: 18, procurement: 16 }),
      sourceUrl: 'https://australia.chevron.com/our-businesses/wheatstone',
    },
    {
      title: 'Perth Children\'s Hospital Expansion',
      description: 'New clinical services building with additional wards, operating theatres, and research facilities.',
      industry: 'construction',
      location: 'Nedlands',
      state: 'WA',
      status: 'approved',
      estimatedValue: 580000000,
      contractor: 'John Holland Group',
      contactName: 'Rebecca Foster',
      contactEmail: 'r.foster@jhg.com.au',
      contactPhone: '+61 8 9268 8888',
      aiScore: 'hot',
      aiScoreValue: 79,
      scoreBreakdown: JSON.stringify({ signal: 20, timing: 21, budget: 19, procurement: 19 }),
      sourceUrl: 'https://www.pch.health.wa.gov.au/Our-services/Expansion-Project',
    },
    {
      title: 'Roy Hill Iron Ore Mine Phase 2',
      description: 'Expansion to increase production capacity from 55Mtpa to 70Mtpa with new rail and port infrastructure.',
      industry: 'mining',
      location: 'Roy Hill',
      state: 'WA',
      status: 'planning',
      estimatedValue: 2100000000,
      contractor: 'Roy Hill Holdings',
      contactName: 'Andrew Chen',
      contactEmail: 'a.chen@royhill.com.au',
      contactPhone: '+61 8 6365 4600',
      aiScore: 'warm',
      aiScoreValue: 68,
      scoreBreakdown: JSON.stringify({ signal: 15, timing: 19, budget: 18, procurement: 16 }),
      sourceUrl: 'https://www.royhill.com.au/operations/expansion',
    },
    {
      title: 'Fremantle Harbour Deepening Project',
      description: 'Dredging and wharf upgrades to accommodate larger container vessels and increase port capacity.',
      industry: 'construction',
      location: 'Fremantle',
      state: 'WA',
      status: 'approved',
      estimatedValue: 420000000,
      contractor: 'Fremantle Ports',
      contactName: 'Simon Blake',
      contactEmail: 's.blake@fremantleports.com.au',
      contactPhone: '+61 8 9430 3555',
      aiScore: 'hot',
      aiScoreValue: 76,
      scoreBreakdown: JSON.stringify({ signal: 19, timing: 21, budget: 18, procurement: 18 }),
      sourceUrl: 'https://www.fremantleports.com.au/projects/harbour-deepening',
    },
    {
      title: 'Muja Power Station Decommissioning',
      description: 'Staged closure and decommissioning of coal-fired power station with site remediation.',
      industry: 'energy',
      location: 'Collie',
      state: 'WA',
      status: 'planning',
      estimatedValue: 340000000,
      contractor: 'Synergy',
      contactName: 'Helen Murphy',
      contactEmail: 'h.murphy@synergy.net.au',
      contactPhone: '+61 8 9254 4444',
      aiScore: 'warm',
      aiScoreValue: 59,
      scoreBreakdown: JSON.stringify({ signal: 13, timing: 17, budget: 15, procurement: 14 }),
      sourceUrl: 'https://www.synergy.net.au/About-us/Our-operations/Muja-Power-Station',
    },
    {
      title: 'Yara Pilbara Fertiliser Plant',
      description: 'New ammonia and technical ammonium nitrate production facility for mining explosives.',
      industry: 'construction',
      location: 'Karratha',
      state: 'WA',
      status: 'construction',
      estimatedValue: 950000000,
      contractor: 'Yara International',
      contactName: 'Mark Johnson',
      contactEmail: 'm.johnson@yara.com',
      contactPhone: '+61 8 9185 3400',
      aiScore: 'hot',
      aiScoreValue: 83,
      scoreBreakdown: JSON.stringify({ signal: 22, timing: 22, budget: 20, procurement: 19 }),
      sourceUrl: 'https://www.yara.com/corporate-releases/yara-pilbara-fertilizers-project/',
    },
    {
      title: 'Sandfire DeGrussa Copper Mine Extension',
      description: 'Underground mine life extension and new processing infrastructure for copper-gold ore.',
      industry: 'mining',
      location: 'Meekatharra',
      state: 'WA',
      status: 'approved',
      estimatedValue: 280000000,
      contractor: 'Sandfire Resources',
      contactName: 'Jennifer Lee',
      contactEmail: 'j.lee@sandfire.com.au',
      contactPhone: '+61 8 6430 3800',
      aiScore: 'warm',
      aiScoreValue: 64,
      scoreBreakdown: JSON.stringify({ signal: 15, timing: 18, budget: 16, procurement: 15 }),
      sourceUrl: 'https://www.sandfire.com.au/operations/degrussa-copper-mine/',
    },
    {
      title: 'Oakajee Port and Rail Project',
      description: 'New deepwater port and 570km rail line to support mid-west iron ore exports.',
      industry: 'construction',
      location: 'Geraldton',
      state: 'WA',
      status: 'planning',
      estimatedValue: 1900000000,
      contractor: 'Consortium TBC',
      contactName: 'Robert Taylor',
      contactEmail: 'r.taylor@oakajee.com.au',
      contactPhone: '+61 8 9956 2000',
      aiScore: 'warm',
      aiScoreValue: 56,
      scoreBreakdown: JSON.stringify({ signal: 12, timing: 16, budget: 14, procurement: 14 }),
      sourceUrl: 'https://www.wa.gov.au/organisation/department-of-jobs-tourism-science-and-innovation/oakajee-port-and-rail',
    },
    {
      title: 'Perth Airport Terminal 1 Redevelopment',
      description: 'Major terminal upgrade including new gates, retail areas, and baggage handling systems.',
      industry: 'construction',
      location: 'Perth Airport',
      state: 'WA',
      status: 'construction',
      estimatedValue: 720000000,
      contractor: 'Perth Airport',
      contactName: 'Catherine White',
      contactEmail: 'c.white@perthairport.com.au',
      contactPhone: '+61 8 9478 8888',
      aiScore: 'hot',
      aiScoreValue: 80,
      scoreBreakdown: JSON.stringify({ signal: 21, timing: 21, budget: 19, procurement: 19 }),
      sourceUrl: 'https://www.perthairport.com.au/About/Our-Business/Projects/Terminal-1-Redevelopment',
    },
    {
      title: 'Telfer Gold Mine Expansion',
      description: 'Open pit expansion and new underground operations to extend mine life by 10 years.',
      industry: 'mining',
      location: 'Telfer',
      state: 'WA',
      status: 'approved',
      estimatedValue: 520000000,
      contractor: 'Newcrest Mining',
      contactName: 'Paul Anderson',
      contactEmail: 'p.anderson@newcrest.com',
      contactPhone: '+61 3 9522 5333',
      aiScore: 'warm',
      aiScoreValue: 69,
      scoreBreakdown: JSON.stringify({ signal: 17, timing: 19, budget: 17, procurement: 16 }),
      sourceUrl: 'https://www.newcrest.com/operations/telfer',
    },
    {
      title: 'Cockburn Coast Urban Renewal',
      description: 'Large-scale residential and commercial development on former industrial land with public transport links.',
      industry: 'construction',
      location: 'Cockburn',
      state: 'WA',
      status: 'construction',
      estimatedValue: 1200000000,
      contractor: 'LandCorp',
      contactName: 'Michelle Brown',
      contactEmail: 'm.brown@landcorp.com.au',
      contactPhone: '+61 8 9482 7499',
      aiScore: 'hot',
      aiScoreValue: 77,
      scoreBreakdown: JSON.stringify({ signal: 20, timing: 20, budget: 19, procurement: 18 }),
      sourceUrl: 'https://www.cockburncoast.com.au/',
    },
    {
      title: 'Karara Magnetite Mine Expansion',
      description: 'Increase iron ore production capacity and upgrade processing facilities.',
      industry: 'mining',
      location: 'Karara',
      state: 'WA',
      status: 'planning',
      estimatedValue: 380000000,
      contractor: 'Ansteel',
      contactName: 'Wei Zhang',
      contactEmail: 'w.zhang@karara.com.au',
      contactPhone: '+61 8 9421 5000',
      aiScore: 'warm',
      aiScoreValue: 61,
      scoreBreakdown: JSON.stringify({ signal: 14, timing: 17, budget: 16, procurement: 14 }),
      sourceUrl: 'https://www.karara.com.au/operations',
    },
    {
      title: 'Kwinana Battery Energy Storage',
      description: 'Large-scale lithium-ion battery storage system to support grid stability and renewable energy.',
      industry: 'energy',
      location: 'Kwinana',
      state: 'WA',
      status: 'approved',
      estimatedValue: 210000000,
      contractor: 'Neoen Australia',
      contactName: 'Sophie Martin',
      contactEmail: 's.martin@neoen.com',
      contactPhone: '+61 2 9053 7300',
      aiScore: 'hot',
      aiScoreValue: 73,
      scoreBreakdown: JSON.stringify({ signal: 18, timing: 20, budget: 18, procurement: 17 }),
      sourceUrl: 'https://www.neoen.com/en/projects/kwinana-battery/',
    },
    {
      title: 'Esperance Port Expansion',
      description: 'New berth construction and storage facilities to handle increased grain and mineral exports.',
      industry: 'construction',
      location: 'Esperance',
      state: 'WA',
      status: 'planning',
      estimatedValue: 290000000,
      contractor: 'Southern Ports',
      contactName: 'Graham Wilson',
      contactEmail: 'g.wilson@southernports.com.au',
      contactPhone: '+61 8 9071 9555',
      aiScore: 'warm',
      aiScoreValue: 63,
      scoreBreakdown: JSON.stringify({ signal: 15, timing: 18, budget: 16, procurement: 14 }),
      sourceUrl: 'https://www.southernports.com.au/esperance/port-development',
    },
    {
      title: 'Gruyere Gold Mine Phase 2',
      description: 'Underground mining development to supplement open pit operations and extend mine life.',
      industry: 'mining',
      location: 'Yamarna',
      state: 'WA',
      status: 'approved',
      estimatedValue: 450000000,
      contractor: 'Gold Fields',
      contactName: 'Stuart Harris',
      contactEmail: 's.harris@goldfields.com',
      contactPhone: '+61 8 9425 4600',
      aiScore: 'hot',
      aiScoreValue: 75,
      scoreBreakdown: JSON.stringify({ signal: 19, timing: 20, budget: 18, procurement: 18 }),
      sourceUrl: 'https://www.goldfields.com/gruyere.php',
    },
    {
      title: 'Mandurah Estuary Bridge Duplication',
      description: 'Second bridge across Mandurah estuary to reduce traffic congestion and improve freight access.',
      industry: 'construction',
      location: 'Mandurah',
      state: 'WA',
      status: 'planning',
      estimatedValue: 180000000,
      contractor: 'Main Roads WA',
      contactName: 'Karen Phillips',
      contactEmail: 'k.phillips@mainroads.wa.gov.au',
      contactPhone: '+61 8 138 138',
      aiScore: 'warm',
      aiScoreValue: 58,
      scoreBreakdown: JSON.stringify({ signal: 13, timing: 16, budget: 15, procurement: 14 }),
      sourceUrl: 'https://www.mainroads.wa.gov.au/projects-initiatives/projects/mandurah-estuary-bridge/',
    },
    {
      title: 'Murrin Murrin Nickel Laterite Expansion',
      description: 'Increase nickel and cobalt production capacity with new processing lines.',
      industry: 'mining',
      location: 'Leonora',
      state: 'WA',
      status: 'construction',
      estimatedValue: 620000000,
      contractor: 'Glencore',
      contactName: 'Daniel Cooper',
      contactEmail: 'd.cooper@glencore.com.au',
      contactPhone: '+61 8 9037 6000',
      aiScore: 'hot',
      aiScoreValue: 82,
      scoreBreakdown: JSON.stringify({ signal: 22, timing: 21, budget: 20, procurement: 19 }),
      sourceUrl: 'https://www.glencore.com.au/en/who-we-are/metals-and-minerals/murrin-murrin',
    },
  ];

  for (const project of sampleProjects) {
    const [projectResult] = await connection.execute(
      `INSERT INTO projects (
        title, description, industry, location, state, status, estimatedValue,
        contractor, aiScore, aiScoreValue, scoreBreakdown, sourceUrl
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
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
      ]
    );
    
    // Insert contact for this project
    const projectId = projectResult.insertId;
    await connection.execute(
      `INSERT INTO projectContacts (projectId, name, title, email, linkedinUrl) VALUES (?, ?, ?, ?, ?)`,
      [
        projectId,
        project.contactName,
        'Project Manager',  // Default title
        project.contactEmail,
        null  // No LinkedIn URL in seed data
      ]
    );
  }

  console.log(`[SEED] Created ${sampleProjects.length} sample projects`);

  await connection.end();

  console.log('[SEED] ✓ Database seeded successfully!');
  console.log('\n[SEED] Test accounts:');
  console.log('  Starter tier: starter@test.com / password123 (10 leads/month)');
  console.log('  Pro tier: pro@test.com / password123 (50 leads/month)');
  console.log('  Professional tier: professional@test.com / password123 (200 leads/month)');
}

seed().catch((error) => {
  console.error('[SEED] Error:', error);
  process.exit(1);
});
