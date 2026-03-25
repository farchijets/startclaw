import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { z } from 'zod';
import { authOptions } from '@/lib/auth';
import { db } from '@/lib/db';

const updateInstanceSchema = z.object({
  name: z.string().min(1).max(255).optional(),
  plan: z.enum(['starter', 'professional', 'enterprise']).optional(),
});

type UpdateInstanceInput = z.infer<typeof updateInstanceSchema>;

async function verifyOwnership(
  session: Awaited<ReturnType<typeof getServerSession>> | null,
  instanceId: string
): Promise<boolean> {
  if (!session?.user?.id) {
    return false;
  }

  const instance = await db.instance.findUnique({
    where: { id: instanceId },
    select: { userId: true },
  });

  return instance?.userId === session.user.id;
}

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const isOwner = await verifyOwnership(session, params.id);
    if (!isOwner) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const instance = await db.instance.findUnique({
      where: { id: params.id },
      select: {
        id: true,
        name: true,
        subdomain: true,
        plan: true,
        status: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!instance) {
      return NextResponse.json({ error: 'Instance not found' }, { status: 404 });
    }

    return NextResponse.json(instance, { status: 200 });
  } catch (error) {
    console.error('Get instance error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const isOwner = await verifyOwnership(session, params.id);
    if (!isOwner) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();

    // Validate input
    let validatedData: UpdateInstanceInput;
    try {
      validatedData = updateInstanceSchema.parse(body);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return NextResponse.json(
          { error: error.errors[0]?.message || 'Validation failed' },
          { status: 400 }
        );
      }
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }

    const updateData: Record<string, unknown> = {};
    if (validatedData.name !== undefined) {
      updateData.name = validatedData.name;
    }
    if (validatedData.plan !== undefined) {
      updateData.plan = validatedData.plan;
    }

    if (Object.keys(updateData).length === 0) {
      return NextResponse.json(
        { error: 'No fields to update' },
        { status: 400 }
      );
    }

    const instance = await db.instance.update({
      where: { id: params.id },
      data: updateData,
      select: {
        id: true,
        name: true,
        subdomain: true,
        plan: true,
        status: true,
        updatedAt: true,
      },
    });

    return NextResponse.json(
      {
        message: 'Instance updated successfully',
        instance,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Update instance error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const isOwner = await verifyOwnership(session, params.id);
    if (!isOwner) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const instance = await db.instance.findUnique({
      where: { id: params.id },
      select: { id: true },
    });

    if (!instance) {
      return NextResponse.json({ error: 'Instance not found' }, { status: 404 });
    }

    // Delete instance (async provisioning cleanup)
    await db.instance.delete({
      where: { id: params.id },
    });

    // Call deprovisioning service (non-blocking)
    deprovisionInstance(params.id).catch((err) => {
      console.error('Deprovisioning error:', err);
    });

    return NextResponse.json(
      { message: 'Instance deletion initiated' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Delete instance error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

async function deprovisionInstance(instanceId: string): Promise<void> {
  try {
    // In production, call actual deprovisioning service:
    // const response = await fetch('https://provisioning-service.example.com/deprovision', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ instanceId }),
    // });
    console.log(`Deprovisioning instance: ${instanceId}`);
  } catch (error) {
    console.error('Instance deprovisioning failed:', instanceId, error);
  }
}
