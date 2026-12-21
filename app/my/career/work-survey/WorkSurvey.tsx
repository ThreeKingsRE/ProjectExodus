'use client'

// The work survey for career profiles: twelve statements about how you work,
// answered Rarely..Always. It gives a career personality, an overall rating and
// six trait scores. Shown on your career page, always marked self-reported.

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ClipboardCheck, ExternalLink, RotateCcw, Trash2 } from 'lucide-react'
import { SurveyStepper } from '@/components/career/SurveyStepper'
import { WorkResult } from '@/components/career/WorkResult'
import { WORK_SCALE, WORK_STATEMENTS, scoreWorkSurvey, type WorkSurveyResult } from '@/lib/career/work-survey'
import { DemoNote } from '@/app/my/archetype/ArchetypeSurvey'
import '@/components/career/career-glass.css'

const SCALE_COLORS = ['#ef4444', '#f59e0b', '#eab308', '#22c55e', '#10b981']
const QUESTIONS = WORK_STATEMENTS.map((s) => ({ q: s.text, choices: [...WORK_SCALE], colors: SCALE_COLORS }))

/** demo: the look-through version on test links. Scores in the browser and saves nothing. */
export default function WorkSurvey({ current, handle, demo = false }: { current: WorkSurveyResult | null; handle: string | null; demo?: boolean }) {
  const [mode, setMode] = useState<'intro' | 'survey' | 'result'>(current ? 'result' : 'intro')
  const [result, setResult] = useState<WorkSurveyResult | null>(current)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [round, setRound] = useState(0)
  const [savedHandle, setSavedHandle] = useState(handle)

  const submit = async (answers: number[]) => {
    setBusy(true); setError(null)
    if (demo) {
      const r = scoreWorkSurvey(answers.map((n) => n + 1), new Date().toISOString())
      if (r) { setResult(r); setMode('result') }
      setBusy(false); return
    }
    try {
      const res = await fetch('/api/career/work-survey', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ answers: answers.map((n) => n + 1) }) })
      const j = await res.json()
      if (!j.success) throw new Error(j.error)
      setResult(j.data); setMode('result')
      if (!savedHandle) {
        const p = await fetch('/api/career/profile').then((r) => r.json()).catch(() => null)
        if (p?.data?.handle) setSavedHandle(p.data.handle)
      }
    } catch (err) { setError(err instanceof Error && err.message ? err.message : 'Couldn’t save your answers.') }
    setBusy(false)
  }
  const remove = async () => {
    if (!confirm('Take your work survey result off your career page?')) return
    await fetch('/api/career/work-survey', { method: 'DELETE' })
    setResult(null); setMode('intro')
  }
  const start = () => { setRound((r) => r + 1); setError(null); setMode('survey') }

  return (
    <main className="cg px-4 pb-16 pt-6 sm:px-6">
      <div className="mx-auto max-w-xl space-y-4">
        {demo
          ? <><Link href="/survey-preview" prefetch={false} className="cg-btn cg-btn-sm"><ArrowLeft className="h-3.5 w-3.5" aria-hidden /> Both surveys</Link><DemoNote /></>
          : <Link href="/my/career" prefetch={false} className="cg-btn cg-btn-sm"><ArrowLeft className="h-3.5 w-3.5" aria-hidden /> My Career</Link>}
        {mode === 'intro' && (
          <section className="cg-panel space-y-3 p-5 text-center sm:p-7">
            <span className="cg-orb mx-auto h-14 w-14"><ClipboardCheck className="h-6 w-6" aria-hidden /></span>
            <h1 className="text-2xl font-black">How do you work?</h1>
            <p className="text-sm text-[var(--muted-foreground)]">Twelve statements about the quality and ethics of your work: craft, reliability, honesty, safety, teamwork and growth. Answer how often each is true for you. You get a career personality, an overall rating and your trait scores.</p>
            <p className="text-xs text-[var(--muted-foreground)]">Your result shows on your career page marked “self-reported”, since it comes from your own answers. Be honest: the vouches on your work are where other people back you up.</p>
            <button type="button" onClick={start} className="cg-btn cg-go">Start <ArrowRight className="h-4 w-4" aria-hidden /></button>
          </section>
        )}
        {mode === 'survey' && (
          <>
            <SurveyStepper key={round} questions={QUESTIONS} onDone={submit} busy={busy} error={error} hint="How often is this true for you?" />
            {result && <button type="button" onClick={() => setMode('result')} className="mx-auto block text-xs underline">Keep my current result</button>}
          </>
        )}
        {mode === 'result' && result && (
          <>
            {demo && <p className="text-center text-xs text-[var(--muted-foreground)]">This card is what shows on a career profile, under the header.</p>}
            <WorkResult result={result} />
            <div className="flex flex-wrap justify-center gap-2">
              {!demo && savedHandle && <Link href={`/career/${savedHandle}`} prefetch={false} className="cg-btn cg-go"><ExternalLink className="h-4 w-4" aria-hidden /> See it on your page</Link>}
              {demo && <Link href="/survey-preview/archetype" prefetch={false} className="cg-btn cg-go">Try the archetype survey</Link>}
              <button type="button" onClick={start} className="cg-btn"><RotateCcw className="h-4 w-4" aria-hidden /> Retake</button>
              {!demo && <button type="button" onClick={remove} className="cg-btn"><Trash2 className="h-4 w-4" aria-hidden /> Remove from my page</button>}
            </div>
          </>
        )}
      </div>
    </main>
  )
}
