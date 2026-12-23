// Small helpers for Prisma error codes, used to make toggles and double taps idempotent.

/** The Prisma error code (P2002, P2025, ...) of an error, if it has one. */
export function prismaCode(error: unknown): string | undefined {
  const code = (error as { code?: unknown } | null)?.code
  return typeof code === 'string' ? code : undefined
}

/** A unique constraint failed: the row already exists (e.g. the other of two parallel taps won). */
export const isUniqueViolation = (error: unknown) => prismaCode(error) === 'P2002'

/** The row to update or delete is already gone. */
export const isRecordNotFound = (error: unknown) => prismaCode(error) === 'P2025'
