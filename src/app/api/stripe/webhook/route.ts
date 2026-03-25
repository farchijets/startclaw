import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// In production, use actual Stripe SDK and verify signature
// import Stripe from 'stripe';
// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();

    // In production, verify the Stripe signature
    // const signature = request.headers.get('stripe-signature');
    // if (!signature) {
    //   return NextResponse.json(
    //     { error: 'Missing signature' },
    //     { status: 400 }
    //   );
    // }

    // let event: Stripe.Event;
    // try {
    //   event = stripe.webhooks.constructEvent(
    //     body,
    //     signature,
    //     process.env.STRIPE_WEBHOOK_SECRET!
    //   );
    // } catch (error) {
    //   return NextResponse.json(
    //     { error: 'Webhook signature verification failed' },
    //     { status: 400 }
    //   );
    // }

    const event = JSON.parse(body);

    switch (event.type) {
      case 'checkout.session.completed':
        await handleCheckoutSessionCompleted(event.data.object);
        break;

      case 'invoice.paid':
        await handleInvoicePaid(event.data.object);
        break;

      case 'invoice.payment_failed':
        await handleInvoicePaymentFailed(event.data.object);
        break;

      case 'customer.subscription.updated':
        await handleSubscriptionUpdated(event.data.object);
        break;

      case 'customer.subscription.deleted':
        await handleSubscriptionDeleted(event.data.object);
        break;

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true }, { status: 200 });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 500 }
    );
  }
}

async function handleCheckoutSessionCompleted(session: any): Promise<void> {
  try {
    const userId = session.metadata?.userId;
    if (!userId) {
      console.error('No userId in checkout session metadata');
      return;
    }

    const plan = session.metadata?.plan || 'starter';

    // Update user subscription
    await db.user.update({
      where: { id: userId },
      data: {
        plan,
        stripeCustomerId: session.customer,
        stripeSubscriptionId: session.subscription,
        subscriptionStatus: 'active',
      },
    });

    console.log(`Subscription activated for user ${userId}: ${plan}`);
  } catch (error) {
    console.error('Error handling checkout session completed:', error);
  }
}

async function handleInvoicePaid(invoice: any): Promise<void> {
  try {
    // Find user by Stripe customer ID
    const user = await db.user.findFirst({
      where: { stripeCustomerId: invoice.customer },
    });

    if (!user) {
      console.error(`User not found for Stripe customer ${invoice.customer}`);
      return;
    }

    // Update subscription status if needed
    await db.user.update({
      where: { id: user.id },
      data: {
        subscriptionStatus: 'active',
      },
    });

    console.log(`Invoice paid for user ${user.id}`);
  } catch (error) {
    console.error('Error handling invoice paid:', error);
  }
}

async function handleInvoicePaymentFailed(invoice: any): Promise<void> {
  try {
    const user = await db.user.findFirst({
      where: { stripeCustomerId: invoice.customer },
    });

    if (!user) {
      console.error(`User not found for Stripe customer ${invoice.customer}`);
      return;
    }

    // Update subscription status
    await db.user.update({
      where: { id: user.id },
      data: {
        subscriptionStatus: 'past_due',
      },
    });

    console.log(`Invoice payment failed for user ${user.id}`);
  } catch (error) {
    console.error('Error handling invoice payment failed:', error);
  }
}

async function handleSubscriptionUpdated(subscription: any): Promise<void> {
  try {
    const user = await db.user.findFirst({
      where: { stripeCustomerId: subscription.customer },
    });

    if (!user) {
      console.error(`User not found for Stripe customer ${subscription.customer}`);
      return;
    }

    // Update user's subscription status
    const planMapping: Record<string, string> = {
      'price_starter_monthly': 'starter',
      'price_professional_monthly': 'professional',
      'price_enterprise_monthly': 'enterprise',
    };

    const items = subscription.items?.data || [];
    const firstItem = items[0];
    const priceId = firstItem?.price?.id;
    const plan = priceId ? planMapping[priceId] : user.plan;

    await db.user.update({
      where: { id: user.id },
      data: {
        plan: plan || user.plan,
        subscriptionStatus: subscription.status,
      },
    });

    console.log(`Subscription updated for user ${user.id}: ${subscription.status}`);
  } catch (error) {
    console.error('Error handling subscription updated:', error);
  }
}

async function handleSubscriptionDeleted(subscription: any): Promise<void> {
  try {
    const user = await db.user.findFirst({
      where: { stripeCustomerId: subscription.customer },
    });

    if (!user) {
      console.error(`User not found for Stripe customer ${subscription.customer}`);
      return;
    }

    // Revert to free plan
    await db.user.update({
      where: { id: user.id },
      data: {
        plan: 'free',
        subscriptionStatus: 'cancelled',
      },
    });

    console.log(`Subscription deleted for user ${user.id}`);
  } catch (error) {
    console.error('Error handling subscription deleted:', error);
  }
}
