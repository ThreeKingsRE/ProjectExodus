import { revalidatePath } from 'next/cache'

/**
 * Place pages are cached for a day. Whenever a place's meetings change (a calendar
 * import, a member adds a meeting, a link or a note), its page is rebuilt on the next
 * visit. Outside a request (the seed script) there is no cache to clear, so it's a no-op.
 */
export function revalidatePlace(slug: string | null | undefined) {
  if (!slug) return
  try { revalidatePath(`/meetings/${slug}`) } catch { /* not in a request */ }
}
