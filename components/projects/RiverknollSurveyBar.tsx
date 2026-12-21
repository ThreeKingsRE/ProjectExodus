'use client'

import { useCallback, useEffect, useState } from 'react'
import { ArrowRight, BarChart3, ChevronDown, ClipboardList, RefreshCw } from 'lucide-react'

type Question = { label: string; multi: boolean; answered: number; counts: { option: string; count: number }[] }
type Results = { responses: number; updatedAt: string | null; questions: Question[] }

/**
 * PROTOTYPE (preview only): the housing survey bar, split in half (Stef, Dec 21). Left takes the
 * survey; right opens the latest results, read fresh when opened, with a Refresh button.
 */
export function RiverknollSurveyBar({ surveyUrl }: { surveyUrl: string }) {
  const [open, setOpen] = useState(false)
  const [results, setResults] = useState<Results | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async (fresh: boolean) => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`/api/initiatives/riverknoll-survey-results${fresh ? '?fresh=1' : ''}`, { cache: 'no-store' })
      const body = await res.json().catch(() => null)
      if (!res.ok || !body?.success) throw new Error(body?.error || 'Couldn’t load the results.')
      setResults(body.data)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Couldn’t load the results.')
    } finally {
      setLoading(false)
    }
  }, [])

  // Opening the results reads them fresh, so they're the latest every time.
  useEffect(() => { if (open) load(true) }, [open, load])

  const card = 'flex h-full min-w-0 items-center justify-between gap-2 px-3 py-3 text-left text-[var(--init-ink)] transition sm:gap-3 sm:px-4'
  const updated = results?.updatedAt ? new Date(results.updatedAt).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : null

  return <div className="rounded-xl border border-[var(--init-line)] bg-[var(--init-bg)]">
    <div className="grid grid-cols-2 divide-x divide-[var(--init-line)]">
      <a href={surveyUrl} target="_blank" rel="noreferrer" className={`${card} rounded-l-xl hover:bg-[var(--init-tint)]`}>
        <span className="min-w-0"><span className="block text-xs text-[var(--init-mut)]">Housing survey</span><span className="flex items-center gap-1.5 text-sm font-semibold sm:text-base"><ClipboardList size={16} className="shrink-0 text-[var(--init-accink)] max-sm:hidden" aria-hidden="true" />Take the survey</span></span>
        <ArrowRight size={16} className="shrink-0 text-[var(--init-accink)]" aria-hidden="true" />
      </a>
      <button type="button" onClick={() => setOpen(v => !v)} aria-expanded={open} aria-controls="riverknoll-survey-results" className={`${card} no-min-size w-full rounded-r-xl hover:bg-[var(--init-tint)]`}>
        <span className="min-w-0"><span className="block text-xs text-[var(--init-mut)]">{results ? `${results.responses} responses` : 'Survey results'}</span><span className="flex items-center gap-1.5 text-sm font-semibold sm:text-base"><BarChart3 size={16} className="shrink-0 text-[var(--init-accink)] max-sm:hidden" aria-hidden="true" />See the results</span></span>
        <ChevronDown size={16} className={`shrink-0 text-[var(--init-accink)] transition ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
    </div>
    {open && <div id="riverknoll-survey-results" className="border-t border-[var(--init-line)] px-4 py-4 sm:px-6 sm:py-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-[var(--init-mut)]">
          {results ? <>{results.responses} responses{updated ? ` · updated ${updated}` : ''}</> : loading ? 'Loading the latest results…' : null}
        </p>
        <button type="button" onClick={() => load(true)} disabled={loading} className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[var(--init-line)] px-3 py-1.5 text-sm font-semibold text-[var(--init-ink)] hover:border-[var(--init-acc)] disabled:opacity-60">
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} aria-hidden="true" /> Refresh
        </button>
      </div>
      {error && <p className="mb-3 text-sm text-[var(--init-ink)]">{error}</p>}
      {results && <div className="grid gap-6 md:grid-cols-2">
        {results.questions.map(q => {
          const total = q.answered || 1
          return <section key={q.label} className="min-w-0">
            <h3 className="text-sm font-semibold leading-snug text-[var(--init-ink)] sm:text-base">{q.label}</h3>
            <p className="mb-2 text-xs text-[var(--init-mut)]">{q.answered} answered{q.multi ? ' · people could pick more than one' : ''}</p>
            <ul className="space-y-1.5">
              {q.counts.map(c => {
                const pct = Math.round((c.count / total) * 100)
                return <li key={c.option} className="text-sm">
                  <div className="flex items-baseline justify-between gap-3"><span className="min-w-0 text-[var(--init-ink)]">{c.option}</span><span className="shrink-0 tabular-nums text-[var(--init-mut)]">{pct}% · {c.count}</span></div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[var(--init-tint)]"><div className="h-full rounded-full bg-[var(--init-acc)]" style={{ width: `${pct}%`, maxWidth: '100%' }} /></div>
                </li>
              })}
            </ul>
          </section>
        })}
      </div>}
      <p className="mt-5 text-xs text-[var(--init-mut)]">Answers to the choice questions only, counted from the survey sheet. Written answers stay private.</p>
    </div>}
  </div>
}
