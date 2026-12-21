// The look-only preview of the learner pages, for preview deployments only.
//
// The dashboard turns it on with ?demo=1 once the server has confirmed it is a preview
// deployment. A cookie then carries it to the course, lesson and quiz pages. The proxy lets
// those pages open without an account only on preview deployments; on the real site the
// cookie does nothing, because the pages never load without signing in.

const COOKIE = 'exo_demo=1'

/** True in the browser when the look-only preview is on */
export function isExodologyDemo(): boolean {
  return typeof document !== 'undefined' && document.cookie.split('; ').includes(COOKIE)
}

/** Turn the look-only preview on for a day */
export function enterExodologyDemo() {
  document.cookie = `${COOKIE}; path=/; max-age=86400; samesite=lax`
}
