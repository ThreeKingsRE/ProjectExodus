import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { auth } from '@/auth'
import { journalTableMissing, listJournal } from '@/lib/journal/server'
import type { JournalEntryView } from '@/lib/journal/shared'
import { JournalClient } from './JournalClient'

export const metadata: Metadata = { title: 'My Journal', robots: { index: false } }
export const dynamic = 'force-dynamic'

/** My Journal: private reflections, the three-month plan and the 15-day check-in. */
export default async function JournalPage() {
  const session = await auth()
  if (!session?.user?.id) redirect('/auth/signin?callbackUrl=/my/journal')
  let entries: JournalEntryView[] = []
  let unavailable = false
  try {
    entries = await listJournal(session.user.id, { take: 300 })
  } catch (e) {
    if (!journalTableMissing(e)) throw e
    unavailable = true
  }
  return <JournalClient initial={entries} unavailable={unavailable} />
}
