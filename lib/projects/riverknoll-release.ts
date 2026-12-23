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

/**
 * EldersDEN in the same page layout as Riverknoll Renewal (Stef, Dec 22). Preview builds and local
 * development only, and only for EldersDEN's own team while the initiative stays hidden. Going live is
 * Stef's call: set EldersDEN's LIVE to true then.
 */
// Dec 22: Stef asked to put the new page on the site as the hidden draft. The page itself stays hidden by its own settings.
const ELDERSDEN_LIVE: boolean = true

export function showNewEldersden(slug: string | undefined) {
  if (slug !== 'eldersden') return false
  // NEXT_PUBLIC_VERCEL_ENV too, so components that also run in the browser (the workspace) agree with the server.
  return ELDERSDEN_LIVE || process.env.VERCEL_ENV === 'preview' || process.env.NEXT_PUBLIC_VERCEL_ENV === 'preview' || process.env.NODE_ENV === 'development'
}

/** The new page layout (hero, mission and goal, outline beside the story, folded lists), for any initiative that has it. */
export function showNewLayout(slug: string | undefined) {
  return showNewRiverknoll(slug) || showNewEldersden(slug)
}
