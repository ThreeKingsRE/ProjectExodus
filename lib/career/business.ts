// My Career business pages: shared validation. No Node imports.
import { HANDLE_RE } from './career'
import { readLinks, type CareerLink } from './links'

export const MAX_BUSINESSES = 5

export interface ProfileFields {
  headline?: string | null
  about?: string | null
  serviceArea?: string | null
  trades?: string[]
  links?: CareerLink[]
}

export interface BusinessInput extends ProfileFields {
  name?: string
  handle?: string
  logo?: string | null
}

const clip = (v: unknown, n: number) => (typeof v === 'string' && v.trim() ? v.trim().slice(0, n) : null)

/** Only logos we host (Cloudinary over https) */
export const isHostedImage = (u: unknown): u is string =>
  typeof u === 'string' && /^https:\/\/res\.cloudinary\.com\/[\w-]+\/image\/upload\//.test(u) && u.length < 500

/** Fields shared by worker and business profiles. Only keys present in the body are returned. */
export function parseProfileFields(b: Record<string, unknown>): ProfileFields {
  const out: ProfileFields = {}
  if ('headline' in b) out.headline = clip(b.headline, 120)
  if ('about' in b) out.about = clip(b.about, 1000)
  if ('serviceArea' in b) out.serviceArea = clip(b.serviceArea, 80)
  if ('trades' in b && Array.isArray(b.trades)) {
    out.trades = [...new Set(b.trades.map((t: unknown) => clip(t, 40)?.toLowerCase().replace(/^#/, '')).filter((t): t is string => !!t))].slice(0, 8)
  }
  if ('links' in b) out.links = readLinks(b.links).links
  return out
}

/** A business page from the client. Creating needs a name; edits send only what changed. */
export function parseBusinessInput(body: unknown, creating: boolean): { ok: true; data: BusinessInput } | { ok: false; error: string } {
  const b = (body ?? {}) as Record<string, unknown>
  const data: BusinessInput = parseProfileFields(b)
  if ('name' in b || creating) {
    const name = clip(b.name, 80)
    if (!name || name.length < 2) return { ok: false, error: 'Add your business name.' }
    data.name = name
  }
  if ('handle' in b && b.handle) {
    const handle = String(b.handle).trim().toLowerCase()
    if (!HANDLE_RE.test(handle)) return { ok: false, error: 'Use 3–30 lowercase letters, numbers or dashes for the link.' }
    data.handle = handle
  }
  if ('logo' in b) {
    if (b.logo === null || b.logo === '') data.logo = null
    else if (isHostedImage(b.logo)) data.logo = b.logo
    else return { ok: false, error: 'Upload the logo again.' }
  }
  return { ok: true, data }
}
