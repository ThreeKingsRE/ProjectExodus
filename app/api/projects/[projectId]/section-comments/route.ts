import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db'
import { involvementContext } from '@/lib/projects/involvement-server'
import { canManageInvolvement } from '@/lib/projects/involvement'
import { COMMENT_POINT_CAP, COMMENTS_PER_HOUR, canDeleteComment, parseCommentInput } from '@/lib/projects/section-comments'

type Ctx = { params: Promise<{ projectId: string }> }

// GET - ?counts=1 gives the number of comments in every section; ?section=<key> gives that section's comments
export async function GET(request: NextRequest, { params }: Ctx) {
  try {
    const { projectId } = await params
    const session = await auth()
    const ctx = await involvementContext(projectId, session?.user?.id)
    if (!ctx || !ctx.canSee) return NextResponse.json({ success: true, data: { counts: {}, comments: [], canComment: false } })
    const canComment = !!session?.user?.id
    if (request.nextUrl.searchParams.get('counts')) {
      const rows = await prisma.projectSectionComment.groupBy({ by: ['sectionKey'], where: { projectId }, _count: { _all: true } })
      const counts = Object.fromEntries(rows.map((r: { sectionKey: string; _count: { _all: number } }) => [r.sectionKey, r._count._all]))
      return NextResponse.json({ success: true, data: { counts, canComment } }, { headers: { 'Cache-Control': 'no-store' } })
    }
    const section = request.nextUrl.searchParams.get('section') ?? ''
    if (!/^[a-z0-9][a-z0-9-]{0,39}$/.test(section)) return NextResponse.json({ success: false, error: 'Unknown section.' }, { status: 400 })
    const rows = await prisma.projectSectionComment.findMany({
      where: { projectId, sectionKey: section }, orderBy: { createdAt: 'asc' }, take: 100,
      select: { id: true, body: true, createdAt: true, userId: true, user: { select: { name: true } } },
    })
    const viewer = { userId: session?.user?.id ?? null, isManager: canManageInvolvement(ctx.access) }
    const comments = rows.map((c: any) => ({ id: c.id, body: c.body, createdAt: c.createdAt, author: c.user?.name || 'Member', canDelete: canDeleteComment(c, viewer), mine: !!viewer.userId && c.userId === viewer.userId }))
    return NextResponse.json({ success: true, data: { comments, canComment } }, { headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    console.error('Error loading section comments:', error)
    return NextResponse.json({ success: false, error: 'Could not load comments.' }, { status: 500 })
  }
}

// POST - Any signed-in person who can see the initiative may leave feedback on a section
export async function POST(request: NextRequest, { params }: Ctx) {
  try {
    const session = await auth()
    if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in to comment.' }, { status: 401 })
    const { projectId } = await params
    const ctx = await involvementContext(projectId, session.user.id)
    if (!ctx || !ctx.canSee) return NextResponse.json({ success: false, error: 'Not found.' }, { status: 404 })
    const parsed = parseCommentInput(await request.json().catch(() => null))
    if (!parsed.ok) return NextResponse.json({ success: false, error: parsed.error }, { status: 400 })
    const recent = await prisma.projectSectionComment.count({ where: { projectId, userId: session.user.id, createdAt: { gte: new Date(Date.now() - 3600000) } } })
    if (recent >= COMMENTS_PER_HOUR) return NextResponse.json({ success: false, error: 'You are commenting quickly. Try again in a little while.' }, { status: 429 })
    const comment = await prisma.projectSectionComment.create({ data: { projectId, userId: session.user.id, ...parsed.data } })
    // Feedback earns a point each, up to a cap, so it counts toward a level without being farmable.
    const earned = await prisma.projectContribution.count({ where: { projectId, userId: session.user.id, type: 'SECTION_COMMENTED' } })
    if (earned < COMMENT_POINT_CAP) await prisma.projectContribution.create({ data: { projectId, userId: session.user.id, type: 'SECTION_COMMENTED', referenceId: comment.id, points: 1 } }).catch(() => null)
    return NextResponse.json({ success: true, data: { id: comment.id } }, { status: 201 })
  } catch (error) {
    console.error('Error adding section comment:', error)
    return NextResponse.json({ success: false, error: 'Could not post your comment.' }, { status: 500 })
  }
}

// DELETE - ?id= The author or a manager removes a comment
export async function DELETE(request: NextRequest, { params }: Ctx) {
  try {
    const session = await auth()
    if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 })
    const { projectId } = await params
    const id = request.nextUrl.searchParams.get('id') ?? ''
    const ctx = await involvementContext(projectId, session.user.id)
    const comment = ctx && id ? await prisma.projectSectionComment.findFirst({ where: { id, projectId }, select: { id: true, userId: true } }) : null
    if (!ctx || !comment) return NextResponse.json({ success: false, error: 'Not found.' }, { status: 404 })
    if (!canDeleteComment(comment, { userId: session.user.id, isManager: canManageInvolvement(ctx.access) })) return NextResponse.json({ success: false, error: 'Only the author or a manager can remove this.' }, { status: 403 })
    await prisma.$transaction([
      prisma.projectSectionComment.delete({ where: { id: comment.id } }),
      prisma.projectContribution.deleteMany({ where: { projectId, userId: comment.userId, type: 'SECTION_COMMENTED', referenceId: comment.id } }),
    ])
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error removing section comment:', error)
    return NextResponse.json({ success: false, error: 'Could not remove it.' }, { status: 500 })
  }
}
