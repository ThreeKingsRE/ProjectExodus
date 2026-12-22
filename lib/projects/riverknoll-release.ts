/**
 * The one switch for the new Riverknoll Renewal page: the campus tour, the conversations, the survey
 * results, the detail pages and the page layout around them.
 *
 * false: only preview builds and local dev show it, and the live site keeps the page it has.
 * true: the live site shows it too. Flip it only after Stef has seen a last preview and said yes, and
 * save the new story, mission and goal to the live initiative at the same time (they are already saved in
 * the preview copy of the database), because the page's section 6 links to the detail pages.
 */
const LIVE: boolean = false

export function showNewRiverknoll(slug: string | undefined = 'riverknoll-renewal') {
  if (slug !== 'riverknoll-renewal') return false
  return LIVE || process.env.VERCEL_ENV === 'preview' || process.env.NODE_ENV === 'development'
}
