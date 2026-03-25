/**
 * StartClaw - Prisma Database Client Singleton
 * Ensures a single database connection throughout the application lifecycle
 */

import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

/**
 * Get or create a Prisma client instance
 * In development, reuses the same instance across hot reloads
 * In production, creates a single instance for the entire server
 */
export const db =
  globalForPrisma.prisma ||
  new PrismaClient({
    log:
      process.env.NODE_ENV === 'development'
        ? ['query', 'warn', 'error']
        : ['error'],
  });

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = db;
}

/**
 * Disconnect from the database
 * Should be called during graceful shutdown
 */
export async function disconnectDb() {
  await db.$disconnect();
}

/**
 * Execute a transaction with database operations
 * Ensures all operations complete or all rollback
 */
export async function executeTransaction<T>(
  callback: (prisma: PrismaClient) => Promise<T>
): Promise<T> {
  return db.$transaction(async (tx) => {
    return callback(tx as PrismaClient);
  });
}

export default db;
