/**
 * Stripe Product and Price Configuration
 * 
 * Define all products and pricing plans here for centralized management.
 * These IDs should match your Stripe Dashboard products.
 */

export const STRIPE_PRODUCTS = {
  STARTER_MONTHLY: {
    priceId: process.env.STRIPE_PRICE_STARTER_MONTHLY || 'price_starter_monthly',
    name: 'Starter Plan - Monthly',
    amount: 9900, // $99.00 in cents
    currency: 'usd',
    interval: 'month' as const,
  },
  STARTER_ANNUAL: {
    priceId: process.env.STRIPE_PRICE_STARTER_ANNUAL || 'price_starter_annual',
    name: 'Starter Plan - Annual',
    amount: 95000, // $950.00 in cents (save $238)
    currency: 'usd',
    interval: 'year' as const,
  },
  PROFESSIONAL_MONTHLY: {
    priceId: process.env.STRIPE_PRICE_PROFESSIONAL_MONTHLY || 'price_professional_monthly',
    name: 'Professional Plan - Monthly',
    amount: 29900, // $299.00 in cents
    currency: 'usd',
    interval: 'month' as const,
  },
  PROFESSIONAL_ANNUAL: {
    priceId: process.env.STRIPE_PRICE_PROFESSIONAL_ANNUAL || 'price_professional_annual',
    name: 'Professional Plan - Annual',
    amount: 287000, // $2,870.00 in cents (save $718)
    currency: 'usd',
    interval: 'year' as const,
  },
} as const;

export type StripePlan = 'starter_monthly' | 'starter_annual' | 'professional_monthly' | 'professional_annual';

export function getPriceIdForPlan(plan: StripePlan): string {
  switch (plan) {
    case 'starter_monthly':
      return STRIPE_PRODUCTS.STARTER_MONTHLY.priceId;
    case 'starter_annual':
      return STRIPE_PRODUCTS.STARTER_ANNUAL.priceId;
    case 'professional_monthly':
      return STRIPE_PRODUCTS.PROFESSIONAL_MONTHLY.priceId;
    case 'professional_annual':
      return STRIPE_PRODUCTS.PROFESSIONAL_ANNUAL.priceId;
    default:
      throw new Error(`Unknown plan: ${plan}`);
  }
}

export function getPlanDetails(plan: StripePlan) {
  switch (plan) {
    case 'starter_monthly':
      return STRIPE_PRODUCTS.STARTER_MONTHLY;
    case 'starter_annual':
      return STRIPE_PRODUCTS.STARTER_ANNUAL;
    case 'professional_monthly':
      return STRIPE_PRODUCTS.PROFESSIONAL_MONTHLY;
    case 'professional_annual':
      return STRIPE_PRODUCTS.PROFESSIONAL_ANNUAL;
    default:
      throw new Error(`Unknown plan: ${plan}`);
  }
}
