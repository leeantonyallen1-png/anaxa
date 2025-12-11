import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { getDb } from "./db";
import { users, subscriptions, projects, emailTemplates } from "../drizzle/schema";
import { eq, desc } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { demoRouter } from "./routers/demo";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  demo: demoRouter,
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

        // Create JWT session token
        const { sdk } = await import('./_core/sdk');
        const sessionToken = await sdk.createSessionToken(user.openId || `local-${user.id}`, { name: user.name || user.email || '' });
        
        // Set session cookie
        const cookieOptions = getSessionCookieOptions(ctx.req);
        ctx.res.cookie(COOKIE_NAME, sessionToken, cookieOptions);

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
          password: z.string().min(8),
          name: z.string().min(1),
          tier: z.enum(['starter', 'professional']),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const { email, password, name, tier } = input;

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
            name,
            loginMethod: 'email',
          });

        // Get the newly created user
        const [newUser] = await db.select().from(users).where(eq(users.email, email)).limit(1);

        if (!newUser) {
          throw new Error('Failed to create user');
        }

        // Calculate trial end date based on tier
        const trialDays = tier === 'starter' ? 14 : 14; // 2 weeks for both tiers
        const trialEndDate = new Date();
        trialEndDate.setDate(trialEndDate.getDate() + trialDays);

        // Set project limit based on tier
        const projectLimit = tier === 'starter' ? 10 : 200;

        // Create subscription with trial period
        await db.insert(subscriptions).values({
          userId: newUser.id,
          tier,
          status: 'trial',
          projectLimit,
          trialEndDate,
          leadViewsThisMonth: 0,
          lastLeadViewReset: new Date(),
        });

        // Create JWT session token
        const { sdk } = await import('./_core/sdk');
        const sessionToken = await sdk.createSessionToken(newUser.openId || `local-${newUser.id}`, { name: newUser.name || newUser.email || '' });
        
        // Set session cookie
        const cookieOptions = getSessionCookieOptions(ctx.req);
        ctx.res.cookie(COOKIE_NAME, sessionToken, cookieOptions);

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
      console.log('[getCurrent] ctx.user:', ctx.user ? { id: ctx.user.id, email: ctx.user.email } : null);
      
      if (!ctx.user) {
        console.log('[getCurrent] No user in context, returning null');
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

      console.log('[getCurrent] Found subscription:', subscription ? { id: subscription.id, tier: subscription.tier, userId: subscription.userId } : null);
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
            message: `You've reached your ${monthlyLimit} contacts/month limit. Upgrade to Pro for more access.`,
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
          status: z.enum(["planning", "approved", "awarded", "construction", "operational"]).optional(),
          search: z.string().optional(), // Text search
          minScore: z.number().min(0).max(100).optional(), // AI score filter
          maxScore: z.number().min(0).max(100).optional(),
          minBudget: z.number().optional(), // Budget range filter
          maxBudget: z.number().optional(),
          archived: z.enum(["active", "archived", "all"]).default("active"), // Show archived projects
        })
      )
      .query(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) {
          throw new Error('Database not available');
        }

          // Build query with filters - NO PROJECT LIMIT
        // All users can browse all projects; only contact reveals are limited
        let query = db.select().from(projects);

        // Apply filters if provided
        const allProjects = await query;

        let filteredProjects = allProjects;
        
        // Archive filter
        if (input.archived === "active") {
          filteredProjects = filteredProjects.filter(p => p.archived === "active");
        } else if (input.archived === "archived") {
          filteredProjects = filteredProjects.filter(p => p.archived === "archived");
        }
        // "all" shows both active and archived
        
        // Industry filter
        if (input.industry) {
          filteredProjects = filteredProjects.filter(p => p.industry === input.industry);
        }
        
        // State filter
        if (input.state) {
          filteredProjects = filteredProjects.filter(p => p.state === input.state);
        }
        
        // Status filter
        if (input.status) {
          filteredProjects = filteredProjects.filter(p => p.status === input.status);
        }
        
        // Text search (title, description, contractor)
        if (input.search) {
          const searchLower = input.search.toLowerCase();
          filteredProjects = filteredProjects.filter(p => 
            p.title.toLowerCase().includes(searchLower) ||
            (p.description && p.description.toLowerCase().includes(searchLower)) ||
            (p.contractor && p.contractor.toLowerCase().includes(searchLower))
          );
        }
        
        // AI Score range filter
        if (input.minScore !== undefined) {
          filteredProjects = filteredProjects.filter(p => p.aiScoreValue >= input.minScore!);
        }
        if (input.maxScore !== undefined) {
          filteredProjects = filteredProjects.filter(p => p.aiScoreValue <= input.maxScore!);
        }
        
        // Budget range filter
        if (input.minBudget !== undefined) {
          filteredProjects = filteredProjects.filter(p => p.estimatedValue && p.estimatedValue >= input.minBudget!);
        }
        if (input.maxBudget !== undefined) {
          filteredProjects = filteredProjects.filter(p => p.estimatedValue && p.estimatedValue <= input.maxBudget!);
        }

        // Apply pagination only (no subscription-based project limit)
        const paginatedProjects = filteredProjects.slice(input.offset, input.offset + input.limit);

        // Fetch contacts for each project
        const { projectContacts } = await import('../drizzle/schema');
        const projectsWithContacts = await Promise.all(
          paginatedProjects.map(async (project) => {
            const contacts = await db
              .select()
              .from(projectContacts)
              .where(eq(projectContacts.projectId, project.id));
            return {
              ...project,
              contacts,
            };
          })
        );

        return {
          projects: projectsWithContacts,
          total: filteredProjects.length,
          hasMore: filteredProjects.length > input.offset + input.limit,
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

    // Get project history
    getHistory: publicProcedure
      .input(z.object({ projectId: z.number() }))
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) {
          throw new Error('Database not available');
        }

        const { projectHistory } = await import('../drizzle/schema');
        const history = await db
          .select()
          .from(projectHistory)
          .where(eq(projectHistory.projectId, input.projectId))
          .orderBy(desc(projectHistory.changedAt));

        return history;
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

        // Get first contact name for personalization
        const { projectContacts } = await import('../drizzle/schema');
        const contacts = await db
          .select()
          .from(projectContacts)
          .where(eq(projectContacts.projectId, project.id))
          .limit(1);
        const firstContactName = contacts[0]?.name || 'there';

        // Replace placeholders in subject and body
        const replacements: Record<string, string> = {
          '{{PROJECT_NAME}}': project.title,
          '{{LOCATION}}': `${project.location}, ${project.state}`,
          '{{CONTRACTOR}}': project.contractor || 'the project team',
          '{{CONTACT_NAME}}': firstContactName,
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
