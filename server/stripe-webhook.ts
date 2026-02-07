import { Request, Response } from 'express';
import Stripe from 'stripe';
import { getDb } from './db';
import { storeSignups } from '../drizzle/schema';
import { eq } from 'drizzle-orm';

// Lazy initialization to avoid errors when STRIPE_SECRET_KEY is not set
let stripe: Stripe | null = null;

function getStripe(): Stripe {
  if (!stripe) {
    const secretKey = process.env.STRIPE_SECRET_KEY;
    if (!secretKey) {
      throw new Error('STRIPE_SECRET_KEY is not configured');
    }
    stripe = new Stripe(secretKey, {
      apiVersion: '2025-10-29.clover',
    });
  }
  return stripe;
}

export async function handleStripeWebhook(req: Request, res: Response) {
  const sig = req.headers['stripe-signature'];

  if (!sig) {
    console.error('[Webhook] Missing stripe-signature header');
    return res.status(400).send('Missing stripe-signature header');
  }

  let event: Stripe.Event;

  try {
    const stripeClient = getStripe();
    event = stripeClient.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET || ''
    );
  } catch (err: any) {
    console.error('[Webhook] Signature verification failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle test events
  if (event.id.startsWith('evt_test_')) {
    console.log('[Webhook] Test event detected, returning verification response');
    return res.json({ 
      verified: true,
    });
  }

  console.log(`[Webhook] Received event: ${event.type} (${event.id})`);

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        await handleCheckoutSessionCompleted(session);
        break;
      }

      case 'customer.subscription.updated': {
        const subscription = event.data.object as Stripe.Subscription;
        await handleSubscriptionUpdated(subscription);
        break;
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription;
        await handleSubscriptionDeleted(subscription);
        break;
      }

      case 'invoice.payment_succeeded': {
        const invoice = event.data.object as Stripe.Invoice;
        console.log(`[Webhook] Invoice payment succeeded: ${invoice.id}`);
        break;
      }

      case 'invoice.payment_failed': {
        const invoice = event.data.object as Stripe.Invoice;
        console.log(`[Webhook] Invoice payment failed: ${invoice.id}`);
        await handlePaymentFailed(invoice);
        break;
      }

      default:
        console.log(`[Webhook] Unhandled event type: ${event.type}`);
    }

    res.json({ received: true });
  } catch (error: any) {
    console.error('[Webhook] Error processing event:', error);
    res.status(500).json({ error: error.message });
  }
}

async function handleCheckoutSessionCompleted(session: Stripe.Checkout.Session) {
  console.log('[Webhook] Processing checkout.session.completed');
  
  const db = await getDb();
  if (!db) {
    console.error('[Webhook] Database not available');
    return;
  }

  // Extract metadata
  const userEmail = session.customer_email || session.metadata?.customer_email;
  const customerId = session.customer as string;
  const subscriptionId = session.subscription as string;

  if (!userEmail) {
    console.error('[Webhook] No customer email found in session');
    return;
  }

  try {
    // Update store signup with Stripe IDs and payment status
    await db
      .update(storeSignups)
      .set({
        stripeCustomerId: customerId,
        stripeSubscriptionId: subscriptionId,
        paymentStatus: 'completed',
        updatedAt: new Date(),
      })
      .where(eq(storeSignups.email, userEmail));

    console.log(`[Webhook] Updated signup for ${userEmail} with Stripe IDs`);
  } catch (error) {
    console.error('[Webhook] Error updating signup:', error);
    throw error;
  }
}

async function handleSubscriptionUpdated(subscription: Stripe.Subscription) {
  console.log('[Webhook] Processing customer.subscription.updated');
  
  const db = await getDb();
  if (!db) {
    console.error('[Webhook] Database not available');
    return;
  }

  try {
    // Update subscription status if needed
    const subscriptionId = subscription.id;
    
    await db
      .update(storeSignups)
      .set({
        updatedAt: new Date(),
      })
      .where(eq(storeSignups.stripeSubscriptionId, subscriptionId));

    console.log(`[Webhook] Updated subscription ${subscriptionId}`);
  } catch (error) {
    console.error('[Webhook] Error updating subscription:', error);
    throw error;
  }
}

async function handleSubscriptionDeleted(subscription: Stripe.Subscription) {
  console.log('[Webhook] Processing customer.subscription.deleted');
  
  const db = await getDb();
  if (!db) {
    console.error('[Webhook] Database not available');
    return;
  }

  try {
    const subscriptionId = subscription.id;
    
    await db
      .update(storeSignups)
      .set({
        isTrialActive: false,
        updatedAt: new Date(),
      })
      .where(eq(storeSignups.stripeSubscriptionId, subscriptionId));

    console.log(`[Webhook] Subscription ${subscriptionId} cancelled`);
  } catch (error) {
    console.error('[Webhook] Error handling subscription deletion:', error);
    throw error;
  }
}

async function handlePaymentFailed(invoice: Stripe.Invoice) {
  console.log('[Webhook] Processing invoice.payment_failed');
  
  const db = await getDb();
  if (!db) {
    console.error('[Webhook] Database not available');
    return;
  }

  try {
    const subscriptionId = (invoice as any).subscription as string;
    
    if (subscriptionId) {
      await db
        .update(storeSignups)
        .set({
          paymentStatus: 'failed',
          updatedAt: new Date(),
        })
        .where(eq(storeSignups.stripeSubscriptionId, subscriptionId));

      console.log(`[Webhook] Marked payment as failed for subscription ${subscriptionId}`);
    }
  } catch (error) {
    console.error('[Webhook] Error handling payment failure:', error);
    throw error;
  }
}
