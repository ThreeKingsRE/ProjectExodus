import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { auth } from '@/auth'

// GET /api/events/[eventId] - Get a specific event, by its id or by the slug in its page address
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ eventId: string }> }
) {
  try {
    const { eventId } = await params

    const event = await prisma.event.findFirst({
      where: { OR: [{ id: eventId }, { slug: eventId }] },
      include: {
        creator: {
          select: {
            id: true,
            name: true,
            image: true,
          },
        },
        attendees: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                image: true,
              },
            },
          },
          orderBy: { joinedAt: 'asc' },
        },
        _count: {
          select: {
            attendees: true,
          },
        },
      },
    })

    if (!event) {
      return NextResponse.json(
        { success: false, error: 'Event not found' },
        { status: 404 }
      )
    }

    // Who is going is for signed-in members only, and the join link only for people going (or the host),
    // so neither can be read by calling this address without an account.
    const session = await auth()
    const viewerId = session?.user?.id ?? null
    const going = !!viewerId && (event.creatorId === viewerId || event.attendees.some((a: { userId: string; status: string }) => a.userId === viewerId && a.status === 'GOING'))
    return NextResponse.json({
      success: true,
      data: { ...event, meetingLink: going ? event.meetingLink : null, attendees: viewerId ? event.attendees : [] },
    }, { headers: { 'Cache-Control': 'private, no-store' } })
  } catch (error) {
    console.error('Error fetching event:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch event' },
      { status: 500 }
    )
  }
}
