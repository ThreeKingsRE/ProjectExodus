import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db'
import { involvementContext } from '@/lib/projects/involvement-server'
import { tellModerators } from '@/lib/projects/reports-server'
import { OPEN_REPORT, REPORTS_PER_HOUR, buildReportReason, parseReportInput, priorityFor } from '@/lib/projects/reports'

// POST - A signed-in person reports an initiative or one of its comments to the site's moderators.
// Reports are only about conduct (threats, illegal content, harassment, scams, copyright, spam), never about disagreement.
export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    const userId = session?.user?.id
    if (!userId) return NextResponse.json({ success: false, error: 'Sign in to report something.' }, { status: 401 })
    const parsed = parseReportInput(await request.json().catch(() => null))
    if (!parsed.ok) return NextResponse.json({ success: false, error: parsed.error }, { status: 400 })
    const { target, contentId, reason, details } = parsed.data

    const recent = await prisma.report.count({ where: { reporterId: userId, createdAt: { gte: new Date(Date.now() - 3600000) } } })
    if (recent >= REPORTS_PER_HOUR) return NextResponse.json({ success: false, error: 'You have sent several reports. Try again in a little while.' }, { status: 429 })

    let projectId = contentId
    let excerpt: string | undefined
    if (target === 'initiative_comment') {
      const comment = await prisma.projectSectionComment.findUnique({ where: { id: contentId }, select: { projectId: true, userId: true, body: true } })
      if (!comment) return NextResponse.json({ success: false, error: 'Not found.' }, { status: 404 })
      if (comment.userId === userId) return NextResponse.json({ success: false, error: 'You can remove your own comment instead.' }, { status: 400 })
      projectId = comment.projectId
      excerpt = comment.body
    }
    // Only people who can see the initiative can report it or what is inside it
    const ctx = await involvementContext(projectId, userId)
    if (!ctx || !ctx.canSee) return NextResponse.json({ success: false, error: 'Not found.' }, { status: 404 })
    const project = await prisma.project.findUnique({ where: { id: projectId }, select: { name: true, slug: true, creatorId: true } })
    if (!project) return NextResponse.json({ success: false, error: 'Not found.' }, { status: 404 })
    if (target === 'initiative' && project.creatorId === userId) return NextResponse.json({ success: false, error: 'This is your own initiative.' }, { status: 400 })

    const contentType = target
    const open = await prisma.report.findFirst({ where: { reporterId: userId, contentType, contentId, status: { in: [...OPEN_REPORT] } }, select: { id: true } })
    if (open) return NextResponse.json({ success: true, data: { alreadyReported: true } })

    const report = await prisma.report.create({
      data: {
        reporterId: userId, contentType, contentId,
        priority: priorityFor(reason),
        reason: buildReportReason({ reason, details, excerpt, path: `/initiatives/${project.slug ?? projectId}` }),
      },
      select: { id: true },
    })
    tellModerators({ reportId: report.id, reporterId: userId, reason, priority: priorityFor(reason), contentType, initiative: project.name })
    return NextResponse.json({ success: true, data: { alreadyReported: false } }, { status: 201 })
  } catch (error) {
    console.error('Error creating report:', error)
    return NextResponse.json({ success: false, error: 'Could not send your report.' }, { status: 500 })
  }
}
