import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { getDb } from "./db";
import { users, subscriptions, projects } from "../drizzle/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  user: router({
    getCurrentUser: publicProcedure.query(({ ctx }) => {
      return ctx.user || null;
    }),

    login: publicProcedure
      .input(
        z.object({
          email: z.string().email(),
          password: z.string().min(6),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const { email, password } = input;

        const db = await getDb();
        if (!db) {
          throw new Error('Database not available');
        }

        // Find user by email
        const [user] = await db.select().from(users).where(eq(users.email, email)).limit(1);

        if (!user) {
          throw new Error('Invalid email or password');
        }

        // Verify password
        if (!user.password) {
          throw new Error('Invalid email or password');
        }
        const isValidPassword = await bcrypt.compare(password, user.password);

        if (!isValidPassword) {
          throw new Error('Invalid email or password');
        }

        // Set session cookie
        const cookieOptions = getSessionCookieOptions(ctx.req);
        ctx.res.cookie(COOKIE_NAME, JSON.stringify({ userId: user.id, email: user.email }), cookieOptions);

        return {
          user: {
            id: user.id,
            email: user.email,
            name: user.name,
            createdAt: user.createdAt,
          },
        };
      }),

    signup: publicProcedure
      .input(
        z.object({
          email: z.string().email(),
          password: z.string().min(6),
          name: z.string().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const { email, password, name } = input;

        const db = await getDb();
        if (!db) {
          throw new Error('Database not available');
        }

        // Check if user already exists
        const [existingUser] = await db.select().from(users).where(eq(users.email, email)).limit(1);

        if (existingUser) {
          throw new Error('An account with this email already exists');
        }

        // Hash password with bcrypt
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const result = await db
          .insert(users)
          .values({
            email,
            password: hashedPassword,
            name: name || null,
            loginMethod: 'email',
          });

        // Get the newly created user
        const [newUser] = await db.select().from(users).where(eq(users.email, email)).limit(1);

        if (!newUser) {
          throw new Error('Failed to create user');
        }

        // Set session cookie
        const cookieOptions = getSessionCookieOptions(ctx.req);
        ctx.res.cookie(COOKIE_NAME, JSON.stringify({ userId: newUser.id, email: newUser.email }), cookieOptions);

        return {
          user: {
            id: newUser.id,
            email: newUser.email,
            name: newUser.name,
            createdAt: newUser.createdAt,
          },
        };
      }),

    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      };
    }),
  }),

  subscription: router({
    // Get current user's subscription
    getCurrent: publicProcedure.query(async ({ ctx }) => {
      if (!ctx.user) {
        return null;
      }

      const db = await getDb();
      if (!db) {
        throw new Error('Database not available');
      }

      const [subscription] = await db
        .select()
        .from(subscriptions)
        .where(eq(subscriptions.userId, ctx.user.id))
        .limit(1);

      return subscription || null;
    }),
  }),

  projects: router({
    // List projects with pagination and filtering
    list: publicProcedure
      .input(
        z.object({
          limit: z.number().min(1).max(100).default(10),
          offset: z.number().min(0).default(0),
          industry: z.enum(["mining", "construction", "energy"]).optional(),
          state: z.string().optional(),
          status: z.enum(["planning", "approved", "construction", "operational"]).optional(),
        })
      )
      .query(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) {
          throw new Error('Database not available');
        }

        // Check user subscription to enforce limits
        let projectLimit = 5; // Default for Starter tier
        if (ctx.user) {
          const [subscription] = await db
            .select()
            .from(subscriptions)
            .where(eq(subscriptions.userId, ctx.user.id))
            .limit(1);

          if (subscription) {
            projectLimit = subscription.projectLimit;
          }
        }

        // Build query with filters
        let query = db.select().from(projects);

        // Apply filters if provided
        // Note: Drizzle doesn't have a clean way to conditionally add where clauses,
        // so we'll fetch all and filter in memory for now
        const allProjects = await query;

        let filteredProjects = allProjects;

        if (input.industry) {
          filteredProjects = filteredProjects.filter(p => p.industry === input.industry);
        }
        if (input.state) {
          filteredProjects = filteredProjects.filter(p => p.state === input.state);
        }
        if (input.status) {
          filteredProjects = filteredProjects.filter(p => p.status === input.status);
        }

        // Apply subscription limit
        const limitedProjects = filteredProjects.slice(0, projectLimit);

        // Apply pagination
        const paginatedProjects = limitedProjects.slice(input.offset, input.offset + input.limit);

        return {
          projects: paginatedProjects,
          total: limitedProjects.length,
          limit: projectLimit,
          hasMore: limitedProjects.length > input.offset + input.limit,
        };
      }),

    // Get single project by ID
    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) {
          throw new Error('Database not available');
        }

        const [project] = await db
          .select()
          .from(projects)
          .where(eq(projects.id, input.id))
          .limit(1);

        if (!project) {
          throw new Error('Project not found');
        }

        return project;
      }),
  }),
});

export type AppRouter = typeof appRouter;
