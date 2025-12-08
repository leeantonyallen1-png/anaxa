import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { getDb } from "./db";
import { users, subscriptions, projects, emailTemplates } from "../drizzle/schema";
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

    // Track lead view and enforce 10 leads/month limit for Starter tier
    trackLeadView: publicProcedure
      .input(z.object({ projectId: z.number() }))
      .mutation(async ({ ctx }) => {
        if (!ctx.user) {
          throw new Error('Must be logged in to view leads');
        }

        const db = await getDb();
        if (!db) {
          throw new Error('Database not available');
        }

        // Get user subscription
        const [subscription] = await db
          .select()
          .from(subscriptions)
          .where(eq(subscriptions.userId, ctx.user.id))
          .limit(1);

        if (!subscription) {
          throw new Error('No active subscription found');
        }

        // Check if monthly reset is needed (30 days since last reset)
        const now = new Date();
        const daysSinceReset = Math.floor(
          (now.getTime() - subscription.lastLeadViewReset.getTime()) / (1000 * 60 * 60 * 24)
        );

        if (daysSinceReset >= 30) {
          // Reset counter
          await db
            .update(subscriptions)
            .set({
              leadViewsThisMonth: 1,
              lastLeadViewReset: now,
            })
            .where(eq(subscriptions.id, subscription.id));

          return {
            success: true,
            viewsRemaining: subscription.tier === 'starter' ? 9 : 49,
            limitReached: false,
          };
        }

        // Check limit for Starter tier (10 leads/month)
        const monthlyLimit = subscription.tier === 'starter' ? 10 : 50;
        
        if (subscription.leadViewsThisMonth >= monthlyLimit) {
          return {
            success: false,
            viewsRemaining: 0,
            limitReached: true,
            message: `You've reached your ${monthlyLimit} leads/month limit. Upgrade to view more.`,
          };
        }

        // Increment view counter
        const newCount = subscription.leadViewsThisMonth + 1;
        await db
          .update(subscriptions)
          .set({
            leadViewsThisMonth: newCount,
          })
          .where(eq(subscriptions.id, subscription.id));

        return {
          success: true,
          viewsRemaining: monthlyLimit - newCount,
          limitReached: false,
        };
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

  emailTemplates: router({
    // List all email templates
    list: publicProcedure.query(async () => {
      const db = await getDb();
      if (!db) {
        throw new Error('Database not available');
      }

      const templates = await db.select().from(emailTemplates);
      return templates;
    }),

    // Get template by ID
    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) {
          throw new Error('Database not available');
        }

        const [template] = await db
          .select()
          .from(emailTemplates)
          .where(eq(emailTemplates.id, input.id))
          .limit(1);

        if (!template) {
          throw new Error('Template not found');
        }

        return template;
      }),

    // Personalize template with project data
    personalize: publicProcedure
      .input(
        z.object({
          templateId: z.number(),
          projectId: z.number(),
          userData: z.object({
            yourName: z.string(),
            yourCompany: z.string(),
            yourTitle: z.string().optional(),
            yourEmail: z.string().optional(),
            yourPhone: z.string().optional(),
            yourService: z.string().optional(),
            yearsExperience: z.string().optional(),
            similarProject: z.string().optional(),
          }),
        })
      )
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) {
          throw new Error('Database not available');
        }

        // Get template
        const [template] = await db
          .select()
          .from(emailTemplates)
          .where(eq(emailTemplates.id, input.templateId))
          .limit(1);

        if (!template) {
          throw new Error('Template not found');
        }

        // Get project
        const [project] = await db
          .select()
          .from(projects)
          .where(eq(projects.id, input.projectId))
          .limit(1);

        if (!project) {
          throw new Error('Project not found');
        }

        // Format project value
        const formatValue = (value: number | null) => {
          if (!value) return 'TBD';
          return new Intl.NumberFormat('en-AU', {
            style: 'currency',
            currency: 'AUD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
          }).format(value);
        };

        // Replace placeholders in subject and body
        const replacements: Record<string, string> = {
          '{{PROJECT_NAME}}': project.title,
          '{{LOCATION}}': `${project.location}, ${project.state}`,
          '{{CONTRACTOR}}': project.contractor || 'the project team',
          '{{CONTACT_NAME}}': project.contactName || 'there',
          '{{PROJECT_VALUE}}': formatValue(project.estimatedValue),
          '{{PROJECT_PHASE}}': project.status,
          '{{YOUR_NAME}}': input.userData.yourName,
          '{{YOUR_COMPANY}}': input.userData.yourCompany,
          '{{YOUR_TITLE}}': input.userData.yourTitle || '',
          '{{YOUR_EMAIL}}': input.userData.yourEmail || '',
          '{{YOUR_PHONE}}': input.userData.yourPhone || '',
          '{{YOUR_SERVICE}}': input.userData.yourService || 'services',
          '{{YEARS_EXPERIENCE}}': input.userData.yearsExperience || '10',
          '{{SIMILAR_PROJECT}}': input.userData.similarProject || 'similar projects',
        };

        let personalizedSubject = template.subject;
        let personalizedBody = template.body;

        for (const [placeholder, value] of Object.entries(replacements)) {
          personalizedSubject = personalizedSubject.replace(new RegExp(placeholder, 'g'), value);
          personalizedBody = personalizedBody.replace(new RegExp(placeholder, 'g'), value);
        }

        return {
          subject: personalizedSubject,
          body: personalizedBody,
          template: template,
          project: project,
        };
      }),
  }),
});

export type AppRouter = typeof appRouter;
