import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db'
import { hasPermission } from '@/lib/permissions'
import { logReportResolution } from '@/lib/audit'
import type { Prisma } from '@prisma/client'
import { OPEN_REPORT, REPORT_NOTE_MAX, reportOutcome } from '@/lib/projects/reports'
import { lookUpReported, tellReporters } from '@/lib/projects/reports-server'

// Get single report details
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const canView = await hasPermission(session.user.id, 'reports.view')
    if (!canView) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const report = await prisma.report.findUnique({
      where: { id },
      include: {
        reporter: {
          select: { id: true, name: true, email: true, image: true }
        },
        assignedTo: {
          select: { id: true, name: true, email: true, image: true }
        },
        resolvedBy: {
          select: { id: true, name: true, image: true }
        }
      }
    })

    if (!report) {
      return NextResponse.json({ error: 'Report not found' }, { status: 404 })
    }

    // Fetch the reported content details
    let reportedContent = null
    try {
      switch (report.contentType) {
        case 'user':
          reportedContent = await prisma.user.findUnique({
            where: { id: report.contentId },
            select: { id: true, name: true, email: true, image: true, bio: true }
          })
          break
        case 'product':
          reportedContent = await prisma.userProduct.findUnique({
            where: { id: report.contentId },
            select: { id: true, name: true, description: true, images: true, seller: { select: { id: true, name: true } } }
          })
          break
        case 'article':
          reportedContent = await prisma.article.findUnique({
            where: { id: report.contentId },
            select: { id: true, title: true, excerpt: true, author: { select: { id: true, name: true } } }
          })
          break
        case 'comment':
          reportedContent = await prisma.comment.findUnique({
            where: { id: report.contentId },
            select: { id: true, content: true, author: { select: { id: true, name: true } } }
          })
          break
        case 'initiative_comment':
          reportedContent = await prisma.projectSectionComment.findUnique({
            where: { id: report.contentId },
            select: { id: true, body: true, user: { select: { id: true, name: true } } }
          })
          break
        case 'post':
          reportedContent = await prisma.socialPost.findUnique({
            where: { id: report.contentId },
            select: { id: true, content: true, author: { select: { id: true, name: true } } }
          })
          break
      }
    } catch (e) {
      console.error('Failed to fetch reported content:', e)
    }

    return NextResponse.json({ report, reportedContent })
  } catch (error) {
    console.error('Failed to fetch report:', error)
    return NextResponse.json(
      { error: 'Failed to fetch report' },
      { status: 500 }
    )
  }
}

/** Resolve or dismiss a report, then tell the person who sent it. Removing the comment closes every open report about it. */
async function decide({ id, moderatorId, decision, note, remove, ip }: { id: string; moderatorId: string; decision: 'RESOLVED' | 'DISMISSED'; note?: string; remove: boolean; ip?: string }) {
  const report = await prisma.report.findUnique({ where: { id }, select: { contentType: true, contentId: true, reporterId: true } })
  if (!report) return NextResponse.json({ error: 'Report not found' }, { status: 404 })
  // Removing a reported initiative comment is a deliberate step: it needs a resolved report and a written reason.
  if (remove && report.contentType !== 'initiative_comment') return NextResponse.json({ error: 'Only reported initiative comments can be removed here.' }, { status: 400 })
  if (remove && (decision !== 'RESOLVED' || !note)) return NextResponse.json({ error: 'Write the reason for removing it first.' }, { status: 400 })

  const about = (await lookUpReported([report])).get(report.contentId)!
  const closed = { status: decision, resolvedAt: new Date(), resolvedById: moderatorId, resolutionNote: note }
  const done = await prisma.$transaction(async (tx: Prisma.TransactionClient) => {
    // Two moderators can have the same report open. Only the first decision counts, so nobody is told two things.
    const mine = await tx.report.updateMany({ where: { id, status: { in: [...OPEN_REPORT] } }, data: closed })
    if (mine.count === 0) return null
    if (!remove) return { removed: false, others: [] as { id: string; reporterId: string }[] }
    // Replies go with the comment, along with the points any of them earned
    const replies = await tx.projectSectionComment.findMany({ where: { parentId: report.contentId }, select: { id: true } })
    const removed = await tx.projectSectionComment.deleteMany({ where: { id: report.contentId } })
    await tx.projectContribution.deleteMany({ where: { type: 'SECTION_COMMENTED', referenceId: { in: [report.contentId, ...replies.map(r => r.id)] } } })
    const others = await tx.report.findMany({ where: { contentType: report.contentType, contentId: report.contentId, status: { in: [...OPEN_REPORT] } }, select: { id: true, reporterId: true } })
    await tx.report.updateMany({ where: { id: { in: others.map(o => o.id) } }, data: closed })
    return { removed: removed.count > 0, others }
  })
  if (!done) return NextResponse.json({ error: 'Another moderator already decided this one.' }, { status: 409 })

  const outcome = reportOutcome({ decision, removed: done.removed, stillThere: about.stillThere })
  for (const reportId of [id, ...done.others.map((o: { id: string }) => o.id)]) await logReportResolution(moderatorId, reportId, decision === 'RESOLVED' ? 'resolved' : 'dismissed', note, ip)
  tellReporters({ reporterIds: [report.reporterId, ...done.others.map((o: { reporterId: string }) => o.reporterId)], deciderId: moderatorId, contentType: report.contentType, outcome, initiative: about.initiative })
  return NextResponse.json({ success: true, outcome, alsoClosed: done.others.length })
}

// Update report (assign, change status, resolve)
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const canResolve = await hasPermission(session.user.id, 'reports.resolve')
    if (!canResolve) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const body = await request.json().catch(() => null)
    if (!body || typeof body !== 'object') return NextResponse.json({ error: 'Nothing to change.' }, { status: 400 })
    const { status, assignedToId, priority, resolutionNote, removeContent } = body
    if (status !== undefined && !['PENDING', 'REVIEWING', 'RESOLVED', 'DISMISSED'].includes(status)) return NextResponse.json({ error: 'Unknown status.' }, { status: 400 })
    if (priority !== undefined && !['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'].includes(priority)) return NextResponse.json({ error: 'Unknown priority.' }, { status: 400 })
    if (resolutionNote !== undefined && (typeof resolutionNote !== 'string' || resolutionNote.length > REPORT_NOTE_MAX)) return NextResponse.json({ error: `Keep the note under ${REPORT_NOTE_MAX} characters.` }, { status: 400 })

    if (status === 'RESOLVED' || status === 'DISMISSED') {
      return await decide({ id, moderatorId: session.user.id, decision: status, note: resolutionNote?.trim() || undefined, remove: removeContent === true, ip: request.headers.get('x-forwarded-for') || undefined })
    }
    if (removeContent === true) return NextResponse.json({ error: 'Write the reason for removing it first.' }, { status: 400 })

    const updateData: any = {}

    if (status) updateData.status = status

    if (assignedToId !== undefined) {
      updateData.assignedToId = assignedToId || null
      // If being assigned and status is PENDING, move to REVIEWING
      if (assignedToId) {
        const currentReport = await prisma.report.findUnique({
          where: { id },
          select: { status: true }
        })
        if (currentReport?.status === 'PENDING') {
          updateData.status = 'REVIEWING'
        }
      }
    }

    if (priority) {
      updateData.priority = priority
    }

    if (resolutionNote !== undefined) {
      updateData.resolutionNote = resolutionNote
    }

    const report = await prisma.report.update({
      where: { id },
      data: updateData,
      include: {
        reporter: {
          select: { id: true, name: true, email: true, image: true }
        },
        assignedTo: {
          select: { id: true, name: true, email: true, image: true }
        }
      }
    })

    return NextResponse.json({ success: true, report })
  } catch (error) {
    console.error('Failed to update report:', error)
    return NextResponse.json(
      { error: 'Failed to update report' },
      { status: 500 }
    )
  }
}

// Delete report (admin only)
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Only SUPER_ADMIN can delete reports
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { role: true }
    })

    if (user?.role !== 'SUPER_ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    await prisma.report.delete({
      where: { id }
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Failed to delete report:', error)
    return NextResponse.json(
      { error: 'Failed to delete report' },
      { status: 500 }
    )
  }
}
