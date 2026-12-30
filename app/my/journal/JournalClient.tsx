'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { NotebookPen, Lock, Trash2 } from 'lucide-react'
import { PromptForm } from '@/components/journal/PromptForm'
import { BackButton } from '@/components/navigation/BackButton'
import {
  CHECKIN_DAYS, CHECKIN_PROMPTS, LOOK_PROMPTS, PLAN_PROMPTS, nextCheckin,
  type JournalEntryView, type JournalKind,
} from '@/lib/journal/shared'

const KIND_NAME: Record<JournalKind, string> = {
  checkin: '15-day check-in', intention: 'Intention', reflection: 'Reflection', plan: 'Three-month plan', note: 'Note',
}
const day = (iso: string) => new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })

export function JournalClient({ initial, unavailable }: { initial: JournalEntryView[]; unavailable: boolean }) {
  const [entries, setEntries] = useState(initial)
  const [open, setOpen] = useState<'checkin' | 'look' | 'plan' | 'note' | null>(null)
  const add = (e: JournalEntryView) => { setEntries(x => [e, ...x]); setOpen(null) }

  const lastCheckin = entries.find(e => e.kind === 'checkin')
  const due = nextCheckin(lastCheckin ? new Date(lastCheckin.createdAt) : null)
  const checkinDue = due.getTime() <= Date.now()
  const plan = entries.find(e => e.kind === 'plan')
  const chapters = useMemo(() => new Set(entries.filter(e => e.ref).map(e => e.ref)).size, [entries])

  async function remove(id: string) {
    if (!confirm('Delete this entry for good?')) return
    const r = await fetch(`/api/journal/${id}`, { method: 'DELETE' }).catch(() => null)
    if (r?.ok) setEntries(x => x.filter(e => e.id !== id))
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
      <BackButton fallbackUrl="/learn" />
      <h1 className="mt-4 flex items-center gap-2 text-2xl font-bold"><NotebookPen aria-hidden="true" /> My Journal</h1>
      <p className="mt-1 flex items-start gap-2 text-sm text-theme-muted">
        <Lock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        Only you can read this. Entries are encrypted, and they aren&apos;t shown to anyone else on Projxodus, including your teams.
      </p>

      {unavailable && (
        <p className="mt-6 rounded-xl border border-theme bg-[var(--card)]/90 p-4 text-sm">The journal isn&apos;t switched on in this copy of the site yet. It will work once it goes live.</p>
      )}

      <section aria-label="Your growth" className="mt-6 grid grid-cols-3 gap-3 text-center">
        <Stat n={entries.length} label="entries" />
        <Stat n={entries.filter(e => e.kind === 'checkin').length} label="check-ins" />
        <Stat n={chapters} label="chapters reflected on" />
      </section>

      <section className="mt-6 rounded-2xl border border-theme bg-[var(--card)]/90 p-4 sm:p-5" aria-labelledby="checkin-h">
        <h2 id="checkin-h" className="text-lg font-bold">Your {CHECKIN_DAYS}-day check-in</h2>
        <p className="mt-1 text-sm text-theme-muted">
          {lastCheckin ? (checkinDue ? `It's time: your last one was ${day(lastCheckin.createdAt)}.` : `Next one on ${day(due.toISOString())}.`) : 'Every 15 days, three questions show you how far you have come.'}
        </p>
        {open === 'checkin'
          ? <div className="mt-3"><PromptForm kind="checkin" prompts={CHECKIN_PROMPTS} onSaved={add} /></div>
          : <button type="button" onClick={() => setOpen('checkin')} disabled={unavailable} className="mt-3 rounded-lg bg-[var(--foreground)] px-4 py-2 text-sm font-semibold text-[var(--background)] disabled:opacity-60">Start a check-in</button>}
      </section>

      <section className="mt-4 rounded-2xl border border-theme bg-[var(--card)]/90 p-4 sm:p-5" aria-labelledby="plan-h">
        <h2 id="plan-h" className="text-lg font-bold">My three-month plan</h2>
        {plan?.answers && open !== 'plan' && (
          <dl className="mt-2 space-y-2 text-sm">
            {PLAN_PROMPTS.map(p => plan.answers?.[p] ? <div key={p}><dt className="font-semibold">{p.split(':')[0]}</dt><dd className="whitespace-pre-wrap text-theme-muted">{plan.answers[p]}</dd></div> : null)}
            <p className="text-xs text-theme-muted">Set {day(plan.createdAt)}</p>
          </dl>
        )}
        {!plan && open !== 'plan' && <p className="mt-1 text-sm text-theme-muted">Month 1 clear out, month 2 build consistency, month 3 grow. <Link href="/learn/modules/where-am-i?topic=life-skills" className="underline underline-offset-4">How it works</Link></p>}
        {open === 'plan'
          ? <div className="mt-3"><PromptForm kind="plan" prompts={PLAN_PROMPTS} initial={plan?.answers} onSaved={add} submitLabel="Save my plan" /></div>
          : <button type="button" onClick={() => setOpen('plan')} disabled={unavailable} className="mt-3 rounded-lg border border-theme px-4 py-2 text-sm font-semibold disabled:opacity-60">{plan ? 'Update my plan' : 'Make my plan'}</button>}
      </section>

      <section className="mt-4 rounded-2xl border border-theme bg-[var(--card)]/90 p-4 sm:p-5" aria-labelledby="look-h">
        <h2 id="look-h" className="text-lg font-bold">An honest look</h2>
        <p className="mt-1 text-sm text-theme-muted">Where am I, where do I want to be, and what happened along the way.</p>
        {open === 'look'
          ? <div className="mt-3"><PromptForm kind="reflection" prompts={LOOK_PROMPTS} onSaved={add} /></div>
          : <button type="button" onClick={() => setOpen('look')} disabled={unavailable} className="mt-3 rounded-lg border border-theme px-4 py-2 text-sm font-semibold disabled:opacity-60">Write it</button>}
        <div className="mt-3">
          {open === 'note'
            ? <PromptForm kind="note" prompts={['What is on my mind?']} onSaved={add} />
            : <button type="button" onClick={() => setOpen('note')} disabled={unavailable} className="text-sm font-semibold underline underline-offset-4 disabled:opacity-60">Or write a free note</button>}
        </div>
      </section>

      <section className="mt-8" aria-labelledby="entries-h">
        <h2 id="entries-h" className="text-lg font-bold">Everything I&apos;ve written</h2>
        {entries.length === 0 ? <p className="mt-2 text-sm text-theme-muted">Nothing yet. Start with a check-in, or press &ldquo;Write it in my journal&rdquo; under any chapter.</p> : (
          <ol className="mt-3 space-y-3">
            {entries.map(e => (
              <li key={e.id} className="rounded-xl border border-theme bg-[var(--card)]/90 p-3">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs font-semibold uppercase tracking-wide text-theme-muted">
                    {KIND_NAME[e.kind]} · {day(e.createdAt)}
                    {e.ref && <> · <Link href={`/learn/modules/${e.ref.split('/')[1].replace(/~\d+$/, '')}?topic=${e.ref.split('/')[0]}`} className="underline underline-offset-4">the chapter</Link></>}
                  </p>
                  <button type="button" onClick={() => remove(e.id)} aria-label="Delete this entry" className="text-theme-muted hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
                </div>
                {e.answers ? (
                  <dl className="mt-1 space-y-1 text-sm">
                    {Object.entries(e.answers).map(([q, a]) => <div key={q}><dt className="font-semibold">{q}</dt><dd className="whitespace-pre-wrap">{a}</dd></div>)}
                  </dl>
                ) : <p className="mt-1 text-sm text-theme-muted">This entry can&apos;t be opened.</p>}
              </li>
            ))}
          </ol>
        )}
      </section>
    </main>
  )
}

function Stat({ n, label }: { n: number; label: string }) {
  return <div className="rounded-xl border border-theme bg-[var(--card)]/90 p-3"><p className="text-2xl font-bold">{n}</p><p className="text-xs text-theme-muted">{label}</p></div>
}
