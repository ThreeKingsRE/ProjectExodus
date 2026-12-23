import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db/prisma'
import { rateLimit, rateLimitResponse } from '@/lib/rate-limit'
import { withReviews } from '@/lib/career/reviews'
import { MAX_PINNED, parsePostInput } from '@/lib/career/career'
import { careerChanged, getOrCreateProfile, ownerPost, postInclude, setPeople, toDbPost } from '@/lib/career/server'

/** The business page to act as, if the signed-in member runs it. undefined = not theirs. */
async function actingAs(userId: string, businessId: unknown): Promise<{ id: string; handle: string } | null | undefined> {
  if (!businessId) return null
  if (typeof businessId !== 'string') return undefined
  const b = await prisma.careerBusiness.findFirst({ where: { id: businessId, ownerId: userId }, select: { id: true, handle: true } })
  return b ?? undefined
}

// GET /api/career/posts[?business=<id>] - my work posts, or a business page's I run,
// pinned first then newest, with vouch states
export async function GET(request: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 })
  const as = await actingAs(session.user.id, request.nextUrl.searchParams.get('business'))
  if (as === undefined) return NextResponse.json({ success: false, error: 'Business page not found.' }, { status: 404 })
  const posts = await prisma.careerPost.findMany({
    where: as ? { businessId: as.id } : { userId: session.user.id, businessId: null },
    orderBy: [{ pinned: 'desc' }, { createdAt: 'desc' }],
    take: 200,
    include: postInclude(),
  })
  return NextResponse.json({ success: true, data: await withReviews(posts.map(ownerPost)) }, { headers: { 'Cache-Control': 'private, no-store' } })
}

// POST /api/career/posts - photos and a caption, with optional details; businessId posts as that page
export async function POST(request: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 })
  const rl = await rateLimit(request, { id: `career-post-${session.user.id}`, limit: 60, windowSeconds: 3600 })
  if (!rl.success) return rateLimitResponse(rl.reset)
  const body = await request.json().catch(() => null)
  const as = await actingAs(session.user.id, (body as { businessId?: unknown } | null)?.businessId)
  if (as === undefined) return NextResponse.json({ success: false, error: 'Business page not found.' }, { status: 404 })
  const parsed = parsePostInput(body)
  if (!parsed.ok) return NextResponse.json({ success: false, error: parsed.error }, { status: 400 })
  const scope = as ? { businessId: as.id } : { userId: session.user.id, businessId: null }
  if (parsed.data.pinned && (await prisma.careerPost.count({ where: { ...scope, pinned: true } })) >= MAX_PINNED) {
    return NextResponse.json({ success: false, error: `You can pin up to ${MAX_PINNED} posts. Unpin one first.` }, { status: 400 })
  }
  const handle = as ? as.handle : (await getOrCreateProfile(session.user.id, session.user.name)).handle
  const post = await prisma.careerPost.create({ data: { userId: session.user.id, businessId: as?.id ?? null, ...toDbPost(parsed.data) } })
  await setPeople(post.id, { id: session.user.id, name: session.user.name ?? null }, parsed.data.people, `/career/${handle}`)
  careerChanged()
  const full = await prisma.careerPost.findUnique({ where: { id: post.id }, include: postInclude() })
  return NextResponse.json({ success: true, data: ownerPost(full) }, { status: 201 })
}
