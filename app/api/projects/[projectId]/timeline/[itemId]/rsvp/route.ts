import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db'
import { getFileViewer } from '@/lib/projects/files-server'
import { isCollaborator } from '@/lib/projects/access'
import { isPublicProject } from '@/lib/projects/public-view'
import { canRsvp, isUpcoming } from '@/lib/projects/meetings'
import { isUniqueViolation } from '@/lib/db/errors'

type Ctx = { params: Promise<{ projectId: string; itemId: string }> }

async function load(ctx: Ctx) {
  const session = await auth()
  if (!session?.user?.id) return { error: NextResponse.json({ success: false, error: 'Sign in to RSVP.' }, { status: 401 }) }
  const { projectId, itemId } = await ctx.params
  const item = await prisma.projectTimelineItem.findFirst({ where: { id: itemId, projectId }, select: { id: true, kind: true, isOpen: true, startAt: true, endAt: true, allDay: true, project: { select: { visibility: true, layoutConfig: true } } } })
  const viewer = await getFileViewer(projectId, session.user.id)
  if (!item || !viewer) return { error: NextResponse.json({ success: false, error: 'Meeting not found.' }, { status: 404 }) }
  if (!canRsvp({ kind: item.kind, isOpen: item.isOpen && isPublicProject(item.project) }, { isTeam: isCollaborator(viewer) })) return { error: NextResponse.json({ success: false, error: 'This meeting is not open to RSVPs.' }, { status: 403 }) }
  return { userId: session.user.id, projectId, item }
}

// GET - Whether the signed-in person is going, and how many are
export async function GET(_request: NextRequest, ctx: Ctx) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in to RSVP.' }, { status: 401 })
  const { itemId } = await ctx.params
  const [mine, count] = await Promise.all([
    prisma.projectTimelineRsvp.findUnique({ where: { itemId_userId: { itemId, userId: session.user.id } }, select: { id: true } }),
    prisma.projectTimelineRsvp.count({ where: { itemId } }),
  ])
  return NextResponse.json({ success: true, data: { going: !!mine, count } }, { headers: { 'Cache-Control': 'no-store' } })
}

// POST - RSVP. Attending counts toward the person's standing; there is no cap.
export async function POST(_request: NextRequest, ctx: Ctx) {
  try {
    const r = await load(ctx)
    if ('error' in r) return r.error
    if (!r.item.startAt || !isUpcoming({ startAt: r.item.startAt, endAt: r.item.endAt, allDay: r.item.allDay })) {
      return NextResponse.json({ success: false, error: 'This meeting has already happened.' }, { status: 400 })
    }
    const existing = await prisma.projectTimelineRsvp.findUnique({ where: { itemId_userId: { itemId: r.item.id, userId: r.userId } } })
    if (!existing) {
      try {
        await prisma.$transaction([
          prisma.projectTimelineRsvp.create({ data: { itemId: r.item.id, userId: r.userId } }),
          prisma.projectContribution.create({ data: { projectId: r.projectId, userId: r.userId, type: 'MEETING_ATTENDED', referenceId: r.item.id, points: 1 } }),
        ])
      } catch (error) {
        // A parallel second tap saved the RSVP (and its credit) first: that is a success.
        // The transaction rolled back this one, so the credit isn't counted twice.
        if (!isUniqueViolation(error)) throw error
      }
    }
    const count = await prisma.projectTimelineRsvp.count({ where: { itemId: r.item.id } })
    return NextResponse.json({ success: true, data: { going: true, count } })
  } catch (error) {
    console.error('Error saving RSVP:', error)
    return NextResponse.json({ success: false, error: 'Could not save your RSVP.' }, { status: 500 })
  }
}

// DELETE - Cancel an RSVP (and the credit that came with it)
export async function DELETE(_request: NextRequest, ctx: Ctx) {
  try {
    const session = await auth()
    if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 })
    const { projectId, itemId } = await ctx.params
    await prisma.$transaction([
      prisma.projectTimelineRsvp.deleteMany({ where: { itemId, userId: session.user.id, item: { projectId } } }),
      prisma.projectContribution.deleteMany({ where: { projectId, userId: session.user.id, type: 'MEETING_ATTENDED', referenceId: itemId } }),
    ])
    const count = await prisma.projectTimelineRsvp.count({ where: { itemId } })
    return NextResponse.json({ success: true, data: { going: false, count } })
  } catch (error) {
    console.error('Error cancelling RSVP:', error)
    return NextResponse.json({ success: false, error: 'Could not cancel your RSVP.' }, { status: 500 })
  }
}
