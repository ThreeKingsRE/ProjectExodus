import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db'
import { involvementContext } from '@/lib/projects/involvement-server'
import { isCollaborator } from '@/lib/projects/access'

// GET - The change log. Visitors see public changes; the team sees everything.
export async function GET(request: NextRequest, { params }: { params: Promise<{ projectId: string }> }) {
  try {
    const { projectId } = await params
    const session = await auth()
    const ctx = await involvementContext(projectId, session?.user?.id)
    if (!ctx || !ctx.canSee) return NextResponse.json({ success: true, data: { changes: [], isTeam: false } })
    const team = isCollaborator(ctx.access)
    const take = Math.min(Number(request.nextUrl.searchParams.get('limit')) || 30, 100)
    const rows = await prisma.projectChange.findMany({
      where: { projectId, ...(team ? {} : { isPublic: true }) },
      orderBy: { createdAt: 'desc' },
      take,
      include: { user: { select: { name: true } } },
    })
    const changes = rows.map((c: any) => ({
      id: c.id, kind: c.kind, summary: c.summary, reason: c.reason, before: c.before, after: c.after,
      isPublic: c.isPublic, createdAt: c.createdAt, by: c.user?.name || 'A teammate',
    }))
    return NextResponse.json({ success: true, data: { changes, isTeam: team } }, { headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    console.error('Error loading change log:', error)
    return NextResponse.json({ success: false, error: 'Could not load the change log.' }, { status: 500 })
  }
}
