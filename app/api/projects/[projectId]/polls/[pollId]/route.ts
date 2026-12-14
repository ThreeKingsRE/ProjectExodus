import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db'
import { involvementContext } from '@/lib/projects/involvement-server'
import { canManageInvolvement } from '@/lib/projects/involvement'

type Ctx = { params: Promise<{ projectId: string; pollId: string }> }

async function manager(ctx: Ctx) {
  const session = await auth()
  if (!session?.user?.id) return { error: NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 }) }
  const { projectId, pollId } = await ctx.params
  const c = await involvementContext(projectId, session.user.id)
  if (!c || !canManageInvolvement(c.access)) return { error: NextResponse.json({ success: false, error: 'Only owners and managers can change polls.' }, { status: 403 }) }
  return { projectId, pollId }
}

// PATCH - Close or reopen a poll
export async function PATCH(request: NextRequest, ctx: Ctx) {
  const m = await manager(ctx)
  if ('error' in m) return m.error
  const body = await request.json().catch(() => ({}))
  if (typeof body?.closed !== 'boolean') return NextResponse.json({ success: false, error: 'Say whether to close or reopen it.' }, { status: 400 })
  const res = await prisma.projectPoll.updateMany({ where: { id: m.pollId, projectId: m.projectId }, data: { closed: body.closed } })
  return res.count ? NextResponse.json({ success: true }) : NextResponse.json({ success: false, error: 'Poll not found.' }, { status: 404 })
}

// DELETE - Remove a poll and its votes
export async function DELETE(_request: NextRequest, ctx: Ctx) {
  const m = await manager(ctx)
  if ('error' in m) return m.error
  const res = await prisma.projectPoll.deleteMany({ where: { id: m.pollId, projectId: m.projectId } })
  return res.count ? NextResponse.json({ success: true }) : NextResponse.json({ success: false, error: 'Poll not found.' }, { status: 404 })
}
