import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db'
import { requireVisible } from '@/lib/projects/guard'

const TYPES = ['EXODUS_COURSE', 'PROJECT_MODULE', 'TAG_MATCH', 'STOCK_LEVEL']

// The table keeps one tag (requiredTag) and a minimum score (minStockScore). Older callers sent
// requiredTags (a list) and stockLevel; accept both spellings.
function tagFrom(body: any): string | null | undefined {
  if (typeof body.requiredTag === 'string') return body.requiredTag.trim() || null
  if (Array.isArray(body.requiredTags)) return typeof body.requiredTags[0] === 'string' ? body.requiredTags[0].trim() || null : null
  return undefined
}
function scoreFrom(body: any): number | null | undefined {
  const raw = body.minStockScore !== undefined ? body.minStockScore : body.stockLevel
  if (raw === undefined) return undefined
  if (raw === null || raw === '') return null
  const n = Number(raw)
  return Number.isFinite(n) ? Math.round(n) : null
}

// GET - Fetch project prerequisites
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ projectId: string }> }
) {
  try {
    const { projectId } = await params
    const seen = await requireVisible(projectId)
    if (seen.error) return seen.error

    const prerequisites = await prisma.projectPrerequisite.findMany({
      where: { projectId },
      orderBy: { createdAt: 'asc' },
      take: 100,
    })

    return NextResponse.json({
      success: true,
      data: prerequisites,
    })
  } catch (error) {
    console.error('Error fetching prerequisites:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch prerequisites' },
      { status: 500 }
    )
  }
}

// POST - Create new prerequisite (Admin only)
export async function POST(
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
    const body = await request.json().catch(() => ({}))
    const { type, exodusCourseId, projectModuleId, description, displayName } = body ?? {}
    if (!TYPES.includes(type)) {
      return NextResponse.json(
        { success: false, error: 'Unknown prerequisite type' },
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
      select: { creatorId: true },
    })

    const isOwner = project?.creatorId === session.user.id
    const isAdmin = membership?.role === 'ADMIN' || membership?.role === 'OWNER'

    if (!isOwner && !isAdmin) {
      return NextResponse.json(
        { success: false, error: 'Only admins can manage prerequisites' },
        { status: 403 }
      )
    }

    // Listed in the order they were added (the table has no order column)
    const prerequisite = await prisma.projectPrerequisite.create({
      data: {
        projectId,
        type,
        exodusCourseId: exodusCourseId || null,
        projectModuleId: projectModuleId || null,
        requiredTag: tagFrom(body) ?? null,
        minStockScore: scoreFrom(body) ?? null,
        displayName: typeof displayName === 'string' ? displayName : null,
        description: typeof description === 'string' ? description : null,
      },
    })

    return NextResponse.json({
      success: true,
      data: prerequisite,
    })
  } catch (error) {
    console.error('Error creating prerequisite:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create prerequisite' },
      { status: 500 }
    )
  }
}

// PUT - Update prerequisite order or details (Admin only)
export async function PUT(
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
    const body = await request.json().catch(() => ({}))
    const { id, type, exodusCourseId, projectModuleId, description, displayName } = body ?? {}
    if (type !== undefined && !TYPES.includes(type)) {
      return NextResponse.json(
        { success: false, error: 'Unknown prerequisite type' },
        { status: 400 }
      )
    }

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Prerequisite ID required' },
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
      select: { creatorId: true },
    })

    const isOwner = project?.creatorId === session.user.id
    const isAdmin = membership?.role === 'ADMIN' || membership?.role === 'OWNER'

    if (!isOwner && !isAdmin) {
      return NextResponse.json(
        { success: false, error: 'Only admins can manage prerequisites' },
        { status: 403 }
      )
    }

    const tag = tagFrom(body)
    const score = scoreFrom(body)
    // Scoped to this initiative, so an admin of one initiative can't edit another's
    const result = await prisma.projectPrerequisite.updateMany({
      where: { id, projectId },
      data: {
        ...(type && { type }),
        ...(exodusCourseId !== undefined && { exodusCourseId }),
        ...(projectModuleId !== undefined && { projectModuleId }),
        ...(tag !== undefined && { requiredTag: tag }),
        ...(score !== undefined && { minStockScore: score }),
        ...(description !== undefined && { description }),
        ...(displayName !== undefined && { displayName }),
      },
    })
    if (result.count === 0) {
      return NextResponse.json(
        { success: false, error: 'Prerequisite not found' },
        { status: 404 }
      )
    }

    const prerequisite = await prisma.projectPrerequisite.findUnique({ where: { id } })

    return NextResponse.json({
      success: true,
      data: prerequisite,
    })
  } catch (error) {
    console.error('Error updating prerequisite:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update prerequisite' },
      { status: 500 }
    )
  }
}

// DELETE - Remove prerequisite (Admin only)
export async function DELETE(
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
    const prerequisiteId = searchParams.get('id')

    if (!prerequisiteId) {
      return NextResponse.json(
        { success: false, error: 'Prerequisite ID required' },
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
      select: { creatorId: true },
    })

    const isOwner = project?.creatorId === session.user.id
    const isAdmin = membership?.role === 'ADMIN' || membership?.role === 'OWNER'

    if (!isOwner && !isAdmin) {
      return NextResponse.json(
        { success: false, error: 'Only admins can manage prerequisites' },
        { status: 403 }
      )
    }

    // Scoped to this initiative; a second tap after it's gone is not an error
    await prisma.projectPrerequisite.deleteMany({
      where: { id: prerequisiteId, projectId },
    })

    return NextResponse.json({
      success: true,
      message: 'Prerequisite deleted',
    })
  } catch (error) {
    console.error('Error deleting prerequisite:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete prerequisite' },
      { status: 500 }
    )
  }
}
