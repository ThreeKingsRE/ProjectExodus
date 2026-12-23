import { prisma } from '@/lib/db'
import { initiativeCoverImage } from './cover'

/** What anyone may see about a member. Their email choices and dashboard stay their own. */
export const memberFields = { id: true, projectId: true, userId: true, role: true, contributionScore: true, joinedAt: true, user: { select: { id: true, name: true, image: true } } } as const

/**
 * An initiative as the workspace and the lists read it: an explicit field list. The secret link to the
 * team's calendar never leaves the server this way: whoever holds it can read the team-only calendar.
 * Owners get it from its own route (/calendar-link).
 */
export const projectListSelect = {
  id: true, name: true, slug: true, description: true, goal: true, status: true, visibility: true,
  coverImage: true, layoutConfig: true, creatorId: true, createdAt: true, updatedAt: true,
  creator: { select: { id: true, name: true, image: true } },
  members: { select: memberFields, take: 5 },
  _count: { select: { members: true, learningModules: true } },
} as const

/** A cover saved as text inside the database is swapped for its own picture file, so pages and lists stay small. */
const lightCover = (project: { slug?: unknown; coverImage?: unknown }) =>
  typeof project.coverImage === 'string' && typeof project.slug === 'string' ? { coverImage: initiativeCoverImage(project.slug, project.coverImage) } : {}

/** The settings the workspace page reads from layoutConfig. Drafts, settings and anything else stay on the server. */
const WORKSPACE_LAYOUT_KEYS = [
  'hideFromPublic', 'publication', 'ventureType', 'ventureTypeOther', 'publicStory', 'surveyUrl', 'donateUrl',
  'approvalsNeeded', 'socialLinks', 'tagline', 'mission',
] as const

export function workspaceLayout(layoutConfig: unknown): Record<string, unknown> {
  if (!layoutConfig || typeof layoutConfig !== 'object' || Array.isArray(layoutConfig)) return {}
  const layout = layoutConfig as Record<string, unknown>
  const out: Record<string, unknown> = {}
  for (const key of WORKSPACE_LAYOUT_KEYS) if (key in layout) out[key] = layout[key]
  return out
}

export function withoutSecrets<T extends { slug?: unknown; coverImage?: unknown; layoutConfig?: unknown; calendarFeedToken?: unknown }>(project: T): Omit<T, 'calendarFeedToken'> {
  const { calendarFeedToken: _token, layoutConfig, ...rest } = project
  const cover = lightCover(rest)
  if (!layoutConfig || typeof layoutConfig !== 'object' || Array.isArray(layoutConfig)) return { ...rest, ...cover, layoutConfig } as unknown as Omit<T, 'calendarFeedToken'>
  const { calendarFeedToken: _old, ...layout } = layoutConfig as Record<string, unknown>
  return { ...rest, ...cover, layoutConfig: layout } as unknown as Omit<T, 'calendarFeedToken'>
}

/** One initiative for the workspace page (GET /api/projects?slug=): only the layout keys that page reads. */
export function forWorkspace<T extends { slug?: unknown; coverImage?: unknown; layoutConfig?: unknown; calendarFeedToken?: unknown }>(project: T) {
  const { calendarFeedToken: _token, layoutConfig, ...rest } = project
  return { ...rest, ...lightCover(rest), layoutConfig: workspaceLayout(layoutConfig) }
}

/** For lists of initiatives: no layoutConfig at all (no list reads it, and the story can be 40 KB each). */
export function forList<T extends { slug?: unknown; coverImage?: unknown; layoutConfig?: unknown; calendarFeedToken?: unknown }>(project: T) {
  const { calendarFeedToken: _token, layoutConfig: _layout, ...rest } = project
  return { ...rest, ...lightCover(rest) }
}

/** Who may open an initiative while signed in: anyone for a public one, otherwise its owner, team and followers. */
export const visibleTo = (userId: string) => ({ OR: [{ visibility: 'PUBLIC' as const }, { creatorId: userId }, { members: { some: { userId } } }] })

/** One initiative for the workspace page, with this person's role. Dates are text, exactly as the API sends them. */
export async function getWorkspaceProject(slug: string, userId: string): Promise<Record<string, unknown> | null> {
  const project = await prisma.project.findFirst({ where: { slug, ...visibleTo(userId) }, select: projectListSelect })
  if (!project) return null
  const mine = await prisma.projectMember.findUnique({ where: { projectId_userId: { projectId: project.id, userId } }, select: { role: true } })
  return JSON.parse(JSON.stringify({ ...forWorkspace(project), viewerRole: mine?.role ?? null, viewerIsCreator: project.creatorId === userId }))
}
