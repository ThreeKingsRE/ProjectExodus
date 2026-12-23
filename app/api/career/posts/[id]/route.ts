import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db/prisma'
import { MAX_PINNED, mergePostEdit, parsePostInput } from '@/lib/career/career'
import { careerChanged, getOrCreateProfile, ownerPost, postInclude, setPeople, toDbPost } from '@/lib/career/server'

type Ctx = { params: Promise<{ id: string }> }

async function own(id: string) {
  const session = await auth()
  if (!session?.user?.id) return { error: NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 }) }
  const post = await prisma.careerPost.findFirst({ where: { id, userId: session.user.id }, select: { id: true, pinned: true, businessId: true, business: { select: { handle: true } } } })
  if (!post) return { error: NextResponse.json({ success: false, error: 'Post not found.' }, { status: 404 }) }
  return { post, user: { id: session.user.id, name: session.user.name ?? null } }
}

// Pins count per page: a business page and the worker's own portfolio each get their own
const tooManyPins = async (userId: string, businessId: string | null) =>
  (await prisma.careerPost.count({ where: businessId ? { businessId, pinned: true } : { userId, businessId: null, pinned: true } })) >= MAX_PINNED

// PATCH /api/career/posts/[id]
//   { pinned: boolean } alone: pin or unpin
//   a full post: edit it. Changing vouched details changes the hash, so seals drop off.
export async function PATCH(request: NextRequest, { params }: Ctx) {
  const { id } = await params
  const o = await own(id)
  if (o.error) return o.error
  const body = await request.json().catch(() => null)
  if (!body || typeof body !== 'object') return NextResponse.json({ success: false, error: 'Nothing to change.' }, { status: 400 })
  const pinOnly = Object.keys(body).length === 1 && typeof body.pinned === 'boolean'
  if (pinOnly) {
    if (body.pinned && !o.post.pinned && (await tooManyPins(o.user.id, o.post.businessId))) {
      return NextResponse.json({ success: false, error: `You can pin up to ${MAX_PINNED} posts. Unpin one first.` }, { status: 400 })
    }
    await prisma.careerPost.update({ where: { id }, data: { pinned: body.pinned } })
  } else {
    // Fields the request leaves out keep their saved values (PATCH, not replace)
    const saved = await prisma.careerPost.findUnique({
      where: { id },
      select: { title: true, story: true, trades: true, role: true, startedOn: true, endedOn: true, place: true, materials: true, photos: true, visibility: true, pinned: true, people: { select: { userId: true } } },
    })
    if (!saved) return NextResponse.json({ success: false, error: 'Post not found.' }, { status: 404 })
    const day = (d: Date | null) => (d ? d.toISOString().slice(0, 10) : null)
    const merged = mergePostEdit({
      ...saved,
      startedOn: day(saved.startedOn),
      endedOn: day(saved.endedOn),
      people: saved.people.map((p: { userId: string }) => p.userId),
    }, body)
    const parsed = parsePostInput(merged)
    if (!parsed.ok) return NextResponse.json({ success: false, error: parsed.error }, { status: 400 })
    if (parsed.data.pinned && !o.post.pinned && (await tooManyPins(o.user.id, o.post.businessId))) {
      return NextResponse.json({ success: false, error: `You can pin up to ${MAX_PINNED} posts. Unpin one first.` }, { status: 400 })
    }
    await prisma.careerPost.update({ where: { id }, data: toDbPost(parsed.data) })
    // Tagged crewmates change only when the request says who they are
    if (Object.prototype.hasOwnProperty.call(body, 'people')) {
      const handle = o.post.business?.handle ?? (await getOrCreateProfile(o.user.id, o.user.name)).handle
      await setPeople(id, o.user, parsed.data.people, `/career/${handle}`)
    }
  }
  careerChanged()
  const post = await prisma.careerPost.findUnique({ where: { id }, include: postInclude() })
  return NextResponse.json({ success: true, data: ownerPost(post) })
}

// DELETE /api/career/posts/[id]
export async function DELETE(_request: NextRequest, { params }: Ctx) {
  const { id } = await params
  const o = await own(id)
  if (o.error) return o.error
  await prisma.careerPost.delete({ where: { id } })
  careerChanged()
  return NextResponse.json({ success: true })
}
