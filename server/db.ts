import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, newsletterSignups, InsertNewsletterSignup, contactSubmissions, InsertContactSubmission, demoRequests, InsertDemoRequest, storeSignups, surveyResponses, InsertSurveyResponse } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Newsletter signup
export async function createNewsletterSignup(data: InsertNewsletterSignup) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  try {
    await db.insert(newsletterSignups).values(data);
    return { success: true };
  } catch (error: any) {
    // Handle duplicate email
    if (error.code === 'ER_DUP_ENTRY') {
      throw new Error("This email is already subscribed");
    }
    throw error;
  }
}

// Contact form submission
export async function createContactSubmission(data: InsertContactSubmission) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(contactSubmissions).values(data);
  return result;
}

// Demo request
export async function createDemoRequest(data: InsertDemoRequest) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(demoRequests).values(data);
  return result;
}

// Stats queries for homepage counter
export async function getStatsCounters() {
  const db = await getDb();
  if (!db) {
    // Return default values if database not available
    return {
      storeCount: 200,
      conversationCount: 50000,
      satisfactionRate: 98
    };
  }

  try {
    // Count actual store signups and add to baseline
    const storeCountResult = await db.select().from(storeSignups);
    const storeCount = 200 + storeCountResult.length; // Start from 200 baseline

    // Estimate conversations (average 250 per store)
    const conversationCount = storeCount * 250;

    // Calculate satisfaction rate (default to 98% for now)
    const satisfactionRate = 98;

    return {
      storeCount,
      conversationCount,
      satisfactionRate
    };
  } catch (error) {
    console.error("[Database] Failed to get stats:", error);
    // Return defaults on error
    return {
      storeCount: 200,
      conversationCount: 50000,
      satisfactionRate: 98
    };
  }
}

// Survey response
export async function createSurveyResponse(data: InsertSurveyResponse) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(surveyResponses).values(data);
  return result;
}

// Get all survey responses for admin dashboard
export async function getAllSurveyResponses() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const responses = await db.select().from(surveyResponses);
  return responses;
}

// Get survey statistics
export async function getSurveyStats() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const responses = await db.select().from(surveyResponses);
  
  const stats = {
    total: responses.length,
    question1: {
      often: responses.filter(r => r.question1 === 'often').length,
      sometimes: responses.filter(r => r.question1 === 'sometimes').length,
      rarely: responses.filter(r => r.question1 === 'rarely').length,
      no: responses.filter(r => r.question1 === 'no').length,
    },
    question2: {
      yes_definitely: responses.filter(r => r.question2 === 'yes_definitely').length,
      yes: responses.filter(r => r.question2 === 'yes').length,
      maybe: responses.filter(r => r.question2 === 'maybe').length,
      no: responses.filter(r => r.question2 === 'no').length,
    },
    question3: {
      yes_helpful: responses.filter(r => r.question3 === 'yes_helpful').length,
      yes_try: responses.filter(r => r.question3 === 'yes_try').length,
      maybe: responses.filter(r => r.question3 === 'maybe').length,
      no: responses.filter(r => r.question3 === 'no').length,
    },
    winners: responses.filter(r => r.isWinner).length,
  };
  
  return stats;
}
