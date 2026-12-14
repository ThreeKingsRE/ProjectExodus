import { prisma } from '@/lib/db'
import { getAccess } from './access-server'
import { isPublicProject } from './public-view'
import { isMemberOrFollower } from './access'
import type { Access } from './access'

/** Who is asking, and whether the initiative's overview is public. Null if the initiative does not exist. */
export async function involvementContext(projectId: string, userId: string | null | undefined): Promise<{ access: Access; isPublic: boolean; canSee: boolean } | null> {
  const [access, project] = await Promise.all([
    getAccess(projectId, userId),
    prisma.project.findUnique({ where: { id: projectId }, select: { visibility: true, layoutConfig: true } }),
  ])
  if (!access || !project) return null
  const isPublic = isPublicProject(project)
  return { access, isPublic, canSee: isPublic || isMemberOrFollower(access) }
}

export async function userPoints(projectId: string, userId: string) {
  const [sum, donor] = await Promise.all([
    prisma.projectContribution.aggregate({ where: { projectId, userId }, _sum: { points: true } }),
    prisma.projectContribution.count({ where: { projectId, userId, type: 'DONATION_CONFIRMED' } }),
  ])
  return { points: sum._sum.points ?? 0, confirmedDonor: donor > 0 }
}
