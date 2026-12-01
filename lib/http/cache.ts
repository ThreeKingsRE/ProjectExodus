// Cache-Control for GET responses that are the same for every visitor.
// s-maxage is what lets Vercel's CDN serve the response without running the
// function; max-age alone only caches it in one browser. stale-while-revalidate
// lets the CDN keep answering while it fetches a fresh copy in the background.
export function publicCache(sMaxAge: number, staleWhileRevalidate = sMaxAge * 12): Record<string, string> {
  return { 'Cache-Control': `public, s-maxage=${sMaxAge}, stale-while-revalidate=${staleWhileRevalidate}` }
}

/** For a response that depends on who is asking. */
export const PRIVATE_NO_STORE = { 'Cache-Control': 'private, no-store' } as const
