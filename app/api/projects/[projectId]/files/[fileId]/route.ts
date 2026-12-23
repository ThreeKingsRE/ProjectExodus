import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db'
import { canManageFiles, fileForViewer, parseFileInput, type StoredFile } from '@/lib/projects/files'
import { fileCreatorSelect, filterMemberIds, getFileViewer } from '@/lib/projects/files-server'
import { isSpreadsheetUrl } from '@/lib/projects/live-tables'
import { refreshProjectTables } from '@/lib/projects/live-tables-server'
import { withSignedLinks } from '@/lib/projects/hosted-files'
import { cleanReason, describeFileChange, needsReason, publishGate } from '@/lib/projects/changes'
import { approvalsNeededFrom, logChange } from '@/lib/projects/changes-server'
import { publicPageChanged } from '@/lib/projects/public-cache'

type Params = { params: Promise<{ projectId: string; fileId: string }> }

async function authorize(projectId: string) {
  const session = await auth()
  if (!session?.user?.id) return { error: NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 }) }
  const viewer = await getFileViewer(projectId, session.user.id)
  if (!viewer) return { error: NextResponse.json({ success: false, error: 'Initiative not found.' }, { status: 404 }) }
  if (!canManageFiles(viewer)) {
    return { error: NextResponse.json({ success: false, error: 'Only the owner and admins can change files.' }, { status: 403 }) }
  }
  return { viewer, userId: session.user.id }
}

// PATCH - Update a file's details, links, or permissions
export async function PATCH(request: NextRequest, { params }: Params) {
  try {
    const { projectId, fileId } = await params
    const { viewer, userId, error } = await authorize(projectId)
    if (error) return error

    const existing = await prisma.projectFile.findFirst({ where: { id: fileId, projectId } })
    if (!existing) return NextResponse.json({ success: false, error: 'File not found.' }, { status: 404 })

    // Read once: a request's body can't be read a second time, not even from a copy made afterwards
    const rawBody = await request.json().catch(() => null)
    const parsed = parseFileInput(rawBody, true)
    if (!parsed.ok) return NextResponse.json({ success: false, error: parsed.error }, { status: 400 })
    const data = { ...parsed.data }
    if (data.editorIds) data.editorIds = await filterMemberIds(projectId, data.editorIds)

    const reason = cleanReason(rawBody?.reason)
    const before = { title: existing.title, viewUrl: existing.viewUrl, editUrl: existing.editUrl, viewAccess: existing.viewAccess as string, editAccess: existing.editAccess as string }
    const after = { ...before, ...(data.title !== undefined ? { title: data.title } : {}), ...(data.viewUrl !== undefined ? { viewUrl: data.viewUrl } : {}), ...(data.editUrl !== undefined ? { editUrl: data.editUrl } : {}), ...(data.viewAccess !== undefined ? { viewAccess: data.viewAccess as string } : {}), ...(data.editAccess !== undefined ? { editAccess: data.editAccess as string } : {}) }

    if (needsReason(before, after)) {
      if (!reason) return NextResponse.json({ success: false, error: 'Say why you are making this public or changing it. It goes in the change log.' }, { status: 400 })
    }
    if (after.viewAccess === 'PUBLIC' && before.viewAccess !== 'PUBLIC') {
      const project = await prisma.project.findUnique({ where: { id: projectId }, select: { layoutConfig: true } })
      const needed = approvalsNeededFrom(project?.layoutConfig)
      if (needed > 0) {
        const [reviews, team] = await Promise.all([
          prisma.projectReview.findMany({ where: { fileId }, select: { userId: true, verdict: true } }),
          prisma.projectMember.findMany({ where: { projectId, role: { in: ['CONTRIBUTOR', 'MODERATOR', 'ADMIN', 'OWNER'] } }, select: { userId: true } }),
        ])
        const teamIds = new Set(team.map((m: { userId: string }) => m.userId))
        const gate = publishGate(needed, reviews, id => teamIds.has(id) && id !== existing.createdById)
        if (!gate.ok) return NextResponse.json({ success: false, error: gate.reason }, { status: 400 })
      }
    }
    // Approvals belong to the version they were given on: pointing the file somewhere new starts review over
    if (after.viewUrl !== before.viewUrl) await prisma.projectReview.deleteMany({ where: { fileId } })

    const updated = await prisma.projectFile.update({
      where: { id: fileId },
      data,
      include: { createdBy: fileCreatorSelect },
    })
    const change = describeFileChange(before, after)
    if (change) await logChange({ projectId, userId: userId!, kind: 'FILE', summary: change.summary, reason, before: change.before, after: change.after, isPublic: before.viewAccess === 'PUBLIC' || after.viewAccess === 'PUBLIC' })
    // A changed spreadsheet link (e.g. pointing at a newer version) updates its overview tables
    if (isSpreadsheetUrl(updated.viewUrl)) await refreshProjectTables(projectId, updated.viewUrl).catch((e) => console.error('Live table refresh failed:', e))
    await publicPageChanged(projectId)
    return NextResponse.json({ success: true, data: withSignedLinks(fileForViewer(updated as StoredFile, viewer!)) })
  } catch (err) {
    console.error('Error updating project file:', err)
    return NextResponse.json({ success: false, error: 'Failed to update file.' }, { status: 500 })
  }
}

// DELETE - Remove the file card (the real document is not touched)
export async function DELETE(_request: NextRequest, { params }: Params) {
  try {
    const { projectId, fileId } = await params
    const { userId, error } = await authorize(projectId)
    if (error) return error

    const gone = await prisma.projectFile.findFirst({ where: { id: fileId, projectId }, select: { title: true, viewAccess: true, viewUrl: true } })
    const result = await prisma.projectFile.deleteMany({ where: { id: fileId, projectId } })
    if (result.count === 0) return NextResponse.json({ success: false, error: 'File not found.' }, { status: 404 })
    if (gone) await logChange({ projectId, userId: userId!, kind: 'FILE', summary: `Removed "${gone.title}"`, before: gone.viewUrl, isPublic: gone.viewAccess === 'PUBLIC' })
    await publicPageChanged(projectId)
    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Error deleting project file:', err)
    return NextResponse.json({ success: false, error: 'Failed to remove file.' }, { status: 500 })
  }
}
