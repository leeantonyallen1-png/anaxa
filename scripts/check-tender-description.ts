import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import { scrapedTenders } from '../drizzle/schema';
import { like } from 'drizzle-orm';

async function checkDescription() {
  const connection = await mysql.createConnection(process.env.DATABASE_URL!);
  const db = drizzle(connection);

  const tenders = await db.select().from(scrapedTenders).where(like(scrapedTenders.title, '%Campbell%')).limit(1);

  if (tenders.length > 0) {
    console.log('Title:', tenders[0].title);
    console.log('\nRaw Description:');
    console.log(tenders[0].description);
    console.log('\n---');
  } else {
    console.log('No Campbell tender found');
  }

  await connection.end();
}

checkDescription();
