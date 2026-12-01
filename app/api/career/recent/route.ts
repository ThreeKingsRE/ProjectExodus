import { NextResponse } from 'next/server'
import { auth } from '@/auth'
import { loadRecentCareer } from '@/lib/career/server'

// GET /api/career/recent - the newest My Career posts a signed-in member can see
// (public and members-only). Current Events is cached for everyone, so a member's
// version of the list loads here.
export async function GET() {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 })
  const data = await loadRecentCareer(session.user.id)
  return NextResponse.json({ success: true, data }, { headers: { 'Cache-Control': 'private, no-store' } })
}
