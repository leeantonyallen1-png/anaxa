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

describe("Two-Tier Subscription System", () => {
  it("should have starter user with 10 lead limit", async () => {
    const db = await getDb();
    if (!db) throw new Error('Database not available');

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

  it("should have professional user with 200 lead limit", async () => {
    const db = await getDb();
    if (!db) throw new Error('Database not available');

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

  it("should NOT have any pro tier users", async () => {
    const db = await getDb();
    if (!db) throw new Error('Database not available');

    // Verify no pro tier exists
    const allSubscriptions = await db.select().from(subscriptions);
    const proSubscriptions = allSubscriptions.filter(s => s.tier === 'pro');
    
    expect(proSubscriptions.length).toBe(0);
  });

  it("should only have starter and professional tiers", async () => {
    const db = await getDb();
    if (!db) throw new Error('Database not available');

    const allSubscriptions = await db.select().from(subscriptions);
    const tiers = [...new Set(allSubscriptions.map(s => s.tier))];
    
    // Should only contain 'starter' and 'professional' (and possibly 'custom')
    expect(tiers).not.toContain('pro');
    expect(tiers).toContain('starter');
    expect(tiers).toContain('professional');
  });
});
