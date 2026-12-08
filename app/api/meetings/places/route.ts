import { NextRequest, NextResponse } from 'next/server'
import { rateLimit, rateLimitResponse } from '@/lib/rate-limit'
import { prisma } from '@/lib/db'
import { ensureFederal, placeBrief, searchPlaces } from '@/lib/meetings/server'

export const maxDuration = 60

const CACHE = { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' }

// GET /api/meetings/places?q=brighton ny  (public) - search every state, county, city, town and township
// GET /api/meetings/places?within=new-york (public) - every county in a state, or every town in a county
// (place pages only link the ones with meetings; this fills in "Show all" in the browser)
export async function GET(request: NextRequest) {
  const rl = await rateLimit(request, { id: 'meetings-places', limit: 120, windowSeconds: 60 })
  if (!rl.success) return rateLimitResponse(rl.reset)
  const within = (request.nextUrl.searchParams.get('within') ?? '').slice(0, 120)
  if (within) {
    try {
      const j = await prisma.jurisdiction.findUnique({ where: { slug: within } })
      const rows = !j ? []
        : j.kind === 'STATE' ? await prisma.jurisdiction.findMany({ where: { kind: 'COUNTY', state: j.state }, orderBy: { fullName: 'asc' }, take: 500 })
          : j.kind === 'COUNTY' ? await prisma.jurisdiction.findMany({ where: { kind: { in: ['PLACE', 'TOWNSHIP'] }, countyKey: j.countyKey }, orderBy: { fullName: 'asc' }, take: 500 })
            : []
      return NextResponse.json({ success: true, data: rows.map((r: Parameters<typeof placeBrief>[0]) => placeBrief(r)) }, { headers: CACHE })
    } catch (e) {
      console.error('Place list failed:', e)
      return NextResponse.json({ success: false, error: 'The list is unavailable right now.' }, { status: 500 })
    }
  }
  const q = (request.nextUrl.searchParams.get('q') ?? '').slice(0, 80)
  try {
    await ensureFederal()
    // The same search gives the same places for everyone, so the CDN can answer repeats
    return NextResponse.json(
      { success: true, data: q.trim().length >= 2 ? await searchPlaces(q) : [] },
      { headers: CACHE },
    )
  } catch (e) {
    console.error('Place search failed:', e)
    return NextResponse.json({ success: false, error: 'Search is unavailable right now.' }, { status: 500 })
  }
}
