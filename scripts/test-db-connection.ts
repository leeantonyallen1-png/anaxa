import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import { users } from '../drizzle/schema';

async function testConnection() {
  try {
    console.log('DATABASE_URL exists:', !!process.env.DATABASE_URL);
    
    const connection = await mysql.createConnection(process.env.DATABASE_URL!);
    console.log('✅ Connection successful');
    
    const [rows] = await connection.query('SELECT 1 as test');
    console.log('✅ Query successful:', rows);
    
    const [tables] = await connection.query('SHOW TABLES');
    console.log('✅ Tables found:', tables);
    
    // Test users table specifically
    const db = drizzle(connection);
    const testUsers = await db.select().from(users).limit(5);
    console.log(`✅ Users table accessible, found ${testUsers.length} users`);
    
    if (testUsers.length > 0) {
      console.log('Sample user:', {
        id: testUsers[0].id,
        email: testUsers[0].email,
        name: testUsers[0].name,
      });
    }
    
    await connection.end();
    console.log('\n✅ All database tests passed');
  } catch (error) {
    console.error('❌ Database error:', error);
    process.exit(1);
  }
}

testConnection();
