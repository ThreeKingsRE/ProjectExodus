import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db'

// GET - Get single waiver details
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ projectId: string; waiverId: string }> }
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { projectId, waiverId } = await params

    const waiver = await prisma.projectPrerequisiteWaiver.findUnique({
      where: { id: waiverId },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            
            image: true,
            stockScore: true,
            bio: true,
            expertise: true,
            interests: true,
          },
        },
        approvedBy: {
          select: {
            id: true,
            name: true,
          },
        },
        project: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
      },
    })

    if (!waiver || waiver.projectId !== projectId) {
      return NextResponse.json(
        { success: false, error: 'Waiver not found' },
        { status: 404 }
      )
    }

    // Check access - user can see own waiver, admins can see all
    const membership = await prisma.projectMember.findUnique({
      where: {
        projectId_userId: {
          projectId,
          userId: session.user.id,
        },
      },
    })

    const project = await prisma.project.findUnique({
      where: { id: projectId },
      select: { creatorId: true },
    })

    const isOwner = project?.creatorId === session.user.id
    const isAdmin = membership?.role === 'ADMIN' || membership?.role === 'OWNER' || membership?.role === 'MODERATOR'
    const isOwnWaiver = waiver.userId === session.user.id

    if (!isOwner && !isAdmin && !isOwnWaiver) {
      return NextResponse.json(
        { success: false, error: 'Access denied' },
        { status: 403 }
      )
    }

    // Only granted waivers are stored (each has an approver), so every waiver is APPROVED
    return NextResponse.json({
      success: true,
      data: { ...waiver, status: 'APPROVED', reviewer: waiver.approvedBy },
    })
  } catch (error) {
    console.error('Error fetching waiver:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch waiver' },
      { status: 500 }
    )
  }
}

// PUT - Review a waiver request (Admin only). Only granted waivers are stored, so there is nothing pending to review.
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ projectId: string; waiverId: string }> }
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { projectId, waiverId } = await params
    const body = await request.json().catch(() => ({}))
    const { action } = body

    if (!['APPROVED', 'DENIED', 'REQUEST_INFO'].includes(action)) {
      return NextResponse.json(
        { success: false, error: 'Invalid action. Must be APPROVED, DENIED, or REQUEST_INFO' },
        { status: 400 }
      )
    }

    // Check if user is admin/owner of the project
    const membership = await prisma.projectMember.findUnique({
      where: {
        projectId_userId: {
          projectId,
          userId: session.user.id,
        },
      },
    })

    const project = await prisma.project.findUnique({
      where: { id: projectId },
      select: { creatorId: true, name: true, slug: true },
    })

    const isOwner = project?.creatorId === session.user.id
    const isAdmin = membership?.role === 'ADMIN' || membership?.role === 'OWNER' || membership?.role === 'MODERATOR'

    if (!isOwner && !isAdmin) {
      return NextResponse.json(
        { success: false, error: 'Only admins can review waiver requests' },
        { status: 403 }
      )
    }

    // Get the waiver
    const waiver = await prisma.projectPrerequisiteWaiver.findUnique({
      where: { id: waiverId },
      select: { id: true, projectId: true },
    })

    if (!waiver || waiver.projectId !== projectId) {
      return NextResponse.json(
        { success: false, error: 'Waiver not found' },
        { status: 404 }
      )
    }

    // The schema only stores granted waivers (no pending state), so a stored waiver
    // has always been reviewed already. To take one back, DELETE it.
    return NextResponse.json(
      { success: false, error: 'This waiver has already been granted' },
      { status: 400 }
    )
  } catch (error) {
    console.error('Error reviewing waiver:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to review waiver' },
      { status: 500 }
    )
  }
}

// DELETE - Remove a granted waiver (initiative admins only)
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ projectId: string; waiverId: string }> }
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { projectId, waiverId } = await params

    const waiver = await prisma.projectPrerequisiteWaiver.findUnique({
      where: { id: waiverId },
    })

    if (!waiver || waiver.projectId !== projectId) {
      return NextResponse.json(
        { success: false, error: 'Waiver not found' },
        { status: 404 }
      )
    }

    // Waivers are granted by initiative admins, so only they (or the creator) can take one back
    const [membership, project] = await Promise.all([
      prisma.projectMember.findUnique({
        where: { projectId_userId: { projectId, userId: session.user.id } },
        select: { role: true },
      }),
      prisma.project.findUnique({ where: { id: projectId }, select: { creatorId: true } }),
    ])
    const isOwner = project?.creatorId === session.user.id
    const isAdmin = membership?.role === 'ADMIN' || membership?.role === 'OWNER' || membership?.role === 'MODERATOR'
    if (!isOwner && !isAdmin) {
      return NextResponse.json(
        { success: false, error: 'Only initiative admins can remove a waiver' },
        { status: 403 }
      )
    }

    // deleteMany: a second tap after the waiver is gone is not an error
    await prisma.projectPrerequisiteWaiver.deleteMany({
      where: { id: waiverId, projectId },
    })

    return NextResponse.json({
      success: true,
      message: 'Waiver removed',
    })
  } catch (error) {
    console.error('Error cancelling waiver:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to remove waiver' },
      { status: 500 }
    )
  }
}
