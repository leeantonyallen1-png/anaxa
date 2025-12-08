import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAuthContext(userId: number): { ctx: TrpcContext } {
  const user: AuthenticatedUser = {
    id: userId,
    openId: `test-user-${userId}`,
    email: `user${userId}@test.com`,
    name: `Test User ${userId}`,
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

describe('Starter Tier Contact Reveal Tracking', () => {
  it('tracks contact reveal and decrements remaining reveals', async () => {
    const { ctx } = createAuthContext(2130001); // Starter user from seed
    const caller = appRouter.createCaller(ctx);

    // Get initial subscription state
    const initialSub = await caller.subscription.getCurrent();
    expect(initialSub).toBeDefined();
    expect(initialSub?.tier).toBe("starter");
    const initialViews = initialSub?.leadViewsThisMonth || 0;

    // Track a lead view
    const result = await caller.subscription.trackLeadView({ projectId: 1 });

    expect(result.success).toBe(true);
    expect(result.limitReached).toBe(false);
    expect(result.viewsRemaining).toBe(10 - initialViews - 1);

    // Verify subscription was updated
    const updatedSub = await caller.subscription.getCurrent();
    expect(updatedSub?.leadViewsThisMonth).toBe(initialViews + 1);
  });

  it('enforces 10 contacts/month limit for Starter tier', async () => {
    const { ctx } = createAuthContext(2130001); // Starter user
    const caller = appRouter.createCaller(ctx);

    // Get initial state
    const initialSub = await caller.subscription.getCurrent();
    const initialViews = initialSub?.leadViewsThisMonth || 0;

    // If already at limit, verify limit is enforced
    if (initialViews >= 10) {
      const result = await caller.subscription.trackLeadView({ projectId: 999 });
      expect(result.success).toBe(false);
      expect(result.limitReached).toBe(true);
      expect(result.message).toContain("10 contacts/month");
      return;
    }

    // Otherwise, track remaining views and verify limit
    const remainingViews = 10 - initialViews;
    
    // Track up to the limit
    for (let i = 0; i < remainingViews; i++) {
      const result = await caller.subscription.trackLeadView({ projectId: 100 + i });
      expect(result.success).toBe(true);
      expect(result.limitReached).toBe(false);
    }

    // Now should hit limit
    const limitResult = await caller.subscription.trackLeadView({ projectId: 999 });
    expect(limitResult.success).toBe(false);
    expect(limitResult.limitReached).toBe(true);
    expect(limitResult.message).toContain("10 contacts/month");

    // Verify final state
    const finalSub = await caller.subscription.getCurrent();
    expect(finalSub?.leadViewsThisMonth).toBe(10);
  }, 10000);

  it('allows Pro tier users to reveal 50 contacts/month', async () => {
    const { ctx } = createAuthContext(2130002); // Pro user from seed
    const caller = appRouter.createCaller(ctx);

    const initialSub = await caller.subscription.getCurrent();
    expect(initialSub?.tier).toBe("pro");

    // Track a lead view
    const result = await caller.subscription.trackLeadView({ projectId: 1 });

    expect(result.success).toBe(true);
    expect(result.limitReached).toBe(false);
    // Pro tier should have 50 limit
    expect(result.viewsRemaining).toBeLessThanOrEqual(50);
  });

  it('requires authentication to track contact reveals', async () => {
    const ctx: TrpcContext = {
      user: null,
      req: {
        protocol: "https",
        headers: {},
      } as TrpcContext["req"],
      res: {
        clearCookie: () => {},
      } as TrpcContext["res"],
    };

    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.subscription.trackLeadView({ projectId: 1 })
    ).rejects.toThrow("Must be logged in");
  });
});

describe("AI Scoring", () => {
  it("returns projects with AI scores", async () => {
    const { ctx } = createAuthContext(2130001);
    const caller = appRouter.createCaller(ctx);

    const result = await caller.projects.list({
      limit: 10,
      offset: 0,
    });

    expect(result.projects.length).toBeGreaterThan(0);
    
    // All projects should have AI scores
    result.projects.forEach((project) => {
      expect(project.aiScore).toBeDefined();
      expect(['hot', 'warm']).toContain(project.aiScore);
    });
  });

  it("includes hot and warm projects in results", async () => {
    const { ctx } = createAuthContext(2130001);
    const caller = appRouter.createCaller(ctx);

    const result = await caller.projects.list({
      limit: 10,
      offset: 0,
    });

    const hotProjects = result.projects.filter(p => p.aiScore === 'hot');
    const warmProjects = result.projects.filter(p => p.aiScore === 'warm');

    // Should have both hot and warm projects in seed data
    expect(hotProjects.length).toBeGreaterThan(0);
    expect(warmProjects.length).toBeGreaterThan(0);
  });

  it("includes source URLs for verification", async () => {
    const { ctx } = createAuthContext(2130001);
    const caller = appRouter.createCaller(ctx);

    const result = await caller.projects.list({
      limit: 10,
      offset: 0,
    });

    // All projects should have source URLs
    result.projects.forEach((project) => {
      expect(project.sourceUrl).toBeDefined();
      expect(project.sourceUrl).toMatch(/^https?:\/\//);
    });
  });
});

describe("Monthly Reset", () => {
  it("resets lead counter after 30 days", async () => {
    const { ctx } = createAuthContext(2130001);
    const caller = appRouter.createCaller(ctx);

    // Get current subscription
    const sub = await caller.subscription.getCurrent();
    expect(sub).toBeDefined();

    // Manually set lastLeadViewReset to 31 days ago
    const { getDb } = await import("./db");
    const { subscriptions } = await import("../drizzle/schema");
    const { eq } = await import("drizzle-orm");
    
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    const thirtyOneDaysAgo = new Date();
    thirtyOneDaysAgo.setDate(thirtyOneDaysAgo.getDate() - 31);

    await db
      .update(subscriptions)
      .set({
        leadViewsThisMonth: 5,
        lastLeadViewReset: thirtyOneDaysAgo,
      })
      .where(eq(subscriptions.id, sub!.id));

    // Track a lead view - should reset counter
    const result = await caller.subscription.trackLeadView({ projectId: 1 });

    expect(result.success).toBe(true);
    expect(result.viewsRemaining).toBe(9); // Reset to 1, so 9 remaining

    // Verify counter was reset
    const updatedSub = await caller.subscription.getCurrent();
    expect(updatedSub?.leadViewsThisMonth).toBe(1);
  });
});
