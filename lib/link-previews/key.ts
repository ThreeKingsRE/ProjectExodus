// Link previews: when someone shares a projxodus.com link (iMessage, Slack, Facebook, X ...)
// the preview picture is a real screenshot of that page. A scheduled GitHub Action
// (.github/workflows/link-previews.yml) opens each public page signed out and saves a
// screenshot to the `link-previews` branch of this repo. Every page's opengraph-image
// route serves the screenshot for its own path, and falls back to a drawn card when
// there isn't one yet (a brand new initiative, or a page that needs sign-in).
//
// Pure functions only: shared by the capture script (Node) and the image routes.

/** Branch the Action writes screenshots to. It never deploys (its own vercel.json turns that off). */
export const SHOTS_BRANCH = 'link-previews'

/** Where the screenshots are read from. The repo is public, so no token is needed. */
export const SHOTS_BASE = `https://raw.githubusercontent.com/ThreeKingsRE/ProjectExodus/${SHOTS_BRANCH}/shots`

/** Screenshot size: the standard 1.91:1 link-preview shape, captured at 1.5x for sharp phones */
export const PREVIEW_SIZE = { width: 1200, height: 630 }

/** Normalise a page path: leading slash, no query or hash, no trailing slash (except "/") */
export function normalisePath(path: string): string {
  let p = (path || '/').split(/[?#]/)[0]
  try { p = decodeURI(p) } catch { /* keep as is */ }
  if (!p.startsWith('/')) p = `/${p}`
  p = p.replace(/\/{2,}/g, '/')
  if (p.length > 1 && p.endsWith('/')) p = p.slice(0, -1)
  return p
}

/** File name (without extension) of a page's screenshot. "/" -> "home", "/community/projects" -> "community__projects" */
export function previewKey(path: string): string {
  const p = normalisePath(path)
  if (p === '/') return 'home'
  return p
    .slice(1)
    .split('/')
    .map((part) => part.toLowerCase().replace(/[^a-z0-9._-]/g, '_').slice(0, 80))
    .join('__')
}

/** Address of a page's screenshot on the link-previews branch */
export function screenshotUrl(path: string): string {
  return `${SHOTS_BASE}/${previewKey(path)}.jpg`
}

/**
 * Pages that are never screenshotted: they need sign-in, belong to one person, or are tools
 * (print views, editors). Their links fall back to the drawn card.
 */
const PRIVATE_PREFIXES = [
  '/admin', '/api', '/auth', '/dashboard', '/settings', '/messages', '/notifications', '/my',
  '/onboarding', '/profile', '/vouch', '/career', '/community/users', '/fishbowl/personal',
  '/articles/write', '/events/create', '/community/forum/new', '/community/projects/new',
  // Projxodus Kids: sign-in, one-time links and a kid's own stars are never screenshotted
  '/kids/signin', '/kids/start', '/kids/me', '/kids/grown-ups/confirm',
]

export function isScreenshotPath(path: string): boolean {
  const p = normalisePath(path)
  if (/\/(print|draft|write|edit|new|create)(\/|$)/.test(p)) return false
  return !PRIVATE_PREFIXES.some((prefix) => p === prefix || p.startsWith(`${prefix}/`))
}
