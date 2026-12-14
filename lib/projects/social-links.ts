/**
 * Social links an owner pastes on an initiative. One https link per platform;
 * the address must belong to that platform, so a pasted link can't point
 * somewhere unexpected. Stored in the project's layoutConfig.socialLinks.
 */
export const SOCIAL_PLATFORMS = [
  { id: 'facebook', label: 'Facebook', hosts: ['facebook.com', 'fb.com', 'fb.me'] },
  { id: 'instagram', label: 'Instagram', hosts: ['instagram.com'] },
  { id: 'x', label: 'X', hosts: ['x.com', 'twitter.com'] },
  { id: 'youtube', label: 'YouTube', hosts: ['youtube.com', 'youtu.be'] },
  { id: 'linkedin', label: 'LinkedIn', hosts: ['linkedin.com'] },
  { id: 'tiktok', label: 'TikTok', hosts: ['tiktok.com'] },
  { id: 'website', label: 'Website', hosts: [] as string[] },
] as const

export type SocialPlatformId = typeof SOCIAL_PLATFORMS[number]['id']
export type SocialLinks = Partial<Record<SocialPlatformId, string>>

/** Add https:// when the owner pastes a bare address like facebook.com/page. */
function withScheme(value: string) {
  return /^[a-z][a-z0-9+.-]*:/i.test(value) ? value : `https://${value}`
}

function hostMatches(hostname: string, hosts: readonly string[]) {
  const host = hostname.toLowerCase().replace(/^www\./, '')
  return hosts.length === 0 || hosts.some(h => host === h || host.endsWith(`.${h}`))
}

/** One link: a clean https address for the platform, '' to clear, or null when invalid. */
export function normalizeSocialLink(platform: SocialPlatformId, raw: unknown): string | null {
  if (typeof raw !== 'string') return null
  const value = raw.trim()
  if (!value) return ''
  if (value.length > 300) return null
  const spec = SOCIAL_PLATFORMS.find(p => p.id === platform)
  if (!spec) return null
  try {
    const url = new URL(withScheme(value))
    if (url.protocol !== 'https:' || !url.hostname.includes('.') || url.username || url.password) return null
    if (!hostMatches(url.hostname, spec.hosts)) return null
    return url.toString()
  } catch {
    return null
  }
}

/** A whole set of links. Returns the clean set, or the first problem as an error message. */
export function normalizeSocialLinks(raw: unknown): { ok: true; links: SocialLinks } | { ok: false; error: string } {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) return { ok: false, error: 'Social links must be a list of links.' }
  const input = raw as Record<string, unknown>
  const links: SocialLinks = {}
  for (const spec of SOCIAL_PLATFORMS) {
    if (!(spec.id in input)) continue
    const clean = normalizeSocialLink(spec.id, input[spec.id])
    if (clean === null) return { ok: false, error: `That ${spec.label} link does not look right. Paste the address of your ${spec.label} page.` }
    if (clean) links[spec.id] = clean
  }
  return { ok: true, links }
}

/** Read links already saved on a project, dropping anything that no longer validates. */
export function readSocialLinks(layout: unknown): SocialLinks {
  const saved = layout && typeof layout === 'object' ? (layout as Record<string, unknown>).socialLinks : undefined
  const result = normalizeSocialLinks(saved ?? {})
  if (result.ok) return result.links
  const links: SocialLinks = {}
  for (const spec of SOCIAL_PLATFORMS) {
    const clean = normalizeSocialLink(spec.id, (saved as Record<string, unknown>)?.[spec.id])
    if (clean) links[spec.id] = clean
  }
  return links
}
