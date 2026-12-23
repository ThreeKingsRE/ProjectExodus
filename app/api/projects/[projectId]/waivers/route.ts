import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db'

// GET - Fetch waivers (admin sees all, user sees own)
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ projectId: string }> }
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { projectId } = await params
    const { searchParams } = new URL(request.url)
    // The schema only stores granted waivers (each has an approver), so every waiver is APPROVED.
    // Asking for PENDING or DENIED has nothing to return.
    const status = searchParams.get('status') // PENDING, APPROVED, DENIED
    if (status && status !== 'APPROVED') {
      return NextResponse.json({ success: true, data: [] })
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
      select: { creatorId: true },
    })

    const isOwner = project?.creatorId === session.user.id
    const isAdmin = membership?.role === 'ADMIN' || membership?.role === 'OWNER' || membership?.role === 'MODERATOR'

    // Build query based on role
    const whereClause: any = { projectId }

    if (!isOwner && !isAdmin) {
      // Non-admins can only see their own waivers
      whereClause.userId = session.user.id
    }

    const waivers = await prisma.projectPrerequisiteWaiver.findMany({
      where: whereClause,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            
            image: true,
            stockScore: true,
          },
        },
        approvedBy: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
      take: 200,
    })

    return NextResponse.json({
      success: true,
      data: waivers.map((w: { approvedBy: unknown }) => ({ ...w, status: 'APPROVED', reviewer: w.approvedBy })),
    })
  } catch (error) {
    console.error('Error fetching waivers:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch waivers' },
      { status: 500 }
    )
  }
}

// POST - Request a waiver.
// The database only stores waivers an admin has granted (ProjectPrerequisiteWaiver has an
// approver and no status), so there is nowhere to keep a pending request. Answer clearly
// instead of failing with a 500.
export async function POST() {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized' },
      { status: 401 }
    )
  }
  return NextResponse.json(
    { success: false, error: 'Waiver requests are not available yet. Ask an initiative admin directly.' },
    { status: 501 }
  )
}
