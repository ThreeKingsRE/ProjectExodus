import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db'
import { getFileViewer } from '@/lib/projects/files-server'
import { isCollaborator } from '@/lib/projects/access'
import { isPublicProject } from '@/lib/projects/public-view'
import { meetingIcs } from '@/lib/projects/meetings'

// GET - A calendar file (.ics) for one meeting. Open meetings are public; others need a team seat.
export async function GET(request: NextRequest, { params }: { params: Promise<{ projectId: string; itemId: string }> }) {
  const { projectId, itemId } = await params
  const item = await prisma.projectTimelineItem.findFirst({
    where: { id: itemId, projectId, kind: 'EVENT' },
    include: { project: { select: { name: true, slug: true, visibility: true, layoutConfig: true } } },
  })
  const notFound = () => new NextResponse('Not found', { status: 404 })
  if (!item || !item.startAt) return notFound()
  if (!(item.isOpen && isPublicProject(item.project))) {
    const session = await auth()
    const viewer = session?.user?.id ? await getFileViewer(projectId, session.user.id) : null
    if (!viewer || !isCollaborator(viewer)) return notFound()
  }
  const origin = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || request.nextUrl.origin
  const body = meetingIcs(item.project.name, {
    id: item.id, title: item.title, description: item.description, location: item.location, joinUrl: item.joinUrl,
    startAt: item.startAt, endAt: item.endAt, allDay: item.allDay, updatedAt: item.updatedAt,
  }, `${origin}/community/projects/${item.project.slug}`)
  return new NextResponse(body, { headers: { 'Content-Type': 'text/calendar; charset=utf-8', 'Content-Disposition': 'attachment; filename="meeting.ics"', 'Cache-Control': 'no-store' } })
}
