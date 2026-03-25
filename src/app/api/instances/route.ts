import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { z } from 'zod';
import { authOptions } from '@/lib/auth';
import { db } from '@/lib/db';

const createInstanceSchema = z.object({
  name: z.string().min(1, 'Name is required').max(255),
  subdomain: z
    .string()
    .min(3, 'Subdomain must be at least 3 characters')
    .max(63, 'Subdomain must be at most 63 characters')
    .regex(/^[a-z0-9-]+$/, 'Subdomain can only contain lowercase letters, numbers, and hyphens')
    .refine((val) => !val.startsWith('-') && !val.endsWith('-'), 'Subdomain cannot start or end with a hyphen'),
  plan: z.enum(['starter', 'professional', 'enterprise']),
});

type CreateInstanceInput = z.infer<typeof createInstanceSchema>;

const PLAN_LIMITS = {
  starter: { instances: 2, storage: 5 },
  professional: { instances: 10, storage: 100 },
  enterprise: { instances: 999, storage: 999999 },
};

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get pagination params
    const searchParams = request.nextUrl.searchParams;
    const page = Math.max(1, parseInt(searchParams.get('page') || '1'));
    const limit = Math.min(100, parseInt(searchParams.get('limit') || '10'));
    const skip = (page - 1) * limit;

    // Get instances with pagination
    const [instances, total] = await Promise.all([
      db.instance.findMany({
        where: { userId: session.user.id },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          name: true,
          subdomain: true,
          plan: true,
          status: true,
          createdAt: true,
          updatedAt: true,
        },
      }),
      db.instance.count({
        where: { userId: session.user.id },
      }),
    ]);

    return NextResponse.json(
      {
        instances,
        pagination: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Get instances error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();

    // Validate input
    let validatedData: CreateInstanceInput;
    try {
      validatedData = createInstanceSchema.parse(body);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return NextResponse.json(
          { error: error.errors[0]?.message || 'Validation failed' },
          { status: 400 }
        );
      }
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }

    // Check plan limits
    const userPlan = session.user.plan || 'starter';
    const planLimit = PLAN_LIMITS[userPlan as keyof typeof PLAN_LIMITS];

    const existingInstanceCount = await db.instance.count({
      where: { userId: session.user.id },
    });

    if (existingInstanceCount >= planLimit.instances) {
      return NextResponse.json(
        { error: `You have reached the maximum number of instances for your plan (${planLimit.instances})` },
        { status: 403 }
      );
    }

    // Check if subdomain is available
    const existingSubdomain = await db.instance.findFirst({
      where: { subdomain: validatedData.subdomain },
    });

    if (existingSubdomain) {
      return NextResponse.json(
        { error: 'Subdomain is already in use' },
        { status: 409 }
      );
    }

    // Create instance in database
    const instance = await db.instance.create({
      data: {
        name: validatedData.name,
        subdomain: validatedData.subdomain,
        plan: validatedData.plan,
        status: 'provisioning',
        userId: session.user.id,
      },
      select: {
        id: true,
        name: true,
        subdomain: true,
        plan: true,
        status: true,
        createdAt: true,
      },
    });

    // Call provisioning service (async, non-blocking)
    // In production, this would be a queue job or webhook call
    provisionInstance(instance.id).catch((err) => {
      console.error('Provisioning error:', err);
    });

    return NextResponse.json(
      {
        message: 'Instance creation started',
        instance,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create instance error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

async function provisionInstance(instanceId: string): Promise<void> {
  try {
    // Simulate provisioning delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Update instance status to running
    await db.instance.update({
      where: { id: instanceId },
      data: { status: 'running' },
    });

    // In production, call actual provisioning service:
    // const response = await fetch('https://provisioning-service.example.com/provision', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ instanceId }),
    // });
  } catch (error) {
    console.error('Instance provisioning failed:', instanceId, error);
    // Update status to failed
    await db.instance.update({
      where: { id: instanceId },
      data: { status: 'failed' },
    });
  }
}
