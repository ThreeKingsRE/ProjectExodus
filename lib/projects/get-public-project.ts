import { cache } from 'react'
import { unstable_cache } from 'next/cache'
import { prisma } from '@/lib/db'
import { projectPageFields, publicProjectFields } from './public-view'
import { ventureTypeLabel } from './ventureType'
import { describeFileLink, SECTION_INFO, type FileSection, type MemberRole } from './files'
import { isCollaborator } from './access'
import { signHostedUrl } from './hosted-files'
import { liveTablesForText } from './live-tables-server'
import { publicSummaryTag } from './public-previews'

/** Reads the public page's data from the database (uncached). */
async function loadPublicProject(slug: string, team = false) {
  const project = await prisma.project.findUnique({
    where: { slug },
    select: {
      id: true, name: true, slug: true, description: true, goal: true,
      status: true, coverImage: true, visibility: true, layoutConfig: true,
      creator: { select: { id: true, name: true } },
      _count: { select: { members: true } },
    },
  })
  const fields = project ? (team ? projectPageFields(project) : publicProjectFields(project)) : null
  if (!fields) return null
  // Latest public updates, read-only for visitors who aren't signed in
  const updates = await prisma.socialPost.findMany({
    where: { projectId: project!.id, visibility: 'PUBLIC' },
    orderBy: [{ isPinned: 'desc' }, { createdAt: 'desc' }],
    take: 3,
    select: {
      id: true, title: true, content: true, createdAt: true,
      user: { select: { name: true } },
      media: { where: { type: 'IMAGE' }, orderBy: { order: 'asc' }, take: 1, select: { url: true } },
      _count: { select: { likes: true, comments: true } },
    },
  })
  // Live tables in the story: cached rows only, never the source file
  // (No catch here or below: a failed read must fail, or a page without its files would be kept for hours)
  const liveTables = await liveTablesForText(project!.id, fields.story)
  // Files the owner marked Public: title, kind and the view link only (never the edit link)
  const fileRows: { id: string; title: string; description: string | null; section: string; viewUrl: string }[] = await prisma.projectFile.findMany({
    where: { projectId: project!.id, viewAccess: 'PUBLIC' },
    orderBy: [{ isPinned: 'desc' }, { order: 'asc' }, { updatedAt: 'desc' }],
    take: 50,
    select: { id: true, title: true, description: true, section: true, viewUrl: true },
  })
  const publicFiles = fileRows.map(f => {
    const info = describeFileLink(f.viewUrl)
    return {
      id: f.id, title: f.title, description: f.description,
      section: SECTION_INFO[f.section as FileSection]?.label ?? f.section,
      kind: info.kind, url: f.viewUrl, hosted: info.provider === 'hosted',
    }
  })
  return {
    ...fields,
    liveTables,
    publicFiles,
    ventureType: ventureTypeLabel(project!.layoutConfig),
    updates: updates.map((u: any) => ({
      id: u.id,
      title: u.title,
      excerpt: u.content.length > 280 ? `${u.content.slice(0, 277)}…` : u.content,
      createdAt: u.createdAt.toISOString(),
      author: u.user?.name ?? null,
      image: u.media[0]?.url ?? null,
      likes: u._count.likes,
      comments: u._count.comments,
    })),
  }
}

/** Each preview build reads its own copy. Otherwise a new preview could show hours-old text from the build before it. */
const buildKey = process.env.VERCEL_ENV === 'preview' && process.env.VERCEL_DEPLOYMENT_ID ? [process.env.VERCEL_DEPLOYMENT_ID] : []

/**
 * The public page of an initiative, cached for 6 hours so bots and visitors don't
 * each read the whole initiative (story, cover image, posts, files) from the database.
 * Everything that changes the page clears the copy at once (public-cache.ts), so the 6 hours
 * only matter for small things such as the organizer renaming their account. Pass fresh: true to skip the cache (owners checking their page).
 */
export const getPublicProject = cache(async (slug: string, fresh = false) => {
  const data = fresh
    ? await loadPublicProject(slug)
    : await unstable_cache(() => loadPublicProject(slug), ['public-project', slug, ...buildKey], { tags: [publicSummaryTag(slug)], revalidate: 21600 })()
  if (!data) return null
  // Hosted file links are signed per request, so a cached copy never hands out an expired link
  return { ...data, publicFiles: data.publicFiles.map(({ hosted, ...f }) => ({ ...f, url: hosted ? signHostedUrl(f.url) : f.url })) }
})

/**
 * A hidden initiative's page, for its own team only (creator or a collaborator), never cached
 * or shown to anyone else. Used where the new page layout is checked before the initiative goes
 * public (EldersDEN, Dec 22). Returns null for everyone else, who keep the usual sign-in or workspace.
 */
export const getTeamProjectView = cache(async (slug: string, userId: string) => {
  const team = await prisma.project.findUnique({
    where: { slug },
    select: { creatorId: true, members: { where: { userId }, select: { role: true }, take: 1 } },
  })
  if (!team) return null
  const role = (team.members[0]?.role as MemberRole | undefined) ?? null
  if (!isCollaborator({ userId, role, isCreator: team.creatorId === userId })) return null
  const data = await loadPublicProject(slug, true)
  if (!data) return null
  return { ...data, publicFiles: data.publicFiles.map(({ hosted, ...f }) => ({ ...f, url: hosted ? signHostedUrl(f.url) : f.url })) }
})

/**
 * Preview builds only (behind Vercel's share link, never the live site): a hidden initiative in the new
 * layout opens for anyone holding the preview link, so the team can check it on a phone without signing
 * in to the preview (EldersDEN, Dec 22). On the live site this returns null.
 */
export async function getPreviewBuildProjectView(slug: string) {
  if (process.env.VERCEL_ENV !== 'preview' && process.env.NODE_ENV !== 'development') return null
  const data = await loadPublicProject(slug, true)
  if (!data) return null
  return { ...data, publicFiles: data.publicFiles.map(({ hosted, ...f }) => ({ ...f, url: hosted ? signHostedUrl(f.url) : f.url })) }
}
