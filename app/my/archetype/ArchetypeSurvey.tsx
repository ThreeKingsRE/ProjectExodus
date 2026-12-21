'use client'

// The Projxodus archetype survey: ten questions that land you on one of the
// 10 commandments. The result colours your Digital ID, Volition and My Career.

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Check, ChevronDown, Clock, IdCard, Palette, RotateCcw, Share2, Sparkles, Sprout, Users } from 'lucide-react'
import { SurveyStepper } from '@/components/career/SurveyStepper'
import { ArchetypeChip } from '@/components/career/ArchetypeChip'
import { ARCHETYPE_QUESTIONS, scoreArchetype, type ArchetypeResult } from '@/lib/archetype-survey'
import { ARCHETYPE_PROFILES } from '@/lib/archetype-profiles'
import { COMMANDMENTS, COMMANDMENT_LIST, type CommandmentSlug } from '@/lib/commandments'
import '@/components/career/career-glass.css'

export function DemoNote() {
  return <p role="note" className="cg-panel cg-panel-sm px-3 py-2 text-center text-xs font-semibold">Preview only: nothing is saved to Projxodus. If you leave partway, your progress waits on this device.</p>
}

const QUESTIONS = ARCHETYPE_QUESTIONS.map((q) => ({ q: q.q, topic: q.topic, choices: q.answers.map((a) => a.text) }))

/** Share or copy a short line about a result */
export function ShareButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  const share = async () => {
    const url = window.location.href.split('#')[0]
    try {
      if (navigator.share) { await navigator.share({ text, url }); return }
      await navigator.clipboard.writeText(`${text} ${url}`)
      setCopied(true); setTimeout(() => setCopied(false), 2000)
    } catch { /* closed the share sheet */ }
  }
  return <button type="button" onClick={share} className="cg-btn">{copied ? <Check className="h-4 w-4" aria-hidden /> : <Share2 className="h-4 w-4" aria-hidden />} {copied ? 'Copied' : 'Share'}</button>
}

function Intro({ onStart, current, onBack }: { onStart: () => void; current: CommandmentSlug | null; onBack?: () => void }) {
  const facts = [
    { icon: Clock, text: 'Ten questions, about two minutes' },
    { icon: Sprout, text: 'Every answer leans toward one of the ten commandments' },
    { icon: Palette, text: 'Your top one becomes your archetype and your profile colour' },
    { icon: IdCard, text: 'It shows on your Digital ID, Volition and career profile' },
  ]
  return (
    <section className="cg-panel cg-rise space-y-4 p-5 sm:p-7">
      <div className="text-center">
        <span className="cg-orb mx-auto h-14 w-14"><Sparkles className="h-6 w-6" aria-hidden /></span>
        <h1 className="mt-3 text-2xl font-black sm:text-3xl">Find your Projxodus archetype</h1>
        <p className="mx-auto mt-2 max-w-md text-sm text-[var(--muted-foreground)]">How do you build, share and care for a place? Your answers point to the commandment you live by most. There are no wrong answers: pick what’s closest to you, not what sounds best.</p>
      </div>
      <ul className="grid gap-2 sm:grid-cols-2">
        {facts.map((f) => (
          <li key={f.text} className="cg-panel cg-panel-sm flex items-center gap-2.5 p-2.5 text-xs font-semibold">
            <f.icon className="h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden /> {f.text}
          </li>
        ))}
      </ul>
      <div>
        <p className="mb-2 text-center text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">The ten archetypes</p>
        <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
          {COMMANDMENT_LIST.map((c) => (
            <li key={c.id} title={c.title} className="flex items-center gap-1.5 rounded-xl px-2 py-1.5 text-[10px] font-black tracking-wide text-white" style={{ background: c.colors.gradient }}>
              <c.icon className="h-3.5 w-3.5 shrink-0" aria-hidden /><span className="truncate">{c.number}. {c.name}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <button type="button" onClick={onStart} className="cg-btn cg-go">Start the survey <ArrowRight className="h-4 w-4" aria-hidden /></button>
        {current && onBack && <button type="button" onClick={onBack} className="cg-btn">Back to my result</button>}
      </div>
    </section>
  )
}

function Reveal({ slug, ranked, onRetake, demo }: { slug: CommandmentSlug; ranked?: ArchetypeResult['ranked']; onRetake: () => void; demo?: boolean }) {
  const [all, setAll] = useState(false)
  const c = COMMANDMENTS[slug]
  const p = ARCHETYPE_PROFILES[slug]
  const pair = COMMANDMENTS[p.pairsWith]
  const Icon = c.icon
  const shown = ranked ? (all ? ranked : ranked.slice(0, 4)) : []
  const style = { '--cg-go': c.colors.from } as React.CSSProperties
  return (
    <div className="space-y-4" style={style}>
      <section className="cg-panel cg-rise overflow-hidden text-center">
        <div className="px-5 pb-6 pt-8" style={{ background: `radial-gradient(80% 70% at 50% 0%, color-mix(in srgb, ${c.colors.from} 38%, transparent), transparent 75%)` }}>
          <span className="mx-auto grid h-20 w-20 place-items-center rounded-full text-white" style={{ background: c.colors.gradient, boxShadow: `inset 0 2px 0 rgba(255,255,255,.35), 0 0 40px -6px ${c.colors.from}` }}>
            <Icon className="h-9 w-9" aria-hidden />
          </span>
          <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--muted-foreground)]">Your archetype · Commandment {c.number}</p>
          <h1 className="mt-1 text-3xl font-black tracking-wide" style={{ color: c.colors.from }}>{c.name}</h1>
          <p className="mt-1 font-semibold">{c.title}</p>
          <p className="mx-auto mt-3 max-w-md text-sm italic text-[var(--muted-foreground)]">“{p.motto}”</p>
        </div>
      </section>

      <section className="cg-panel cg-rise space-y-2 p-4 sm:p-5" style={{ animationDelay: '.06s' }}>
        <h2 className="text-sm font-black uppercase tracking-wider" style={{ color: c.colors.from }}>On the job</h2>
        <p className="text-sm leading-relaxed">{c.description} {p.atWork}</p>
      </section>

      <div className="grid gap-4 sm:grid-cols-2">
        <section className="cg-panel cg-rise space-y-2 p-4" style={{ animationDelay: '.12s' }}>
          <h2 className="text-sm font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Strengths</h2>
          <ul className="space-y-1.5 text-sm">
            {p.strengths.map((s) => <li key={s} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden />{s}</li>)}
          </ul>
        </section>
        <section className="cg-panel cg-rise space-y-2 p-4" style={{ animationDelay: '.18s' }}>
          <h2 className="text-sm font-black uppercase tracking-wider text-amber-600 dark:text-amber-400">Watch out for</h2>
          <ul className="space-y-1.5 text-sm">
            {p.growth.map((s) => <li key={s} className="flex gap-2"><Sprout className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden />{s}</li>)}
          </ul>
        </section>
      </div>

      <section className="cg-panel cg-rise space-y-3 p-4 sm:p-5" style={{ animationDelay: '.24s' }}>
        <div className="flex gap-2.5"><Users className="mt-0.5 h-4 w-4 shrink-0" style={{ color: c.colors.from }} aria-hidden /><p className="text-sm"><strong>With other people:</strong> {p.withOthers}</p></div>
        <div className="flex gap-2.5"><Sparkles className="mt-0.5 h-4 w-4 shrink-0" style={{ color: c.colors.from }} aria-hidden /><p className="text-sm"><strong>Where you help most on Projxodus:</strong> {p.onProjxodus}</p></div>
        <div className="flex flex-wrap items-center gap-2 text-sm"><strong>Pairs well with</strong><ArchetypeChip slug={p.pairsWith} /><span className="text-xs text-[var(--muted-foreground)]">{pair.title}</span></div>
      </section>

      {ranked && (
        <section className="cg-panel cg-rise space-y-2 p-4" style={{ animationDelay: '.3s' }}>
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">Your full mix</p>
          {shown.map((r) => {
            const n = COMMANDMENTS[r.slug]
            return (
              <div key={r.slug} className="grid grid-cols-[7.5rem_1fr_2.5rem] items-center gap-2 text-xs">
                <span className="truncate font-bold" style={{ color: n.colors.from }}>{n.name}</span>
                <span className="h-2 overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--foreground)_10%,transparent)]">
                  <span className="block h-full rounded-full transition-[width] duration-700" style={{ width: `${Math.max(2, r.share)}%`, background: n.colors.gradient }} />
                </span>
                <span className="text-right tabular-nums text-[var(--muted-foreground)]">{r.share}%</span>
              </div>
            )
          })}
          <button type="button" onClick={() => setAll((v) => !v)} className="inline-flex items-center gap-1 text-xs font-semibold underline" aria-expanded={all}>
            {all ? 'Show less' : 'Show all ten'} <ChevronDown className={`h-3.5 w-3.5 transition-transform ${all ? 'rotate-180' : ''}`} aria-hidden />
          </button>
          {ranked[1] && ranked[1].points === ranked[0].points && (
            <p className="text-xs">You tied with <strong style={{ color: COMMANDMENTS[ranked[1].slug].colors.from }}>{COMMANDMENTS[ranked[1].slug].name}</strong>. The tie goes to the one you picked as your main answer more often.</p>
          )}
          <p className="text-[11px] text-[var(--muted-foreground)]">Each bar compares to your top archetype. A close second means you live by both.</p>
        </section>
      )}

      <section className="cg-panel cg-panel-sm cg-rise space-y-2 p-4 text-sm" style={{ animationDelay: '.36s' }}>
        <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">How it shows on your profile</p>
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-full font-black text-white" style={{ background: c.colors.gradient }}>Y</span>
          <div><p className="font-black">Your Name</p><p className="text-xs text-[var(--muted-foreground)]">@yourname</p><div className="mt-1"><ArchetypeChip slug={slug} /></div></div>
        </div>
        <p className="text-xs text-[var(--muted-foreground)]">Your career profile, Digital ID and Volition page take on these colours.</p>
      </section>

      <div className="flex flex-wrap justify-center gap-2">
        {demo ? (
          <Link href="/survey-preview/work" prefetch={false} className="cg-btn cg-go">Try the work survey <ArrowRight className="h-4 w-4" aria-hidden /></Link>
        ) : (
          <>
            <Link href="/my/volition" prefetch={false} className="cg-btn cg-go"><IdCard className="h-4 w-4" aria-hidden /> See it on your Digital ID</Link>
            <Link href="/my/career" prefetch={false} className="cg-btn">My Career <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </>
        )}
        <ShareButton text={`My Projxodus archetype is ${c.name}: ${c.title}.`} />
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
      if (r) { setResult({ slug: r.archetype, ranked: r.ranked }); setMode('result'); window.scrollTo({ top: 0, behavior: 'smooth' }) }
      setBusy(false); return
    }
    try {
      const res = await fetch('/api/archetype', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ answers }) })
      const j = await res.json()
      if (!j.success) throw new Error(j.error)
      setResult({ slug: j.data.archetype, ranked: j.data.ranked }); setMode('result'); window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (err) { setError(err instanceof Error && err.message ? err.message : 'Couldn’t save your answers.') }
    setBusy(false)
  }
  const start = () => { setRound((r) => r + 1); setError(null); setMode('survey') }

  return (
    <main className="cg px-4 pb-16 pt-6 sm:px-6">
      <div className="mx-auto max-w-xl space-y-4">
        {demo && <DemoNote />}
        {mode === 'intro' && <Intro onStart={start} current={result?.slug ?? null} onBack={() => setMode('result')} />}
        {mode === 'survey' && (
          <>
            <SurveyStepper key={round} id="archetype" questions={QUESTIONS} onDone={submit} busy={busy} error={error} hint="Pick the answer closest to you." />
            <button type="button" onClick={() => setMode(result ? 'result' : 'intro')} className="mx-auto block text-xs underline">{result ? 'Keep my current archetype' : 'Back to the start'}</button>
          </>
        )}
        {mode === 'result' && result && <Reveal key={result.slug + round} slug={result.slug} ranked={result.ranked} onRetake={() => setMode('intro')} demo={demo} />}
      </div>
    </main>
  )
}
