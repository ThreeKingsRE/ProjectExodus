import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { involvementContext, userPoints } from '@/lib/projects/involvement-server'
import { LEVEL_INFO, contributionLevel, pointsToNext } from '@/lib/projects/involvement'

// GET - The signed-in person's level in this initiative
export async function GET(_request: NextRequest, { params }: { params: Promise<{ projectId: string }> }) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 })
  const { projectId } = await params
  const ctx = await involvementContext(projectId, session.user.id)
  if (!ctx) return NextResponse.json({ success: false, error: 'Not found.' }, { status: 404 })
  const { points, confirmedDonor } = await userPoints(projectId, session.user.id)
  const level = contributionLevel({ access: ctx.access, points, confirmedDonor })
  return NextResponse.json({ success: true, data: { level, label: LEVEL_INFO[level].label, blurb: LEVEL_INFO[level].blurb, points, next: pointsToNext(level, points) } }, { headers: { 'Cache-Control': 'no-store' } })
}
