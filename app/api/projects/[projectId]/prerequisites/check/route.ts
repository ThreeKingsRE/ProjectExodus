import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db'

interface PrerequisiteCheckResult {
  prerequisiteId: string
  type: string
  description: string | null
  met: boolean
  details?: string
}

// GET - Check if current user meets all prerequisites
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
    const userId = session.user.id

    // Get all prerequisites for the project (in the order they were added)
    const prerequisites = await prisma.projectPrerequisite.findMany({
      where: { projectId },
      orderBy: { createdAt: 'asc' },
      take: 100,
    })

    if (prerequisites.length === 0) {
      return NextResponse.json({
        success: true,
        data: {
          allMet: true,
          hasWaiver: false,
          results: [],
        },
      })
    }

    // A stored waiver is always a granted one (it has an approver)
    const waiver = await prisma.projectPrerequisiteWaiver.findUnique({
      where: { projectId_userId: { projectId, userId } },
      select: { id: true },
    })

    if (waiver) {
      return NextResponse.json({
        success: true,
        data: {
          allMet: true,
          hasWaiver: true,
          waiverId: waiver.id,
          results: [],
        },
      })
    }

    type Prereq = (typeof prerequisites)[number]
    const courseIds = prerequisites.filter((p: Prereq) => p.type === 'EXODUS_COURSE' && p.exodusCourseId).map((p: Prereq) => p.exodusCourseId as string)
    const moduleIds = prerequisites.filter((p: Prereq) => p.type === 'PROJECT_MODULE' && p.projectModuleId).map((p: Prereq) => p.projectModuleId as string)
    const needsUser = prerequisites.some((p: Prereq) => p.type === 'TAG_MATCH' || p.type === 'STOCK_LEVEL')

    // Only the reads the prerequisites need
    const [user, completedCourses, completedModules] = await Promise.all([
      needsUser
        ? prisma.user.findUnique({ where: { id: userId }, select: { stockScore: true, interests: true, expertise: true } })
        : null,
      courseIds.length
        ? prisma.userLearningProgress.findMany({
            where: { userId, articleId: { in: courseIds }, completedAt: { not: null } },
            select: { articleId: true, article: { select: { title: true } } },
          })
        : [],
      moduleIds.length
        ? prisma.projectModuleProgress.findMany({
            where: { userId, moduleId: { in: moduleIds }, module: { projectId }, OR: [{ status: 'COMPLETED' }, { completedAt: { not: null } }] },
            select: { moduleId: true, module: { select: { title: true } } },
          })
        : [],
    ])

    const results: PrerequisiteCheckResult[] = []

    for (const prereq of prerequisites) {
      let met = false
      let details = ''

      switch (prereq.type) {
        case 'EXODUS_COURSE':
          if (prereq.exodusCourseId) {
            const done = completedCourses.find((p: { articleId: string }) => p.articleId === prereq.exodusCourseId)
            met = !!done
            details = met ? `Completed ${done?.article?.title || 'course'}` : 'Course not completed'
          }
          break

        case 'PROJECT_MODULE':
          if (prereq.projectModuleId) {
            const done = completedModules.find((p: { moduleId: string }) => p.moduleId === prereq.projectModuleId)
            met = !!done
            details = met ? `Completed ${done?.module?.title || 'module'}` : 'Module not completed'
          }
          break

        case 'TAG_MATCH':
          if (prereq.requiredTag) {
            const tag = prereq.requiredTag.toLowerCase()
            const userTags: string[] = [...(user?.interests || []), ...(user?.expertise || [])]
            const matched = userTags.filter((ut: string) => ut.toLowerCase().includes(tag) || tag.includes(ut.toLowerCase()))
            met = matched.length > 0
            details = met ? `Matched tags: ${matched.join(', ')}` : `No matching tags. Required: ${prereq.requiredTag}`
          } else {
            met = true
            details = 'No tags required'
          }
          break

        case 'STOCK_LEVEL':
          if (prereq.minStockScore !== null && prereq.minStockScore !== undefined) {
            const userStock = user?.stockScore || 0
            met = userStock >= prereq.minStockScore
            details = met
              ? `STOCK score ${userStock} meets requirement of ${prereq.minStockScore}`
              : `STOCK score ${userStock} below required ${prereq.minStockScore}`
          } else {
            met = true
            details = 'No minimum score'
          }
          break

        default:
          met = true
          details = 'Unknown prerequisite type'
      }

      results.push({
        prerequisiteId: prereq.id,
        type: prereq.type,
        description: prereq.description,
        met,
        details,
      })
    }

    const allMet = results.every((r: { met: boolean }) => r.met)

    return NextResponse.json({
      success: true,
      data: {
        allMet,
        hasWaiver: false,
        results,
        canRequestWaiver: !allMet,
      },
    })
  } catch (error) {
    console.error('Error checking prerequisites:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to check prerequisites' },
      { status: 500 }
    )
  }
}
