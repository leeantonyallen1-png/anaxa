import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";
import { getDb } from "./db";
import { subscriptions, users } from "../drizzle/schema";
import { eq } from "drizzle-orm";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAuthContext(userId: number, email: string): { ctx: TrpcContext } {
  const user: AuthenticatedUser = {
    id: userId,
    openId: `test-${userId}`,
    email,
    name: "Test User",
    loginMethod: "email",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  const ctx: TrpcContext = {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };

  return { ctx };
}

describe("Three-Tier Subscription System", () => {
  it("should have starter user with 10 lead limit", async () => {
    const db = await getDb();
    if (!db) throw new Error('Database not available');

    // Find starter test user
    const [starterUser] = await db.select().from(users).where(eq(users.email, 'starter@test.com'));
    expect(starterUser).toBeDefined();

    const { ctx } = createAuthContext(starterUser.id, starterUser.email!);
    const caller = appRouter.createCaller(ctx);

    const subscription = await caller.subscription.getCurrent();
    
    expect(subscription).toBeDefined();
    expect(subscription?.tier).toBe('starter');
    expect(subscription?.projectLimit).toBe(10);
    expect(subscription?.status).toBe('active');
  });

  it("should have pro user with 50 lead limit", async () => {
    const db = await getDb();
    if (!db) throw new Error('Database not available');

    // Find pro test user
    const [proUser] = await db.select().from(users).where(eq(users.email, 'pro@test.com'));
    expect(proUser).toBeDefined();

    const { ctx } = createAuthContext(proUser.id, proUser.email!);
    const caller = appRouter.createCaller(ctx);

    const subscription = await caller.subscription.getCurrent();
    
    expect(subscription).toBeDefined();
    expect(subscription?.tier).toBe('pro');
    expect(subscription?.projectLimit).toBe(50);
    expect(subscription?.status).toBe('active');
  });

  it("should have professional user with 200 lead limit", async () => {
    const db = await getDb();
    if (!db) throw new Error('Database not available');

    // Find professional test user
    const [professionalUser] = await db.select().from(users).where(eq(users.email, 'professional@test.com'));
    expect(professionalUser).toBeDefined();

    const { ctx } = createAuthContext(professionalUser.id, professionalUser.email!);
    const caller = appRouter.createCaller(ctx);

    const subscription = await caller.subscription.getCurrent();
    
    expect(subscription).toBeDefined();
    expect(subscription?.tier).toBe('professional');
    expect(subscription?.projectLimit).toBe(200);
    expect(subscription?.status).toBe('active');
  });

  it("should enforce lead view limits correctly", async () => {
    const db = await getDb();
    if (!db) throw new Error('Database not available');

    // Test with starter user
    const [starterUser] = await db.select().from(users).where(eq(users.email, 'starter@test.com'));
    const { ctx } = createAuthContext(starterUser.id, starterUser.email!);
    const caller = appRouter.createCaller(ctx);

    const subscription = await caller.subscription.getCurrent();
    
    // Verify starter can't exceed 10 views
    expect(subscription?.projectLimit).toBe(10);
    expect(subscription?.leadViewsThisMonth).toBeLessThanOrEqual(10);
  });

  it("should have all three tiers in database schema", async () => {
    const db = await getDb();
    if (!db) throw new Error('Database not available');

    // Verify all three tiers exist
    const allSubscriptions = await db.select().from(subscriptions);
    
    const tiers = allSubscriptions.map(s => s.tier);
    expect(tiers).toContain('starter');
    expect(tiers).toContain('pro');
    expect(tiers).toContain('professional');
  });
});
