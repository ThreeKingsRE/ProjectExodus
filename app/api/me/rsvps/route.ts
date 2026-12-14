import { NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db'
import { calendarLinks, joinProvider } from '@/lib/projects/meetings'

// GET - The signed-in person's meeting RSVPs (their own Project Exodus calendar)
export async function GET() {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 })
  const rows = await prisma.projectTimelineRsvp.findMany({
    where: { userId: session.user.id, item: { startAt: { not: null } } },
    orderBy: { item: { startAt: 'asc' } },
    take: 200,
    select: { item: { select: { id: true, projectId: true, title: true, description: true, location: true, joinUrl: true, startAt: true, endAt: true, allDay: true, project: { select: { name: true, slug: true } } } } },
  })
  const meetings = rows.map((r: any) => ({
    id: r.item.id, title: r.item.title, startAt: r.item.startAt, endAt: r.item.endAt, allDay: r.item.allDay,
    location: r.item.location, joinUrl: r.item.joinUrl, provider: joinProvider(r.item.joinUrl),
    initiative: { name: r.item.project.name, slug: r.item.project.slug, id: r.item.projectId },
    calendar: calendarLinks(r.item, `/api/projects/${r.item.projectId}/timeline/${r.item.id}/ics`),
  }))
  return NextResponse.json({ success: true, data: { meetings } }, { headers: { 'Cache-Control': 'no-store' } })
}
