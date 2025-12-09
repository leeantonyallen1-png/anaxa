import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './drizzle/schema.ts';

const connectionString = process.env.DATABASE_URL;
const client = postgres(connectionString);
const db = drizzle(client, { schema });

const projects = await db.select({
  id: schema.projects.id,
  title: schema.projects.title,
  sourceUrl: schema.projects.sourceUrl
})
.from(schema.projects)
.limit(10);

console.log('Projects with sourceUrl:');
projects.forEach(p => {
  console.log(`${p.id}. ${p.title}`);
  console.log(`   URL: ${p.sourceUrl || 'NULL'}\n`);
});

await client.end();
