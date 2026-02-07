import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean } from "drizzle-orm/mysql-core";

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
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Newsletter signups from footer form
 */
export const newsletterSignups = mysqlTable("newsletterSignups", {
  id: int("id").autoincrement().primaryKey(),
  email: varchar("email", { length: 320 }).notNull().unique(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type NewsletterSignup = typeof newsletterSignups.$inferSelect;
export type InsertNewsletterSignup = typeof newsletterSignups.$inferInsert;

/**
 * Contact form submissions
 */
export const contactSubmissions = mysqlTable("contactSubmissions", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  storeName: varchar("storeName", { length: 255 }),
  phone: varchar("phone", { length: 50 }),
  message: text("message").notNull(),
  subject: varchar("subject", { length: 255 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ContactSubmission = typeof contactSubmissions.$inferSelect;
export type InsertContactSubmission = typeof contactSubmissions.$inferInsert;

/**
 * Demo request submissions
 */
export const demoRequests = mysqlTable("demoRequests", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  storeName: varchar("storeName", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 50 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type DemoRequest = typeof demoRequests.$inferSelect;
export type InsertDemoRequest = typeof demoRequests.$inferInsert;

/**
 * Store signups from the signup flow
 */
export const storeSignups = mysqlTable("storeSignups", {
  id: int("id").autoincrement().primaryKey(),
  // Account info
  email: varchar("email", { length: 320 }).notNull().unique(),
  fullName: varchar("fullName", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 50 }),
  
  // Store info
  storeName: varchar("storeName", { length: 255 }).notNull(),
  storeAddress: text("storeAddress").notNull(),
  city: varchar("city", { length: 100 }).notNull(),
  state: varchar("state", { length: 100 }).notNull(),
  zip: varchar("zip", { length: 20 }).notNull(),
  storeType: mysqlEnum("storeType", ["independent", "chain", "other"]).notNull(),
  numberOfLocations: varchar("numberOfLocations", { length: 20 }).notNull(),
  
  // Plan selection
  selectedPlan: mysqlEnum("selectedPlan", ["starter", "professional", "enterprise"]).notNull(),
  billingCycle: mysqlEnum("billingCycle", ["monthly", "annual"]).notNull(),
  
  // Payment status
  stripeCustomerId: varchar("stripeCustomerId", { length: 255 }),
  stripeSubscriptionId: varchar("stripeSubscriptionId", { length: 255 }),
  paymentStatus: mysqlEnum("paymentStatus", ["pending", "completed", "failed"]).default("pending").notNull(),
  
  // Trial info
  isTrialActive: boolean("isTrialActive").default(true).notNull(),
  trialEndsAt: timestamp("trialEndsAt"),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type StoreSignup = typeof storeSignups.$inferSelect;
export type InsertStoreSignup = typeof storeSignups.$inferInsert;

/**
 * Survey responses from in-store customer survey
 */
export const surveyResponses = mysqlTable("surveyResponses", {
  id: int("id").autoincrement().primaryKey(),
  
  // Question 1: In-Store Problem
  question1: mysqlEnum("question1", ["often", "sometimes", "rarely", "no"]).notNull(),
  
  // Question 2: Phone Order Service
  question2: mysqlEnum("question2", ["yes_definitely", "yes", "maybe", "no"]).notNull(),
  
  // Question 3: In-Store AI Assistant
  question3: mysqlEnum("question3", ["yes_helpful", "yes_try", "maybe", "no"]).notNull(),
  
  // Spin result
  isWinner: boolean("isWinner").notNull(),
  
  // Optional contact info if they want to be notified
  email: varchar("email", { length: 320 }),
  phone: varchar("phone", { length: 50 }),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type SurveyResponse = typeof surveyResponses.$inferSelect;
export type InsertSurveyResponse = typeof surveyResponses.$inferInsert;
