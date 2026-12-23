/**
 * The one switch for the new initiative workspace: the dashboard people arrange themselves, the
 * shorter row of tabs with pages under them, and the compact header.
 *
 * On for every initiative since Stef approved the preview (December 23). False brings the old
 * workspace back. Nothing saved with an initiative changes either way.
 */
const LIVE: boolean = true

export function showNewWorkspace() {
  return LIVE || process.env.VERCEL_ENV === 'preview' || process.env.NODE_ENV === 'development'
}
