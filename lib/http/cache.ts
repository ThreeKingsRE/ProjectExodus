import { unstable_cache } from 'next/cache'

// Cache-Control for GET responses that are the same for every visitor.
// s-maxage is what lets Vercel's CDN serve the response without running the
// function; max-age alone only caches it in one browser. stale-while-revalidate
// lets the CDN keep answering while it fetches a fresh copy in the background.
export function publicCache(sMaxAge: number, staleWhileRevalidate = sMaxAge * 12): Record<string, string> {
  return { 'Cache-Control': `public, s-maxage=${sMaxAge}, stale-while-revalidate=${staleWhileRevalidate}` }
}

/** For a response that depends on who is asking. */
export const PRIVATE_NO_STORE = { 'Cache-Control': 'private, no-store' } as const

/**
 * For a page that is built once and shared by every visitor: call when its data couldn't be read,
 * so "can't load" isn't saved as the page for hours. On the running site it throws, and Next keeps
 * serving the last good copy and tries again shortly. While the site is being built there is no
 * earlier copy, so the page is saved as it is and marked to be rebuilt within a minute.
 */
export async function keepLastGoodPage(error: unknown) {
  if (process.env.NEXT_PHASE !== 'phase-production-build') throw error
  await unstable_cache(async () => true, ['rebuild-soon'], { revalidate: 60 })()
}
