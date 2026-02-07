import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { notifyOwner } from "./_core/notification";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { createNewsletterSignup, createContactSubmission, createDemoRequest, getStatsCounters, createSurveyResponse, getSurveyStats, getAllSurveyResponses } from "./db";
import { sendEmailNotification, emailTemplates } from "./_core/email";
import Stripe from "stripe";
import { getPriceIdForPlan, type StripePlan } from "./products";
import { getDb } from "./db";
import { storeSignups } from "../drizzle/schema";

// Only initialize Stripe if the key is present
const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: '2025-10-29.clover',
    })
  : null;

export const appRouter = router({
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

  newsletter: router({
    subscribe: publicProcedure
      .input(z.object({ email: z.string().email() }))
      .mutation(async ({ input }) => {
        // Try to save to database (optional)
        try {
          await createNewsletterSignup({ email: input.email });
        } catch (error) {
          console.warn('[Newsletter] Could not save to database:', error);
        }

        // Send email notification
        await sendEmailNotification(emailTemplates.newsletterSignup({ email: input.email }));

        return { success: true };
      }),
  }),

  contact: router({
    submit: publicProcedure
      .input(z.object({
        name: z.string().min(1),
        email: z.string().email(),
        storeName: z.string().optional(),
        phone: z.string().optional(),
        message: z.string().optional().default(""),
        subject: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        // Try to save to database (optional)
        try {
          await createContactSubmission(input);
        } catch (error) {
          console.warn('[Contact] Could not save to database:', error);
        }

        // Send email notification
        await sendEmailNotification(emailTemplates.contactForm(input));

        return { success: true };
      }),
  }),

  demo: router({
    request: publicProcedure
      .input(z.object({
        name: z.string().min(1),
        email: z.string().email(),
        storeName: z.string().min(1),
        phone: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        // Try to save to database (optional)
        try {
          await createDemoRequest(input);
        } catch (error) {
          console.warn('[Demo] Could not save to database:', error);
        }

        // Send email notification
        await sendEmailNotification(emailTemplates.demoRequest(input));

        return { success: true };
      }),
  }),

  stats: router({
    getCounters: publicProcedure.query(async () => {
      return await getStatsCounters();
    }),
  }),

  signup: router({
    createStoreSignup: publicProcedure
      .input(z.object({
        // Account info
        email: z.string().email(),
        fullName: z.string().min(1),
        phone: z.string().optional(),
        // Store info
        storeName: z.string().min(1),
        storeAddress: z.string().min(1),
        city: z.string().min(1),
        state: z.string().min(1),
        zip: z.string().min(1),
        storeType: z.enum(["independent", "chain", "other"]),
        numberOfLocations: z.string().min(1),
        // Plan selection
        selectedPlan: z.enum(["starter", "professional", "enterprise"]),
        billingCycle: z.enum(["monthly", "annual"]),
      }))
      .mutation(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");

        // Calculate trial end date (14 days from now)
        const trialEndsAt = new Date();
        trialEndsAt.setDate(trialEndsAt.getDate() + 14);

        // Create store signup record
        const result = await db.insert(storeSignups).values({
          ...input,
          isTrialActive: true,
          trialEndsAt,
          paymentStatus: 'pending',
        });

        return { success: true, signupId: result[0].insertId };
      }),

    createCheckoutSession: publicProcedure
      .input(z.object({
        email: z.string().email(),
        fullName: z.string().min(1),
        plan: z.string(),
      }))
      .mutation(async ({ input, ctx }) => {
        // Check if Stripe is configured
        if (!stripe) {
          throw new Error("Stripe is not configured. Please set STRIPE_SECRET_KEY environment variable.");
        }

        // Map plan to Stripe price ID
        const stripePlan = input.plan as StripePlan;
        const priceId = getPriceIdForPlan(stripePlan);

        // Get origin for redirect URLs
        const origin = ctx.req.headers.origin || `http://localhost:5000`;

        // Create Stripe Checkout Session
        const session = await stripe.checkout.sessions.create({
          mode: 'subscription',
          payment_method_types: ['card'],
          line_items: [
            {
              price: priceId,
              quantity: 1,
            },
          ],
          customer_email: input.email,
          client_reference_id: input.email,
          metadata: {
            customer_email: input.email,
            customer_name: input.fullName,
            plan: input.plan,
          },
          allow_promotion_codes: true,
          success_url: `${origin}/signup/success?session_id={CHECKOUT_SESSION_ID}`,
          cancel_url: `${origin}/signup?cancelled=true`,
        });

        return { checkoutUrl: session.url };
      }),
  }),

  // Demo products - proxy to main API
  // Uses MAIN_API_URL env var or falls back to localhost:5000 for development
  demoProducts: router({
    getProducts: publicProcedure
      .input(z.object({
        storeId: z.string(),
      }))
      .query(async ({ input }) => {
        const apiUrl = process.env.MAIN_API_URL || 'http://localhost:5000';
        try {
          const response = await fetch(
            `${apiUrl}/api/products?storeId=${input.storeId}`
          );
          if (!response.ok) {
            throw new Error('Failed to fetch products');
          }
          const data = await response.json();
          return data;
        } catch (error) {
          console.error('[Demo Products] Error fetching products:', error);
          return { products: [], count: 0 };
        }
      }),
  }),

  // Demo menu items - proxy to main API
  demoMenu: router({
    getMenuItems: publicProcedure
      .input(z.object({
        storeId: z.string(),
      }))
      .query(async ({ input }) => {
        const apiUrl = process.env.MAIN_API_URL || 'http://localhost:5000';
        try {
          const response = await fetch(
            `${apiUrl}/api/menu?storeId=${input.storeId}`
          );
          if (!response.ok) {
            throw new Error('Failed to fetch menu items');
          }
          const data = await response.json();
          return data;
        } catch (error) {
          console.error('[Demo Menu] Error fetching menu items:', error);
          return { menuItems: [], count: 0 };
        }
      }),
  }),

  survey: router({
    submit: publicProcedure
      .input(z.object({
        question1: z.enum(["often", "sometimes", "rarely", "no"]),
        question2: z.enum(["yes_definitely", "yes", "maybe", "no"]),
        question3: z.enum(["yes_helpful", "yes_try", "maybe", "no"]),
        email: z.string().email().optional(),
        phone: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        // Determine if user wins (1 in 20,000 chance = 0.005%)
        const isWinner = Math.random() < 0.00005;
        
        await createSurveyResponse({
          ...input,
          isWinner,
        });
        
        // Notify owner about new survey response
        if (isWinner) {
          await notifyOwner({
            title: "🎉 Survey Winner!",
            content: `A customer just won the $200 bottle prize!\n\nQ1: ${input.question1}\nQ2: ${input.question2}\nQ3: ${input.question3}\n\nContact: ${input.email || input.phone || 'Not provided'}`,
          });
        }
        
        return { success: true, isWinner };
      }),

    getStats: publicProcedure.query(async () => {
      return await getSurveyStats();
    }),

    getAllResponses: publicProcedure.query(async () => {
      return await getAllSurveyResponses();
    }),
  }),
});

export type AppRouter = typeof appRouter;
