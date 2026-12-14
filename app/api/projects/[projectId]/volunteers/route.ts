import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db'
import { involvementContext } from '@/lib/projects/involvement-server'
import { notifyInitiative } from '@/lib/projects/notify-server'
import { canManageInvolvement, parseVolunteerInput, spotsLeft } from '@/lib/projects/involvement'

type Ctx = { params: Promise<{ projectId: string }> }

// GET - The volunteer board. Public when the overview is public; managers also see who signed up.
export async function GET(_request: NextRequest, { params }: Ctx) {
  try {
    const { projectId } = await params
    const session = await auth()
    const ctx = await involvementContext(projectId, session?.user?.id)
    if (!ctx || !ctx.canSee) return NextResponse.json({ success: true, data: { needs: [], canManage: false } })
    const manage = canManageInvolvement(ctx.access)
    const rows = await prisma.projectVolunteerNeed.findMany({
      where: { projectId },
      orderBy: { createdAt: 'desc' },
      take: 30,
      include: { signups: { select: { userId: true, done: true, user: { select: { name: true } } } } },
    })
    const needs = rows.map((n: any) => ({
      id: n.id, title: n.title, description: n.description, spots: n.spots, closed: n.closed,
      signedUp: n.signups.length, left: spotsLeft(n, n.signups.length),
      mine: session?.user?.id ? n.signups.some((s: any) => s.userId === session.user.id) : false,
      people: manage ? n.signups.map((s: any) => ({ userId: s.userId, name: s.user?.name || 'Member', done: s.done })) : undefined,
    }))
    return NextResponse.json({ success: true, data: { needs, canManage: manage } }, { headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    console.error('Error loading volunteer board:', error)
    return NextResponse.json({ success: false, error: 'Could not load the board.' }, { status: 500 })
  }
}

// POST - A manager adds something that needs doing
export async function POST(request: NextRequest, { params }: Ctx) {
  try {
    const session = await auth()
    if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 })
    const { projectId } = await params
    const ctx = await involvementContext(projectId, session.user.id)
    if (!ctx || !canManageInvolvement(ctx.access)) return NextResponse.json({ success: false, error: 'Only owners and managers can add to the board.' }, { status: 403 })
    const parsed = parseVolunteerInput(await request.json().catch(() => null))
    if (!parsed.ok) return NextResponse.json({ success: false, error: parsed.error }, { status: 400 })
    const need = await prisma.projectVolunteerNeed.create({ data: { projectId, createdById: session.user.id, ...parsed.data } })
    notifyInitiative({ projectId, actorId: session.user.id, kind: 'HELP_WANTED', title: parsed.data.title, detail: parsed.data.description ?? null, audience: 'followers_and_team', anchor: '#get-involved' })
    return NextResponse.json({ success: true, data: { id: need.id } }, { status: 201 })
  } catch (error) {
    console.error('Error adding volunteer need:', error)
    return NextResponse.json({ success: false, error: 'Could not add it.' }, { status: 500 })
  }
}
