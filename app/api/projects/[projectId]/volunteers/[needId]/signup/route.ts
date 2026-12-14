import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db'
import { involvementContext } from '@/lib/projects/involvement-server'
import { notifyInitiative } from '@/lib/projects/notify-server'
import { canManageInvolvement } from '@/lib/projects/involvement'

type Ctx = { params: Promise<{ projectId: string; needId: string }> }

// POST - Sign up to help. Anyone signed in may, when the board is visible to them.
export async function POST(_request: NextRequest, { params }: Ctx) {
  try {
    const session = await auth()
    if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in to volunteer.' }, { status: 401 })
    const { projectId, needId } = await params
    const ctx = await involvementContext(projectId, session.user.id)
    const need = await prisma.projectVolunteerNeed.findFirst({ where: { id: needId, projectId }, include: { _count: { select: { signups: true } } } })
    if (!ctx || !ctx.canSee || !need) return NextResponse.json({ success: false, error: 'Not found.' }, { status: 404 })
    if (need.closed) return NextResponse.json({ success: false, error: 'This one is closed.' }, { status: 400 })
    const already = await prisma.projectVolunteerSignup.findUnique({ where: { needId_userId: { needId, userId: session.user.id } }, select: { id: true } })
    if (!already) {
      if (need.spots !== null && need._count.signups >= need.spots) return NextResponse.json({ success: false, error: 'All the spots are taken.' }, { status: 400 })
      await prisma.projectVolunteerSignup.create({ data: { needId, userId: session.user.id } })
      notifyInitiative({ projectId, actorId: session.user.id, kind: 'VOLUNTEER_SIGNUP', title: `${session.user.name || 'Someone'} offered to help with: ${need.title}`, audience: 'managers', anchor: '#get-involved' })
    }
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error signing up:', error)
    return NextResponse.json({ success: false, error: 'Could not sign you up.' }, { status: 500 })
  }
}

// DELETE - Take yourself off
export async function DELETE(_request: NextRequest, { params }: Ctx) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 })
  const { projectId, needId } = await params
  await prisma.projectVolunteerSignup.deleteMany({ where: { needId, userId: session.user.id, need: { projectId }, done: false } })
  return NextResponse.json({ success: true })
}

// PATCH - A manager marks someone's work done (or not). Finished work earns points once.
export async function PATCH(request: NextRequest, { params }: Ctx) {
  try {
    const session = await auth()
    if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 })
    const { projectId, needId } = await params
    const ctx = await involvementContext(projectId, session.user.id)
    if (!ctx || !canManageInvolvement(ctx.access)) return NextResponse.json({ success: false, error: 'Only owners and managers can do this.' }, { status: 403 })
    const body = await request.json().catch(() => ({}))
    if (typeof body?.userId !== 'string' || typeof body?.done !== 'boolean') return NextResponse.json({ success: false, error: 'Invalid request.' }, { status: 400 })
    const signup = await prisma.projectVolunteerSignup.findFirst({ where: { needId, userId: body.userId, need: { projectId } } })
    if (!signup) return NextResponse.json({ success: false, error: 'That person is not signed up.' }, { status: 404 })
    await prisma.$transaction([
      prisma.projectVolunteerSignup.update({ where: { id: signup.id }, data: { done: body.done } }),
      prisma.projectContribution.deleteMany({ where: { projectId, userId: body.userId, type: 'VOLUNTEER_COMPLETED', referenceId: needId } }),
      ...(body.done ? [prisma.projectContribution.create({ data: { projectId, userId: body.userId, type: 'VOLUNTEER_COMPLETED', referenceId: needId, points: 3 } })] : []),
    ])
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error marking work done:', error)
    return NextResponse.json({ success: false, error: 'Could not update it.' }, { status: 500 })
  }
}
