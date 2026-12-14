import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { isPublicProject } from '@/lib/projects/public-view'
import { calendarLinks, joinProvider } from '@/lib/projects/meetings'

// GET - Upcoming meetings the organizers opened to the public. No sign-in needed.
export async function GET(_request: NextRequest, { params }: { params: Promise<{ projectId: string }> }) {
  try {
    const { projectId } = await params
    const project = await prisma.project.findUnique({ where: { id: projectId }, select: { visibility: true, layoutConfig: true } })
    if (!project || !isPublicProject(project)) return NextResponse.json({ success: true, data: { meetings: [] } })
    const now = new Date()
    const rows = await prisma.projectTimelineItem.findMany({
      where: { projectId, kind: 'EVENT', isOpen: true, startAt: { not: null }, OR: [{ endAt: { gte: now } }, { endAt: null, startAt: { gte: new Date(now.getTime() - 3600000) } }] },
      orderBy: { startAt: 'asc' },
      take: 10,
      select: { id: true, title: true, description: true, location: true, joinUrl: true, startAt: true, endAt: true, allDay: true, updatedAt: true, _count: { select: { rsvps: true } } },
    })
    const meetings = rows.map((m: any) => ({
      id: m.id, title: m.title, description: m.description, location: m.location, joinUrl: m.joinUrl, provider: joinProvider(m.joinUrl),
      startAt: m.startAt, endAt: m.endAt, allDay: m.allDay, going: m._count.rsvps,
      calendar: calendarLinks({ id: m.id, title: m.title, description: m.description, location: m.location, joinUrl: m.joinUrl, startAt: m.startAt, endAt: m.endAt, allDay: m.allDay }, `/api/projects/${projectId}/timeline/${m.id}/ics`),
    }))
    return NextResponse.json({ success: true, data: { meetings } }, { headers: { 'Cache-Control': 'public, max-age=60' } })
  } catch (error) {
    console.error('Error loading meetings:', error)
    return NextResponse.json({ success: false, error: 'Could not load meetings.' }, { status: 500 })
  }
}
