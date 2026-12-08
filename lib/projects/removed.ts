// Initiatives removed from the site.
//
// These two were sample data from the original setup script (prisma/seed.ts),
// posted as "Project Exodus Team". They were never real projects. They still
// exist as rows in the production database, so every read of the Project
// table skips them (see lib/db/prisma.ts): they no longer show in lists,
// search, feeds or counts, and their pages return "not found".
export const REMOVED_PROJECT_SLUGS = ['seattle-community-solar', 'zero-waste-restaurant-network'] as const

type Where = Record<string, unknown> | undefined

/** Add "not one of the removed initiatives" to a Project where clause. */
export function withoutRemovedProjects(where: Where): Record<string, unknown> {
  const skip = { slug: { notIn: [...REMOVED_PROJECT_SLUGS] } }
  return where && Object.keys(where).length > 0 ? { AND: [where, skip] } : skip
}

/** Same for findUnique: keep the unique key and add the filter under AND. */
export function withoutRemovedUnique(where: Record<string, unknown>): Record<string, unknown> {
  const skip = { slug: { notIn: [...REMOVED_PROJECT_SLUGS] } }
  const and = where.AND === undefined ? [] : Array.isArray(where.AND) ? where.AND : [where.AND]
  return { ...where, AND: [...and, skip] }
}
