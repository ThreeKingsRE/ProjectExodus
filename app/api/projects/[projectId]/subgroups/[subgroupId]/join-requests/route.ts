import { NextRequest, NextResponse } from 'next/server'
import { requireCollaborator } from '@/lib/projects/guard'
import { auth } from '@/auth'
import { prisma } from '@/lib/db'

// GET - Get join requests (Leaders only)
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ projectId: string; subgroupId: string }> }
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { projectId, subgroupId } = await params
    const teamGate = await requireCollaborator(projectId)
    if (teamGate.error) return teamGate.error
    const { searchParams } = new URL(request.url)
    const requested = searchParams.get('status') || 'PENDING'
    const STATUSES = ['PENDING', 'APPROVED', 'DENIED'] as const
    const status: (typeof STATUSES)[number] = (STATUSES as readonly string[]).includes(requested) ? (requested as (typeof STATUSES)[number]) : 'PENDING'

    // Check if user is a leader
    const leader = await prisma.subgroupLeader.findFirst({
      where: {
        subgroupId,
        userId: session.user.id,
      },
    })

    if (!leader) {
      return NextResponse.json(
        { success: false, error: 'Only leaders can view join requests' },
        { status: 403 }
      )
    }

    const requests = await prisma.subgroupJoinRequest.findMany({
      where: {
        subgroupId,
        status,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            
            image: true,
            bio: true,
            stockScore: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
      take: 100,
    })

    return NextResponse.json({
      success: true,
      data: requests,
    })
  } catch (error) {
    console.error('Error fetching join requests:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch join requests' },
      { status: 500 }
    )
  }
}

// POST - Request to join a subgroup
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ projectId: string; subgroupId: string }> }
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { projectId, subgroupId } = await params
    const teamGate = await requireCollaborator(projectId)
    if (teamGate.error) return teamGate.error
    const body = await request.json().catch(() => ({}))
    const message = typeof body?.message === 'string' ? body.message : ''

    // Check subgroup exists and get privacy settings
    const subgroup = await prisma.projectSubgroup.findUnique({
      where: { id: subgroupId },
    })

    if (!subgroup || subgroup.projectId !== projectId) {
      return NextResponse.json(
        { success: false, error: 'Subgroup not found' },
        { status: 404 }
      )
    }

    // Check if user is already a member
    const existingMembership = await prisma.subgroupMember.findUnique({
      where: {
        subgroupId_userId: {
          subgroupId,
          userId: session.user.id,
        },
      },
    })

    if (existingMembership) {
      return NextResponse.json(
        { success: false, error: 'You are already a member of this subgroup' },
        { status: 400 }
      )
    }

    // For public subgroups, add directly (upsert: a double tap is not an error)
    if (!subgroup.isPrivate) {
      const membership = await prisma.subgroupMember.upsert({
        where: { subgroupId_userId: { subgroupId, userId: session.user.id } },
        update: {},
        create: {
          subgroupId,
          userId: session.user.id,
        },
      })

      return NextResponse.json({
        success: true,
        data: membership,
        message: 'Joined subgroup successfully',
      })
    }

    // For private subgroups: one request row per person (unique on subgroup + user)
    const existingRequest = await prisma.subgroupJoinRequest.findUnique({
      where: { subgroupId_userId: { subgroupId, userId: session.user.id } },
    })

    if (existingRequest?.status === 'PENDING') {
      return NextResponse.json(
        { success: false, error: 'You already have a pending join request' },
        { status: 400 }
      )
    }

    // A new request, or asking again after an earlier one was decided
    const joinRequest = await prisma.subgroupJoinRequest.upsert({
      where: { subgroupId_userId: { subgroupId, userId: session.user.id } },
      update: {
        message: message.trim() || null,
        status: 'PENDING',
        reviewedAt: null,
        reviewedBy: null,
      },
      create: {
        subgroupId,
        userId: session.user.id,
        message: message.trim() || null,
        status: 'PENDING',
      },
    })

    return NextResponse.json({
      success: true,
      data: joinRequest,
      message: 'Join request submitted',
    })
  } catch (error) {
    console.error('Error creating join request:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to submit join request' },
      { status: 500 }
    )
  }
}

// PUT - Review join request (Approve/Deny) - Leaders only
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ projectId: string; subgroupId: string }> }
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { projectId, subgroupId } = await params
    const teamGate = await requireCollaborator(projectId)
    if (teamGate.error) return teamGate.error
    const body = await request.json().catch(() => ({}))
    const { requestId, action } = body ?? {}

    if (!requestId) {
      return NextResponse.json(
        { success: false, error: 'Request ID required' },
        { status: 400 }
      )
    }

    if (!['APPROVED', 'DENIED'].includes(action)) {
      return NextResponse.json(
        { success: false, error: 'Invalid action' },
        { status: 400 }
      )
    }

    // Check if user is a leader
    const leader = await prisma.subgroupLeader.findFirst({
      where: {
        subgroupId,
        userId: session.user.id,
      },
    })

    if (!leader) {
      return NextResponse.json(
        { success: false, error: 'Only leaders can review join requests' },
        { status: 403 }
      )
    }

    // Get the request
    const joinRequest = await prisma.subgroupJoinRequest.findUnique({
      where: { id: requestId },
    })

    if (!joinRequest || joinRequest.subgroupId !== subgroupId) {
      return NextResponse.json(
        { success: false, error: 'Request not found' },
        { status: 404 }
      )
    }

    if (joinRequest.status !== 'PENDING') {
      return NextResponse.json(
        { success: false, error: 'Request has already been reviewed' },
        { status: 400 }
      )
    }

    // Update request (only while still pending, so two leaders deciding at once can't both win)
    const changed = await prisma.subgroupJoinRequest.updateMany({
      where: { id: requestId, status: 'PENDING' },
      data: {
        status: action,
        reviewedBy: session.user.id,
        reviewedAt: new Date(),
      },
    })
    if (changed.count === 0) {
      return NextResponse.json(
        { success: false, error: 'Request has already been reviewed' },
        { status: 400 }
      )
    }
    const updatedRequest = await prisma.subgroupJoinRequest.findUnique({ where: { id: requestId } })

    // If approved, add as member (skipDuplicates: already a member is fine)
    if (action === 'APPROVED') {
      await prisma.subgroupMember.createMany({
        data: [{ subgroupId, userId: joinRequest.userId }],
        skipDuplicates: true,
      })
    }

    return NextResponse.json({
      success: true,
      data: updatedRequest,
      message: `Request ${action.toLowerCase()}`,
    })
  } catch (error) {
    console.error('Error reviewing join request:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to review request' },
      { status: 500 }
    )
  }
}

// DELETE - Cancel join request (Requester only)
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ projectId: string; subgroupId: string }> }
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { projectId, subgroupId } = await params
    const teamGate = await requireCollaborator(projectId)
    if (teamGate.error) return teamGate.error
    const { searchParams } = new URL(request.url)
    const requestId = searchParams.get('id')

    if (!requestId) {
      return NextResponse.json(
        { success: false, error: 'Request ID required' },
        { status: 400 }
      )
    }

    const joinRequest = await prisma.subgroupJoinRequest.findUnique({
      where: { id: requestId },
    })

    if (!joinRequest || joinRequest.subgroupId !== subgroupId) {
      return NextResponse.json(
        { success: false, error: 'Request not found' },
        { status: 404 }
      )
    }

    if (joinRequest.userId !== session.user.id) {
      return NextResponse.json(
        { success: false, error: 'You can only cancel your own requests' },
        { status: 403 }
      )
    }

    if (joinRequest.status !== 'PENDING') {
      return NextResponse.json(
        { success: false, error: 'Can only cancel pending requests' },
        { status: 400 }
      )
    }

    await prisma.subgroupJoinRequest.deleteMany({
      where: { id: requestId },
    })

    return NextResponse.json({
      success: true,
      message: 'Join request cancelled',
    })
  } catch (error) {
    console.error('Error cancelling join request:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to cancel request' },
      { status: 500 }
    )
  }
}
