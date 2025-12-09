import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. Optional for email/password auth. */
  openId: varchar("openId", { length: 64 }).unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }).unique(),
  /** Password hash for email/password authentication. Null for OAuth users. */
  password: varchar("password", { length: 255 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Subscription tiers and user subscriptions
 */
export const subscriptions = mysqlTable("subscriptions", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  tier: mysqlEnum("tier", ["starter", "professional", "business", "enterprise"]).notNull(),
  status: mysqlEnum("status", ["trial", "active", "cancelled", "expired"]).default("trial").notNull(),
  projectLimit: int("projectLimit").notNull(), // Number of projects user can access
  leadViewsThisMonth: int("leadViewsThisMonth").default(0).notNull(), // Track monthly lead views
  lastLeadViewReset: timestamp("lastLeadViewReset").defaultNow().notNull(), // Last time counter reset
  trialEndDate: timestamp("trialEndDate"), // End date for trial period
  startDate: timestamp("startDate").defaultNow().notNull(),
  endDate: timestamp("endDate"), // Null for active subscriptions
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Subscription = typeof subscriptions.$inferSelect;
export type InsertSubscription = typeof subscriptions.$inferInsert;

/**
 * Mining, construction, and energy projects
 */
export const projects = mysqlTable("projects", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  industry: mysqlEnum("industry", ["mining", "construction", "energy"]).notNull(),
  location: varchar("location", { length: 255 }).notNull(),
  state: varchar("state", { length: 50 }).notNull(), // WA, NSW, etc.
  status: mysqlEnum("status", ["planning", "approved", "awarded", "construction", "operational"]).notNull(),
  estimatedValue: int("estimatedValue"), // In AUD
  contractor: varchar("contractor", { length: 255 }),
  winningContractor: varchar("winningContractor", { length: 255 }), // Contractor who won the project
  contractorContact: varchar("contractorContact", { length: 255 }), // Contact person at winning contractor
  contractorEmail: varchar("contractorEmail", { length: 320 }), // Email for winning contractor
  awardDate: timestamp("awardDate"), // Date when contract was awarded
  aiScore: mysqlEnum("aiScore", ["hot", "warm"]).notNull(), // AI-generated lead score label
  aiScoreValue: int("aiScoreValue").notNull(), // Numerical score 0-100
  scoreBreakdown: text("scoreBreakdown"), // JSON: {signal, timing, budget, procurement}
  sourceUrl: varchar("sourceUrl", { length: 500 }), // Original source link for verification
  startDate: timestamp("startDate"),
  completionDate: timestamp("completionDate"),
  lastUpdated: timestamp("lastUpdated").defaultNow().onUpdateNow().notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  archived: mysqlEnum("archived", ["active", "archived"]).default("active").notNull(), // Archive completed projects
});

export type Project = typeof projects.$inferSelect;
export type InsertProject = typeof projects.$inferInsert;

/**
 * Email templates for project outreach
 */
export const emailTemplates = mysqlTable("emailTemplates", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  category: mysqlEnum("category", ["introduction", "follow_up", "proposal", "general"]).notNull(),
  subject: varchar("subject", { length: 500 }).notNull(),
  body: text("body").notNull(),
  description: text("description"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type EmailTemplate = typeof emailTemplates.$inferSelect;
export type InsertEmailTemplate = typeof emailTemplates.$inferInsert;

/**
 * Project contacts - multiple contacts per project
 */
export const projectContacts = mysqlTable("projectContacts", {
  id: int("id").autoincrement().primaryKey(),
  projectId: int("projectId").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  title: varchar("title", { length: 255 }).notNull(), // e.g., "Project Manager", "Procurement Lead"
  email: varchar("email", { length: 320 }).notNull(),
  linkedinUrl: varchar("linkedinUrl", { length: 500 }), // LinkedIn profile URL
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ProjectContact = typeof projectContacts.$inferSelect;
export type InsertProjectContact = typeof projectContacts.$inferInsert;

/**
 * Project history - tracks changes over time
 */
export const projectHistory = mysqlTable("projectHistory", {
  id: int("id").autoincrement().primaryKey(),
  projectId: int("projectId").notNull(),
  changeType: mysqlEnum("changeType", ["created", "status_change", "score_change", "phase_change", "updated"]).notNull(),
  oldValue: text("oldValue"), // JSON snapshot of old values
  newValue: text("newValue"), // JSON snapshot of new values
  description: text("description"), // Human-readable description of change
  changedAt: timestamp("changedAt").defaultNow().notNull(),
});

export type ProjectHistory = typeof projectHistory.$inferSelect;
export type InsertProjectHistory = typeof projectHistory.$inferInsert;

/**
 * Tender sources - tracks different tender websites being scraped
 */
export const tenderSources = mysqlTable("tenderSources", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(), // e.g., "AusTender", "Tenders WA"
  url: varchar("url", { length: 500 }).notNull(),
  sourceType: mysqlEnum("sourceType", ["government", "industry", "commercial"]).notNull(),
  status: mysqlEnum("status", ["active", "inactive", "error"]).default("active").notNull(),
  lastScraped: timestamp("lastScraped"),
  lastError: text("lastError"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type TenderSource = typeof tenderSources.$inferSelect;
export type InsertTenderSource = typeof tenderSources.$inferInsert;

/**
 * Scraped tenders - raw tender data from external sources
 */
export const scrapedTenders = mysqlTable("scrapedTenders", {
  id: int("id").autoincrement().primaryKey(),
  sourceId: int("sourceId").notNull(), // FK to tenderSources
  externalId: varchar("externalId", { length: 255 }).notNull(), // Tender ID from source (e.g., ATM_2025_5577)
  title: varchar("title", { length: 500 }).notNull(),
  description: text("description"),
  agency: varchar("agency", { length: 255 }), // Government agency or company
  category: varchar("category", { length: 255 }),
  estimatedValue: int("estimatedValue"), // In AUD
  closeDate: timestamp("closeDate"),
  publishDate: timestamp("publishDate"),
  status: mysqlEnum("status", ["open", "awarded", "closed", "cancelled"]).notNull(),
  winningContractor: varchar("winningContractor", { length: 255 }),
  contractorContact: varchar("contractorContact", { length: 255 }),
  contractorEmail: varchar("contractorEmail", { length: 320 }),
  awardDate: timestamp("awardDate"),
  sourceUrl: varchar("sourceUrl", { length: 500 }).notNull(),
  rawData: text("rawData"), // JSON: store complete raw data for debugging
  processed: mysqlEnum("processed", ["no", "yes"]).default("no").notNull(), // Whether converted to project
  projectId: int("projectId"), // FK to projects if converted
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ScrapedTender = typeof scrapedTenders.$inferSelect;
export type InsertScrapedTender = typeof scrapedTenders.$inferInsert;

/**
 * Scraping logs - tracks scraping runs and errors
 */
export const scrapingLogs = mysqlTable("scrapingLogs", {
  id: int("id").autoincrement().primaryKey(),
  sourceId: int("sourceId").notNull(),
  status: mysqlEnum("status", ["success", "partial", "failed"]).notNull(),
  tendersFound: int("tendersFound").default(0).notNull(),
  tendersNew: int("tendersNew").default(0).notNull(),
  tendersUpdated: int("tendersUpdated").default(0).notNull(),
  errors: text("errors"), // JSON array of error messages
  duration: int("duration"), // Scraping duration in seconds
  startedAt: timestamp("startedAt").notNull(),
  completedAt: timestamp("completedAt"),
});

export type ScrapingLog = typeof scrapingLogs.$inferSelect;
export type InsertScrapingLog = typeof scrapingLogs.$inferInsert;
