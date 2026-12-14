import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db'
import { involvementContext } from '@/lib/projects/involvement-server'
import { canManageInvolvement } from '@/lib/projects/involvement'
import { parseDecisionInput } from '@/lib/projects/changes'
import { logChange } from '@/lib/projects/changes-server'

type Ctx = { params: Promise<{ projectId: string; decisionId: string }> }

async function manager(ctx: Ctx) {
  const session = await auth()
  if (!session?.user?.id) return { error: NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 }) }
  const { projectId, decisionId } = await ctx.params
  const c = await involvementContext(projectId, session.user.id)
  if (!c || !canManageInvolvement(c.access)) return { error: NextResponse.json({ success: false, error: 'Only owners and managers can change decisions.' }, { status: 403 }) }
  return { projectId, decisionId, userId: session.user.id }
}

// PATCH - Edit, reverse, or share a decision. The change log keeps the earlier wording.
export async function PATCH(request: NextRequest, ctx: Ctx) {
  const m = await manager(ctx)
  if ('error' in m) return m.error
  const existing = await prisma.projectDecision.findFirst({ where: { id: m.decisionId, projectId: m.projectId } })
  if (!existing) return NextResponse.json({ success: false, error: 'Decision not found.' }, { status: 404 })
  const parsed = parseDecisionInput(await request.json().catch(() => null), true)
  if (!parsed.ok) return NextResponse.json({ success: false, error: parsed.error }, { status: 400 })
  const updated = await prisma.projectDecision.update({ where: { id: existing.id }, data: parsed.data })
  const reversed = existing.status !== 'REVERSED' && updated.status === 'REVERSED'
  await logChange({
    projectId: m.projectId, userId: m.userId, kind: 'DECISION',
    summary: `${reversed ? 'Reversed' : 'Updated'}: ${updated.title}`, before: existing.outcome, after: updated.outcome,
    reason: updated.rationale, isPublic: existing.isPublic || updated.isPublic,
  })
  return NextResponse.json({ success: true })
}

export async function DELETE(_request: NextRequest, ctx: Ctx) {
  const m = await manager(ctx)
  if ('error' in m) return m.error
  const existing = await prisma.projectDecision.findFirst({ where: { id: m.decisionId, projectId: m.projectId } })
  if (!existing) return NextResponse.json({ success: false, error: 'Decision not found.' }, { status: 404 })
  await prisma.projectDecision.delete({ where: { id: existing.id } })
  await logChange({ projectId: m.projectId, userId: m.userId, kind: 'DECISION', summary: `Removed decision: ${existing.title}`, before: existing.outcome, isPublic: existing.isPublic })
  return NextResponse.json({ success: true })
}
