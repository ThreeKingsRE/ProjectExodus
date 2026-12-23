import { cache } from 'react'
import { unstable_cache } from 'next/cache'
import { prisma } from '@/lib/db'

// The site's rule for "anyone may see this initiative" is visibility PUBLIC and
// layoutConfig.hideFromPublic !== true (lib/projects/public-view.ts isPublicProject).
// Queries that only check visibility: 'PUBLIC' miss the second half. Filtering a JSON key
// with NOT in Prisma also drops rows where the key is missing, so instead we read the few
// hidden initiatives' ids with one tiny query (cached, cleared when an initiative is saved)
// and leave them out by id.

export const HIDDEN_PROJECTS_TAG = 'projects-hidden-from-public'

/** Ids of initiatives whose owner hid them from the public. Usually zero to a handful. */
export const hiddenProjectIds = cache(async (): Promise<string[]> => {
  return unstable_cache(async () => {
    const rows = await prisma.$queryRaw<{ id: string }[]>`
      SELECT id FROM "Project" WHERE "layoutConfig"->>'hideFromPublic' = 'true'`
    return (rows as { id: string }[]).map((r: { id: string }) => r.id)
  }, ['projects-hidden-from-public'], { tags: [HIDDEN_PROJECTS_TAG], revalidate: 600 })()
})

/** Prisma where for initiatives anyone may see: public and not hidden. Spread into a project where. */
export async function publicProjectWhere() {
  const hidden = await hiddenProjectIds()
  return hidden.length ? { visibility: 'PUBLIC' as const, id: { notIn: hidden } } : { visibility: 'PUBLIC' as const }
}

/** Prisma where for posts anyone may see: public personal posts and public updates from public, not hidden initiatives. */
export async function publicPostsWhere() {
  return { visibility: 'PUBLIC' as const, OR: [{ projectId: null }, { project: await publicProjectWhere() }] }
}
