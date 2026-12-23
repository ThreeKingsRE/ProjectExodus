/**
 * The one switch for the new initiative workspace: the dashboard people arrange themselves, the
 * shorter row of tabs with pages under them, and the compact header.
 *
 * Off on the live site until Stef approves the preview. Setting it to true turns it on for every
 * initiative; false brings the old workspace back. Nothing saved with an initiative changes either way.
 */
const LIVE: boolean = false

export function showNewWorkspace() {
  return LIVE || process.env.VERCEL_ENV === 'preview' || process.env.NODE_ENV === 'development'
}
