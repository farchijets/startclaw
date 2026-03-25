/**
 * StartClaw - Stripe Payment Integration
 * Handles subscription management, checkout sessions, and billing portal
 */

import Stripe from 'stripe';
import { Plan, PlanType } from '@/types';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-12-27.acacia',
  typescript: true,
});

/**
 * Plan configurations with Stripe pricing
 */
export const PLANS: Record<PlanType, Plan> = {
  STARTER: {
    id: 'STARTER',
    name: 'Starter',
    description: 'Perfect for getting started',
    price: 1900, // $19.00 in cents
    interval: 'month',
    maxInstances: 1,
    features: [
      '1 OpenClaw Instance',
      'Basic monitoring',
      'Email support',
      'Up to 10GB storage',
      'Community access',
    ],
    stripePriceId: process.env.STRIPE_STARTER_PRICE_ID || '',
  },
  PRO: {
    id: 'PRO',
    name: 'Pro',
    description: 'For growing teams',
    price: 4900, // $49.00 in cents
    interval: 'month',
    maxInstances: 5,
    features: [
      '5 OpenClaw Instances',
      'Advanced monitoring & alerts',
      'Priority email & chat support',
      'Up to 100GB storage',
      'SSL certificate management',
      'Custom domains',
      'API access',
    ],
    stripePriceId: process.env.STRIPE_PRO_PRICE_ID || '',
  },
  BUSINESS: {
    id: 'BUSINESS',
    name: 'Business',
    description: 'For enterprises',
    price: 14900, // $149.00 in cents
    interval: 'month',
    maxInstances: -1, // unlimited
    features: [
      'Unlimited OpenClaw Instances',
      'Enterprise monitoring & analytics',
      'Priority 24/7 phone & dedicated support',
      'Unlimited storage',
      'Advanced SSL & security options',
      'Custom domains (unlimited)',
      'Full API access',
      'Webhooks & integrations',
      'SLA guarantee',
      'Custom deployment regions',
    ],
    stripePriceId: process.env.STRIPE_BUSINESS_PRICE_ID || '',
  },
};

/**
 * Create a checkout session for a subscription
 */
export async function createCheckoutSession({
  customerId,
  priceId,
  successUrl,
  cancelUrl,
  metadata = {},
}: {
  customerId?: string;
  priceId: string;
  successUrl: string;
  cancelUrl: string;
  metadata?: Record<string, string>;
}): Promise<string> {
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'subscription',
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      ...(customerId && { customer: customerId }),
      success_url: successUrl,
      cancel_url: cancelUrl,
      metadata,
    });

    return session.id;
  } catch (error) {
    console.error('Stripe checkout session error:', error);
    throw new Error('Failed to create checkout session');
  }
}

/**
 * Create a customer portal session for managing subscriptions
 */
export async function createPortalSession({
  customerId,
  returnUrl,
}: {
  customerId: string;
  returnUrl: string;
}): Promise<string> {
  try {
    const session = await stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: returnUrl,
    });

    return session.url;
  } catch (error) {
    console.error('Stripe portal session error:', error);
    throw new Error('Failed to create billing portal session');
  }
}

/**
 * Get subscription details for a customer
 */
export async function getSubscription(customerId: string): Promise<Stripe.Subscription | null> {
  try {
    const subscriptions = await stripe.subscriptions.list({
      customer: customerId,
      limit: 1,
      status: 'all',
    });

    return subscriptions.data[0] || null;
  } catch (error) {
    console.error('Stripe get subscription error:', error);
    throw new Error('Failed to retrieve subscription');
  }
}

/**
 * Get or create a Stripe customer
 */
export async function getOrCreateCustomer({
  customerId,
  email,
  name,
}: {
  customerId?: string;
  email: string;
  name?: string;
}): Promise<string> {
  try {
    // If we already have a customer ID, return it
    if (customerId) {
      return customerId;
    }

    // Create a new customer
    const customer = await stripe.customers.create({
      email,
      name: name || undefined,
    });

    return customer.id;
  } catch (error) {
    console.error('Stripe customer error:', error);
    throw new Error('Failed to manage Stripe customer');
  }
}

/**
 * Cancel a subscription
 */
export async function cancelSubscription(subscriptionId: string): Promise<void> {
  try {
    await stripe.subscriptions.update(subscriptionId, {
      cancel_at_period_end: true,
    });
  } catch (error) {
    console.error('Stripe cancel subscription error:', error);
    throw new Error('Failed to cancel subscription');
  }
}

/**
 * Update subscription to a new price
 */
export async function updateSubscription(
  subscriptionId: string,
  newPriceId: string
): Promise<void> {
  try {
    const subscription = await stripe.subscriptions.retrieve(subscriptionId);

    await stripe.subscriptions.update(subscriptionId, {
      items: [
        {
          id: subscription.items.data[0].id,
          price: newPriceId,
        },
      ],
      proration_behavior: 'create_prorations',
    });
  } catch (error) {
    console.error('Stripe update subscription error:', error);
    throw new Error('Failed to update subscription');
  }
}

/**
 * Get a specific plan by ID
 */
export function getPlan(planId: PlanType): Plan {
  const plan = PLANS[planId];
  if (!plan) {
    throw new Error(`Plan ${planId} not found`);
  }
  return plan;
}

/**
 * Verify a webhook signature from Stripe
 */
export function verifyWebhookSignature(
  body: string,
  signature: string | string[] | undefined
): Record<string, unknown> {
  if (!signature || !process.env.STRIPE_WEBHOOK_SECRET) {
    throw new Error('Missing webhook signature or secret');
  }

  try {
    const event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    );
    return event;
  } catch (error) {
    console.error('Webhook signature verification error:', error);
    throw new Error('Invalid webhook signature');
  }
}

/**
 * Format price in cents to currency string
 */
export function formatPrice(cents: number): string {
  return (cents / 100).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
  });
}

/**
 * Get all plans
 */
export function getAllPlans(): Plan[] {
  return Object.values(PLANS);
}

export default stripe;
