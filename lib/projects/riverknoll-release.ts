/**
 * The one switch for the new Riverknoll Renewal page: the campus tour, the conversations, the survey
 * results, the detail pages and the page layout around them.
 *
 * On since December 22, 2026, when Stef approved the preview. Setting it to false brings back the page
 * layout from before; the story, mission and goal are saved with the initiative, so they stay as they are.
 */
const LIVE: boolean = true

export function showNewRiverknoll(slug: string | undefined = 'riverknoll-renewal') {
  if (slug !== 'riverknoll-renewal') return false
  return LIVE || process.env.VERCEL_ENV === 'preview' || process.env.NODE_ENV === 'development'
}

/**
 * The two axons under "Latest version of the plan" (Stef, December 22): preview only until Stef says yes.
 * Two more are coming after December 26.
 */
export function showRiverknollAxons() {
  return process.env.VERCEL_ENV === 'preview' || process.env.NODE_ENV === 'development'
}
