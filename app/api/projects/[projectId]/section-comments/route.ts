import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db'
import { involvementContext } from '@/lib/projects/involvement-server'
import { canManageInvolvement } from '@/lib/projects/involvement'
import { notifyInitiative } from '@/lib/projects/notify-server'
import { createNotification } from '@/lib/notifications'
import { isPublicProject } from '@/lib/projects/public-view'
import { COMMENT_POINT_CAP, COMMENTS_PER_HOUR, canDeleteComment, conversationWith, excerpt, findDuplicateComment, parseCommentInput, replyTargetError } from '@/lib/projects/section-comments'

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
      select: { id: true, body: true, createdAt: true, userId: true, parentId: true, user: { select: { name: true } } },
    })
    const viewer = { userId: session?.user?.id ?? null, isManager: canManageInvolvement(ctx.access) }
    const comments = rows.map((c: any) => ({ id: c.id, body: c.body, createdAt: c.createdAt, author: c.user?.name || 'Member', parentId: c.parentId, canDelete: canDeleteComment(c, viewer), mine: !!viewer.userId && c.userId === viewer.userId }))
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
    let parent: { userId: string } | null = null
    if (parsed.data.parentId) {
      const found = await prisma.projectSectionComment.findUnique({ where: { id: parsed.data.parentId }, select: { projectId: true, sectionKey: true, parentId: true, userId: true } })
      const problem = replyTargetError(found, projectId, parsed.data.sectionKey)
      if (problem || !found) return NextResponse.json({ success: false, error: problem ?? 'That comment is gone.' }, { status: 400 })
      parent = found
    }
    // One transaction per person and initiative (advisory lock), so a double tap can't post the same
    // comment twice: the second submit finds the first and answers with it. The same read gives the
    // hourly count, so this costs no extra query beyond the lock.
    const userId = session.user.id
    const outcome = await prisma.$transaction(async (tx: typeof prisma) => {
      await tx.$queryRaw`SELECT 1 AS locked FROM (SELECT pg_advisory_xact_lock(hashtext(${`section-comment:${projectId}:${userId}`}))) AS l`
      const recent = await tx.projectSectionComment.findMany({
        where: { projectId, userId, createdAt: { gte: new Date(Date.now() - 3600000) } },
        orderBy: { createdAt: 'desc' }, take: COMMENTS_PER_HOUR,
        select: { id: true, sectionKey: true, parentId: true, body: true, createdAt: true },
      })
      const duplicate = findDuplicateComment(recent, parsed.data)
      if (duplicate) return { duplicate }
      if (recent.length >= COMMENTS_PER_HOUR) return { limited: true as const }
      return { comment: await tx.projectSectionComment.create({ data: { projectId, userId, ...parsed.data } }) }
    })
    if ('duplicate' in outcome && outcome.duplicate) return NextResponse.json({ success: true, data: { id: outcome.duplicate.id } }, { status: 201 })
    if ('limited' in outcome) return NextResponse.json({ success: false, error: 'You are commenting quickly. Try again in a little while.' }, { status: 429 })
    const comment = outcome.comment!
    // Feedback earns a point each, up to a cap, so it counts toward a level without being farmable.
    const earned = await prisma.projectContribution.count({ where: { projectId, userId: session.user.id, type: 'SECTION_COMMENTED' } })
    if (earned < COMMENT_POINT_CAP) await prisma.projectContribution.create({ data: { projectId, userId: session.user.id, type: 'SECTION_COMMENTED', referenceId: comment.id, points: 1 } }).catch(() => null)
    // Tell the right people: everyone in the conversation about a reply, the owners and managers about new feedback.
    const who = session.user.name || 'Someone'
    const quote = excerpt(parsed.data.body)
    const anchor = `#comments-${parsed.data.sectionKey}`
    if (parent) {
      const siblings: { userId: string }[] = await prisma.projectSectionComment.findMany({ where: { parentId: parsed.data.parentId }, select: { userId: true }, orderBy: { createdAt: 'desc' }, take: 100 })
      const people = conversationWith(parent, siblings, session.user.id)
      if (people.length) {
        const rows: { userId: string }[] = await prisma.projectMember.findMany({ where: { projectId, userId: { in: people } }, select: { userId: true } })
        const members = rows.map(r => r.userId)
        if (members.length) notifyInitiative({ projectId, actorId: session.user.id, kind: 'REPLY', title: `${who} replied on "${parsed.data.sectionTitle}"`, detail: quote, audience: 'followers_and_team', anchor, onlyUserIds: members })
        // Someone who comments without following has no email settings here, so they get the bell note only.
        const others = people.filter(id => !members.includes(id))
        if (others.length) {
          const project = await prisma.project.findUnique({ where: { id: projectId }, select: { name: true, slug: true, visibility: true, layoutConfig: true } })
          // If the initiative has gone private since, people outside it are not told what is said there.
          if (project && isPublicProject(project)) await Promise.all(others.map(userId => createNotification({ userId, type: 'COMMENT_REPLY', title: `Reply: ${who} replied on "${parsed.data.sectionTitle}"`.slice(0, 160), message: `${quote} · ${project.name}`, link: `/initiatives/${encodeURIComponent(project.slug)}${anchor}` })))
        }
      }
    } else {
      notifyInitiative({ projectId, actorId: session.user.id, kind: 'COMMENT', title: `${who} commented on "${parsed.data.sectionTitle}"`, detail: quote, audience: 'managers', anchor, emailOncePerHours: 24 })
    }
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
    // Removing a comment removes the replies under it, along with the points they earned.
    const replies: { id: string }[] = await prisma.projectSectionComment.findMany({ where: { parentId: comment.id }, select: { id: true }, take: 500 })
    const gone = [comment.id, ...replies.map(r => r.id)]
    await prisma.$transaction([
      prisma.projectSectionComment.delete({ where: { id: comment.id } }),
      prisma.projectContribution.deleteMany({ where: { projectId, type: 'SECTION_COMMENTED', referenceId: { in: gone } } }),
    ])
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error removing section comment:', error)
    return NextResponse.json({ success: false, error: 'Could not remove it.' }, { status: 500 })
  }
}
