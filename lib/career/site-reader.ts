// Reads a public website's own description of itself (title, description, logo,
// listed social pages) so a My Career profile can fill itself in. Only websites
// are fetched: social networks are recognized from their address and linked, never
// fetched, since their terms don't allow automated reading.

import { lookup as dnsLookup } from 'dns'
import https from 'https'
import type { IncomingMessage } from 'http'
import net from 'net'
import { readLink, type CareerLink } from './links'

export interface SiteInfo {
  url: string
  name: string | null
  description: string | null
  /** Absolute https address of the best logo or icon found */
  logo: string | null
  /** City or region the site gives for itself, if any */
  area: string | null
  /** Social pages the site links to */
  links: CareerLink[]
}

const MAX_BYTES = 600_000
const TIMEOUT_MS = 6000

/** Private, loopback, link-local and other non-public addresses. */
export function isPrivateIp(ip: string): boolean {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split('.').map(Number)
    return a === 0 || a === 10 || a === 127 || (a === 100 && b >= 64 && b <= 127) || (a === 169 && b === 254)
      || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 192 && b === 0) || (a === 198 && (b === 18 || b === 19)) || a >= 224
  }
  const v = ip.toLowerCase()
  if (v.startsWith('::ffff:')) return isPrivateIp(v.slice(7))
  return v === '::' || v === '::1' || v.startsWith('fc') || v.startsWith('fd') || v.startsWith('fe8') || v.startsWith('fe9') || v.startsWith('fea') || v.startsWith('feb') || v.startsWith('ff')
}

// Every connection checks the address it actually connects to, so a name that
// resolves to an internal address (or changes between checks) is refused.
const safeLookup: typeof dnsLookup = ((host: string, opts: unknown, cb: (err: Error | null, address: string | { address: string; family: number }[], family?: number) => void) => {
  dnsLookup(host, { all: true }, (err, addrs) => {
    if (err) return cb(err, '', 4)
    const list = (addrs as { address: string; family: number }[])
    if (!list.length || list.some((a) => isPrivateIp(a.address))) return cb(new Error('blocked address'), '', 4)
    const o = (opts && typeof opts === 'object' ? opts : {}) as { all?: boolean }
    if (o.all) return cb(null, list)
    cb(null, list[0].address, list[0].family)
  })
}) as unknown as typeof dnsLookup

interface Fetched { url: string; type: string; body: Buffer }

/** GET a public https address: no private hosts, at most 3 redirects, size and time capped. */
export async function safeGet(start: string, opts: { maxBytes?: number; accept?: string } = {}): Promise<Fetched> {
  const maxBytes = opts.maxBytes ?? MAX_BYTES
  let url = new URL(start)
  for (let hop = 0; hop < 4; hop++) {
    if (url.protocol !== 'https:' || url.username || url.password || (url.port && url.port !== '443')) throw new Error('Only plain https addresses')
    if (net.isIP(url.hostname.replace(/^\[|\]$/g, ''))) throw new Error('Use a web address, not a number')
    const res: IncomingMessage = await new Promise((resolve, reject) => {
      const req = https.get(url, {
        lookup: safeLookup, timeout: TIMEOUT_MS,
        headers: { 'User-Agent': 'ProjxodusLinkReader/1.0 (+https://www.projxodus.com)', Accept: opts.accept ?? 'text/html,application/xhtml+xml', 'Accept-Language': 'en' },
      }, resolve)
      req.on('timeout', () => req.destroy(new Error('Timed out')))
      req.on('error', reject)
    })
    const status = res.statusCode ?? 0
    if (status >= 300 && status < 400 && res.headers.location) {
      res.resume()
      url = new URL(res.headers.location, url)
      continue
    }
    if (status !== 200) { res.resume(); throw new Error(`The site answered ${status}`) }
    const chunks: Buffer[] = []
    let size = 0
    await new Promise<void>((resolve, reject) => {
      const timer = setTimeout(() => { res.destroy(); resolve() }, TIMEOUT_MS)
      res.on('data', (c: Buffer) => {
        size += c.length
        if (size > maxBytes) { chunks.push(c.subarray(0, Math.max(0, c.length - (size - maxBytes)))); clearTimeout(timer); res.destroy(); resolve(); return }
        chunks.push(c)
      })
      res.on('end', () => { clearTimeout(timer); resolve() })
      res.on('error', (e) => { clearTimeout(timer); reject(e) })
    })
    return { url: url.toString(), type: String(res.headers['content-type'] ?? ''), body: Buffer.concat(chunks) }
  }
  throw new Error('Too many redirects')
}

const decode = (s: string) => s
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
  .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')

const clean = (s: unknown, n: number) => {
  if (typeof s !== 'string') return null
  const v = decode(s).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
  return v ? v.slice(0, n) : null
}

function attrs(tag: string): Record<string, string> {
  const out: Record<string, string> = {}
  for (const m of tag.matchAll(/([a-zA-Z:-]+)\s*=\s*("([^"]*)"|'([^']*)'|([^\s>]+))/g)) out[m[1].toLowerCase()] = m[3] ?? m[4] ?? m[5] ?? ''
  return out
}

function absHttps(href: string | null | undefined, base: string): string | null {
  if (!href) return null
  try {
    const u = new URL(decode(href.trim()), base)
    if (u.protocol === 'http:') u.protocol = 'https:'
    return u.protocol === 'https:' ? u.toString() : null
  } catch { return null }
}

const BUSINESS_TYPES = /organization|business|corporation|contractor|service|store|company|person|professional|restaurant|plumber|electrician|roofing|hvac|locksmith|mover|landscap|painter|cleaning|housepainter|generalcontractor/i

/** Pulls name, description, logo, area and social links out of a page's HTML. */
export function parseSiteHtml(html: string, pageUrl: string): SiteInfo {
  const head = html.slice(0, MAX_BYTES)
  const meta: Record<string, string> = {}
  for (const m of head.matchAll(/<meta\b[^>]*>/gi)) {
    const a = attrs(m[0])
    const key = (a.property || a.name || '').toLowerCase()
    if (key && a.content && !(key in meta)) meta[key] = a.content
  }
  const title = clean(/<title[^>]*>([\s\S]*?)<\/title>/i.exec(head)?.[1], 120)

  // Icons: the biggest apple-touch-icon or sized icon wins over a plain favicon
  let icon: string | null = null, iconSize = -1
  for (const m of head.matchAll(/<link\b[^>]*>/gi)) {
    const a = attrs(m[0])
    const rel = (a.rel || '').toLowerCase()
    if (!/\bicon\b|apple-touch-icon/.test(rel) || !a.href || /\.svg(\?|$)/i.test(a.href) || /svg/i.test(a.type || '')) continue
    const size = Number(/(\d+)x\d+/.exec(a.sizes || '')?.[1] ?? (rel.includes('apple') ? 180 : 16))
    if (size > iconSize) { icon = absHttps(a.href, pageUrl); iconSize = size }
  }

  // JSON-LD: the site's own structured description of the business
  let ld: { name?: string; description?: string; logo?: string; area?: string; sameAs: string[] } = { sameAs: [] }
  for (const m of head.matchAll(/<script[^>]+type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const parsed = JSON.parse(m[1].trim())
      const nodes: Record<string, unknown>[] = []
      const walk = (n: unknown) => {
        if (Array.isArray(n)) n.forEach(walk)
        else if (n && typeof n === 'object') { nodes.push(n as Record<string, unknown>); const g = (n as Record<string, unknown>)['@graph']; if (g) walk(g) }
      }
      walk(parsed)
      for (const n of nodes) {
        const type = String(Array.isArray(n['@type']) ? (n['@type'] as unknown[]).join(' ') : n['@type'] ?? '')
        if (!BUSINESS_TYPES.test(type) || /website|webpage|breadcrumb/i.test(type)) continue
        const logo = n.logo && typeof n.logo === 'object' ? (n.logo as Record<string, unknown>).url : n.logo
        const addr = (n.address && typeof n.address === 'object' ? n.address : {}) as Record<string, unknown>
        const area = [addr.addressLocality, addr.addressRegion].filter((x) => typeof x === 'string' && x).join(', ')
        ld = {
          name: ld.name ?? (typeof n.name === 'string' ? n.name : undefined),
          description: ld.description ?? (typeof n.description === 'string' ? n.description : undefined),
          logo: ld.logo ?? (typeof logo === 'string' ? logo : undefined),
          area: ld.area ?? (area || undefined),
          sameAs: [...ld.sameAs, ...(Array.isArray(n.sameAs) ? n.sameAs : typeof n.sameAs === 'string' ? [n.sameAs] : []).filter((x): x is string => typeof x === 'string')],
        }
      }
    } catch { /* not valid JSON: skip it */ }
  }

  // Social pages linked from the site (header/footer icons, JSON-LD sameAs)
  const hrefs = [...ld.sameAs, ...[...html.matchAll(/<a\b[^>]*href\s*=\s*["']([^"']+)["']/gi)].map((m) => decode(m[1]))]
  const links: CareerLink[] = []
  for (const h of hrefs) {
    const l = readLink(h)
    if (!l || l.platform === 'website' || links.some((x) => x.platform === l.platform)) continue
    // Share buttons point at the platform's sharer, not the business's page
    if (/sharer|share\?|intent\/tweet|\/share\/|shareArticle|pin\/create/i.test(l.url)) continue
    links.push(l)
    if (links.length >= 10) break
  }

  const siteName = clean(meta['og:site_name'], 80)
  const name = clean(ld.name, 80) || siteName || clean(meta['og:title'], 80) || (title ? title.split(/\s[|\-–—·:]\s/)[0].trim() : null)
  const description = clean(ld.description, 400) || clean(meta['og:description'], 400) || clean(meta['description'], 400) || clean(meta['twitter:description'], 400)
  const logo = absHttps(ld.logo, pageUrl) || (iconSize >= 96 ? icon : null) || absHttps(meta['og:image'] || meta['twitter:image'], pageUrl) || icon
  return { url: pageUrl, name, description, logo, area: clean(ld.area, 80), links }
}

/** Fetch a website and read it. Throws a plain-language error when it can't. */
export async function readSite(url: string): Promise<SiteInfo> {
  const page = await safeGet(url)
  if (!/html/i.test(page.type)) throw new Error('That address is not a web page')
  return parseSiteHtml(page.body.toString('utf8'), page.url)
}
