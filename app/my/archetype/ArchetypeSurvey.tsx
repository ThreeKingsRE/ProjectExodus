'use client'

// The Projxodus archetype survey: ten questions that land you on one of the
// 10 commandments. The result colours your Digital ID, Volition and My Career.

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, BookOpen, Check, ChevronDown, Clock, GraduationCap, IdCard, MapPin, Palette, RotateCcw, Share2, Sparkles, Sprout, TrendingDown, TrendingUp, Users } from 'lucide-react'
import { SurveyStepper } from '@/components/career/SurveyStepper'
import { ArchetypeChip } from '@/components/career/ArchetypeChip'
import { ARCHETYPE_QUESTIONS, scoreArchetype, type ArchetypeResult } from '@/lib/archetype-survey'
import { ARCHETYPE_PROFILES } from '@/lib/archetype-profiles'
import { COMMANDMENTS, COMMANDMENT_LIST, type CommandmentSlug } from '@/lib/commandments'
import '@/components/career/career-glass.css'
import { copyByHand, copyText, isShareCancel } from '@/lib/clipboard'

export function DemoNote() {
  return <p role="note" className="cg-panel cg-panel-sm px-3 py-2 text-center text-xs font-semibold">Preview only: nothing is saved to Projxodus. If you leave partway, your progress waits on this device.</p>
}

const QUESTIONS = ARCHETYPE_QUESTIONS.map((q) => ({ q: q.q, topic: q.topic, choices: q.answers.map((a) => a.text) }))

/** Share or copy a short line about a result */
export function ShareButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  const share = async () => {
    const url = window.location.href.split('#')[0]
    if (navigator.share) {
      try { await navigator.share({ text, url }); return } catch (error) { if (isShareCancel(error)) return }
    }
    if (await copyText(`${text} ${url}`)) { setCopied(true); setTimeout(() => setCopied(false), 2000) }
    else copyByHand(`${text} ${url}`, 'Copy this:')
  }
  return <button type="button" onClick={share} className="cg-btn">{copied ? <Check className="h-4 w-4" aria-hidden /> : <Share2 className="h-4 w-4" aria-hidden />} {copied ? 'Copied' : 'Share'}</button>
}

function Intro({ onStart, current, onBack }: { onStart: () => void; current: CommandmentSlug | null; onBack?: () => void }) {
  const facts = [
    { icon: MapPin, text: 'Ten real situations on your block and in your community' },
    { icon: Clock, text: 'About three minutes' },
    { icon: Palette, text: 'Your answers give you an archetype and your profile colour' },
    { icon: GraduationCap, text: 'They also give an Exodologist rating, 0 to 100, for how ethical your choices are' },
    { icon: Sprout, text: 'Learn, retake, and watch your rating change' },
    { icon: IdCard, text: 'Your archetype shows on your Digital ID, Volition and career profile' },
  ]
  return (
    <section className="cg-panel cg-rise space-y-4 p-5 sm:p-7">
      <div className="text-center">
        <span className="cg-orb mx-auto h-14 w-14"><Sparkles className="h-6 w-6" aria-hidden /></span>
        <h1 className="mt-3 text-2xl font-black sm:text-3xl">Find your Projxodus archetype</h1>
        <p className="mx-auto mt-2 max-w-md text-sm text-[var(--muted-foreground)]">Ten things that really happen in people’s backyards: a rent hike, a polluted creek, a store closing. For each one, pick what you would actually do, not what sounds best. Every choice is a way out of the problem, and some ways out are fairer to your community and your people than others.</p>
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

export interface RatingEntry { rating: number; archetype: CommandmentSlug; at: string }
const HISTORY_KEY = 'projxodus-exodology-history'
export function readHistory(): RatingEntry[] {
  try { const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]'); return Array.isArray(h) ? h : [] } catch { return [] }
}
function addHistory(e: RatingEntry): RatingEntry[] {
  const h = [...readHistory(), e].slice(-12)
  localStorage.setItem(HISTORY_KEY, JSON.stringify(h))
  return h
}
const QUALITY = ['Walks away', 'A small fix', 'A good step', 'Strongest exit']
const QCOLOR = ['#ef4444', '#f59e0b', '#3b82f6', '#10b981']

function ExodologyPanel({ ex, history }: { ex: ArchetypeResult['exodology']; history: RatingEntry[] }) {
  const prev = history.length > 1 ? history[history.length - 2] : null
  const diff = prev ? ex.rating - prev.rating : 0
  const date = (iso: string) => new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  const ringColor = ex.rating >= 90 ? '#10b981' : ex.rating >= 75 ? '#3b82f6' : ex.rating >= 55 ? '#f59e0b' : '#ef4444'
  return (
    <section className="cg-panel cg-rise space-y-3 p-4 sm:p-5" style={{ animationDelay: '.04s' }} aria-label="Exodologist rating">
      <div className="flex items-center gap-4">
        <span className="relative grid h-20 w-20 shrink-0 place-items-center rounded-full" style={{ background: `conic-gradient(${ringColor} ${ex.rating * 3.6}deg, color-mix(in srgb, var(--foreground) 12%, transparent) 0)` }}>
          <span className="grid h-[4.1rem] w-[4.1rem] place-items-center rounded-full bg-[var(--card)] text-center leading-none">
            <span><span className="block text-2xl font-black">{ex.rating}</span><span className="text-[9px] font-bold text-[var(--muted-foreground)]">of 100</span></span>
          </span>
        </span>
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">Exodologist rating</p>
          <p className="text-xl font-black leading-tight" style={{ color: ringColor }}>{ex.level}</p>
          {ex.next && <p className="text-xs text-[var(--muted-foreground)]">Next: {ex.next}</p>}
          {prev && (
            <p className={`mt-1 inline-flex items-center gap-1 text-xs font-bold ${diff > 0 ? 'text-emerald-500' : diff < 0 ? 'text-red-500' : 'text-[var(--muted-foreground)]'}`}>
              {diff > 0 ? <TrendingUp className="h-3.5 w-3.5" aria-hidden /> : diff < 0 ? <TrendingDown className="h-3.5 w-3.5" aria-hidden /> : null}
              {diff === 0 ? 'Same as' : `${diff > 0 ? '+' : ''}${diff} since`} last time ({prev.rating} on {date(prev.at)})
            </p>
          )}
        </div>
      </div>
      {history.length > 1 && (
        <div aria-label="Your ratings over time">
          <div className="flex h-14 items-end gap-1.5">
            {history.map((h, i) => (
              <span key={i} title={`${h.rating} on ${date(h.at)}`} className="flex-1 rounded-t-md" style={{ height: `${Math.max(6, h.rating)}%`, background: i === history.length - 1 ? ringColor : 'color-mix(in srgb, var(--foreground) 22%, transparent)' }} />
            ))}
          </div>
          <p className="mt-1 text-[11px] text-[var(--muted-foreground)]">Your last {history.length} tries on this device, oldest first.</p>
        </div>
      )}
      <p className="text-xs text-[var(--muted-foreground)]">How ethical your choices were: whether they work with the people affected and fix the cause, or walk away. It isn’t about your archetype; every archetype can score 100. Learn, then retake it to see it change.</p>
    </section>
  )
}

function Lessons({ answers }: { answers: number[] }) {
  const [open, setOpen] = useState(false)
  const missed = ARCHETYPE_QUESTIONS.filter((q, i) => q.answers[answers[i]].quality < 3).length
  const items = ARCHETYPE_QUESTIONS.map((q, i) => ({ q, mine: q.answers[answers[i]], best: q.answers.find((x) => x.quality === 3)! }))
  return (
    <section className="cg-panel cg-rise space-y-3 p-4 sm:p-5" style={{ animationDelay: '.08s' }}>
      <div className="flex items-start gap-2.5">
        <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden />
        <div>
          <h2 className="text-sm font-black uppercase tracking-wider">Learn from your answers</h2>
          <p className="text-xs text-[var(--muted-foreground)]">{missed === 0 ? 'You picked the strongest exit every time.' : `${missed} of 10 could go further. See the strongest exit for each and why.`}</p>
        </div>
      </div>
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className="cg-btn cg-btn-sm">
        {open ? 'Hide' : 'Show'} all ten <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden />
      </button>
      {open && (
        <ol className="space-y-2.5">
          {items.map(({ q, mine, best }, i) => (
            <li key={i} className="cg-panel cg-panel-sm space-y-1.5 p-3 text-xs">
              <p className="font-bold">{i + 1}. {q.q}</p>
              <p className="flex flex-wrap items-center gap-1.5">
                <span className="rounded-full px-2 py-0.5 text-[10px] font-black text-white" style={{ background: QCOLOR[mine.quality] }}>{QUALITY[mine.quality]}</span>
                <span className="text-[var(--muted-foreground)]">You: {mine.text}</span>
              </p>
              {mine.quality < 3 && <p><strong className="text-emerald-500">Strongest exit:</strong> {best.text}</p>}
              <p className="text-[var(--muted-foreground)]">{q.lesson}</p>
            </li>
          ))}
        </ol>
      )}
      <Link href="/exodology" prefetch={false} className="cg-btn cg-btn-sm"><GraduationCap className="h-3.5 w-3.5" aria-hidden /> Learn more in Exodology</Link>
    </section>
  )
}

function Reveal({ slug, ranked, onRetake, demo, exodology, answers, history }: {
  slug: CommandmentSlug; ranked?: ArchetypeResult['ranked']; onRetake: () => void; demo?: boolean
  exodology?: ArchetypeResult['exodology']; answers?: number[]; history: RatingEntry[]
}) {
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

      {exodology && <ExodologyPanel ex={exodology} history={history} />}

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

      {answers && <Lessons answers={answers} />}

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
        <ShareButton text={`My Projxodus archetype is ${c.name}: ${c.title}.${exodology ? ` Exodologist rating ${exodology.rating} of 100.` : ''}`} />
        <button type="button" onClick={onRetake} className="cg-btn"><RotateCcw className="h-4 w-4" aria-hidden /> Retake</button>
      </div>
    </div>
  )
}

/** demo: the look-through version on test links. Scores in the browser and saves nothing. */
export default function ArchetypeSurvey({ current, demo = false }: { current: CommandmentSlug | null; demo?: boolean }) {
  const [mode, setMode] = useState<'intro' | 'survey' | 'result'>(current ? 'result' : 'intro')
  const [result, setResult] = useState<{ slug: CommandmentSlug; ranked?: ArchetypeResult['ranked']; exodology?: ArchetypeResult['exodology']; answers?: number[] } | null>(current ? { slug: current } : null)
  const [history, setHistory] = useState<RatingEntry[]>([])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [round, setRound] = useState(0)

  const submit = async (answers: number[]) => {
    setBusy(true); setError(null)
    if (demo) {
      const r = scoreArchetype(answers)
      if (r) {
        setHistory(addHistory({ rating: r.exodology.rating, archetype: r.archetype, at: new Date().toISOString() }))
        setResult({ slug: r.archetype, ranked: r.ranked, exodology: r.exodology, answers }); setMode('result'); window.scrollTo({ top: 0, behavior: 'smooth' })
      }
      setBusy(false); return
    }
    try {
      const res = await fetch('/api/archetype', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ answers }) })
      const j = await res.json()
      if (!j.success) throw new Error(j.error)
      if (j.data.exodology) setHistory(addHistory({ rating: j.data.exodology.rating, archetype: j.data.archetype, at: new Date().toISOString() }))
      setResult({ slug: j.data.archetype, ranked: j.data.ranked, exodology: j.data.exodology, answers }); setMode('result'); window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (err) { setError(err instanceof Error && err.message ? err.message : 'Couldn’t save your answers.') }
    setBusy(false)
  }
  const start = () => { setRound((r) => r + 1); setError(null); setMode('survey') }

  return (
    <main className="cg cg-survey px-3 pb-16 pt-3 sm:px-6 sm:pt-6">
      <div className="mx-auto max-w-xl space-y-4">
        {demo && <DemoNote />}
        {mode === 'intro' && <Intro onStart={start} current={result?.slug ?? null} onBack={() => setMode('result')} />}
        {mode === 'survey' && (
          <>
            <SurveyStepper key={round} id="archetype" questions={QUESTIONS} onDone={submit} busy={busy} error={error} hint="Pick what you would really do." />
            <button type="button" onClick={() => setMode(result ? 'result' : 'intro')} className="mx-auto block text-xs underline">{result ? 'Keep my current archetype' : 'Back to the start'}</button>
          </>
        )}
        {mode === 'result' && result && <Reveal key={result.slug + round} slug={result.slug} ranked={result.ranked} exodology={result.exodology} answers={result.answers} history={history} onRetake={() => setMode('intro')} demo={demo} />}
      </div>
    </main>
  )
}
