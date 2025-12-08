import { describe, expect, it, beforeAll } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";
import { getDb } from "./db";
import { users, subscriptions, projects } from "../drizzle/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAuthContext(userId: number, email: string): TrpcContext {
  const user: AuthenticatedUser = {
    id: userId,
    openId: null,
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
      cookie: () => {},
      clearCookie: () => {},
    } as TrpcContext["res"],
  };

  return ctx;
}

function createUnauthenticatedContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      cookie: () => {},
      clearCookie: () => {},
    } as TrpcContext["res"],
  };
}

describe("Backend API Tests", () => {
  let testUserId: number;
  let testUserEmail: string;

  beforeAll(async () => {
    const db = await getDb();
    if (!db) {
      throw new Error("Database not available");
    }

    // Create a test user with subscription
    testUserEmail = `test-${Date.now()}@example.com`;
    const hashedPassword = await bcrypt.hash("testpass123", 10);

    const [userResult] = await db
      .insert(users)
      .values({
        email: testUserEmail,
        password: hashedPassword,
        name: "Test User",
        loginMethod: "email",
      });

    testUserId = Number(userResult.insertId);

    // Create subscription for test user
    await db.insert(subscriptions).values({
      userId: testUserId,
      tier: "starter",
      status: "active",
      projectLimit: 5,
    });

    // Create a test project
    await db.insert(projects).values({
      title: "Test Mining Project",
      description: "A test mining project for unit testing",
      industry: "mining",
      location: "Perth",
      state: "WA",
      status: "planning",
      estimatedValue: 1000000,
      contractor: "Test Contractor",
      contactName: "John Doe",
      contactEmail: "john@test.com",
      contactPhone: "+61 8 1234 5678",
    });
  });

  describe("subscription.getCurrent", () => {
    it("returns subscription for authenticated user", async () => {
      const ctx = createAuthContext(testUserId, testUserEmail);
      const caller = appRouter.createCaller(ctx);

      const subscription = await caller.subscription.getCurrent();

      expect(subscription).toBeTruthy();
      expect(subscription?.userId).toBe(testUserId);
      expect(subscription?.tier).toBe("starter");
      expect(subscription?.status).toBe("active");
      expect(subscription?.projectLimit).toBe(5);
    });

    it("returns null for unauthenticated user", async () => {
      const ctx = createUnauthenticatedContext();
      const caller = appRouter.createCaller(ctx);

      const subscription = await caller.subscription.getCurrent();

      expect(subscription).toBeNull();
    });
  });

  describe("projects.list", () => {
    it("returns projects with starter tier limit", async () => {
      const ctx = createAuthContext(testUserId, testUserEmail);
      const caller = appRouter.createCaller(ctx);

      const result = await caller.projects.list({
        limit: 10,
        offset: 0,
      });

      expect(result).toBeTruthy();
      expect(result.limit).toBe(5); // Starter tier limit
      expect(result.projects.length).toBeLessThanOrEqual(5);
      expect(result.projects.length).toBeGreaterThan(0); // At least our test project
    });

    it("returns projects for unauthenticated users with default limit", async () => {
      const ctx = createUnauthenticatedContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.projects.list({
        limit: 10,
        offset: 0,
      });

      expect(result).toBeTruthy();
      expect(result.limit).toBe(5); // Default starter tier limit
      expect(result.projects.length).toBeLessThanOrEqual(5);
    });

    it("filters projects by industry", async () => {
      const ctx = createAuthContext(testUserId, testUserEmail);
      const caller = appRouter.createCaller(ctx);

      const result = await caller.projects.list({
        limit: 10,
        offset: 0,
        industry: "mining",
      });

      expect(result).toBeTruthy();
      result.projects.forEach((project) => {
        expect(project.industry).toBe("mining");
      });
    });

    it("filters projects by state", async () => {
      const ctx = createAuthContext(testUserId, testUserEmail);
      const caller = appRouter.createCaller(ctx);

      const result = await caller.projects.list({
        limit: 10,
        offset: 0,
        state: "WA",
      });

      expect(result).toBeTruthy();
      result.projects.forEach((project) => {
        expect(project.state).toBe("WA");
      });
    });
  });

  describe("projects.getById", () => {
    it("returns project by ID", async () => {
      const ctx = createAuthContext(testUserId, testUserEmail);
      const caller = appRouter.createCaller(ctx);

      // First get a project ID
      const listResult = await caller.projects.list({
        limit: 1,
        offset: 0,
      });

      expect(listResult.projects.length).toBeGreaterThan(0);
      const projectId = listResult.projects[0]!.id;

      // Now get that specific project
      const project = await caller.projects.getById({ id: projectId });

      expect(project).toBeTruthy();
      expect(project.id).toBe(projectId);
      expect(project.title).toBeTruthy();
      expect(project.industry).toBeTruthy();
    });

    it("throws error for non-existent project", async () => {
      const ctx = createAuthContext(testUserId, testUserEmail);
      const caller = appRouter.createCaller(ctx);

      await expect(
        caller.projects.getById({ id: 999999999 })
      ).rejects.toThrow("Project not found");
    });
  });
});
