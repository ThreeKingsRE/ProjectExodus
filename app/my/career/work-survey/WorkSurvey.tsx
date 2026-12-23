'use client'

// The integrity survey for career profiles: eighteen statements about how you
// work when nobody is watching, answered Rarely..Always. It gives an integrity
// rating for each of six categories and one overall, with strengths and what to
// work on. Shown on your career page, always marked self-reported.

import { useState } from 'react'
import Link from 'next/link'
import { BackLink } from '@/components/navigation/BackLink'
import { ArrowLeft, ArrowRight, BadgeCheck, Check, Clock, ExternalLink, Eye, RotateCcw, Scale, ShieldCheck, Sprout, Trash2 } from 'lucide-react'
import { SurveyStepper } from '@/components/career/SurveyStepper'
import { WorkResult } from '@/components/career/WorkResult'
import { DemoNote, ShareButton } from '@/app/my/archetype/ArchetypeSurvey'
import { WORK_SCALE, WORK_STATEMENTS, WORK_TRAITS, scoreWorkSurvey, type WorkSurveyResult } from '@/lib/career/work-survey'
import '@/components/career/career-glass.css'

const SCALE_COLORS = ['#ef4444', '#f59e0b', '#eab308', '#22c55e', '#10b981']
const QUESTIONS = WORK_STATEMENTS.map((s) => ({ q: s.text, topic: WORK_TRAITS[s.trait].name, choices: [...WORK_SCALE], colors: SCALE_COLORS }))

function Intro({ onStart, hasResult, onBack }: { onStart: () => void; hasResult: boolean; onBack: () => void }) {
  const facts = [
    { icon: Clock, text: 'Eighteen statements, about three minutes' },
    { icon: Scale, text: 'Answer how often each is true, from Rarely to Always' },
    { icon: Eye, text: 'Some are worded the other way round, so read each one' },
    { icon: ShieldCheck, text: 'You get an integrity rating out of 5 for each category, and one overall' },
    { icon: BadgeCheck, text: 'Shown on your page as self-reported. Vouches from others back it up' },
  ]
  return (
    <section className="cg-panel cg-rise space-y-4 p-5 sm:p-7">
      <div className="text-center">
        <span className="cg-orb mx-auto h-14 w-14" style={{ '--c': '#10b981' } as React.CSSProperties}><ShieldCheck className="h-6 w-6" aria-hidden /></span>
        <h1 className="mt-3 text-2xl font-black sm:text-3xl">Your work integrity</h1>
        <p className="mx-auto mt-2 max-w-md text-sm text-[var(--muted-foreground)]">Integrity is what you do when nobody is watching and when doing right costs you something. These statements look at six parts of your work. Answer for a normal week, not your best one. Nobody else sees your answers, only your ratings.</p>
      </div>
      <ul className="grid gap-2 sm:grid-cols-2">
        {facts.map((f) => (
          <li key={f.text} className="cg-panel cg-panel-sm flex items-center gap-2.5 p-2.5 text-xs font-semibold">
            <f.icon className="h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden /> {f.text}
          </li>
        ))}
      </ul>
      <div>
        <p className="mb-2 text-center text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">The six categories</p>
        <ul className="grid gap-1.5 sm:grid-cols-2">
          {Object.values(WORK_TRAITS).map((t) => (
            <li key={t.name} className="cg-tint rounded-xl px-2.5 py-2 text-xs" style={{ '--c': t.color } as React.CSSProperties}>
              <span className="block font-black">{t.name}</span><span className="text-[11px] leading-snug text-[var(--muted-foreground)]">{t.means}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <button type="button" onClick={onStart} className="cg-btn cg-go">Start <ArrowRight className="h-4 w-4" aria-hidden /></button>
        {hasResult && <button type="button" onClick={onBack} className="cg-btn">Back to my result</button>}
      </div>
    </section>
  )
}

function Details({ result }: { result: WorkSurveyResult }) {
  const top = result.traits.slice(0, 2)
  const low = [...result.traits].reverse().slice(0, 2).filter((t) => t.rating < 4.6)
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <section className="cg-panel cg-rise space-y-2 p-4" style={{ animationDelay: '.08s' }}>
        <h2 className="text-sm font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Where your integrity is strongest</h2>
        <ul className="space-y-2 text-sm">
          {top.map((t) => <li key={t.trait} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: t.color }} aria-hidden /><span><strong>{t.name} {t.rating.toFixed(1)}.</strong> {WORK_TRAITS[t.trait].strength}</span></li>)}
        </ul>
      </section>
      <section className="cg-panel cg-rise space-y-2 p-4" style={{ animationDelay: '.14s' }}>
        <h2 className="text-sm font-black uppercase tracking-wider text-amber-600 dark:text-amber-400">Where to raise it</h2>
        {low.length > 0 ? (
          <ul className="space-y-2 text-sm">
            {low.map((t) => <li key={t.trait} className="flex gap-2"><Sprout className="mt-0.5 h-4 w-4 shrink-0" style={{ color: t.color }} aria-hidden /><span><strong>{t.name} {t.rating.toFixed(1)}.</strong> {WORK_TRAITS[t.trait].grow}</span></li>)}
          </ul>
        ) : <p className="text-sm">Nothing stands out. Keep asking clients and crew for feedback so it stays that way.</p>}
      </section>
    </div>
  )
}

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
      if (r) { setResult(r); setMode('result'); window.scrollTo({ top: 0, behavior: 'smooth' }) }
      setBusy(false); return
    }
    try {
      const res = await fetch('/api/career/work-survey', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ answers: answers.map((n) => n + 1) }) })
      const j = await res.json()
      if (!j.success) throw new Error(j.error)
      setResult(j.data); setMode('result'); window.scrollTo({ top: 0, behavior: 'smooth' })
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
    <main className="cg cg-survey px-3 pb-16 pt-3 sm:px-6 sm:pt-6">
      <div className="mx-auto max-w-xl space-y-4">
        {demo
          ? <><BackLink href="/survey-preview" prefetch={false} className="cg-btn cg-btn-sm"><ArrowLeft className="h-3.5 w-3.5" aria-hidden /> Back</BackLink><DemoNote /></>
          : <BackLink href="/my/career" prefetch={false} className="cg-btn cg-btn-sm"><ArrowLeft className="h-3.5 w-3.5" aria-hidden /> Back</BackLink>}
        {mode === 'intro' && <Intro onStart={start} hasResult={!!result} onBack={() => setMode('result')} />}
        {mode === 'survey' && (
          <>
            <SurveyStepper key={round} id="work" questions={QUESTIONS} onDone={submit} busy={busy} error={error} accent="#3b82f6" hint="How often is this true for you?" />
            <button type="button" onClick={() => setMode(result ? 'result' : 'intro')} className="mx-auto block text-xs underline">{result ? 'Keep my current result' : 'Back to the start'}</button>
          </>
        )}
        {mode === 'result' && result && (
          <>
            <p className="text-center text-xs text-[var(--muted-foreground)]">This card is what shows on your career profile, under your header.</p>
            <div className="cg-rise"><WorkResult result={result} /></div>
            <Details result={result} />
            <section className="cg-panel cg-panel-sm cg-rise p-4 text-xs text-[var(--muted-foreground)]" style={{ animationDelay: '.2s' }}>
              <p><strong className="text-[var(--foreground)]">How the ratings work:</strong> each answer counts 1 (Rarely) to 5 (Always). For the statements worded the other way round, it’s turned around, so Rarely counts 5. Each category’s integrity rating is the average of its three statements, and your overall rating is the average of all eighteen. 4.5 and up is rock solid, 3.8 strong, 3.0 mixed, and below that needs work.</p>
            </section>
            <div className="flex flex-wrap justify-center gap-2">
              {!demo && savedHandle && <Link href={`/career/${savedHandle}`} prefetch={false} className="cg-btn cg-go"><ExternalLink className="h-4 w-4" aria-hidden /> See it on your page</Link>}
              {demo && <Link href="/survey-preview/archetype" prefetch={false} className="cg-btn cg-go">Try the archetype survey</Link>}
              <ShareButton text={`My Projxodus work integrity rating is ${result.rating.toFixed(1)} of 5 (self-reported).`} />
              <button type="button" onClick={() => setMode('intro')} className="cg-btn"><RotateCcw className="h-4 w-4" aria-hidden /> Retake</button>
              {!demo && <button type="button" onClick={remove} className="cg-btn"><Trash2 className="h-4 w-4" aria-hidden /> Remove from my page</button>}
            </div>
          </>
        )}
      </div>
    </main>
  )
}
