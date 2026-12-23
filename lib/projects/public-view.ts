import { initiativeCoverImage } from './cover'
import { normalizeSurveyUrl } from './linked-text'
import { readSocialLinks } from './social-links'

/**
 * Public initiatives can be read by anyone, account or not, unless the owner
 * hides the overview. Private and draft initiatives (stored as UNLISTED) never are.
 */
export function projectPublication(visibility: unknown, hideFromPublic: unknown) {
  const publication = typeof visibility === 'string' ? visibility : 'PUBLIC'
  return {
    visibility: publication === 'PUBLIC' ? 'PUBLIC' as const : 'UNLISTED' as const,
    publication,
    hideFromPublic: publication !== 'PUBLIC' || hideFromPublic === true,
  }
}

export function isPublicProject(project: { visibility: string; layoutConfig: unknown }) {
  const layout = project.layoutConfig as Record<string, unknown> | null
  return project.visibility === 'PUBLIC' && layout?.hideFromPublic !== true
}

type ProjectRow = {
  id: string; name: string; slug: string; description: string; goal: string | null;
  status: string; coverImage: string | null; visibility: string; layoutConfig: unknown;
  creator: { id: string; name: string | null }; _count: { members: number };
}

export function publicProjectFields(project: ProjectRow) {
  if (!isPublicProject(project)) return null
  return projectPageFields(project)
}

/**
 * The page fields without the public check. Only for the initiative's own team (a hidden
 * initiative's page in the new layout, checked by the team before it goes public).
 */
export function projectPageFields(project: ProjectRow) {
  const layout = (project.layoutConfig ?? {}) as Record<string, unknown>
  const text = (key: string, max: number) => typeof layout[key] === 'string' ? (layout[key] as string).slice(0, max) : ''
  // Never serialize the full JSON config, membership list, research, or messages.
  return {
    id: project.id, name: project.name, slug: project.slug,
    description: project.description, goal: project.goal, status: project.status,
    coverImage: initiativeCoverImage(project.slug, project.coverImage) ?? null, tagline: text('tagline', 200),
    mission: text('mission', 1000), story: text('publicStory', 40000),
    surveyUrl: normalizeSurveyUrl(layout.surveyUrl) || null,
    donateUrl: normalizeSurveyUrl(layout.donateUrl) || null,
    socialLinks: readSocialLinks(layout),
    organizer: { id: project.creator.id, name: project.creator.name || 'Initiative organizer' },
    participants: project._count.members,
  }
}

export interface PublicFile { id: string; title: string; description: string | null; section: string; kind: string; url: string }
export interface PublicUpdate { id: string; title: string | null; excerpt: string; createdAt: string; author: string | null; image: string | null; likes: number; comments: number }
export type PublicProject = ReturnType<typeof projectPageFields> & { ventureType?: string | null; updates?: PublicUpdate[]; publicFiles?: PublicFile[]; liveTables?: Record<string, import('./live-tables').LiveTableView> }
