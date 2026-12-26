import type { PrismaClient } from '@prisma/client'
import { prisma as untyped } from '@/lib/db/prisma'

/** The app's Prisma client, typed, so the kids' queries are checked by the compiler. */
export const prisma = untyped as PrismaClient
