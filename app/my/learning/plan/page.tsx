'use client'

/**
 * Advisor: plan the draft Exodology degree term by term. Each term is a block on a timeline with
 * its credit load; each course is a line on a checklist you tick off as you finish it. The side
 * column checks the plan against the degree requirements, flags prerequisites taken out of order,
 * and paces an online course week by week on the calendar.
 *
 * The plan is saved in this browser only (no account data, no database), and every course beyond
 * the four online ones is a proposal.
 */

import { useEffect, useMemo, useState, type Dispatch, type SetStateAction } from 'react'
import Link from 'next/link'
import {
  AlertTriangle, ArrowRight, BookOpen, Briefcase, CheckCircle2, Circle, Gauge, GraduationCap, ListChecks, Plus, RotateCcw, Route, Sparkles, X,
} from 'lucide-react'
import ExodologyBackdrop from '@/components/exodology/ExodologyBackdrop'
import { Bar, HubFrame, Widget, btnQuiet, linkQuiet, panel, pct, plural } from '@/components/learning/hub/shared'
import { CAL_COLORS, MonthCalendar, type CalItem } from '@/components/learning/hub/MonthCalendar'
import { pathModules } from '@/lib/exodology/moduleTitles'
import { enterExodologyDemo } from '@/lib/exodology/demo'
import {
  CONCENTRATIONS, CORE, ELECTIVES, FOUNDATIONS, PROGRAM, REQUIREMENTS, TERMS, TOTAL_CREDITS, byCode, samplePlan,
  type Kind, type PlanItem, type TermId,
} from '@/lib/exodology/degreeDraft'

const KEY = 'exo-degree-plan-v1'
const PACE_KEY = 'exo-degree-pace-v1'

const KIND: Record<Kind, { label: string; dot: string }> = {
  core: { label: 'Core', dot: 'bg-violet-500' },
  foundation: { label: 'Foundation', dot: 'bg-teal-500' },
  elective: { label: 'Elective', dot: 'bg-amber-500' },
  program: { label: 'Program', dot: 'bg-sky-500' },
  gened: { label: 'Gen ed', dot: 'bg-slate-400' },
  free: { label: 'Free', dot: 'bg-slate-300' },
  coop: { label: 'Co-op', dot: 'bg-emerald-500' },
}
const termIndex = (t: TermId) => TERMS.findIndex((x) => x.id === t)
const termLabel = (t: TermId) => TERMS.find((x) => x.id === t)?.label ?? t

/** Saved plan, or the sample plan the first time */
function usePlan() {
  const [items, setItems] = useState<PlanItem[] | null>(null)
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null')
      // Course names come from the catalog, so a renamed course shows its new name in a saved plan
      setItems(Array.isArray(saved) ? (saved as PlanItem[]).map((x) => (x.code && byCode.get(x.code) ? { ...x, title: byCode.get(x.code)!.title } : x)) : samplePlan())
    } catch { setItems(samplePlan()) }
  }, [])
  useEffect(() => { if (items) localStorage.setItem(KEY, JSON.stringify(items)) }, [items])
  return [items, setItems] as const
}

/* prereq: recommended prerequisites not met yet; waived: the ones the student chose to skip */
type Check = { warn: string[]; prereq: string[]; waived: string[]; hint?: string }

function useChecks(items: PlanItem[]) {
  return useMemo(() => {
    const where = new Map<string, number>()
    for (const x of items) if (x.code) where.set(x.code, Math.min(where.get(x.code) ?? 99, termIndex(x.term)))
    const done = new Set(items.filter((x) => x.done && x.code).map((x) => x.code!))
    const per = new Map<string, Check>()
    for (const x of items) {
      if (!x.code) continue
      const c = byCode.get(x.code)
      const at = termIndex(x.term)
      const warn: string[] = []
      const unmet: string[] = []
      for (const group of c?.needs ?? []) {
        const ok = group.some((code) => done.has(code) || (where.get(code) ?? 99) < at)
        if (!ok) unmet.push(group.join(' or '))
      }
      const prereq = x.waived ? [] : unmet
      const waived = x.waived ? unmet : []
      if (items.filter((y) => y.code === x.code).length > 1) warn.push('In your plan twice')
      let hint: string | undefined
      const late = (c?.feeds ?? []).filter((code) => (where.get(code) ?? 99) < at)
      if (late.length) hint = `Best before ${late.join(' and ')}`
      per.set(x.id, { warn, prereq, waived, hint })
    }
    const load = new Map<TermId, number>()
    for (const t of TERMS) load.set(t.id, items.filter((x) => x.term === t.id).reduce((n, x) => n + x.credits, 0))
    const loadWarn = TERMS.filter((t) => !('summer' in t)).flatMap((t) => {
      const n = load.get(t.id)!
      if (n > 18) return [`${t.label} has ${n} credits, a heavy load`]
      if (n > 0 && n < 12) return [`${t.label} has ${n} credits, below full time`]
      return []
    })
    const byKind = (kind: Kind, onlyDone = false) => items.filter((x) => x.kind === kind && (!onlyDone || x.done)).reduce((n, x) => n + x.credits, 0)
    const conc = Object.keys(CONCENTRATIONS).map((k) => ({ id: k, name: CONCENTRATIONS[k as keyof typeof CONCENTRATIONS], n: items.filter((x) => x.code && byCode.get(x.code)?.concentration === k).length }))
    const prereqCount = [...per.values()].filter((c) => c.prereq.length > 0).length
    const total = items.reduce((n, x) => n + x.credits, 0)
    const doneCredits = items.filter((x) => x.done).reduce((n, x) => n + x.credits, 0)
    const coop = items.filter((x) => x.kind === 'coop').length
    return { per, load, loadWarn, byKind, conc, prereqCount, total, doneCredits, coop }
  }, [items])
}

export default function AdvisorPage() {
  const [items, setItems] = usePlan()
  // Preview only: keep the look-only demo on as the visitor moves to My Learning and the courses
  useEffect(() => { if (new URLSearchParams(window.location.search).get('demo') === '1') enterExodologyDemo() }, [])
  return (
    <div className="exo-classroom min-h-screen">
      <ExodologyBackdrop />
      <HubFrame data={null} demo={false} area="/my/learning/plan">
        {!items ? <div className={`${panel} h-40 animate-pulse`} aria-busy="true" /> : <Planner items={items} setItems={setItems} />}
      </HubFrame>
    </div>
  )
}

function Planner({ items, setItems }: { items: PlanItem[]; setItems: Dispatch<SetStateAction<PlanItem[] | null>> }) {
  const ck = useChecks(items)
  const update = (id: string, patch: Partial<PlanItem>) => setItems((p) => (p ?? []).map((x) => (x.id === id ? { ...x, ...patch } : x)))
  const remove = (id: string) => setItems((p) => (p ?? []).filter((x) => x.id !== id))
  const add = (term: TermId, value: string) => {
    const base = value === 'gened' ? { title: 'General education', kind: 'gened' as const, credits: 3 }
      : value === 'free' ? { title: 'Free elective', kind: 'free' as const, credits: 3 }
      : value === 'coop' ? { title: 'Co-op term', kind: 'coop' as const, credits: 0 }
      : (() => { const c = byCode.get(value)!; return { code: c.code, title: c.title, kind: c.kind, credits: c.credits } })()
    setItems((p) => [...(p ?? []), { ...base, id: `u${Date.now().toString(36)}`, term, done: false }])
  }
  const reset = () => { if (confirm('Start over from the sample plan? Your changes on this device will be replaced.')) setItems(() => samplePlan()) }

  const years = [
    { label: 'Year 1', terms: ['y1f', 'y1s'] as TermId[] },
    { label: 'Year 2', terms: ['y2f', 'y2s', 'y2u'] as TermId[] },
    { label: 'Year 3', terms: ['y3f', 'y3s', 'y3u'] as TermId[] },
    { label: 'Year 4', terms: ['y4f', 'y4s'] as TermId[] },
  ]
  const inPlan = new Set(items.map((x) => x.code).filter(Boolean) as string[])

  return (
    <>
      <header className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--muted-foreground)]">Advisor</p>
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl">Plan your Exodology path</h1>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { icon: GraduationCap, label: `${ck.total} of ${TOTAL_CREDITS} credits planned`, ink: 'exo-ink-violet' },
            { icon: CheckCircle2, label: `${ck.doneCredits} credits done`, ink: 'exo-ink-teal' },
            { icon: Briefcase, label: plural(ck.coop, 'co-op term'), ink: 'exo-ink-gold' },
          ].map(({ icon: Icon, label, ink }) => (
            <span key={label} className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)]/80 px-2.5 py-1 text-xs font-medium text-[var(--foreground)]">
              <Icon className={`h-3.5 w-3.5 ${ink}`} /> {label}
            </span>
          ))}
        </div>
      </header>

      <p className="mb-4 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-xs leading-relaxed text-[var(--foreground)]">
        A draft degree path. Beyond the four online courses, every course here is a proposal and nothing earns college credit yet.
        Your plan is saved in this browser only. <Link href="/exodology/catalog" className="font-semibold underline">Read the course catalog</Link>
      </p>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <div className="min-w-0 space-y-4">
          <section aria-labelledby="timeline" className={`${panel} p-3 sm:p-4`}>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Route className="h-4 w-4 text-[var(--muted-foreground)]" />
              <h2 id="timeline" className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--muted-foreground)]">Your timeline</h2>
              <button type="button" onClick={reset} className={`${linkQuiet} ml-auto inline-flex items-center gap-1`}><RotateCcw className="h-3 w-3" /> Start over</button>
            </div>
            <ol className="relative space-y-5 border-l-2 border-[var(--border)] pl-4 sm:pl-5">
              {years.map((y) => (
                <li key={y.label} className="relative">
                  <span className="absolute -left-[23px] top-0.5 h-3 w-3 rounded-full border-2 border-[var(--card)] bg-[var(--foreground)] sm:-left-[27px]" aria-hidden="true" />
                  <p className="mb-2 text-sm font-semibold text-[var(--foreground)]">{y.label}</p>
                  <div className="grid gap-3 md:grid-cols-2">
                    {y.terms.map((t) => (
                      <Term key={t} term={t} items={items.filter((x) => x.term === t)} credits={ck.load.get(t) ?? 0} checks={ck.per} inPlan={inPlan}
                        onToggle={(id, done) => update(id, { done })} onMove={(id, term) => update(id, { term })} onWaive={(id, waived) => update(id, { waived })} onRemove={remove} onAdd={(v) => add(t, v)} />
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <aside className="min-w-0 space-y-4">
          <Requirements ck={ck} />
          <Warnings ck={ck} />
          <Pace />
        </aside>
      </div>
    </>
  )
}

/* One term: its load and its checklist */
function Term({ term, items, credits, checks, inPlan, onToggle, onMove, onWaive, onRemove, onAdd }: {
  term: TermId; items: PlanItem[]; credits: number; checks: Map<string, Check>; inPlan: Set<string>
  onToggle: (id: string, done: boolean) => void; onMove: (id: string, term: TermId) => void; onWaive: (id: string, waived: boolean) => void; onRemove: (id: string) => void; onAdd: (value: string) => void
}) {
  const summer = 'summer' in (TERMS.find((x) => x.id === term) ?? {})
  const tone = summer ? 'bg-emerald-500' : credits > 18 ? 'bg-rose-500' : credits < 12 ? 'bg-amber-500' : 'bg-teal-500'
  const allDone = items.length > 0 && items.every((x) => x.done)
  return (
    <div className={`rounded-xl border border-[var(--border)] bg-[var(--card)] p-2.5 ${summer ? 'md:col-span-2' : ''}`}>
      <div className="mb-1.5 flex items-baseline justify-between gap-2 px-1">
        <p className="text-[13px] font-semibold text-[var(--foreground)]">{termLabel(term)}{allDone && <CheckCircle2 className="ml-1 inline h-3.5 w-3.5 exo-ink-teal" aria-label="Done" />}</p>
        <span className="text-[11px] tabular-nums text-[var(--muted-foreground)]">{summer ? 'Co-op' : `${credits} credits`}</span>
      </div>
      {!summer && <div className="mb-2 px-1"><Bar value={Math.min(100, pct(credits, 18))} className={tone} /></div>}
      <ul className="space-y-0.5">
        {items.map((x) => {
          const c = checks.get(x.id)
          return (
            <li key={x.id} className="group rounded-lg px-1 py-1 hover:bg-[var(--muted)]/40">
              <div className="flex items-start gap-2">
                <button type="button" onClick={() => onToggle(x.id, !x.done)} aria-pressed={x.done} aria-label={x.done ? `Mark ${x.title} not done` : `Mark ${x.title} done`} className="no-min-size mt-0.5 flex-none">
                  {x.done ? <CheckCircle2 className="h-4 w-4 exo-ink-teal" /> : <Circle className="h-4 w-4 text-[var(--muted-foreground)]" />}
                </button>
                <span className="min-w-0 flex-1">
                  <span className={`block text-[13px] leading-snug ${x.done ? 'text-[var(--muted-foreground)] line-through' : 'text-[var(--foreground)]'}`}>
                    {x.code && !x.code.startsWith('PRG') && <span className="mr-1 font-semibold">{x.code}</span>}{x.title}
                  </span>
                  <span className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[10.5px] text-[var(--muted-foreground)]">
                    <span className="inline-flex items-center gap-1"><span className={`h-1.5 w-1.5 rounded-full ${KIND[x.kind].dot}`} aria-hidden="true" />{KIND[x.kind].label}</span>
                    {x.credits > 0 && <span>{plural(x.credits, 'credit')}</span>}
                    {c?.hint && <span>{c.hint}</span>}
                  </span>
                  {c && c.prereq.length > 0 && (
                    <span className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-[10.5px] font-medium text-amber-600 dark:text-amber-400">
                      <AlertTriangle className="h-3 w-3" /> Recommended first: {c.prereq.join(' and ')}
                      <button type="button" onClick={() => onWaive(x.id, true)} className="no-min-size font-semibold underline underline-offset-2">Waive it</button>
                    </span>
                  )}
                  {c && c.waived.length > 0 && (
                    <span className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-[10.5px] text-[var(--muted-foreground)]">
                      Prerequisite waived: {c.waived.join(' and ')}
                      <button type="button" onClick={() => onWaive(x.id, false)} className="no-min-size font-semibold underline underline-offset-2">Undo</button>
                    </span>
                  )}
                  {c?.warn.map((w) => <span key={w} className="mt-0.5 flex items-center gap-1 text-[10.5px] font-medium text-amber-600 dark:text-amber-400"><AlertTriangle className="h-3 w-3" /> {w}</span>)}
                </span>
                <select
                  value={x.term}
                  onChange={(e) => onMove(x.id, e.target.value as TermId)}
                  aria-label={`Move ${x.title} to another term`}
                  className="no-min-size h-6 max-w-[5.5rem] flex-none rounded-md border border-[var(--border)] bg-[var(--card)] px-1 text-[10.5px] text-[var(--muted-foreground)]"
                >
                  {TERMS.map((t) => <option key={t.id} value={t.id}>{t.label.replace('Summer after ', 'Summer ').replace('Year ', 'Y')}</option>)}
                </select>
                <button type="button" onClick={() => onRemove(x.id)} aria-label={`Remove ${x.title}`} className="no-min-size mt-0.5 flex-none text-[var(--muted-foreground)] opacity-60 hover:opacity-100"><X className="h-3.5 w-3.5" /></button>
              </div>
            </li>
          )
        })}
        {items.length === 0 && <li className="px-1 py-1 text-xs text-[var(--muted-foreground)]">Nothing planned yet.</li>}
      </ul>
      <label className="mt-1.5 flex items-center gap-1.5 px-1">
        <Plus className="h-3.5 w-3.5 flex-none text-[var(--muted-foreground)]" />
        <select
          value=""
          onChange={(e) => { if (e.target.value) onAdd(e.target.value) }}
          aria-label={`Add a course to ${termLabel(term)}`}
          className="no-min-size h-7 w-full rounded-md border border-dashed border-[var(--border)] bg-transparent px-1.5 text-xs text-[var(--muted-foreground)]"
        >
          <option value="">Add a course…</option>
          <optgroup label="Placeholders">
            <option value="gened">General education (3)</option>
            <option value="free">Free elective (3)</option>
            <option value="coop">Co-op term</option>
          </optgroup>
          {[
            { label: 'Exodology core', list: CORE },
            { label: 'Foundations (1 credit)', list: FOUNDATIONS },
            ...Object.entries(CONCENTRATIONS).map(([k, name]) => ({ label: name, list: ELECTIVES.filter((e) => e.concentration === k) })),
            { label: 'Open electives', list: ELECTIVES.filter((e) => e.concentration === 'open') },
            { label: 'Program courses', list: PROGRAM },
          ].map((g) => (
            <optgroup key={g.label} label={g.label}>
              {g.list.map((c) => <option key={c.code} value={c.code} disabled={inPlan.has(c.code)}>{c.code.startsWith('PRG') ? '' : `${c.code} `}{c.title}</option>)}
            </optgroup>
          ))}
        </select>
      </label>
    </div>
  )
}

type Ck = ReturnType<typeof useChecks>

/* Degree requirements as a checklist, like the certificates on My Learning */
function Requirements({ ck }: { ck: Ck }) {
  const best = [...ck.conc].sort((a, b) => b.n - a.n)[0]
  return (
    <Widget icon={ListChecks} title="Requirements">
      <ul className="space-y-2.5">
        {REQUIREMENTS.map((r) => {
          const planned = ck.byKind(r.kind)
          const done = ck.byKind(r.kind, true)
          const met = planned >= r.credits
          return (
            <li key={r.kind}>
              <div className="mb-1 flex items-baseline justify-between gap-2 text-xs">
                <span className="inline-flex min-w-0 items-center gap-1.5 font-medium text-[var(--foreground)]">
                  {met ? <CheckCircle2 className="h-3.5 w-3.5 flex-none exo-ink-teal" /> : <Circle className="h-3.5 w-3.5 flex-none text-[var(--muted-foreground)]" />}
                  <span className="truncate">{r.label}</span>
                </span>
                <span className="flex-none tabular-nums text-[var(--muted-foreground)]">{planned}/{r.credits}</span>
              </div>
              <div className="relative h-1.5 overflow-hidden rounded-full bg-[var(--muted)]">
                <div className="absolute inset-y-0 left-0 rounded-full bg-[var(--foreground)]/25" style={{ width: `${Math.min(100, pct(planned, r.credits))}%` }} />
                <div className="absolute inset-y-0 left-0 rounded-full bg-teal-500" style={{ width: `${Math.min(100, pct(done, r.credits))}%` }} />
              </div>
            </li>
          )
        })}
        <li className="flex items-start gap-1.5 text-xs">
          {best && best.n >= 4 ? <CheckCircle2 className="mt-px h-3.5 w-3.5 flex-none exo-ink-teal" /> : <Circle className="mt-px h-3.5 w-3.5 flex-none text-[var(--muted-foreground)]" />}
          <span className="text-[var(--muted-foreground)]"><span className="font-medium text-[var(--foreground)]">Concentration:</span> {best && best.n > 0 ? `${best.n} of 4 in ${best.name}` : 'pick four electives from one group'}</span>
        </li>
        <li className="flex items-start gap-1.5 text-xs">
          {ck.coop >= 2 ? <CheckCircle2 className="mt-px h-3.5 w-3.5 flex-none exo-ink-teal" /> : <Circle className="mt-px h-3.5 w-3.5 flex-none text-[var(--muted-foreground)]" />}
          <span className="text-[var(--muted-foreground)]"><span className="font-medium text-[var(--foreground)]">Co-op:</span> {ck.coop} of 2 terms</span>
        </li>
      </ul>
      <p className="mt-3 flex items-center gap-3 text-[10px] text-[var(--muted-foreground)]">
        <span className="inline-flex items-center gap-1"><span className="h-1.5 w-3 rounded-full bg-[var(--foreground)]/25" aria-hidden="true" /> Planned</span>
        <span className="inline-flex items-center gap-1"><span className="h-1.5 w-3 rounded-full bg-teal-500" aria-hidden="true" /> Done</span>
      </p>
    </Widget>
  )
}

/* Credit loads and prerequisites that need a look */
function Warnings({ ck }: { ck: Ck }) {
  const n = ck.loadWarn.length + ck.prereqCount
  return (
    <Widget icon={Gauge} title="Credit loads">
      {n === 0 ? (
        <p className="flex items-start gap-2 text-sm text-[var(--muted-foreground)]"><Sparkles className="mt-0.5 h-4 w-4 flex-none exo-ink-teal" /> Every term is between 12 and 18 credits, and each recommended prerequisite comes first or is waived.</p>
      ) : (
        <ul className="space-y-1.5 text-xs">
          {ck.loadWarn.map((w) => <li key={w} className="flex items-start gap-1.5 text-[var(--foreground)]"><AlertTriangle className="mt-px h-3.5 w-3.5 flex-none text-amber-500" /> {w}</li>)}
          {ck.prereqCount > 0 && <li className="flex items-start gap-1.5 text-[var(--foreground)]"><AlertTriangle className="mt-px h-3.5 w-3.5 flex-none text-amber-500" /> {plural(ck.prereqCount, 'course')} before a recommended prerequisite. Take it later, or waive it on the timeline</li>}
        </ul>
      )}
      <p className="mt-2 text-[11px] text-[var(--muted-foreground)]">12 to 18 credits is a full time term. Summers hold co-op terms. Prerequisites are recommendations: if you already know the material, you can waive one yourself.</p>
    </Widget>
  )
}

/* Pace an online course by its real modules and weeks, shown on the calendar */
const PACE_PATH: Record<string, string> = { 'EXO 101': 'foundations', 'EXO 201': 'applied', 'EXO 301': 'strategic', 'EXO 401 I': 'mastery' }
function Pace() {
  const ONLINE = CORE.filter((c) => c.online)
  const nextMonday = () => { const d = new Date(); d.setDate(d.getDate() + ((8 - d.getDay()) % 7 || 7)); return d.toISOString().slice(0, 10) }
  const [pace, setPace] = useState<{ code: string; start: string }>({ code: 'EXO 101', start: '' })
  useEffect(() => {
    try { const s = JSON.parse(localStorage.getItem(PACE_KEY) ?? 'null'); setPace(s?.code ? s : { code: 'EXO 101', start: nextMonday() }) } catch { setPace({ code: 'EXO 101', start: nextMonday() }) }
  }, [])
  useEffect(() => { if (pace.start) localStorage.setItem(PACE_KEY, JSON.stringify(pace)) }, [pace])
  const course = byCode.get(pace.code)
  const items: CalItem[] = useMemo(() => {
    const mods = pathModules(PACE_PATH[pace.code] ?? '')
    if (!pace.start || !course || mods.length === 0) return []
    const [y, m, d] = pace.start.split('-').map(Number)
    // Paced like the course page: each module lands on the Monday of its week
    return mods.map((mod, i) => ({
      key: `pace-${i}`, at: new Date(y, m - 1, d + (mod.week - 1) * 7, 12).toISOString(), title: `Module ${i + 1}: ${mod.title}`, where: `${course.code} ${course.title}`,
      kind: 'event' as const, allDay: true, color: CAL_COLORS.learning,
    }))
  }, [pace, course])
  const weeks = parseInt(course?.length ?? '', 10) || Math.max(0, ...pathModules(PACE_PATH[pace.code] ?? '').map((x) => x.week))
  const end = items.length ? new Date(items[items.length - 1].at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : ''
  return (
    <div className="space-y-2">
      <Widget icon={BookOpen} title="Pace a course">
        <div className="grid grid-cols-2 gap-2">
          <label className="grid gap-1 text-[11px] text-[var(--muted-foreground)]">
            Course
            <select value={pace.code} onChange={(e) => setPace((p) => ({ ...p, code: e.target.value }))} className="no-min-size h-8 rounded-md border border-[var(--border)] bg-[var(--card)] px-1.5 text-xs text-[var(--foreground)]">
              {ONLINE.map((c) => <option key={c.code} value={c.code}>{c.code} {c.title}</option>)}
            </select>
          </label>
          <label className="grid gap-1 text-[11px] text-[var(--muted-foreground)]">
            Start
            <input type="date" value={pace.start} onChange={(e) => setPace((p) => ({ ...p, start: e.target.value }))} className="no-min-size h-8 rounded-md border border-[var(--border)] bg-[var(--card)] px-1.5 text-xs text-[var(--foreground)]" />
          </label>
        </div>
        {items.length > 0 && <p className="mt-2 text-[11px] text-[var(--muted-foreground)]">{plural(items.length, 'module')} over {plural(weeks, 'week')}, last one on {end}. Saved in this browser.</p>}
        <Link href="/exodology#classroom" className={`${btnQuiet} mt-2 h-8 w-full text-xs`}>Open the courses <ArrowRight className="h-3.5 w-3.5" /></Link>
      </Widget>
      <MonthCalendar items={items} />
    </div>
  )
}
