import { NextResponse } from 'next/server'
import { auth } from '@/auth'
import { getModulePracticeTerms } from '@/lib/exodology/practice'
import { EXODOLOGY_PATH_IDS } from '@/lib/exodology/workspaceIds'

// GET /api/exodology/practice?path=<pathId>&module=<moduleId>
// The key terms of a course module's lessons, for its practice activities.
// Lessons are for signed-in learners, so their terms are too.

export async function GET(request: Request) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ success: false, code: 'SIGN_IN' }, { status: 401 })
  const params = new URL(request.url).searchParams
  const pathId = params.get('path') ?? ''
  const moduleId = params.get('module') ?? ''
  if (!(EXODOLOGY_PATH_IDS as readonly string[]).includes(pathId) || !/^[a-z]-m\d+$/.test(moduleId)) {
    return NextResponse.json({ success: false, error: 'Unknown course or module' }, { status: 404 })
  }
  return NextResponse.json({ success: true, data: getModulePracticeTerms(pathId, moduleId) })
}
