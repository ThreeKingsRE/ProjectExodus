import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db/prisma'
import { HANDLE_RE } from '@/lib/career/career'
import { parseProfileFields } from '@/lib/career/business'
import { savedLinks } from '@/lib/career/links'
import { careerChanged, getOrCreateProfile, handleTaken } from '@/lib/career/server'

const BUSINESS_SELECT = { id: true, handle: true, name: true, logo: true, headline: true, about: true, trades: true, serviceArea: true, links: true }

const shape = <T extends { links: unknown }>(row: T) => ({ ...row, links: savedLinks(row.links) })

// GET /api/career/profile - my worker profile (created on first visit) and the
// business pages I run, in one request, for the account switcher
export async function GET() {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 })
  const profile = await getOrCreateProfile(session.user.id, session.user.name)
  const [user, businesses] = await Promise.all([
    prisma.user.findUnique({ where: { id: session.user.id }, select: { name: true, image: true } }),
    prisma.careerBusiness.findMany({ where: { ownerId: session.user.id }, select: BUSINESS_SELECT, orderBy: { createdAt: 'asc' } }),
  ])
  return NextResponse.json({
    success: true,
    data: {
      ...shape(profile),
      person: { id: session.user.id, name: user?.name || 'Me', image: user?.image ?? null, handle: profile.handle },
      businesses: businesses.map(shape),
    },
  }, { headers: { 'Cache-Control': 'private, no-store' } })
}

// PUT /api/career/profile - change handle, headline, about, trades, service area, links
export async function PUT(request: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 })
  const profile = await getOrCreateProfile(session.user.id, session.user.name)
  const b = await request.json().catch(() => ({}))
  const data: Record<string, unknown> = { ...parseProfileFields(b) }
  if ('handle' in b) {
    const handle = String(b.handle ?? '').trim().toLowerCase()
    if (!HANDLE_RE.test(handle)) {
      return NextResponse.json({ success: false, error: 'Use 3–30 lowercase letters, numbers or dashes.' }, { status: 400 })
    }
    if (handle !== profile.handle && (await handleTaken(handle, { profileId: profile.id }))) {
      return NextResponse.json({ success: false, error: 'That link name is taken.' }, { status: 409 })
    }
    data.handle = handle
  }
  try {
    const updated = await prisma.careerProfile.update({ where: { id: profile.id }, data })
    careerChanged()
    return NextResponse.json({ success: true, data: shape(updated) })
  } catch (e: unknown) {
    if ((e as { code?: string })?.code === 'P2002') return NextResponse.json({ success: false, error: 'That link name is taken.' }, { status: 409 })
    throw e
  }
}
