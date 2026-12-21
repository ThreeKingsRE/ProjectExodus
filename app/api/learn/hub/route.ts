import { NextResponse } from 'next/server'
import { auth } from '@/auth'
import { buildExodology, exodologyDemoInputs, loadExodologyInputs, shortName } from '@/lib/exodology/dashboardData'
import {
  architectureDemoInputs, articleDemoInputs, buildArchitecture, buildArticles, buildLibrary,
  libraryDemoInputs, loadArchitectureInputs, loadArticleInputs, loadLibraryInputs,
} from '@/lib/learning/hubData'
import { LEARNING_ANNOUNCEMENTS } from '@/lib/learning/announcements'

// My Learning: everything the learner is studying on Projxodus in one call. Exodology courses,
// the library books (Digital Scroll), Architecture practice, Structural Engineering and the
// articles they are reading. Only the signed-in learner's own records are read.

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  // Preview deployments only: ?demo=1 (or the preview cookie) shows made up progress
  const wantsDemo = new URL(request.url).searchParams.get('demo') === '1' || /(?:^|;\s*)exo_demo=1(?:;|$)/.test(request.headers.get('cookie') ?? '')
  if (wantsDemo) {
    if (process.env.VERCEL_ENV !== 'preview') return NextResponse.json({ error: 'Not found' }, { status: 404 })
    const exo = buildExodology(exodologyDemoInputs())
    return NextResponse.json({
      firstName: null,
      exodology: exo,
      library: buildLibrary(libraryDemoInputs()),
      architecture: buildArchitecture(architectureDemoInputs()),
      articles: buildArticles(await articleDemoInputs()),
      announcements: LEARNING_ANNOUNCEMENTS,
      demo: true,
    }, { headers: { 'Cache-Control': 'no-store' } })
  }

  const session = await auth()
  const userId = session?.user?.id
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const [exo, library, architecture, articles] = await Promise.all([
    loadExodologyInputs(userId),
    loadLibraryInputs(userId),
    loadArchitectureInputs(userId),
    loadArticleInputs(userId),
  ])
  return NextResponse.json({
    firstName: shortName(exo.name),
    exodology: buildExodology(exo),
    library: buildLibrary(library),
    architecture: buildArchitecture(architecture),
    articles: buildArticles(articles),
    announcements: LEARNING_ANNOUNCEMENTS,
  }, { headers: { 'Cache-Control': 'no-store' } })
}
