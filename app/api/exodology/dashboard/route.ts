import { NextResponse } from 'next/server'
import { auth } from '@/auth'
import { buildExodology, exodologyDemoInputs, loadExodologyInputs } from '@/lib/exodology/dashboardData'

// The Exodology part of My Learning on its own. The hub itself reads /api/learn/hub.
// Only the signed-in learner's own records are read.

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  // Preview deployments only: ?demo=1 shows made up progress and reads nothing from the database
  const wantsDemo = new URL(request.url).searchParams.get('demo') === '1' || /(?:^|;\s*)exo_demo=1(?:;|$)/.test(request.headers.get('cookie') ?? '')
  if (wantsDemo) {
    if (process.env.VERCEL_ENV !== 'preview') return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json({ ...buildExodology(exodologyDemoInputs()), demo: true }, { headers: { 'Cache-Control': 'no-store' } })
  }
  const session = await auth()
  const userId = session?.user?.id
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  return NextResponse.json(buildExodology(await loadExodologyInputs(userId)), { headers: { 'Cache-Control': 'no-store' } })
}
