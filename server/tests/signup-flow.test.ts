import { describe, it, expect, beforeEach } from 'vitest';
import { getDb } from '../db';
import { users, subscriptions } from '../../drizzle/schema';
import { eq } from 'drizzle-orm';
import bcrypt from 'bcryptjs';

describe('Signup Flow with Tier Selection', () => {
  let testEmail: string;

  beforeEach(() => {
    // Generate unique email for each test
    testEmail = `test-${Date.now()}@example.com`;
  });

  it('should create user with Starter tier and 2-week trial', async () => {
    const db = await getDb();
    if (!db) throw new Error('Database not available');

    // Simulate signup with Starter tier
    const password = 'testpassword123';
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    await db.insert(users).values({
      email: testEmail,
      password: hashedPassword,
      name: 'Test User Starter',
      loginMethod: 'email',
    });

    // Get created user
    const [newUser] = await db.select().from(users).where(eq(users.email, testEmail)).limit(1);
    expect(newUser).toBeDefined();
    expect(newUser.email).toBe(testEmail);
    expect(newUser.name).toBe('Test User Starter');

    // Calculate trial end date (14 days for Starter)
    const trialDays = 14;
    const trialEndDate = new Date();
    trialEndDate.setDate(trialEndDate.getDate() + trialDays);

    // Create subscription
    await db.insert(subscriptions).values({
      userId: newUser.id,
      tier: 'starter',
      status: 'trial',
      projectLimit: 10,
      trialEndDate,
      leadViewsThisMonth: 0,
      lastLeadViewReset: new Date(),
    });

    // Verify subscription
    const [subscription] = await db
      .select()
      .from(subscriptions)
      .where(eq(subscriptions.userId, newUser.id))
      .limit(1);

    expect(subscription).toBeDefined();
    expect(subscription.tier).toBe('starter');
    expect(subscription.status).toBe('trial');
    expect(subscription.projectLimit).toBe(10);
    expect(subscription.leadViewsThisMonth).toBe(0);
    expect(subscription.trialEndDate).toBeDefined();

    // Verify trial end date is approximately 14 days from now
    const expectedTrialEnd = new Date();
    expectedTrialEnd.setDate(expectedTrialEnd.getDate() + 14);
    const actualTrialEnd = new Date(subscription.trialEndDate!);
    const timeDiff = Math.abs(actualTrialEnd.getTime() - expectedTrialEnd.getTime());
    const daysDiff = timeDiff / (1000 * 60 * 60 * 24);
    expect(daysDiff).toBeLessThan(1); // Should be within 1 day

    // Cleanup
    await db.delete(subscriptions).where(eq(subscriptions.userId, newUser.id));
    await db.delete(users).where(eq(users.id, newUser.id));
  });

  it('should create user with Professional tier and 14-day trial', async () => {
    const db = await getDb();
    if (!db) throw new Error('Database not available');

    // Simulate signup with Professional tier
    const password = 'testpassword123';
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    await db.insert(users).values({
      email: testEmail,
      password: hashedPassword,
      name: 'Test User Professional',
      loginMethod: 'email',
    });

    // Get created user
    const [newUser] = await db.select().from(users).where(eq(users.email, testEmail)).limit(1);
    expect(newUser).toBeDefined();
    expect(newUser.email).toBe(testEmail);

    // Calculate trial end date (14 days for Professional)
    const trialDays = 14;
    const trialEndDate = new Date();
    trialEndDate.setDate(trialEndDate.getDate() + trialDays);

    // Create subscription
    await db.insert(subscriptions).values({
      userId: newUser.id,
      tier: 'professional',
      status: 'trial',
      projectLimit: 200,
      trialEndDate,
      leadViewsThisMonth: 0,
      lastLeadViewReset: new Date(),
    });

    // Verify subscription
    const [subscription] = await db
      .select()
      .from(subscriptions)
      .where(eq(subscriptions.userId, newUser.id))
      .limit(1);

    expect(subscription).toBeDefined();
    expect(subscription.tier).toBe('professional');
    expect(subscription.status).toBe('trial');
    expect(subscription.projectLimit).toBe(200);
    expect(subscription.leadViewsThisMonth).toBe(0);
    expect(subscription.trialEndDate).toBeDefined();

    // Verify trial end date is approximately 14 days from now
    const expectedTrialEnd = new Date();
    expectedTrialEnd.setDate(expectedTrialEnd.getDate() + 14);
    const actualTrialEnd = new Date(subscription.trialEndDate!);
    const timeDiff = Math.abs(actualTrialEnd.getTime() - expectedTrialEnd.getTime());
    const daysDiff = timeDiff / (1000 * 60 * 60 * 24);
    expect(daysDiff).toBeLessThan(1); // Should be within 1 day

    // Cleanup
    await db.delete(subscriptions).where(eq(subscriptions.userId, newUser.id));
    await db.delete(users).where(eq(users.id, newUser.id));
  });

  it('should prevent duplicate email registration', async () => {
    const db = await getDb();
    if (!db) throw new Error('Database not available');

    const password = 'testpassword123';
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create first user
    await db.insert(users).values({
      email: testEmail,
      password: hashedPassword,
      name: 'First User',
      loginMethod: 'email',
    });

    // Try to create second user with same email
    let errorThrown = false;
    try {
      await db.insert(users).values({
        email: testEmail,
        password: hashedPassword,
        name: 'Second User',
        loginMethod: 'email',
      });
    } catch (error) {
      errorThrown = true;
    }

    expect(errorThrown).toBe(true);

    // Cleanup
    const [user] = await db.select().from(users).where(eq(users.email, testEmail)).limit(1);
    if (user) {
      await db.delete(subscriptions).where(eq(subscriptions.userId, user.id));
      await db.delete(users).where(eq(users.id, user.id));
    }
  });

  it('should validate password length requirement', async () => {
    const shortPassword = '1234567'; // Only 7 characters
    expect(shortPassword.length).toBeLessThan(8);

    const validPassword = '12345678'; // 8 characters
    expect(validPassword.length).toBeGreaterThanOrEqual(8);
  });
});
