import { revalidatePath, revalidateTag } from 'next/cache'
import { prisma } from '@/lib/db'
import { publicSummaryTag } from './public-previews'
import { HIDDEN_PROJECTS_TAG } from './public-filter'

/** The list at /initiatives (its file is app/community/projects/page.tsx). */
export function publicListChanged() {
  try { revalidatePath('/community/projects') } catch { /* outside a request (tests, scripts) */ }
  // Which initiatives are hidden from the public (lib/projects/public-filter.ts) may have changed
  try { revalidateTag(HIDDEN_PROJECTS_TAG, { expire: 0 }) } catch { /* outside a request */ }
}

/**
 * Call after anything a public initiative page shows was changed: its files, updates, live tables
 * or people. Visitors get a copy kept for hours so they don't each wake the database; this throws
 * the copy away, so the next visitor sees the change at once. Never fails the save it follows.
 */
export async function publicPageChanged(projectId: string | null | undefined) {
  if (!projectId) return
  try {
    const project = await prisma.project.findUnique({ where: { id: projectId }, select: { slug: true } })
    if (project) revalidateTag(publicSummaryTag(project.slug), { expire: 0 })
  } catch (e) {
    console.error('Could not refresh the public page:', e)
  }
  publicListChanged()
}

/** The same, for a like or comment on a post that may belong to an initiative (its page shows the counts). */
export async function publicPostChanged(postId: string) {
  const post = await prisma.socialPost.findUnique({ where: { id: postId }, select: { projectId: true } }).catch(() => null)
  await publicPageChanged(post?.projectId)
}
