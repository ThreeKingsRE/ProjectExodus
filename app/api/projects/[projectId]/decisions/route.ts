import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db'
import { involvementContext } from '@/lib/projects/involvement-server'
import { canManageInvolvement } from '@/lib/projects/involvement'
import { isCollaborator } from '@/lib/projects/access'
import { parseDecisionInput } from '@/lib/projects/changes'
import { logChange } from '@/lib/projects/changes-server'

type Ctx = { params: Promise<{ projectId: string }> }

// GET - Decisions. Visitors see only the ones the owner shared; the team sees all.
export async function GET(_request: NextRequest, { params }: Ctx) {
  try {
    const { projectId } = await params
    const session = await auth()
    const ctx = await involvementContext(projectId, session?.user?.id)
    if (!ctx || !ctx.canSee) return NextResponse.json({ success: true, data: { decisions: [], canManage: false } })
    const team = isCollaborator(ctx.access)
    const rows = await prisma.projectDecision.findMany({
      where: { projectId, ...(team ? {} : { isPublic: true }) },
      orderBy: { decidedAt: 'desc' },
      take: 50,
      // Only what the list shows: no internal user IDs
      select: { id: true, title: true, outcome: true, rationale: true, status: true, isPublic: true, decidedAt: true },
    })
    return NextResponse.json({ success: true, data: { decisions: rows, canManage: canManageInvolvement(ctx.access) } }, { headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    console.error('Error loading decisions:', error)
    return NextResponse.json({ success: false, error: 'Could not load decisions.' }, { status: 500 })
  }
}

// POST - A manager records a decision
export async function POST(request: NextRequest, { params }: Ctx) {
  try {
    const session = await auth()
    if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 })
    const { projectId } = await params
    const ctx = await involvementContext(projectId, session.user.id)
    if (!ctx || !canManageInvolvement(ctx.access)) return NextResponse.json({ success: false, error: 'Only owners and managers can record decisions.' }, { status: 403 })
    const parsed = parseDecisionInput(await request.json().catch(() => null))
    if (!parsed.ok) return NextResponse.json({ success: false, error: parsed.error }, { status: 400 })
    const d = parsed.data
    const created = await prisma.projectDecision.create({
      data: { projectId, createdById: session.user.id, title: d.title!, outcome: d.outcome!, rationale: d.rationale ?? null, status: d.status ?? 'DECIDED', isPublic: d.isPublic ?? false },
    })
    await logChange({ projectId, userId: session.user.id, kind: 'DECISION', summary: `${created.status === 'PROPOSED' ? 'Proposed' : 'Decided'}: ${created.title}`, reason: created.rationale, after: created.outcome, isPublic: created.isPublic })
    return NextResponse.json({ success: true, data: { id: created.id } }, { status: 201 })
  } catch (error) {
    console.error('Error recording decision:', error)
    return NextResponse.json({ success: false, error: 'Could not record the decision.' }, { status: 500 })
  }
}
