import { NextRequest, NextResponse } from 'next/server'
import { requireCollaborator } from '@/lib/projects/guard'
import { auth } from '@/auth'
import { prisma } from '@/lib/db'
import { checkAndAwardBadges } from '@/lib/projects/recognition'

// GET - Get single learning module with content
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ projectId: string; moduleId: string }> }
) {
  try {
    const session = await auth()
    const { projectId, moduleId } = await params
    const teamGate = await requireCollaborator(projectId)
    if (teamGate.error) return teamGate.error

    const learningModule = await prisma.projectLearningModule.findUnique({
      where: { id: moduleId },
      include: {
        _count: {
          select: {
            progress: true,
          },
        },
      },
    })

    if (!learningModule || learningModule.projectId !== projectId) {
      return NextResponse.json(
        { success: false, error: 'Module not found' },
        { status: 404 }
      )
    }

    // Get user's progress if logged in (read only; progress is saved by PUT)
    let userProgress = null
    if (session?.user?.id) {
      userProgress = await prisma.projectModuleProgress.findUnique({
        where: {
          moduleId_userId: {
            moduleId,
            userId: session.user.id,
          },
        },
      })
    }

    return NextResponse.json({
      success: true,
      data: {
        ...learningModule,
        userProgress,
      },
    })
  } catch (error) {
    console.error('Error fetching module:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch module' },
      { status: 500 }
    )
  }
}

// PUT - Update module or progress
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ projectId: string; moduleId: string }> }
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { projectId, moduleId } = await params
    const teamGate = await requireCollaborator(projectId)
    if (teamGate.error) return teamGate.error
    const body = await request.json()
    const { action, progress, title, description, content, videoUrl, estimatedMinutes, order } = body

    const learningModule = await prisma.projectLearningModule.findUnique({
      where: { id: moduleId },
    })

    if (!learningModule || learningModule.projectId !== projectId) {
      return NextResponse.json(
        { success: false, error: 'Module not found' },
        { status: 404 }
      )
    }

    // Update progress
    if (action === 'updateProgress') {
      const pct = Math.min(Math.max(Math.round(Number(progress) || 0), 0), 100)
      const done = pct >= 100
      const existingProgress = await prisma.projectModuleProgress.findUnique({
        where: {
          moduleId_userId: {
            moduleId,
            userId: session.user.id,
          },
        },
      })

      const updatedProgress = await prisma.projectModuleProgress.upsert({
        where: {
          moduleId_userId: {
            moduleId,
            userId: session.user.id,
          },
        },
        update: {
          progress: pct,
          status: done ? 'COMPLETED' : 'IN_PROGRESS',
          completedAt: done ? (existingProgress?.completedAt ?? new Date()) : null,
        },
        create: {
          moduleId,
          userId: session.user.id,
          progress: pct,
          status: done ? 'COMPLETED' : 'IN_PROGRESS',
          startedAt: new Date(),
          completedAt: done ? new Date() : null,
        },
      })

      // If just completed (wasn't completed before)
      if (done && (!existingProgress || !existingProgress.completedAt)) {
        // Award contribution points
        const membership = await prisma.projectMember.findUnique({
          where: {
            projectId_userId: {
              projectId,
              userId: session.user.id,
            },
          },
        })

        if (membership) {
          // Points and badges are extras: the saved progress stands even if they fail
          try {
            await prisma.projectContribution.create({
              data: {
                projectId,
                userId: session.user.id,
                type: 'MODULE_COMPLETED',
                points: 10,
                referenceId: moduleId,
              },
            })

            await prisma.projectMember.update({
              where: { id: membership.id },
              data: {
                contributionScore: { increment: 10 },
              },
            })

            // Check for Scholar badge
            await checkAndAwardBadges(projectId, session.user.id)
          } catch (contributionError) {
            console.error('Could not record the module contribution:', contributionError)
          }
        }
      }

      return NextResponse.json({
        success: true,
        data: updatedProgress,
      })
    }

    // Update module content (admin only)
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

    const isAdmin =
      project?.creatorId === session.user.id ||
      membership?.role === 'ADMIN' ||
      membership?.role === 'OWNER'

    if (!isAdmin) {
      return NextResponse.json(
        { success: false, error: 'Only admins can edit modules' },
        { status: 403 }
      )
    }

    const updatedModule = await prisma.projectLearningModule.update({
      where: { id: moduleId },
      data: {
        ...(title && { title: title.trim() }),
        ...(description !== undefined && { description: description?.trim() || null }),
        ...(content !== undefined && { textContent: content?.trim() || null }),
        ...(videoUrl !== undefined && { videoUrl: videoUrl?.trim() || null }),
        ...(estimatedMinutes !== undefined && { estimatedMinutes }),
        ...(order !== undefined && { order }),
      },
    })

    return NextResponse.json({
      success: true,
      data: updatedModule,
    })
  } catch (error) {
    console.error('Error updating module:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update module' },
      { status: 500 }
    )
  }
}

// DELETE - Delete module (Admin only)
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ projectId: string; moduleId: string }> }
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { projectId, moduleId } = await params
    const teamGate = await requireCollaborator(projectId)
    if (teamGate.error) return teamGate.error

    // Check if admin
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

    const isAdmin =
      project?.creatorId === session.user.id ||
      membership?.role === 'ADMIN' ||
      membership?.role === 'OWNER'

    if (!isAdmin) {
      return NextResponse.json(
        { success: false, error: 'Only admins can delete modules' },
        { status: 403 }
      )
    }

    // Delete the module (its progress rows go with it: onDelete Cascade) and its contributions.
    // Scoped to this initiative so a module id from another initiative is left alone.
    await prisma.$transaction([
      prisma.projectContribution.deleteMany({
        where: { projectId, referenceId: moduleId, type: 'MODULE_COMPLETED' },
      }),
      prisma.projectLearningModule.deleteMany({
        where: { id: moduleId, projectId },
      }),
    ])

    return NextResponse.json({
      success: true,
      message: 'Module deleted',
    })
  } catch (error) {
    console.error('Error deleting module:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete module' },
      { status: 500 }
    )
  }
}
