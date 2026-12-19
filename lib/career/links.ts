// My Career links: people paste any of their socials and sites in one box, and we
// work out which platform each one is from the address alone. No Node imports, so
// client components and tests can use it.

export const LINK_PLATFORMS = [
  { id: 'instagram', label: 'Instagram', hosts: ['instagram.com'] },
  { id: 'facebook', label: 'Facebook', hosts: ['facebook.com', 'fb.com', 'fb.me'] },
  { id: 'tiktok', label: 'TikTok', hosts: ['tiktok.com'] },
  { id: 'youtube', label: 'YouTube', hosts: ['youtube.com', 'youtu.be'] },
  { id: 'linkedin', label: 'LinkedIn', hosts: ['linkedin.com'] },
  { id: 'x', label: 'X', hosts: ['x.com', 'twitter.com'] },
  { id: 'threads', label: 'Threads', hosts: ['threads.net', 'threads.com'] },
  { id: 'pinterest', label: 'Pinterest', hosts: ['pinterest.com'] },
  { id: 'google', label: 'Google reviews', hosts: ['g.page', 'business.google.com', 'maps.app.goo.gl', 'goo.gl'] },
  { id: 'yelp', label: 'Yelp', hosts: ['yelp.com'] },
  { id: 'nextdoor', label: 'Nextdoor', hosts: ['nextdoor.com'] },
  { id: 'houzz', label: 'Houzz', hosts: ['houzz.com'] },
  { id: 'angi', label: 'Angi', hosts: ['angi.com', 'angieslist.com'] },
  { id: 'thumbtack', label: 'Thumbtack', hosts: ['thumbtack.com'] },
  { id: 'etsy', label: 'Etsy', hosts: ['etsy.com'] },
  { id: 'github', label: 'GitHub', hosts: ['github.com'] },
  { id: 'behance', label: 'Behance', hosts: ['behance.net'] },
  { id: 'dribbble', label: 'Dribbble', hosts: ['dribbble.com'] },
  { id: 'website', label: 'Website', hosts: [] as string[] },
] as const

export type LinkPlatform = typeof LINK_PLATFORMS[number]['id']
export interface CareerLink { platform: LinkPlatform; url: string }

export const MAX_LINKS = 12
export const MAX_WEBSITES = 3

const PLATFORM_LABEL = Object.fromEntries(LINK_PLATFORMS.map((p) => [p.id, p.label])) as Record<LinkPlatform, string>
export const platformLabel = (id: string) => PLATFORM_LABEL[id as LinkPlatform] ?? 'Link'

const hostOf = (h: string) => h.toLowerCase().replace(/^www\.|^m\.|^mobile\./, '')

/** Google maps links live on google.com, which is also plain search: only /maps counts. */
function platformFor(url: URL): LinkPlatform {
  const host = hostOf(url.hostname)
  if ((host === 'google.com' || /^google\.[a-z.]+$/.test(host)) && url.pathname.startsWith('/maps')) return 'google'
  for (const p of LINK_PLATFORMS) {
    if (p.hosts.some((h) => host === h || host.endsWith(`.${h}`))) return p.id
  }
  return 'website'
}

const PRIVATE_HOST = /^(localhost|.*\.local|.*\.internal|\d+\.\d+\.\d+\.\d+|\[.*\])$/i

/** One pasted link: a clean https address and its platform, or null if it isn't a usable web address. */
export function readLink(raw: unknown): CareerLink | null {
  if (typeof raw !== 'string') return null
  let v = raw.trim().replace(/^[<("']+|[>)"',.;]+$/g, '')
  if (!v || v.length > 300) return null
  if (/^@[\w.]{2,30}$/.test(v)) return null // a bare @handle: we can't tell which site
  if (!/^[a-z][a-z0-9+.-]*:/i.test(v)) v = `https://${v}`
  try {
    const url = new URL(v)
    if (url.protocol === 'http:') url.protocol = 'https:'
    if (url.protocol !== 'https:' || url.username || url.password || url.port) return null
    if (!url.hostname.includes('.') || PRIVATE_HOST.test(url.hostname)) return null
    url.hash = ''
    // Tracking tags add nothing and leak where a link was shared from
    for (const k of [...url.searchParams.keys()]) if (/^(utm_|fbclid|igshid|igsh|si$|ref$|ref_src)/i.test(k)) url.searchParams.delete(k)
    const platform = platformFor(url)
    // A platform's home page alone ("instagram.com") isn't anyone's profile
    if (platform !== 'website' && platform !== 'google' && (url.pathname === '/' || url.pathname === '')) return null
    return { platform, url: url.toString().replace(/\/$/, '') }
  } catch {
    return null
  }
}

/** Every link in a pasted block: one per line, or separated by spaces or commas. */
export function splitLinks(text: string): string[] {
  return text.split(/[\s,]+/).map((s) => s.trim()).filter(Boolean).slice(0, 40)
}

/**
 * A clean set: known platforms once each, up to MAX_WEBSITES websites, MAX_LINKS in all,
 * in the order given. Returns what was kept and how many pasted items were skipped.
 */
export function readLinks(raw: unknown): { links: CareerLink[]; skipped: number } {
  const items = Array.isArray(raw) ? raw : typeof raw === 'string' ? splitLinks(raw) : []
  const links: CareerLink[] = []
  let skipped = 0
  for (const item of items.slice(0, 40)) {
    const raw = typeof item === 'object' && item ? (item as { url?: unknown }).url : item
    const l = readLink(raw)
    // Stray words between links ("my insta:") aren't counted as failed links
    if (!l) { if (typeof raw === 'string' && raw.includes('.')) skipped++; continue }
    const dupe = links.some((x) => x.url.toLowerCase() === l.url.toLowerCase())
    const taken = l.platform !== 'website' && links.some((x) => x.platform === l.platform)
    const tooManySites = l.platform === 'website' && links.filter((x) => x.platform === 'website').length >= MAX_WEBSITES
    if (dupe || taken || tooManySites || links.length >= MAX_LINKS) { skipped++; continue }
    links.push(l)
  }
  return { links, skipped }
}

/** Saved links, re-checked on the way out so an old bad value never renders. */
export function savedLinks(json: unknown): CareerLink[] {
  return readLinks(Array.isArray(json) ? json : []).links
}

/** "@riverknoll" style name for a social link, from its address. */
export function linkName(l: CareerLink): string {
  try {
    const u = new URL(l.url)
    if (l.platform === 'website') return hostOf(u.hostname)
    const first = u.pathname.split('/').filter(Boolean).filter((s) => !['in', 'company', 'user', 'c', 'channel', 'biz', 'pro', 'shop', 'people', 'pages'].includes(s))[0]
    if (!first) return PLATFORM_LABEL[l.platform]
    return first.startsWith('@') ? first : `@${decodeURIComponent(first)}`
  } catch {
    return PLATFORM_LABEL[l.platform]
  }
}
