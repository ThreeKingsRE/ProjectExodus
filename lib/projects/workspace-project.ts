import { prisma } from '@/lib/db'
import { initiativeCoverImage } from './cover'

/** What anyone may see about a member. Their email choices and dashboard stay their own. */
export const memberFields = { id: true, projectId: true, userId: true, role: true, contributionScore: true, joinedAt: true, user: { select: { id: true, name: true, image: true } } } as const

/**
 * An initiative as the workspace and the lists read it. The secret link to the team's calendar never
 * leaves the server this way: whoever holds it can read the team-only calendar. Owners get it from
 * its own route (/calendar-link).
 */
export const projectListInclude = {
  creator: { select: { id: true, name: true, image: true } },
  members: { select: memberFields, take: 5 },
  _count: { select: { members: true, learningModules: true } },
} as const

export function withoutSecrets<T extends { slug?: unknown; coverImage?: unknown; layoutConfig?: unknown; calendarFeedToken?: unknown }>(project: T): Omit<T, 'calendarFeedToken'> {
  const { calendarFeedToken: _token, layoutConfig, ...rest } = project
  const cover = typeof rest.coverImage === 'string' && typeof rest.slug === 'string' ? { coverImage: initiativeCoverImage(rest.slug, rest.coverImage) } : {}
  if (!layoutConfig || typeof layoutConfig !== 'object' || Array.isArray(layoutConfig)) return { ...rest, ...cover, layoutConfig } as unknown as Omit<T, 'calendarFeedToken'>
  const { calendarFeedToken: _old, ...layout } = layoutConfig as Record<string, unknown>
  return { ...rest, ...cover, layoutConfig: layout } as unknown as Omit<T, 'calendarFeedToken'>
}

/** For lists of initiatives: the same without the full written story, which can be 40 KB each and which no list shows. */
export function forList<T extends { layoutConfig?: unknown; calendarFeedToken?: unknown }>(project: T) {
  const safe = withoutSecrets(project)
  if (!safe.layoutConfig || typeof safe.layoutConfig !== 'object' || Array.isArray(safe.layoutConfig)) return safe
  const { publicStory: _story, ...layout } = safe.layoutConfig as Record<string, unknown>
  return { ...safe, layoutConfig: layout } as typeof safe
}

/** Who may open an initiative while signed in: anyone for a public one, otherwise its owner, team and followers. */
export const visibleTo = (userId: string) => ({ OR: [{ visibility: 'PUBLIC' as const }, { creatorId: userId }, { members: { some: { userId } } }] })

/** One initiative for the workspace page, with this person's role. Dates are text, exactly as the API sends them. */
export async function getWorkspaceProject(slug: string, userId: string): Promise<Record<string, unknown> | null> {
  const project = await prisma.project.findFirst({ where: { slug, ...visibleTo(userId) }, include: projectListInclude })
  if (!project) return null
  const mine = await prisma.projectMember.findUnique({ where: { projectId_userId: { projectId: project.id, userId } }, select: { role: true } })
  return JSON.parse(JSON.stringify({ ...withoutSecrets(project), viewerRole: mine?.role ?? null, viewerIsCreator: project.creatorId === userId }))
}
