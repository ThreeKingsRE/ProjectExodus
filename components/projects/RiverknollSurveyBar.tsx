'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronDown, RefreshCw } from 'lucide-react'

type Question = { label: string; multi: boolean; answered: number; counts: { option: string; count: number }[] }
type Results = { responses: number; updatedAt: string | null; questions: Question[] }

/**
 * PROTOTYPE (preview only): one panel of quick links (Stef, Dec 21). The top row takes the survey or
 * opens its latest results, read fresh when opened, with a Refresh button; under it sit the latest
 * financials and the latest pitch deck.
 */
export function RiverknollSurveyBar({ surveyUrl, files = [] }: { surveyUrl?: string | null; files?: { label: string; title: string; href: string }[] }) {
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

  const cell = 'no-min-size flex h-full w-full min-w-0 items-center justify-between gap-2 bg-[var(--init-bg)] px-3 py-3 text-left text-[var(--init-ink)] transition hover:bg-[var(--init-tint)] sm:gap-3 sm:px-4 sm:py-3.5'
  const label = 'block text-xs text-[var(--init-mut)]'
  const name = 'block text-[13px] font-semibold sm:text-base'
  const mark = 'shrink-0 text-[var(--init-mut)]'
  const updated = results?.updatedAt ? new Date(results.updatedAt).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : null

  // The 1px gaps over a line-colored background draw the dividers, so every cell lines up.
  return <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-[var(--init-line)] bg-[var(--init-line)]">
    {surveyUrl && <a href={surveyUrl} target="_blank" rel="noreferrer" title="Opens the survey in a new tab" className={cell}>
      <span className="min-w-0"><span className={label}>Housing survey</span><span className={name}>Take the survey</span></span>
      <ArrowRight size={16} className={mark} aria-hidden="true" />
    </a>}
    {surveyUrl && <button type="button" onClick={() => setOpen(v => !v)} aria-expanded={open} aria-controls="riverknoll-survey-results" title={open ? 'Hide the results' : 'Show the latest results here'} className={cell}>
      <span className="min-w-0"><span className={label}>{results ? `${results.responses} responses` : 'Survey results'}</span><span className={name}>See the results</span></span>
      <ChevronDown size={16} className={`${mark} transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
    </button>}
    {open && <div id="riverknoll-survey-results" className="col-span-2 bg-[var(--init-bg)] px-4 py-4 sm:px-6 sm:py-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-[var(--init-mut)]">
          {results ? <>{results.responses} responses{updated ? ` · updated ${updated}` : ''}</> : loading ? 'Loading the latest results…' : null}
        </p>
        <button type="button" onClick={() => load(true)} disabled={loading} className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[var(--init-line)] px-3 py-1.5 text-sm font-semibold text-[var(--init-ink)] hover:border-[var(--init-acc)] disabled:opacity-60">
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
    {files.map(file => <Link key={file.href} href={file.href} className={cell}>
      <span className="min-w-0"><span className={label}>{file.label}</span><span className={name}>{file.title}</span></span>
      <ArrowRight size={16} className={mark} aria-hidden="true" />
    </Link>)}
  </div>
}
