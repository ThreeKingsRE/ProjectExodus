import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db'

type Ctx = { params: Promise<{ projectId: string }> }

// GET - Does this person get emails about this initiative?
export async function GET(_request: NextRequest, { params }: Ctx) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 })
  const { projectId } = await params
  const member = await prisma.projectMember.findUnique({ where: { projectId_userId: { projectId, userId: session.user.id } }, select: { emailMuted: true } })
  if (!member) return NextResponse.json({ success: false, error: 'Follow this initiative first.' }, { status: 403 })
  return NextResponse.json({ success: true, data: { emailMuted: member.emailMuted } }, { headers: { 'Cache-Control': 'no-store' } })
}

// PUT - Turn the emails on or off
export async function PUT(request: NextRequest, { params }: Ctx) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 })
  const { projectId } = await params
  const body = await request.json().catch(() => null)
  if (typeof body?.emailMuted !== 'boolean') return NextResponse.json({ success: false, error: 'Invalid request.' }, { status: 400 })
  const result = await prisma.projectMember.updateMany({ where: { projectId, userId: session.user.id }, data: { emailMuted: body.emailMuted } })
  if (result.count === 0) return NextResponse.json({ success: false, error: 'Follow this initiative first.' }, { status: 403 })
  return NextResponse.json({ success: true, data: { emailMuted: body.emailMuted } })
}
