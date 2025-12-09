import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import { projects } from '../drizzle/schema';
import { like, or } from 'drizzle-orm';

// Helper to decode HTML entities and strip tags
function cleanDescription(html: string | null): string {
  if (!html) return '';
  
  // Decode HTML entities
  let text = html
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ');
  
  // Strip HTML tags
  text = text.replace(/<[^>]*>/g, '');
  
  // Clean up whitespace
  text = text.trim().replace(/\s+/g, ' ');
  
  return text;
}

async function fixDescriptions() {
  const connection = await mysql.createConnection(process.env.DATABASE_URL!);
  const db = drizzle(connection);

  console.log('\n=== Fixing Project Descriptions ===\n');

  // Find projects with HTML entities in descriptions
  const allProjects = await db.select().from(projects).where(
    or(
      like(projects.description, '%&lt;%'),
      like(projects.description, '%&gt;%'),
      like(projects.description, '%&amp;%')
    )
  );

  console.log(`Found ${allProjects.length} projects with HTML entities\n`);

  for (const project of allProjects) {
    const oldDescription = project.description;
    const newDescription = cleanDescription(oldDescription);

    if (oldDescription !== newDescription) {
      await db.update(projects)
        .set({ description: newDescription })
        .where({ id: project.id });

      console.log(`✅ Fixed: ${project.name || project.title}`);
      console.log(`   Before: ${oldDescription?.substring(0, 80)}...`);
      console.log(`   After:  ${newDescription.substring(0, 80)}...\n`);
    }
  }

  await connection.end();
  console.log('=== Fix Complete ===\n');
}

fixDescriptions();
