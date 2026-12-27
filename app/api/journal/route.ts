import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { addJournal, countJournal, journalTableMissing, listJournal } from '@/lib/journal/server'
import { JOURNAL_KINDS, MAX_ENTRIES, cleanAnswers, cleanRef, type JournalKind } from '@/lib/journal/shared'

export const dynamic = 'force-dynamic'
const noStore = { 'Cache-Control': 'private, no-store' }

/** GET /api/journal?ref=<topic>/<module>: the signed-in user's own entries (optionally one chapter's) */
export async function GET(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Sign in to use your journal' }, { status: 401, headers: noStore })
  try {
    const ref = cleanRef(req.nextUrl.searchParams.get('ref'))
    const entries = await listJournal(session.user.id, { ref, take: ref ? 20 : 200 })
    return NextResponse.json({ entries }, { headers: noStore })
  } catch (e) {
    if (journalTableMissing(e)) return NextResponse.json({ entries: [], unavailable: true }, { headers: noStore })
    throw e
  }
}

/** POST /api/journal { kind, answers, ref? } */
export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Sign in to use your journal' }, { status: 401, headers: noStore })
  const body = await req.json().catch(() => null)
  const kind = body?.kind as JournalKind
  if (!(JOURNAL_KINDS as readonly string[]).includes(kind)) return NextResponse.json({ error: 'Unknown entry type' }, { status: 400, headers: noStore })
  const answers = cleanAnswers(body?.answers)
  if (!answers) return NextResponse.json({ error: 'Write something first (up to 8,000 characters)' }, { status: 400, headers: noStore })
  try {
    if ((await countJournal(session.user.id)) >= MAX_ENTRIES) return NextResponse.json({ error: 'Your journal is full. Delete some older entries first.' }, { status: 400, headers: noStore })
    const entry = await addJournal(session.user.id, kind, answers, cleanRef(body?.ref))
    return NextResponse.json({ entry }, { headers: noStore })
  } catch (e) {
    if (journalTableMissing(e)) return NextResponse.json({ error: 'The journal isn\u2019t switched on here yet' }, { status: 503, headers: noStore })
    throw e
  }
}
