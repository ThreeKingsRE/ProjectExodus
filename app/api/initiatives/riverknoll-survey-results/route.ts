import { NextRequest, NextResponse } from 'next/server'
import { unstable_cache } from 'next/cache'
import { prisma } from '@/lib/db/prisma'
import { readResultsCsv, summarizeImported, type ImportedResults } from '@/lib/projects/survey-import'
import { showNewRiverknoll } from '@/lib/projects/riverknoll-release'
import { rateLimit } from '@/lib/rate-limit'

// Public, summary-only results (shown where riverknoll-release.ts says so) for the
// Riverknoll housing survey. Only choice questions are shown, as counts. Free-text answers and
// timestamps never leave the server, and an answer given by just one person is folded into
// "Other answers" so a write-in can't be read on its own.
//
// Neon stays quiet: the sheet link is read once a day; the answers come from Google Sheets, not the
// database. A normal load is cached for two minutes; Refresh asks Google again.

const surveySource = unstable_cache(async () => {
  const survey = await prisma.projectSurvey.findFirst({
    where: { project: { slug: 'riverknoll-renewal' }, externalUrl: { not: null }, resultsCsvUrl: { not: null } },
    orderBy: { createdAt: 'desc' },
    select: { resultsCsvUrl: true, importedResults: true, resultsImportedAt: true },
  })
  return survey ? { csvUrl: survey.resultsCsvUrl, saved: survey.importedResults as unknown as ImportedResults | null, savedAt: survey.resultsImportedAt?.toISOString() ?? null } : null
}, ['riverknoll-survey-source'], { revalidate: 86400 })

// A response counts once it answers something: Google Forms can save a row with only a timestamp.
function answeredRows(data: ImportedResults) {
  const asked = data.header.map((label, col) => (label && !/^(timestamp|submitted|submitted at|start time|completion time|submission id|id)$/i.test(label) ? col : -1)).filter(col => col >= 0)
  return data.rows.filter(row => asked.some(col => (row[col] ?? '').trim() !== '')).length
}

function publicSummary(data: ImportedResults) {
  return summarizeImported(data, 0)
    .filter(q => q.type === 'SINGLE_CHOICE' || q.type === 'MULTIPLE_CHOICE' || q.type === 'SCALE')
    .map(q => {
      const counts = q.counts ?? []
      const kept = q.type === 'SCALE' ? counts : counts.filter(c => c.count > 1)
      const other = q.type === 'SCALE' ? 0 : counts.filter(c => c.count <= 1).reduce((n, c) => n + c.count, 0)
      return { label: q.label, multi: q.type === 'MULTIPLE_CHOICE', answered: q.answered, counts: other ? [...kept, { option: 'Other answers', count: other }] : kept }
    })
}

export async function GET(request: NextRequest) {
  if (!showNewRiverknoll()) return NextResponse.json({ success: false, error: 'Not found.' }, { status: 404 })
  // Refresh asks Google again, but at most once every 20 seconds for everyone, and a person who taps it
  // more than 6 times a minute just gets the saved copy, so nobody can run up the bill by tapping it.
  const fresh = request.nextUrl.searchParams.get('fresh') === '1'
    && (await rateLimit(request, { id: 'riverknoll-survey-refresh', limit: 6, windowSeconds: 60 })).success
  try {
    const source = await surveySource()
    if (!source) return NextResponse.json({ success: false, error: 'No survey results are connected yet.' }, { status: 404 })
    let data: ImportedResults | null = null
    let updatedAt: string | null = null
    if (source.csvUrl) {
      try {
        const res = await fetch(source.csvUrl, fresh
          ? { next: { revalidate: 20 }, signal: AbortSignal.timeout(12000) }
          : { next: { revalidate: 120 }, signal: AbortSignal.timeout(12000) })
        if (res.ok) {
          const parsed = readResultsCsv(await res.text())
          if (parsed.ok) { data = parsed.data; updatedAt = new Date(res.headers.get('date') || Date.now()).toISOString() }
        }
      } catch { /* fall back to the last saved import below */ }
    }
    if (!data && source.saved) { data = source.saved; updatedAt = source.savedAt }
    if (!data) return NextResponse.json({ success: false, error: 'Couldn’t read the results right now. Try again in a minute.' }, { status: 502 })
    return NextResponse.json(
      { success: true, data: { responses: answeredRows(data), updatedAt, questions: publicSummary(data) } },
      { headers: { 'Cache-Control': 'no-store' } },
    )
  } catch (error) {
    console.error('Riverknoll survey results failed:', error)
    return NextResponse.json({ success: false, error: 'Couldn’t load the results.' }, { status: 500 })
  }
}
