import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db'
import { isPublicProject } from '@/lib/projects/public-view'
import { readDelivery, readPrefs, parsePrefsUpdate } from '@/lib/projects/email-prefs'

const MANAGER_ROLES = ['OWNER', 'ADMIN']

// GET - Email choices for every initiative the signed-in person follows or works on
export async function GET(request: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 })
  const only = request.nextUrl.searchParams.get('projectId')
  const rows = await prisma.projectMember.findMany({
    where: { userId: session.user.id, ...(only ? { projectId: only } : {}) },
    select: { projectId: true, role: true, emailMuted: true, emailPrefs: true, project: { select: { name: true, slug: true, creatorId: true, visibility: true, layoutConfig: true } } },
    orderBy: { joinedAt: 'desc' },
    take: 100,
  })
  const initiatives = rows
    .filter((r: any) => r.project.creatorId === session.user.id || isPublicProject(r.project) || r.role !== 'VIEWER')
    .map((r: any) => ({
      projectId: r.projectId, name: r.project.name, slug: r.project.slug, role: r.role,
      isManager: r.project.creatorId === session.user.id || MANAGER_ROLES.includes(r.role),
      emailMuted: r.emailMuted, prefs: readPrefs(r.emailPrefs), delivery: readDelivery(r.emailPrefs),
    }))
  return NextResponse.json({ success: true, data: { initiatives } }, { headers: { 'Cache-Control': 'no-store' } })
}

// PUT - Change one initiative's email choices: { projectId, emailMuted?, prefs? }
export async function PUT(request: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 })
  const body = await request.json().catch(() => null)
  if (typeof body?.projectId !== 'string') return NextResponse.json({ success: false, error: 'Invalid request.' }, { status: 400 })
  const member = await prisma.projectMember.findUnique({ where: { projectId_userId: { projectId: body.projectId, userId: session.user.id } }, select: { emailPrefs: true } })
  if (!member) return NextResponse.json({ success: false, error: 'Follow this initiative first.' }, { status: 403 })
  const data: Record<string, unknown> = {}
  if (body.emailMuted !== undefined) {
    if (typeof body.emailMuted !== 'boolean') return NextResponse.json({ success: false, error: 'Invalid request.' }, { status: 400 })
    data.emailMuted = body.emailMuted
  }
  if (body.prefs !== undefined) {
    const update = parsePrefsUpdate(body.prefs)
    if (!update) return NextResponse.json({ success: false, error: 'Invalid request.' }, { status: 400 })
    data.emailPrefs = { ...readPrefs(member.emailPrefs), delivery: readDelivery(member.emailPrefs), ...update }
  }
  if (Object.keys(data).length === 0) return NextResponse.json({ success: false, error: 'Nothing to change.' }, { status: 400 })
  await prisma.projectMember.update({ where: { projectId_userId: { projectId: body.projectId, userId: session.user.id } }, data })
  return NextResponse.json({ success: true })
}
