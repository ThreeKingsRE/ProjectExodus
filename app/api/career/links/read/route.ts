import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { rateLimit, rateLimitResponse } from '@/lib/rate-limit'
import { readLinks, type CareerLink } from '@/lib/career/links'
import { readSite, type SiteInfo } from '@/lib/career/site-reader'

// POST /api/career/links/read { links: "pasted text" | string[] }
// Sorts pasted links by platform, reads up to two websites for a name, description,
// logo, area and the social pages they list, and suggests a profile from it.
// Nothing is saved here: the member reviews the suggestion first.
export async function POST(request: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 })
  const rl = await rateLimit(request, { id: `career-links-${session.user.id}`, limit: 30, windowSeconds: 3600 })
  if (!rl.success) return rateLimitResponse(rl.reset)
  const body = await request.json().catch(() => ({}))
  const { links, skipped } = readLinks(body?.links)
  if (!links.length) return NextResponse.json({ success: false, error: 'Paste at least one full link, like instagram.com/yourname or yoursite.com.' }, { status: 400 })

  const sites = links.filter((l) => l.platform === 'website').slice(0, 2)
  const read = await Promise.all(sites.map((s) => readSite(s.url).then((info) => ({ ok: true as const, info }), () => ({ ok: false as const, url: s.url }))))
  const found: SiteInfo[] = read.flatMap((r) => (r.ok ? [r.info] : []))
  const unreadable = read.flatMap((r) => (r.ok ? [] : [r.url]))

  // Social pages a website lists are added after the ones pasted, one per platform
  const extra: CareerLink[] = []
  for (const f of found) for (const l of f.links) {
    if (![...links, ...extra].some((x) => x.platform === l.platform)) extra.push(l)
  }
  const all = readLinks([...links, ...extra]).links
  const first = found[0]
  return NextResponse.json({
    success: true,
    data: {
      links: all,
      added: extra.filter((e) => all.some((a) => a.url === e.url)).length,
      skipped,
      unreadable,
      suggestion: first ? { name: first.name, about: first.description, logo: first.logo, area: first.area } : null,
    },
  })
}
