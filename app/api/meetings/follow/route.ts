import { NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db'

// GET /api/meetings/follow?slug= -> is this place on my calendar, plus the join links
// for its meetings. Place pages are cached for everyone, so a member's parts load here.
export async function GET(request: Request) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ success: true, signedIn: false, following: false, joins: {} })
  const slug = new URL(request.url).searchParams.get('slug')
  const j = slug ? await prisma.jurisdiction.findUnique({ where: { slug }, select: { id: true } }) : null
  if (!j) return NextResponse.json({ success: false, error: 'Place not found.' }, { status: 404 })
  const now = Date.now()
  const [follow, withJoin] = await Promise.all([
    prisma.meetingCalendarFollow.findUnique({ where: { userId_jurisdictionId: { userId: session.user.id, jurisdictionId: j.id } }, select: { id: true } }),
    prisma.meeting.findMany({
      where: { jurisdictionId: j.id, joinUrl: { not: null }, startsAt: { gte: new Date(now - 3 * 365 * 86400000), lt: new Date(now + 400 * 86400000) } },
      select: { id: true, joinUrl: true }, take: 400,
    }),
  ])
  return NextResponse.json(
    { success: true, signedIn: true, following: !!follow, joins: Object.fromEntries(withJoin.map((m: { id: string; joinUrl: string | null }) => [m.id, m.joinUrl])) },
    { headers: { 'Cache-Control': 'private, no-store' } },
  )
}

// POST /api/meetings/follow { slug, follow: boolean } - add or remove a place on my calendar
export async function POST(request: Request) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in to build your own calendar.' }, { status: 401 })
  const b = await request.json().catch(() => ({}))
  const j = typeof b.slug === 'string' ? await prisma.jurisdiction.findUnique({ where: { slug: b.slug }, select: { id: true } }) : null
  if (!j) return NextResponse.json({ success: false, error: 'Place not found.' }, { status: 404 })
  if (b.follow === false) await prisma.meetingCalendarFollow.deleteMany({ where: { userId: session.user.id, jurisdictionId: j.id } })
  else {
    if ((await prisma.meetingCalendarFollow.count({ where: { userId: session.user.id } })) >= 60) return NextResponse.json({ success: false, error: 'Your calendar can hold up to 60 places.' }, { status: 400 })
    // skipDuplicates: an upsert with an empty update isn't atomic, so two parallel taps
    // could both try to insert. Already on the calendar is a success.
    await prisma.meetingCalendarFollow.createMany({ data: [{ userId: session.user.id, jurisdictionId: j.id }], skipDuplicates: true })
  }
  return NextResponse.json({ success: true, following: b.follow !== false })
}

// PATCH /api/meetings/follow { slug, remind: boolean } - turn reminders on or off for a place on my calendar
export async function PATCH(request: Request) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 })
  const b = await request.json().catch(() => ({}))
  const j = typeof b.slug === 'string' ? await prisma.jurisdiction.findUnique({ where: { slug: b.slug }, select: { id: true } }) : null
  if (!j || typeof b.remind !== 'boolean') return NextResponse.json({ success: false, error: 'Place not found.' }, { status: 404 })
  const r = await prisma.meetingCalendarFollow.updateMany({ where: { userId: session.user.id, jurisdictionId: j.id }, data: { remind: b.remind } })
  if (!r.count) return NextResponse.json({ success: false, error: 'Add this place to your calendar first.' }, { status: 400 })
  return NextResponse.json({ success: true, remind: b.remind })
}
