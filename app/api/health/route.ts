import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

// GET /api/health: tiny database check. The error page calls it once to tell a database outage from other errors;
// nothing polls it on a schedule, so it costs nothing while the site is healthy.
// Returns 200 when the database answers, 503 when it doesn't. Reads no tables, so it transfers almost nothing.
export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`
    return NextResponse.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    console.error('Health check failed:', error)
    return NextResponse.json({ ok: false }, { status: 503, headers: { 'Cache-Control': 'no-store' } })
  }
}
