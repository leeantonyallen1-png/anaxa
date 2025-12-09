import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import { users } from '../drizzle/schema';
import { eq } from 'drizzle-orm';
import bcrypt from 'bcryptjs';

async function testLogin() {
  const connection = await mysql.createConnection(process.env.DATABASE_URL!);
  const db = drizzle(connection);
  
  console.log('\n=== Testing Login Functionality ===\n');
  
  // Test accounts to check
  const testAccounts = [
    { email: 'starter@test.com', password: 'password123' },
    { email: 'professional@test.com', password: 'password123' },
  ];
  
  for (const account of testAccounts) {
    console.log(`Testing ${account.email}...`);
    
    try {
      // Try to find user
      const [user] = await db.select().from(users).where(eq(users.email, account.email)).limit(1);
      
      if (!user) {
        console.log(`  ❌ User not found - needs to be created`);
        
        // Create test user
        const hashedPassword = await bcrypt.hash(account.password, 10);
        await db.insert(users).values({
          email: account.email,
          password: hashedPassword,
          name: account.email.split('@')[0],
          loginMethod: 'email',
        });
        
        console.log(`  ✅ Created test user`);
      } else {
        console.log(`  ✅ User exists (ID: ${user.id})`);
        
        // Verify password
        if (user.password) {
          const isValid = await bcrypt.compare(account.password, user.password);
          console.log(`  ${isValid ? '✅' : '❌'} Password verification: ${isValid ? 'valid' : 'invalid'}`);
        } else {
          console.log(`  ⚠️  No password set for user`);
        }
      }
    } catch (error) {
      console.log(`  ❌ Error:`, error);
    }
    
    console.log('');
  }
  
  await connection.end();
  console.log('=== Test Complete ===\n');
}

testLogin();
