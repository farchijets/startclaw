/**
 * StartClaw - Authentication Guard
 * Middleware helper for protecting API routes
 */

import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { NextRequest, NextResponse } from 'next/server';
import { NextAuthSession } from '@/types';

/**
 * Response type for authentication guard
 */
export interface AuthGuardResponse {
  authenticated: boolean;
  session: NextAuthSession | null;
  error?: string;
}

/**
 * Verify session and return authentication status
 * Use this in API routes to protect endpoints
 */
export async function verifySession(): Promise<AuthGuardResponse> {
  try {
    const session = (await getServerSession(authOptions)) as NextAuthSession | null;

    if (!session) {
      return {
        authenticated: false,
        session: null,
        error: 'Unauthorized: No session found',
      };
    }

    return {
      authenticated: true,
      session,
    };
  } catch (error) {
    console.error('Session verification error:', error);
    return {
      authenticated: false,
      session: null,
      error: 'Unauthorized: Session verification failed',
    };
  }
}

/**
 * Protect an API route handler
 * Returns 401 if user is not authenticated
 *
 * @example
 * export async function GET(req: NextRequest) {
 *   const auth = await withAuth();
 *   if (!auth.authenticated) {
 *     return auth.error;
 *   }
 *
 *   const userId = auth.session!.user.id;
 *   // ... rest of handler
 * }
 */
export async function withAuth(): Promise<{
  authenticated: boolean;
  session: NextAuthSession | null;
  error: NextResponse;
}> {
  const { authenticated, session } = await verifySession();

  return {
    authenticated,
    session,
    error: NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    ),
  };
}

/**
 * Middleware for App Router to protect routes
 * Use in middleware.ts to protect entire route segments
 *
 * @example
 * export async function middleware(request: NextRequest) {
 *   if (request.nextUrl.pathname.startsWith('/api/protected')) {
 *     return authMiddleware(request);
 *   }
 * }
 *
 * export const config = {
 *   matcher: ['/api/protected/:path*', '/dashboard/:path*'],
 * };
 */
export async function authMiddleware(
  request: NextRequest
): Promise<NextResponse | undefined> {
  const session = (await getServerSession(authOptions)) as NextAuthSession | null;

  if (!session) {
    // For API routes, return 401
    if (request.nextUrl.pathname.startsWith('/api')) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // For page routes, redirect to login
    const loginUrl = new URL('/auth/signin', request.url);
    loginUrl.searchParams.set('callbackUrl', request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  return undefined;
}

/**
 * Check if user has required permissions
 * Can be extended to support role-based access control
 */
export async function checkPermission(
  requiredPermission?: string
): Promise<{
  hasPermission: boolean;
  session: NextAuthSession | null;
  error?: string;
}> {
  const { authenticated, session } = await verifySession();

  if (!authenticated || !session) {
    return {
      hasPermission: false,
      session: null,
      error: 'Unauthorized: No session found',
    };
  }

  // TODO: Implement role-based access control
  // This is a placeholder for future RBAC implementation
  if (requiredPermission) {
    // Check user permissions in database
    return {
      hasPermission: true, // Replace with actual permission check
      session,
    };
  }

  return {
    hasPermission: true,
    session,
  };
}

/**
 * Extract userId from session
 * Useful for route handlers that need the current user ID
 */
export async function getUserId(): Promise<string | null> {
  const { authenticated, session } = await verifySession();

  if (authenticated && session) {
    return session.user.id;
  }

  return null;
}

/**
 * Extract user information from session
 * Useful for route handlers that need user details
 */
export async function getUser() {
  const { authenticated, session } = await verifySession();

  if (authenticated && session) {
    return session.user;
  }

  return null;
}

/**
 * Create a protected route handler wrapper
 * Automatically handles authentication and returns proper responses
 *
 * @example
 * export const GET = createProtectedRoute(async (req, { userId, session }) => {
 *   // Your route logic here
 *   return NextResponse.json({ userId });
 * });
 */
export function createProtectedRoute(
  handler: (
    req: NextRequest,
    context: {
      userId: string;
      session: NextAuthSession;
    }
  ) => Promise<NextResponse>
) {
  return async (req: NextRequest) => {
    const { authenticated, session, error } = await withAuth();

    if (!authenticated || !session) {
      return error;
    }

    try {
      return await handler(req, {
        userId: session.user.id,
        session,
      });
    } catch (err) {
      console.error('Route handler error:', err);
      return NextResponse.json(
        { error: 'Internal server error' },
        { status: 500 }
      );
    }
  };
}

/**
 * Create a route handler with optional authentication
 * Allows both authenticated and unauthenticated users
 */
export function createOptionalAuthRoute(
  handler: (
    req: NextRequest,
    context: {
      authenticated: boolean;
      userId: string | null;
      session: NextAuthSession | null;
    }
  ) => Promise<NextResponse>
) {
  return async (req: NextRequest) => {
    const { authenticated, session } = await verifySession();

    try {
      return await handler(req, {
        authenticated,
        userId: session?.user.id || null,
        session,
      });
    } catch (err) {
      console.error('Route handler error:', err);
      return NextResponse.json(
        { error: 'Internal server error' },
        { status: 500 }
      );
    }
  };
}

export default verifySession;
