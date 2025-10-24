/**
 * @file prisma.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Prisma client initialization for Next.js 16 with TypeScript.
 *
 * @since 2025-10-24
 * @updated 2025-10-24
 *
 * @see {@link https://www.prisma.io/docs/guides/nextjs | Prisma Client Compatibility with Next.js 16}
 */
// ---------- IMPORTS
import { PrismaClient } from '@prisma/client';

// ---------- CONSTANTS
/**
 * Global object for Prisma client.
 */
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// ---------- PRISMA CLIENT
/**
 * Prisma client instance.
 */
export const prisma = globalForPrisma.prisma ?? new PrismaClient();

// ---------- CONDITIONAL ASSIGNMENT
/**
 * Conditional assignment for Prisma client.
 */
if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}
