'use client'

/**
 * Exodology course catalog (draft): the four core courses, the proposed one credit foundation
 * courses and the proposed electives in four concentrations, with the draft degree requirements
 * and a sample four year plan. Open to anyone. Nothing beyond the four online courses is offered yet.
 */

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Award, BookOpen, ChevronDown, GraduationCap, LayoutGrid, ListChecks, Route, Search } from 'lucide-react'
import ExodologyBackdrop from '@/components/exodology/ExodologyBackdrop'
import { BannerArt, Widget, btnPrimary, btnQuiet, exoLook, hideScrollbar, panel, plural } from '@/components/learning/hub/shared'
import {
  CONCENTRATIONS, CORE, ELECTIVES, FOUNDATIONS, PROGRAM, REQUIREMENTS, TERMS, TOTAL_CREDITS, byCode, samplePlan, type DraftCourse,
} from '@/lib/exodology/degreeDraft'

const CORE_PATH: Record<string, string> = { 'EXO 101': 'foundations', 'EXO 201': 'applied', 'EXO 301': 'strategic', 'EXO 401 I': 'mastery', 'EXO 401 II': 'mastery' }

type Filter = 'all' | 'core' | 'foundation' | keyof typeof CONCENTRATIONS | 'open'

export default function CatalogPage() {
  const [filter, setFilter] = useState<Filter>('all')
  const [q, setQ] = useState('')
  const list = useMemo(() => {
    const all: DraftCourse[] = [...CORE, ...FOUNDATIONS, ...ELECTIVES]
    const f = filter === 'all' ? all : filter === 'core' ? CORE : filter === 'foundation' ? FOUNDATIONS : ELECTIVES.filter((e) => e.concentration === filter)
    const needle = q.trim().toLowerCase()
    return needle ? f.filter((c) => `${c.code} ${c.title} ${c.line} ${(c.topics ?? []).join(' ')}`.toLowerCase().includes(needle)) : f
  }, [filter, q])

  const TABS: { id: Filter; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'core', label: `Core (${CORE.length})` },
    { id: 'foundation', label: `Foundations (${FOUNDATIONS.length})` },
    { id: 'housing', label: 'Housing' },
    { id: 'enterprise', label: 'Enterprise' },
    { id: 'building', label: 'Building' },
    { id: 'people', label: 'People' },
    { id: 'open', label: 'Open' },
  ]

  return (
    <div className="exo-classroom min-h-screen">
      <ExodologyBackdrop />
      <div className="relative" style={{ background: 'linear-gradient(180deg, transparent 0, color-mix(in srgb, var(--background) 82%, transparent) 14rem)' }}>
        <div className="container mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 sm:pt-10 lg:px-8">
          <nav className="mb-3 text-xs text-[var(--muted-foreground)]"><Link href="/exodology" className="hover:text-[var(--foreground)]">Exodology</Link> <span aria-hidden="true">/</span> Course catalog</nav>
          <header className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--muted-foreground)]">Draft degree path</p>
              <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl">Exodology course catalog</h1>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[var(--muted-foreground)]">
                Four core courses follow one person’s path: see the system, learn to build, learn to keep it going, then lead a real project with the people it serves.
                Short foundation courses and four concentrations of electives go deeper.
              </p>
            </div>
            <Link href="/my/learning/plan" className={`${btnPrimary} flex-none`}><Route className="h-4 w-4" /> Plan your path</Link>
          </header>

          <p className="mb-4 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-xs leading-relaxed text-[var(--foreground)]">
            A draft proposal. EXO 101 to 401 run online on Projxodus today. The foundation courses, electives and degree are proposals: not offered yet, and nothing here earns college credit.
          </p>

          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_19rem]">
            <div className="min-w-0 space-y-4">
              {/* The core path as tiles, like the classroom */}
              <section aria-labelledby="core" className={`${panel} p-3 sm:p-4`}>
                <div className="mb-3 flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-[var(--muted-foreground)]" />
                  <h2 id="core" className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--muted-foreground)]">The core path</h2>
                </div>
                <ol className="grid grid-cols-2 gap-2.5 sm:gap-3 xl:grid-cols-4">
                  {CORE.filter((c) => c.code !== 'EXO 401 II').map((c, i) => {
                    const look = exoLook(CORE_PATH[c.code])
                    const Icon = look.icon
                    return (
                      <li key={c.code} className="flex flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card)]">
                        <div className={`relative h-14 flex-none bg-gradient-to-br ${look.band}`}>
                          <BannerArt art="spiral" />
                          <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-black/25 px-2 py-0.5 text-[10px] font-semibold tracking-[0.08em] text-white"><Icon className="h-3 w-3" /> {c.code.replace(' I', '')}</span>
                        </div>
                        <div className="flex flex-1 flex-col p-2.5 sm:p-3">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--muted-foreground)]">Step {i + 1} · {c.length}</p>
                          <h3 className="text-sm font-semibold text-[var(--foreground)]">{c.code.startsWith('EXO 401') ? 'Exodology Research and Capstone' : c.title}</h3>
                          <p className="mt-1 text-xs leading-relaxed text-[var(--muted-foreground)]">{c.line}</p>
                        </div>
                      </li>
                    )
                  })}
                </ol>
              </section>

              {/* Every course, filterable */}
              <section aria-labelledby="all-courses" className={`${panel} p-3 sm:p-4`}>
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <LayoutGrid className="h-4 w-4 text-[var(--muted-foreground)]" />
                  <h2 id="all-courses" className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--muted-foreground)]">Courses</h2>
                  <label className="ml-auto flex h-8 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--card)] px-2 text-xs text-[var(--muted-foreground)]">
                    <Search className="h-3.5 w-3.5" />
                    <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search courses" className="no-min-size w-32 bg-transparent text-[var(--foreground)] outline-none sm:w-40" aria-label="Search courses" />
                  </label>
                </div>
                <div className={`mb-3 flex gap-1 overflow-x-auto rounded-lg bg-[var(--muted)]/50 p-0.5 ${hideScrollbar}`} role="tablist" aria-label="Show courses">
                  {TABS.map((t) => (
                    <button key={t.id} type="button" role="tab" aria-selected={filter === t.id} onClick={() => setFilter(t.id)}
                      className={`no-min-size flex-none whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${filter === t.id ? 'bg-[var(--card)] text-[var(--foreground)] shadow-sm' : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'}`}>
                      {t.label}
                    </button>
                  ))}
                </div>
                {['housing', 'enterprise', 'building', 'people'].includes(filter) && (
                  <p className="mb-2 text-xs font-semibold text-[var(--foreground)]">{CONCENTRATIONS[filter as keyof typeof CONCENTRATIONS]}</p>
                )}
                {list.length === 0 ? <p className="py-4 text-center text-sm text-[var(--muted-foreground)]">No course matches that search.</p> : (
                  <ul className="divide-y divide-[var(--border)] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card)]">
                    {list.map((c) => <CourseRow key={c.code} c={c} />)}
                  </ul>
                )}
              </section>

              <SamplePlan />
            </div>

            <aside className="min-w-0 space-y-4">
              <Widget icon={ListChecks} title="Degree requirements">
                <ul className="space-y-2">
                  {REQUIREMENTS.map((r) => (
                    <li key={r.kind} className="text-xs">
                      <p className="flex items-baseline justify-between gap-2"><span className="font-medium text-[var(--foreground)]">{r.label}</span><span className="tabular-nums text-[var(--muted-foreground)]">{r.credits}</span></p>
                      <p className="text-[11px] leading-snug text-[var(--muted-foreground)]">{r.note}</p>
                    </li>
                  ))}
                  <li className="text-xs">
                    <p className="flex items-baseline justify-between gap-2"><span className="font-medium text-[var(--foreground)]">Co-op</span><span className="tabular-nums text-[var(--muted-foreground)]">2 terms</span></p>
                    <p className="text-[11px] leading-snug text-[var(--muted-foreground)]">Paid or community work; one can be a Projxodus initiative</p>
                  </li>
                </ul>
                <p className="mt-2.5 flex justify-between border-t border-[var(--border)] pt-2 text-xs font-semibold text-[var(--foreground)]"><span>Total</span><span className="tabular-nums">{TOTAL_CREDITS} credits</span></p>
              </Widget>
              <Widget icon={BookOpen} title="Program courses">
                <p className="mb-2 text-[11px] text-[var(--muted-foreground)]">Ten existing courses from other colleges.</p>
                <ul className="space-y-1 text-xs text-[var(--foreground)]">{PROGRAM.map((p) => <li key={p.code}>{p.title}</li>)}</ul>
              </Widget>
              <Widget icon={Award} title="In every course">
                <ul className="space-y-1.5 text-xs leading-relaxed text-[var(--muted-foreground)]">
                  <li><strong className="text-[var(--foreground)]">One paper that grows.</strong> Your Exodology Model starts in EXO 101 and is revised in every course.</li>
                  <li><strong className="text-[var(--foreground)]">Real places and real people.</strong> Major work uses a real site or a live Projxodus initiative.</li>
                  <li><strong className="text-[var(--foreground)]">Free materials.</strong> Open readings and free tools, so cost keeps no one out.</li>
                  <li><strong className="text-[var(--foreground)]">Grace and care.</strong> An early check in and a short grace period on deadlines.</li>
                  <li><strong className="text-[var(--foreground)]">Your call on prerequisites.</strong> They are recommendations. If you already know the material, you can waive one yourself.</li>
                </ul>
              </Widget>
              <Link href="/my/learning/plan" className={`${btnQuiet} w-full`}><Route className="h-4 w-4" /> Plan your path in the advisor</Link>
            </aside>
          </div>
        </div>
      </div>
    </div>
  )
}

function CourseRow({ c }: { c: DraftCourse }) {
  const tag = c.kind === 'core' ? (c.online ? 'Online now' : 'Capstone') : c.kind === 'foundation' ? 'Proposed · 1 credit' : 'Proposed · 3 credits'
  const conc = c.concentration && c.concentration !== 'open' ? CONCENTRATIONS[c.concentration] : c.concentration === 'open' ? 'Any concentration' : null
  return (
    <li>
      <details className="group">
        <summary className="flex cursor-pointer list-none items-start gap-3 px-3 py-2.5 hover:bg-[var(--muted)]/40 [&::-webkit-details-marker]:hidden">
          <span className="w-16 flex-none pt-px text-xs font-semibold tabular-nums text-[var(--foreground)]">{c.code}</span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-medium leading-snug text-[var(--foreground)]">{c.title}</span>
            <span className="block text-xs text-[var(--muted-foreground)]">{c.line}</span>
          </span>
          <span className={`hidden flex-none rounded-full px-2 py-0.5 text-[10px] font-semibold sm:inline ${c.online ? 'bg-teal-500/15 exo-ink-teal' : 'bg-[var(--muted)] text-[var(--muted-foreground)]'}`}>{tag}</span>
          <ChevronDown className="mt-0.5 h-4 w-4 flex-none text-[var(--muted-foreground)] transition-transform group-open:rotate-180" />
        </summary>
        <div className="space-y-2 px-3 pb-3 pl-[5.25rem] text-xs leading-relaxed text-[var(--muted-foreground)]">
          <p className="sm:hidden"><span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${c.online ? 'bg-teal-500/15 exo-ink-teal' : 'bg-[var(--muted)]'}`}>{tag}</span></p>
          <p>
            {c.length}
            {conc && <> · {conc}</>}
            {c.needs && c.needs.length > 0 && <> · Recommended first: {c.needs.map((g) => g.join(' or ')).join(' and ')} (you can waive it)</>}
            {c.feeds && <> · Feeds {c.feeds.join(' and ')}</>}
          </p>
          {c.topics && c.topics.length > 0 && (
            <ol className="list-decimal space-y-0.5 pl-4 text-[var(--foreground)]/85">{c.topics.map((t) => <li key={t}>{t}</li>)}</ol>
          )}
          {c.work && <p><strong className="font-semibold text-[var(--foreground)]">Main work:</strong> {c.work}</p>}
          {c.online && (
            <Link href={`/exodology/paths/${CORE_PATH[c.code]}`} className="inline-flex items-center gap-1 font-semibold text-[var(--foreground)] hover:underline">Open the course <ArrowRight className="h-3 w-3" /></Link>
          )}
        </div>
      </details>
    </li>
  )
}

/* The sample four year plan, one term per line */
function SamplePlan() {
  const plan = useMemo(() => samplePlan(), [])
  return (
    <section aria-labelledby="sample" className={`${panel} p-3 sm:p-4`}>
      <div className="mb-3 flex items-center gap-2">
        <Route className="h-4 w-4 text-[var(--muted-foreground)]" />
        <h2 id="sample" className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--muted-foreground)]">A sample four year plan</h2>
        <Link href="/my/learning/plan" className="no-min-size ml-auto text-xs font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)]">Make it yours</Link>
      </div>
      <ol className="grid gap-2 sm:grid-cols-2">
        {TERMS.map((t) => {
          const items = plan.filter((x) => x.term === t.id)
          const credits = items.reduce((n, x) => n + x.credits, 0)
          return (
            <li key={t.id} className={`rounded-xl border border-[var(--border)] bg-[var(--card)] p-2.5 ${'summer' in t ? 'sm:col-span-2' : ''}`}>
              <p className="mb-1 flex items-baseline justify-between text-xs font-semibold text-[var(--foreground)]"><span>{t.label}</span><span className="font-normal tabular-nums text-[var(--muted-foreground)]">{'summer' in t ? 'Co-op' : plural(credits, 'credit')}</span></p>
              <p className="text-[11.5px] leading-relaxed text-[var(--muted-foreground)]">
                {items.map((x) => (x.code && !x.code.startsWith('PRG') ? `${x.code} ${byCode.get(x.code)?.title}` : x.title)).join(' · ')}
              </p>
            </li>
          )
        })}
      </ol>
      <p className="mt-2 text-xs text-[var(--muted-foreground)]">{TOTAL_CREDITS} credits over four years with two co-op terms. One way to do it; the advisor lets you move anything.</p>
    </section>
  )
}
