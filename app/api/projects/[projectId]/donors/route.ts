import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db'
import { involvementContext } from '@/lib/projects/involvement-server'
import { canManageInvolvement } from '@/lib/projects/involvement'

// POST - The owner confirms someone gave (money moves outside the site). They become a Stakeholder.
// DELETE ?userId= - Take the confirmation back.
async function manager(projectId: string) {
  const session = await auth()
  if (!session?.user?.id) return { error: NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 }) }
  const ctx = await involvementContext(projectId, session.user.id)
  if (!ctx || !canManageInvolvement(ctx.access)) return { error: NextResponse.json({ success: false, error: 'Only owners and managers can confirm donors.' }, { status: 403 }) }
  return {}
}

export async function POST(request: NextRequest, { params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params
  const m = await manager(projectId)
  if (m.error) return m.error
  const body = await request.json().catch(() => ({}))
  if (typeof body?.userId !== 'string') return NextResponse.json({ success: false, error: 'Choose a person.' }, { status: 400 })
  const member = await prisma.projectMember.findUnique({ where: { projectId_userId: { projectId, userId: body.userId } }, select: { id: true } })
  if (!member) return NextResponse.json({ success: false, error: 'They need to follow the initiative first.' }, { status: 404 })
  const exists = await prisma.projectContribution.count({ where: { projectId, userId: body.userId, type: 'DONATION_CONFIRMED' } })
  if (!exists) await prisma.projectContribution.create({ data: { projectId, userId: body.userId, type: 'DONATION_CONFIRMED', points: 25 } })
  return NextResponse.json({ success: true })
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params
  const m = await manager(projectId)
  if (m.error) return m.error
  const userId = request.nextUrl.searchParams.get('userId')
  if (!userId) return NextResponse.json({ success: false, error: 'Choose a person.' }, { status: 400 })
  await prisma.projectContribution.deleteMany({ where: { projectId, userId, type: 'DONATION_CONFIRMED' } })
  return NextResponse.json({ success: true })
}
