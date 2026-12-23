import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { auth } from '@/auth'
import { prisma } from '@/lib/kids/db'
import { KID_COOKIE, verifyKidSession, type KidClaims } from './session'
import { KIDS_HOST } from './site'

export function json(data: unknown, status = 200) {
  return NextResponse.json(data, { status, headers: { 'Cache-Control': 'no-store' } })
}
export const deny = (error: string, status = 400) => json({ success: false, error }, status)

/** Requests that change something must come from a page of this site (not another site's form). */
export function sameOrigin(request: NextRequest): boolean {
  const origin = request.headers.get('origin')
  if (!origin) return false
  try {
    return new URL(origin).host === request.headers.get('host')
  } catch {
    return false
  }
}

export function isKidsHostRequest(request: NextRequest): boolean {
  return (request.headers.get('host') || '').toLowerCase() === KIDS_HOST
}

/**
 * The signed-in grown-up, for the grown-ups' area on the main site. Never answers on the kids
 * domain: grown-up accounts don't exist there. Requires a verified email, because consent is
 * confirmed through that inbox.
 */
export async function requireGrownUp(request: NextRequest) {
  if (isKidsHostRequest(request)) return { error: deny('Not found.', 404) } as const
  const session = await auth()
  if (!session?.user?.id) return { error: deny('Sign in first.', 401) } as const
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { id: true, email: true, emailVerified: true, name: true, deletionStatus: true },
  })
  if (!user || user.deletionStatus === 'REQUESTED') return { error: deny('Sign in first.', 401) } as const
  if (!user.emailVerified || !user.email) {
    return { error: deny('Please verify your email address first. We send the consent link there.', 403) } as const
  }
  return { user } as const
}

/** The kid's signed session from the cookie (signature check only, no database). */
export async function readKid(): Promise<KidClaims | null> {
  const store = await cookies()
  return verifyKidSession(store.get(KID_COOKIE)?.value)
}

/** The kid, checked against the database (still exists, family active, not signed out everywhere). */
export async function requireKid() {
  const claims = await readKid()
  if (!claims) return { error: deny('Not signed in.', 401) } as const
  const kid = await prisma.kidAccount.findUnique({
    where: { id: claims.kid },
    select: { id: true, familyId: true, sessionVersion: true, needsGrownUp: true, gradeBand: true, family: { select: { status: true } } },
  })
  if (!kid || kid.familyId !== claims.fam || kid.sessionVersion !== claims.v || kid.family.status !== 'ACTIVE') {
    return { error: deny('Not signed in.', 401), clear: true } as const
  }
  return { kid, claims } as const
}
