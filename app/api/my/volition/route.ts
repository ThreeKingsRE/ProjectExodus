import { NextResponse } from 'next/server'
import { auth } from '@/auth'
import { loadVolition, volitionDemo, volitionDemoExtras } from '@/lib/volition/dashboardData'

// My Volition: the signed-in member's own activity across Projxodus in one call.
// Only their own records are read. ?demo=1 shows made up activity on preview deployments only.

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const wantsDemo = new URL(request.url).searchParams.get('demo') === '1' || /(?:^|;\s*)exo_demo=1(?:;|$)/.test(request.headers.get('cookie') ?? '')
  if (wantsDemo) {
    if (process.env.VERCEL_ENV !== 'preview') return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json({ ...volitionDemo(), extras: volitionDemoExtras() }, { headers: { 'Cache-Control': 'no-store' } })
  }

  const session = await auth()
  const userId = session?.user?.id
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  try {
    return NextResponse.json(await loadVolition(userId), { headers: { 'Cache-Control': 'private, no-store' } })
  } catch (e) {
    console.error('My Volition load failed:', e)
    return NextResponse.json({ error: 'Could not load' }, { status: 500 })
  }
}
