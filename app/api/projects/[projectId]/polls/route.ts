import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db'
import { isCollaborator } from '@/lib/projects/access'
import { involvementContext } from '@/lib/projects/involvement-server'
import { notifyInitiative } from '@/lib/projects/notify-server'
import { canManageInvolvement, canVote, parsePollInput, tally } from '@/lib/projects/involvement'

type Ctx = { params: Promise<{ projectId: string }> }

// GET - Polls with results. Visible to everyone when the overview is public; otherwise to members.
export async function GET(_request: NextRequest, { params }: Ctx) {
  try {
    const { projectId } = await params
    const session = await auth()
    const ctx = await involvementContext(projectId, session?.user?.id)
    if (!ctx || !ctx.canSee) return NextResponse.json({ success: true, data: { polls: [], canManage: false } })
    const manage = canManageInvolvement(ctx.access)
    const rows = await prisma.projectPoll.findMany({
      where: { projectId, ...(isCollaborator(ctx.access) ? {} : { audience: 'FOLLOWERS' }) },
      orderBy: { createdAt: 'desc' },
      take: 20,
      include: { votes: { select: { userId: true, optionIndex: true } } },
    })
    const polls = rows.map((p: any) => ({
      id: p.id, question: p.question, options: p.options, audience: p.audience, closed: p.closed,
      counts: tally(p.options.length, p.votes), total: p.votes.length,
      myVote: session?.user?.id ? (p.votes.find((v: any) => v.userId === session.user.id)?.optionIndex ?? null) : null,
      canVote: canVote(p, ctx.access),
    }))
    return NextResponse.json({ success: true, data: { polls, canManage: manage } }, { headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    console.error('Error loading polls:', error)
    return NextResponse.json({ success: false, error: 'Could not load polls.' }, { status: 500 })
  }
}

// POST - A manager asks a question
export async function POST(request: NextRequest, { params }: Ctx) {
  try {
    const session = await auth()
    if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 })
    const { projectId } = await params
    const ctx = await involvementContext(projectId, session.user.id)
    if (!ctx || !canManageInvolvement(ctx.access)) return NextResponse.json({ success: false, error: 'Only owners and managers can add polls.' }, { status: 403 })
    const parsed = parsePollInput(await request.json().catch(() => null))
    if (!parsed.ok) return NextResponse.json({ success: false, error: parsed.error }, { status: 400 })
    const poll = await prisma.projectPoll.create({ data: { projectId, createdById: session.user.id, ...parsed.data } })
    notifyInitiative({ projectId, actorId: session.user.id, kind: 'POLL', title: parsed.data.question, detail: parsed.data.audience === 'TEAM' ? 'Team members vote.' : 'Followers and the team vote.', audience: parsed.data.audience === 'TEAM' ? 'team' : 'followers_and_team', anchor: '#get-involved' })
    return NextResponse.json({ success: true, data: { id: poll.id } }, { status: 201 })
  } catch (error) {
    console.error('Error creating poll:', error)
    return NextResponse.json({ success: false, error: 'Could not add the poll.' }, { status: 500 })
  }
}
