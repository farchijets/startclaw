import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { z } from 'zod';
import { authOptions } from '@/lib/auth';
import { db } from '@/lib/db';

const checkoutSchema = z.object({
  plan: z.enum(['starter', 'professional', 'enterprise']),
});

type CheckoutInput = z.infer<typeof checkoutSchema>;

const PLAN_CONFIG = {
  starter: {
    name: 'Starter Plan',
    price: 4900, // $49/month in cents
    stripeProductId: 'prod_starter',
    stripePriceId: 'price_starter_monthly',
  },
  professional: {
    name: 'Professional Plan',
    price: 19900, // $199/month in cents
    stripeProductId: 'prod_professional',
    stripePriceId: 'price_professional_monthly',
  },
  enterprise: {
    name: 'Enterprise Plan',
    price: 99900, // $999/month in cents
    stripeProductId: 'prod_enterprise',
    stripePriceId: 'price_enterprise_monthly',
  },
};

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id || !session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();

    // Validate input
    let validatedData: CheckoutInput;
    try {
      validatedData = checkoutSchema.parse(body);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return NextResponse.json(
          { error: error.errors[0]?.message || 'Validation failed' },
          { status: 400 }
        );
      }
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }

    const planConfig = PLAN_CONFIG[validatedData.plan];

    // In production, use actual Stripe SDK
    // import Stripe from 'stripe';
    // const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

    // const session = await stripe.checkout.sessions.create({
    //   payment_method_types: ['card'],
    //   line_items: [
    //     {
    //       price: planConfig.stripePriceId,
    //       quantity: 1,
    //     },
    //   ],
    //   mode: 'subscription',
    //   success_url: `${process.env.NEXTAUTH_URL}/dashboard?session_id={CHECKOUT_SESSION_ID}`,
    //   cancel_url: `${process.env.NEXTAUTH_URL}/pricing`,
    //   customer_email: session.user.email,
    //   metadata: {
    //     userId: session.user.id,
    //     plan: validatedData.plan,
    //   },
    // });

    // Mock response
    const checkoutSessionId = `cs_test_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    return NextResponse.json(
      {
        sessionId: checkoutSessionId,
        url: `https://checkout.stripe.com/pay/${checkoutSessionId}`,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Checkout error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
