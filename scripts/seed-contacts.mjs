import mysql from 'mysql2/promise';

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error('DATABASE_URL environment variable is not set');
  process.exit(1);
}

// Realistic contact titles by industry
const contactTitles = {
  mining: [
    'Project Manager',
    'Procurement Manager',
    'Mining Operations Manager',
    'Engineering Manager',
    'HSE Manager',
  ],
  construction: [
    'Project Director',
    'Procurement Lead',
    'Construction Manager',
    'Design Manager',
    'Commercial Manager',
  ],
  energy: [
    'Project Manager',
    'Procurement Manager',
    'Operations Manager',
    'Engineering Lead',
    'Commercial Director',
  ],
};

// Generate realistic Australian names
const firstNames = ['Sarah', 'Michael', 'James', 'Emma', 'David', 'Lisa', 'Andrew', 'Rachel', 'Tom', 'Jennifer', 'Mark', 'Angela', 'Simon', 'Rebecca', 'Daniel', 'Helen', 'Robert', 'Patricia'];
const lastNames = ['Mitchell', 'Chen', 'Wong', 'Thompson', 'Roberts', 'Davis', 'Anderson', 'Green', 'Johnson', 'Lee', 'Kumar', 'Martinez', 'Blake', 'Foster', 'Taylor', 'Murphy', 'Williams', 'Brown'];

function generateName() {
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
  return `${firstName} ${lastName}`;
}

function generateEmail(name, company) {
  const firstName = name.split(' ')[0].toLowerCase();
  const lastName = name.split(' ')[1].toLowerCase();
  const domain = company.toLowerCase().replace(/\s+/g, '').replace(/[^a-z0-9]/g, '') + '.com.au';
  return `${firstName}.${lastName}@${domain}`;
}

function generateLinkedInUrl(name) {
  const formattedName = name.toLowerCase().replace(/\s+/g, '-');
  return `https://www.linkedin.com/in/${formattedName}-${Math.floor(Math.random() * 9999)}`;
}

async function seed() {
  console.log('[SEED-CONTACTS] Connecting to database...');
  
  const connection = await mysql.createConnection(DATABASE_URL);

  console.log('[SEED-CONTACTS] Clearing existing contacts...');
  await connection.execute('DELETE FROM projectContacts');

  console.log('[SEED-CONTACTS] Fetching projects...');
  const [projects] = await connection.execute('SELECT id, contractor, industry FROM projects');

  console.log(`[SEED-CONTACTS] Generating contacts for ${projects.length} projects...`);
  
  let totalContacts = 0;
  
  for (const project of projects) {
    const numContacts = 3 + Math.floor(Math.random() * 3); // 3-5 contacts per project
    const titles = contactTitles[project.industry] || contactTitles.construction;
    const usedNames = new Set();
    
    for (let i = 0; i < numContacts; i++) {
      let name;
      do {
        name = generateName();
      } while (usedNames.has(name));
      usedNames.add(name);
      
      const title = titles[i % titles.length];
      const email = generateEmail(name, project.contractor || 'company');
      const linkedinUrl = generateLinkedInUrl(name);
      
      await connection.execute(
        'INSERT INTO projectContacts (projectId, name, title, email, linkedinUrl) VALUES (?, ?, ?, ?, ?)',
        [project.id, name, title, email, linkedinUrl]
      );
      
      totalContacts++;
    }
  }

  console.log(`[SEED-CONTACTS] ✓ Created ${totalContacts} contacts for ${projects.length} projects`);
  console.log(`[SEED-CONTACTS] Average ${(totalContacts / projects.length).toFixed(1)} contacts per project`);
  
  await connection.end();
}

seed().catch((error) => {
  console.error('[SEED-CONTACTS] Error:', error);
  process.exit(1);
});
