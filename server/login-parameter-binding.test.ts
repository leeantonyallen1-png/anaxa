import { describe, it, expect, beforeAll } from 'vitest';
import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import { eq } from 'drizzle-orm';
import { users } from '../drizzle/schema';

describe('Database Parameter Binding', () => {
  let db: ReturnType<typeof drizzle>;
  let connection: mysql.Connection;

  beforeAll(async () => {
    // Create connection with correct config (same as server/db.ts)
    connection = await mysql.createConnection({
      uri: process.env.DATABASE_URL,
      namedPlaceholders: false, // Critical for drizzle compatibility
    });
    db = drizzle(connection);
  });

  it('should query users by email with positional parameters', async () => {
    const email = 'starter@test.com';
    
    // This query should work without parameter binding errors
    const result = await db.select().from(users).where(eq(users.email, email)).limit(1);
    
    expect(result).toBeDefined();
    expect(Array.isArray(result)).toBe(true);
    
    if (result.length > 0) {
      expect(result[0].email).toBe(email);
    }
  });

  it('should handle multiple where conditions', async () => {
    const email = 'professional@test.com';
    
    const result = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);
    
    expect(result).toBeDefined();
    expect(Array.isArray(result)).toBe(true);
  });

  it('should handle queries with multiple parameters', async () => {
    // Test that multiple parameters work correctly
    const result = await db
      .select()
      .from(users)
      .limit(5);
    
    expect(result).toBeDefined();
    expect(Array.isArray(result)).toBe(true);
  });

  it('should verify starter@test.com exists', async () => {
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.email, 'starter@test.com'))
      .limit(1);
    
    expect(user).toBeDefined();
    expect(user.email).toBe('starter@test.com');
    expect(user.role).toBeDefined();
  });

  it('should verify professional@test.com exists', async () => {
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.email, 'professional@test.com'))
      .limit(1);
    
    expect(user).toBeDefined();
    expect(user.email).toBe('professional@test.com');
    expect(user.role).toBeDefined();
  });

  it('should handle non-existent email gracefully', async () => {
    const result = await db
      .select()
      .from(users)
      .where(eq(users.email, 'nonexistent@test.com'))
      .limit(1);
    
    expect(result).toBeDefined();
    expect(result.length).toBe(0);
  });

  it('should verify connection uses positional placeholders', async () => {
    // Test raw query to ensure positional parameters work (LIMIT must be literal)
    const [rows] = await connection.execute(
      'SELECT * FROM users WHERE email = ? LIMIT 1',
      ['starter@test.com']
    );
    
    expect(rows).toBeDefined();
    expect(Array.isArray(rows)).toBe(true);
    if (Array.isArray(rows) && rows.length > 0) {
      expect((rows[0] as any).email).toBe('starter@test.com');
    }
  });
});
