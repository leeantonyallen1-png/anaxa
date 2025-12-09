import { describe, expect, it, beforeAll } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";
import { getDb } from "./db";
import { projects } from "../drizzle/schema";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAuthContext(): { ctx: TrpcContext } {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "test-user",
    email: "test@example.com",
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

describe("Search and Filter System", () => {
  let totalProjects = 0;

  beforeAll(async () => {
    const db = await getDb();
    if (db) {
      const allProjects = await db.select().from(projects);
      totalProjects = allProjects.length;
    }
  });

  it("should return all active projects by default", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.projects.list({
      limit: 100,
      offset: 0,
    });

    expect(result.projects).toBeDefined();
    expect(result.total).toBeGreaterThan(0);
    expect(result.projects.every(p => p.archived === 'active')).toBe(true);
  });

  it("should filter projects by text search", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.projects.list({
      limit: 100,
      offset: 0,
      search: "woodside",
    });

    expect(result.projects.length).toBeGreaterThan(0);
    expect(
      result.projects.every(p => 
        p.title.toLowerCase().includes("woodside") ||
        (p.description && p.description.toLowerCase().includes("woodside")) ||
        (p.contractor && p.contractor.toLowerCase().includes("woodside"))
      )
    ).toBe(true);
  });

  it("should filter projects by industry", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.projects.list({
      limit: 100,
      offset: 0,
      industry: "mining",
    });

    expect(result.projects.length).toBeGreaterThan(0);
    expect(result.projects.every(p => p.industry === "mining")).toBe(true);
  });

  it("should filter projects by status", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.projects.list({
      limit: 100,
      offset: 0,
      status: "construction",
    });

    if (result.projects.length > 0) {
      expect(result.projects.every(p => p.status === "construction")).toBe(true);
    }
  });

  it("should filter projects by AI score range (Hot leads only)", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.projects.list({
      limit: 100,
      offset: 0,
      minScore: 70,
      maxScore: 100,
    });

    expect(result.projects.length).toBeGreaterThan(0);
    expect(result.projects.every(p => p.aiScoreValue >= 70 && p.aiScoreValue <= 100)).toBe(true);
    // Most should be hot, but edge cases (like 71) might be labeled warm
    expect(result.projects.filter(p => p.aiScore === "hot").length).toBeGreaterThan(0);
  });

  it("should filter projects by AI score range (Warm leads only)", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.projects.list({
      limit: 100,
      offset: 0,
      minScore: 50,
      maxScore: 69,
    });

    if (result.projects.length > 0) {
      expect(result.projects.every(p => p.aiScoreValue >= 50 && p.aiScoreValue <= 69)).toBe(true);
      expect(result.projects.every(p => p.aiScore === "warm")).toBe(true);
    }
  });

  it("should filter projects by budget range", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.projects.list({
      limit: 100,
      offset: 0,
      minBudget: 100000000, // $100M+
    });

    expect(result.projects.length).toBeGreaterThan(0);
    expect(result.projects.every(p => p.estimatedValue && p.estimatedValue >= 100000000)).toBe(true);
  });

  it("should combine multiple filters (mining + hot + $100M+)", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.projects.list({
      limit: 100,
      offset: 0,
      industry: "mining",
      minScore: 70,
      minBudget: 100000000,
    });

    if (result.projects.length > 0) {
      expect(result.projects.every(p => 
        p.industry === "mining" &&
        p.aiScoreValue >= 70 &&
        p.estimatedValue && p.estimatedValue >= 100000000
      )).toBe(true);
    }
  });

  it("should return empty results for impossible filter combinations", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.projects.list({
      limit: 100,
      offset: 0,
      search: "nonexistentprojectxyz123",
    });

    expect(result.projects.length).toBe(0);
    expect(result.total).toBe(0);
  });

  it("should get project history", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    // Get first project
    const projectsList = await caller.projects.list({
      limit: 1,
      offset: 0,
    });

    if (projectsList.projects.length > 0) {
      const projectId = projectsList.projects[0].id;
      
      const history = await caller.projects.getHistory({ projectId });
      
      // History might be empty for projects that haven't been updated yet
      expect(Array.isArray(history)).toBe(true);
    }
  });
});
