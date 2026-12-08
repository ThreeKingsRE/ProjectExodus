import { NextResponse } from 'next/server'
import { contributionStats } from '@/lib/meetings/server'

// GET /api/meetings/stats - what members have added so far (real counts)
export async function GET() {
  return NextResponse.json({ success: true, data: await contributionStats() }, {
    // s-maxage lets Vercel's CDN serve it; max-age alone only caches it in the browser
    headers: { 'Cache-Control': 'public, max-age=300, s-maxage=900, stale-while-revalidate=86400' },
  })
}
