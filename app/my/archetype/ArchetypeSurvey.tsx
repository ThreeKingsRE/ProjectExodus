'use client'

// The Projxodus archetype survey: ten questions that land you on one of the
// 10 commandments. The result colours your Digital ID, Volition and My Career.

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, IdCard, RotateCcw, Sparkles } from 'lucide-react'
import { SurveyStepper } from '@/components/career/SurveyStepper'
import { ARCHETYPE_QUESTIONS, scoreArchetype, type ArchetypeResult } from '@/lib/archetype-survey'
import { ArchetypeChip } from '@/components/career/ArchetypeChip'
import { COMMANDMENTS, type CommandmentSlug } from '@/lib/commandments'
import '@/components/career/career-glass.css'

export function DemoNote() {
  return <p role="note" className="cg-panel cg-panel-sm px-3 py-2 text-center text-xs font-semibold">Preview only: your answers aren’t saved anywhere. Results show on this screen and are gone when you leave.</p>
}

const QUESTIONS = ARCHETYPE_QUESTIONS.map((q) => ({ q: q.q, choices: q.answers.map((a) => a.text) }))

function Reveal({ slug, ranked, onRetake, demo }: { slug: CommandmentSlug; ranked?: ArchetypeResult['ranked']; onRetake: () => void; demo?: boolean }) {
  const c = COMMANDMENTS[slug]
  const Icon = c.icon
  const next = ranked?.slice(1, 3) ?? []
  return (
    <div className="space-y-4">
      <section className="cg-panel overflow-hidden text-center" style={{ '--cg-go': c.colors.from } as React.CSSProperties}>
        <div className="px-5 pb-6 pt-8" style={{ background: `radial-gradient(80% 70% at 50% 0%, color-mix(in srgb, ${c.colors.from} 38%, transparent), transparent 75%)` }}>
          <span className="mx-auto grid h-20 w-20 place-items-center rounded-full text-white" style={{ background: c.colors.gradient, boxShadow: `inset 0 2px 0 rgba(255,255,255,.35), 0 0 40px -6px ${c.colors.from}` }}>
            <Icon className="h-9 w-9" aria-hidden />
          </span>
          <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--muted-foreground)]">Your archetype · Commandment {c.number}</p>
          <h1 className="mt-1 text-3xl font-black tracking-wide" style={{ color: c.colors.from }}>{c.name}</h1>
          <p className="mt-1 font-semibold">{c.title}</p>
          <p className="mx-auto mt-3 max-w-md text-sm text-[var(--muted-foreground)]">{c.description}</p>
        </div>
      </section>
      {next.length > 0 && (
        <section className="cg-panel cg-panel-sm space-y-2 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">Close behind</p>
          {next.map((r) => {
            const n = COMMANDMENTS[r.slug]
            return (
              <div key={r.slug} className="grid grid-cols-[7.5rem_1fr_2.5rem] items-center gap-2 text-xs">
                <span className="font-bold" style={{ color: n.colors.from }}>{n.name}</span>
                <span className="h-2 overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--foreground)_10%,transparent)]">
                  <span className="block h-full rounded-full" style={{ width: `${r.share}%`, background: n.colors.gradient }} />
                </span>
                <span className="text-right tabular-nums text-[var(--muted-foreground)]">{r.share}%</span>
              </div>
            )
          })}
        </section>
      )}
      {demo && (
        <section className="cg-panel cg-panel-sm space-y-2 p-4 text-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">How it shows on a career profile</p>
          <div className="flex items-center gap-3">
            <span className="cg-av grid h-12 w-12 place-items-center rounded-full font-black text-white" style={{ background: c.colors.gradient }}>Y</span>
            <div><p className="font-black">Your Name</p><p className="text-xs text-[var(--muted-foreground)]">@yourname</p><div className="mt-1"><ArchetypeChip slug={slug} /></div></div>
          </div>
          <p className="text-xs text-[var(--muted-foreground)]">The Digital ID and Volition page take on these same colours.</p>
        </section>
      )}
      <div className="flex flex-wrap justify-center gap-2" style={{ '--cg-go': c.colors.from } as React.CSSProperties}>
        {demo ? (
          <Link href="/survey-preview/work" prefetch={false} className="cg-btn cg-go">Try the work survey <ArrowRight className="h-4 w-4" aria-hidden /></Link>
        ) : (
          <>
            <Link href="/my/volition" prefetch={false} className="cg-btn cg-go"><IdCard className="h-4 w-4" aria-hidden /> See it on your Digital ID</Link>
            <Link href="/my/career" prefetch={false} className="cg-btn">My Career <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </>
        )}
        <button type="button" onClick={onRetake} className="cg-btn"><RotateCcw className="h-4 w-4" aria-hidden /> Retake</button>
      </div>
    </div>
  )
}

/** demo: the look-through version on test links. Scores in the browser and saves nothing. */
export default function ArchetypeSurvey({ current, demo = false }: { current: CommandmentSlug | null; demo?: boolean }) {
  const [mode, setMode] = useState<'intro' | 'survey' | 'result'>(current ? 'result' : 'intro')
  const [result, setResult] = useState<{ slug: CommandmentSlug; ranked?: ArchetypeResult['ranked'] } | null>(current ? { slug: current } : null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [round, setRound] = useState(0)

  const submit = async (answers: number[]) => {
    setBusy(true); setError(null)
    if (demo) {
      const r = scoreArchetype(answers)
      if (r) { setResult({ slug: r.archetype, ranked: r.ranked }); setMode('result') }
      setBusy(false); return
    }
    try {
      const res = await fetch('/api/archetype', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ answers }) })
      const j = await res.json()
      if (!j.success) throw new Error(j.error)
      setResult({ slug: j.data.archetype, ranked: j.data.ranked }); setMode('result')
    } catch (err) { setError(err instanceof Error && err.message ? err.message : 'Couldn’t save your answers.') }
    setBusy(false)
  }
  const start = () => { setRound((r) => r + 1); setError(null); setMode('survey') }

  return (
    <main className="cg px-4 pb-16 pt-6 sm:px-6">
      <div className="mx-auto max-w-xl space-y-4">
        {demo && <DemoNote />}
        {mode === 'intro' && (
          <section className="cg-panel space-y-3 p-5 text-center sm:p-7">
            <span className="cg-orb mx-auto h-14 w-14" style={{ '--c': 'var(--primary)' } as React.CSSProperties}><Sparkles className="h-6 w-6" aria-hidden /></span>
            <h1 className="text-2xl font-black">Find your Projxodus archetype</h1>
            <p className="text-sm text-[var(--muted-foreground)]">Ten quick questions about how you build, share and care for a place. Your answers point to one of the ten commandments. That becomes your archetype: it sets your profile colour and shows on your Digital ID and career page.</p>
            <p className="text-xs text-[var(--muted-foreground)]">About two minutes. There are no wrong answers, and you can retake it any time.</p>
            <button type="button" onClick={start} className="cg-btn cg-go">Start the survey <ArrowRight className="h-4 w-4" aria-hidden /></button>
          </section>
        )}
        {mode === 'survey' && (
          <>
            <SurveyStepper key={round} questions={QUESTIONS} onDone={submit} busy={busy} error={error} hint="Pick the answer closest to you." />
            {current && <button type="button" onClick={() => setMode('result')} className="mx-auto block text-xs underline">Keep my current archetype</button>}
          </>
        )}
        {mode === 'result' && result && <Reveal slug={result.slug} ranked={result.ranked} onRetake={start} demo={demo} />}
      </div>
    </main>
  )
}
