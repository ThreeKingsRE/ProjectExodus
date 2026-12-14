import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db'
import { getFileViewer } from '@/lib/projects/files-server'
import { isCollaborator } from '@/lib/projects/access'
import { parseReview, publishGate } from '@/lib/projects/changes'
import { approvalsNeededFrom } from '@/lib/projects/changes-server'

type Ctx = { params: Promise<{ projectId: string; fileId: string }> }

async function team(ctx: Ctx) {
  const session = await auth()
  if (!session?.user?.id) return { error: NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 }) }
  const { projectId, fileId } = await ctx.params
  const viewer = await getFileViewer(projectId, session.user.id)
  if (!viewer || !isCollaborator(viewer)) return { error: NextResponse.json({ success: false, error: 'Reviews are for the team.' }, { status: 403 }) }
  const file = await prisma.projectFile.findFirst({ where: { id: fileId, projectId }, select: { id: true, createdById: true, title: true } })
  if (!file) return { error: NextResponse.json({ success: false, error: 'File not found.' }, { status: 404 }) }
  return { projectId, fileId, userId: session.user.id, file }
}

async function summary(projectId: string, fileId: string, createdById: string) {
  const [project, reviews, teamRows] = await Promise.all([
    prisma.project.findUnique({ where: { id: projectId }, select: { layoutConfig: true } }),
    prisma.projectReview.findMany({ where: { fileId }, orderBy: { updatedAt: 'desc' }, include: { user: { select: { name: true } } } }),
    prisma.projectMember.findMany({ where: { projectId, role: { in: ['CONTRIBUTOR', 'MODERATOR', 'ADMIN', 'OWNER'] } }, select: { userId: true } }),
  ])
  const needed = approvalsNeededFrom(project?.layoutConfig)
  const teamIds = new Set(teamRows.map((t: { userId: string }) => t.userId))
  const gate = publishGate(needed, reviews, id => teamIds.has(id) && id !== createdById)
  return {
    needed,
    approvals: reviews.filter((r: any) => r.verdict === 'APPROVE' && teamIds.has(r.userId) && r.userId !== createdById).length,
    ready: gate.ok,
    blocked: gate.ok ? null : gate.reason,
    reviews: reviews.map((r: any) => ({ userId: r.userId, name: r.user?.name || 'A teammate', verdict: r.verdict, comment: r.comment, at: r.updatedAt })),
  }
}

// GET - Reviews on a file and whether it may go Public
export async function GET(_request: NextRequest, ctx: Ctx) {
  const t = await team(ctx)
  if ('error' in t) return t.error
  return NextResponse.json({ success: true, data: { ...(await summary(t.projectId, t.fileId, t.file.createdById)), me: t.userId } }, { headers: { 'Cache-Control': 'no-store' } })
}

// POST - Approve, ask for changes, or comment. One current verdict per person.
export async function POST(request: NextRequest, ctx: Ctx) {
  try {
    const t = await team(ctx)
    if ('error' in t) return t.error
    const parsed = parseReview(await request.json().catch(() => null))
    if (!parsed.ok) return NextResponse.json({ success: false, error: parsed.error }, { status: 400 })
    await prisma.projectReview.upsert({
      where: { fileId_userId: { fileId: t.fileId, userId: t.userId } },
      create: { fileId: t.fileId, userId: t.userId, ...parsed.data },
      update: parsed.data,
    })
    return NextResponse.json({ success: true, data: { ...(await summary(t.projectId, t.fileId, t.file.createdById)), me: t.userId } })
  } catch (error) {
    console.error('Error saving review:', error)
    return NextResponse.json({ success: false, error: 'Could not save your review.' }, { status: 500 })
  }
}

// DELETE - Take back your own review
export async function DELETE(_request: NextRequest, ctx: Ctx) {
  const t = await team(ctx)
  if ('error' in t) return t.error
  await prisma.projectReview.deleteMany({ where: { fileId: t.fileId, userId: t.userId } })
  return NextResponse.json({ success: true })
}
