'use client'

/**
 * My Exodology: the learner's home, laid out like a campus learning system (course tiles,
 * work to do, a calendar, the course's module list) in the Exodology look.
 *
 * Phones get one column in the order a learner needs it: where to pick up, what is due, the
 * courses, then the rest. Wide screens put the widgets in a column on the right.
 * Everything comes from /api/exodology/dashboard, the learner's own records only.
 */

import { useEffect, useMemo, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import {
  ArrowRight, Award, BookOpen, CalendarDays, CheckCircle2, ChevronRight, Circle, ClipboardCheck,
  Compass, Flame, GraduationCap, HelpCircle, Layers, ListChecks, Map, MessagesSquare, NotebookPen,
  Play, RotateCcw, Sparkles, Target, type LucideIcon,
} from 'lucide-react'
import ExodologyBackdrop from '@/components/exodology/ExodologyBackdrop'
import { enterExodologyDemo, isExodologyDemo } from '@/lib/exodology/demo'

/* ------------------------------------------------------------------ */
/* Data from the API                                                    */
/* ------------------------------------------------------------------ */

type LessonRef = { pathId: string; lessonId: string; title: string | null; moduleId: string; moduleTitle: string | null; code: string | null }
type Course = {
  pathId: string; code: string; title: string; level: string; lessons: number; completed: number; started: boolean
  lastAccessedAt: string | null; next: LessonRef | null; currentModule: { id: string; title: string; week: number } | null
  modules: { id: string; week: number; title: string; lessons: number; lessonsDone: number; hasCheck: boolean; checkPassed: boolean }[]
}
type Todo = { kind: 'review' | 'check' | 'lesson'; pathId: string; code: string | null; id: string; title: string; moduleTitle: string | null; due?: string }
type Dashboard = {
  firstName: string | null
  resume: (LessonRef & { status: string; at: string }) | null
  courses: Course[]
  todo: Todo[]
  upcoming: (LessonRef & { due: string })[]
  activity: string[]
  notes: { kind: 'module' | 'lesson'; pathId: string; moduleId: string; lessonId: string | null; title: string; excerpt: string; updatedAt: string }[]
  certificates: { pathId: string; code: string; name: string; completed: number; required: number; ready: boolean; earnedAt: string | null }[]
  streak: { currentStreak: number; longestStreak: number; totalLearningDays: number }
}

/* ------------------------------------------------------------------ */
/* Look                                                                 */
/* ------------------------------------------------------------------ */

const COURSE_LOOK: Record<string, { icon: LucideIcon; ink: string; band: string; bar: string }> = {
  foundations: { icon: Compass, ink: 'exo-ink-gold', band: 'from-amber-400/70 via-orange-500/60 to-rose-500/50', bar: 'bg-amber-500' },
  applied: { icon: Map, ink: 'exo-ink-teal', band: 'from-teal-400/70 via-cyan-500/60 to-sky-500/50', bar: 'bg-teal-500' },
  strategic: { icon: Target, ink: 'exo-ink-violet', band: 'from-violet-400/70 via-purple-500/60 to-indigo-500/50', bar: 'bg-violet-500' },
  mastery: { icon: GraduationCap, ink: 'exo-ink-blue', band: 'from-sky-400/70 via-blue-500/60 to-indigo-600/50', bar: 'bg-blue-500' },
}

const panel = 'rounded-2xl border border-[var(--border)] bg-[var(--card)]/85'
const btnPrimary = 'inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[var(--foreground)] px-4 text-sm font-semibold text-[var(--background)] transition-opacity hover:opacity-90'
const btnQuiet = 'inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--card)]/60 px-4 text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--muted)]'

const lessonHref = (pathId: string, lessonId: string) => `/exodology/paths/${pathId}/lessons/${lessonId}`
const moduleHref = (pathId: string, moduleId: string, tab?: 'notebook' | 'discussion' | 'practice') =>
  `/exodology/paths/${pathId}?module=${moduleId}${tab ? `&tab=${tab}` : ''}#module-${moduleId}`
const checkHref = (pathId: string, moduleId: string) => `/exodology/paths/${pathId}/assessments/${moduleId}`

const pct = (a: number, b: number) => (b > 0 ? Math.round((a / b) * 100) : 0)
const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`
const shortDate = (iso: string) => new Date(iso).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })

/** A widget's frame: a small title with an icon, then its body */
function Widget({ icon: Icon, title, action, children, className = '' }: { icon: LucideIcon; title: string; action?: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <section className={`${panel} p-4 sm:p-5 ${className}`}>
      <div className="mb-3 flex items-center gap-2">
        <Icon className="h-4 w-4 text-[var(--muted-foreground)]" />
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--muted-foreground)]">{title}</h2>
        {action && <div className="ml-auto">{action}</div>}
      </div>
      {children}
    </section>
  )
}

function Bar({ value, className }: { value: number; className: string }) {
  return (
    <div className="h-1.5 overflow-hidden rounded-full bg-[var(--muted)]" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <div className={`h-full rounded-full ${className}`} style={{ width: `${Math.max(value, value > 0 ? 3 : 0)}%` }} />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Page                                                                 */
/* ------------------------------------------------------------------ */

export default function ExodologyDashboard() {
  const { status } = useSession()
  const [data, setData] = useState<Dashboard | null>(null)
  const [failed, setFailed] = useState(false)
  const [mapFor, setMapFor] = useState<string | null>(null)

  const [demo, setDemo] = useState(false)

  useEffect(() => {
    // ?demo=1 works on preview deployments only (the server refuses it elsewhere)
    const wantsDemo = new URLSearchParams(window.location.search).get('demo') === '1' || isExodologyDemo()
    if (!wantsDemo && status !== 'authenticated') return
    setDemo(wantsDemo)
    let live = true
    fetch(wantsDemo ? '/api/exodology/dashboard?demo=1' : '/api/exodology/dashboard', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d: Dashboard & { demo?: boolean }) => {
        if (d.demo) enterExodologyDemo() // carry the preview on to the course and lesson pages
        if (live) setData(d)
      })
      .catch(() => { if (live) setFailed(true) })
    return () => { live = false }
  }, [status])

  // The course whose module list shows: the one picked, else the one in progress, else EXO 101
  const mapCourse = useMemo(() => {
    if (!data) return null
    return data.courses.find((c) => c.pathId === mapFor)
      ?? data.courses.find((c) => c.pathId === data.resume?.pathId)
      ?? data.courses.find((c) => c.started && c.completed < c.lessons)
      ?? data.courses[0]
  }, [data, mapFor])

  return (
    <div className="exo-classroom min-h-screen">
      <ExodologyBackdrop />
      <div className="relative" style={{ background: 'linear-gradient(180deg, transparent 0, color-mix(in srgb, var(--background) 82%, transparent) 16rem)' }}>
        <div className="container mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6 sm:pt-12 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-xs text-[var(--muted-foreground)]">
            <Link href="/exodology" className="no-min-size text-[var(--muted-foreground)] hover:text-[var(--foreground)]">Exodology</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-[var(--foreground)]" aria-current="page">My Exodology</span>
          </nav>

          {demo && (
            <p className="mb-5 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-xs text-[var(--foreground)]">
              Preview with made up progress. Signed in, this page shows your own.
            </p>
          )}
          {!data && !failed && <Loading />}
          {failed && (
            <div className={`${panel} p-6 text-center`}>
              <p className="mb-4 text-sm text-[var(--muted-foreground)]">Your dashboard did not load. Your progress is safe.</p>
              <button type="button" onClick={() => window.location.reload()} className={btnQuiet}><RotateCcw className="h-4 w-4" /> Try again</button>
            </div>
          )}
          {data && mapCourse && <Home data={data} mapCourse={mapCourse} onPickMap={setMapFor} />}
        </div>
      </div>
    </div>
  )
}

function Loading() {
  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]" aria-busy="true" aria-label="Loading your dashboard">
      <div className="space-y-5">
        <div className={`${panel} h-40 animate-pulse`} />
        <div className="grid gap-4 sm:grid-cols-2">{[0, 1, 2, 3].map((i) => <div key={i} className={`${panel} h-48 animate-pulse`} />)}</div>
      </div>
      <div className="space-y-5">{[0, 1, 2].map((i) => <div key={i} className={`${panel} h-36 animate-pulse`} />)}</div>
    </div>
  )
}

function Home({ data, mapCourse, onPickMap }: { data: Dashboard; mapCourse: Course; onPickMap: (pathId: string) => void }) {
  const totalDone = data.courses.reduce((n, c) => n + c.completed, 0)
  const earned = data.certificates.filter((c) => c.earnedAt).length
  const fresh = totalDone === 0 && !data.resume

  return (
    <>
      {/* Greeting and the numbers that matter */}
      <header className="mb-6">
        <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">My Exodology</p>
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
          {fresh ? 'Welcome' : 'Welcome back'}{data.firstName ? `, ${data.firstName}` : ''}
        </h1>
        <div className="mt-4 flex flex-wrap gap-2">
          {[
            { icon: Flame, label: `${data.streak.currentStreak} day streak`, ink: 'exo-ink-gold' },
            { icon: CheckCircle2, label: `${totalDone} ${totalDone === 1 ? 'lesson' : 'lessons'} done`, ink: 'exo-ink-teal' },
            { icon: CalendarDays, label: `${data.streak.totalLearningDays} study ${data.streak.totalLearningDays === 1 ? 'day' : 'days'}`, ink: 'exo-ink-violet' },
            { icon: Award, label: `${earned} of 3 certificates`, ink: 'exo-ink-rose' },
          ].map(({ icon: Icon, label, ink }) => (
            <span key={label} className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)]/80 px-3 py-1.5 text-xs font-medium text-[var(--foreground)]">
              <Icon className={`h-3.5 w-3.5 ${ink}`} /> {label}
            </span>
          ))}
        </div>
      </header>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
        {/* Main column */}
        <div className="min-w-0 space-y-5">
          <Resume data={data} />
          {/* On phones, what is due comes right after where to pick up */}
          <div className="lg:hidden"><WorkToDo data={data} /></div>
          <MyCourses data={data} />
          <CourseMap course={mapCourse} courses={data.courses} onPick={onPickMap} />
        </div>

        {/* Widgets */}
        <aside className="min-w-0 space-y-5">
          <div className="hidden lg:block"><WorkToDo data={data} /></div>
          <Calendar data={data} />
          <Certificates data={data} />
          <Notes data={data} />
          <Widget icon={Sparkles} title="What's new">
            <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
              <strong className="font-semibold text-[var(--foreground)]">Every module now has a workspace.</strong> Open a module for its notebook, a discussion with the others taking it, and practice games on its key terms.
            </p>
          </Widget>
          <nav aria-label="More for learners" className={`${panel} grid grid-cols-2 divide-x divide-y divide-[var(--border)] overflow-hidden`}>
            {[
              { href: '/exodology/reviews', icon: RotateCcw, label: 'Reviews' },
              { href: '/exodology/glossary', icon: Layers, label: 'Glossary' },
              { href: '/exodology/community/discussions', icon: MessagesSquare, label: 'Forum' },
              { href: '/exodology/start', icon: HelpCircle, label: 'Path quiz' },
            ].map(({ href, icon: Icon, label }) => (
              <Link key={href} href={href} className="no-min-size flex items-center gap-2 px-4 py-3 text-sm font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--muted)]/60">
                <Icon className="h-4 w-4 text-[var(--muted-foreground)]" /> {label}
              </Link>
            ))}
          </nav>
        </aside>
      </div>
    </>
  )
}

/* Where to pick up, with the module's tools one tap away */
function Resume({ data }: { data: Dashboard }) {
  const r = data.resume ?? (data.courses[0].next ? { ...data.courses[0].next, status: 'START', at: '' } : null)
  if (!r) return null
  const course = data.courses.find((c) => c.pathId === r.pathId)!
  const look = COURSE_LOOK[r.pathId] ?? COURSE_LOOK.foundations
  const mod = course.modules.find((m) => m.id === r.moduleId)
  const label = r.status === 'IN_PROGRESS' ? 'Pick up where you left off' : r.status === 'NEXT' ? 'Up next' : 'Start here'
  return (
    <section className={`relative overflow-hidden ${panel}`}>
      <div className={`h-1 bg-gradient-to-r ${look.band}`} aria-hidden="true" />
      <div className="p-5 sm:p-6">
        <p className="mb-2 flex flex-wrap items-center gap-x-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
          <span className={look.ink}>{course.code}</span>
          <span aria-hidden="true">·</span>
          <span>{label}</span>
        </p>
        <h2 className="text-xl font-semibold leading-snug text-[var(--foreground)] sm:text-2xl">{r.title}</h2>
        {mod && (
          <p className="mt-1 text-sm text-[var(--muted-foreground)]">
            Week {mod.week} · {mod.title} · {mod.lessonsDone} of {mod.lessons} lessons done
          </p>
        )}
        <div className="mt-4"><Bar value={pct(course.completed, course.lessons)} className={look.bar} /></div>
        <p className="mt-1.5 text-xs text-[var(--muted-foreground)]">{course.title}: {pct(course.completed, course.lessons)}% done</p>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link href={lessonHref(r.pathId, r.lessonId)} className={`${btnPrimary} sm:w-auto`}>
            <Play className="h-4 w-4" /> {r.status === 'IN_PROGRESS' ? 'Continue' : 'Start the lesson'}
          </Link>
          {/* The module's tools, like a course's own nav bar */}
          <div className="grid grid-cols-4 gap-1 rounded-xl border border-[var(--border)] bg-[var(--muted)]/40 p-1 sm:ml-auto">
            {[
              { href: moduleHref(r.pathId, r.moduleId, 'notebook'), icon: NotebookPen, label: 'Notebook' },
              { href: moduleHref(r.pathId, r.moduleId, 'discussion'), icon: MessagesSquare, label: 'Discuss' },
              { href: moduleHref(r.pathId, r.moduleId, 'practice'), icon: Sparkles, label: 'Practice' },
              mod?.hasCheck
                ? { href: checkHref(r.pathId, r.moduleId), icon: ClipboardCheck, label: 'Check' }
                : { href: moduleHref(r.pathId, r.moduleId), icon: BookOpen, label: 'Module' },
            ].map(({ href, icon: Icon, label: l }) => (
              <Link key={l} href={href} className="no-min-size flex flex-col items-center gap-1 rounded-lg px-2 py-2 text-[11px] font-medium text-[var(--muted-foreground)] transition-colors hover:bg-[var(--card)] hover:text-[var(--foreground)]">
                <Icon className="h-4 w-4" /> {l}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* Course tiles */
function MyCourses({ data }: { data: Dashboard }) {
  return (
    <section aria-labelledby="my-courses">
      <div className="mb-3 flex items-end justify-between">
        <h2 id="my-courses" className="text-lg font-semibold text-[var(--foreground)]">My courses</h2>
        <Link href="/exodology#classroom" className="no-min-size text-xs font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)]">All courses</Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {data.courses.map((c) => {
          const look = COURSE_LOOK[c.pathId] ?? COURSE_LOOK.foundations
          const Icon = look.icon
          const p = pct(c.completed, c.lessons)
          const state = c.completed >= c.lessons && c.lessons > 0 ? 'Complete' : c.started ? 'In progress' : 'Not started'
          return (
            <Link key={c.pathId} href={`/exodology/paths/${c.pathId}`} className={`group no-min-size block overflow-hidden ${panel} transition-shadow hover:shadow-lg`}>
              {/* The tile's banner: the course colour over a golden spiral */}
              <div className={`relative h-20 bg-gradient-to-br ${look.band}`}>
                <svg className="absolute inset-0 h-full w-full opacity-40" viewBox="0 0 160 80" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
                  <g fill="none" stroke="white" strokeWidth="0.8">
                    <rect x="31" y="0" width="129" height="80" />
                    <path d="M111 0V80M111 49H160M141 49V80M141 68H111M111 68" />
                    <path d="M31 80A80 80 0 0 1 111 0A49 49 0 0 1 160 49A31 31 0 0 1 129 80" />
                  </g>
                </svg>
                <span className="absolute left-4 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/25 px-2.5 py-1 text-[11px] font-semibold tracking-[0.12em] text-white">
                  <Icon className="h-3.5 w-3.5" /> {c.code}
                </span>
                <span className="absolute right-3 top-3 rounded-full bg-white/80 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-neutral-800">{state}</span>
              </div>
              <div className="p-4">
                <h3 className="text-[15px] font-semibold text-[var(--foreground)] group-hover:underline">{c.title}</h3>
                <p className="mb-3 text-xs text-[var(--muted-foreground)]">{c.level} · {c.modules.length} modules</p>
                <Bar value={p} className={look.bar} />
                <p className="mt-1.5 flex justify-between text-xs text-[var(--muted-foreground)]">
                  <span>{c.completed} of {c.lessons} lessons</span>
                  <span className="font-medium text-[var(--foreground)]">{p}%</span>
                </p>
                {c.next && (
                  <p className="mt-3 truncate border-t border-[var(--border)] pt-3 text-xs text-[var(--muted-foreground)]">
                    Next: <span className="text-[var(--foreground)]">{c.next.title}</span>
                  </p>
                )}
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}

/* The course's modules, like the Content list of a campus course */
function CourseMap({ course, courses, onPick }: { course: Course; courses: Course[]; onPick: (pathId: string) => void }) {
  const look = COURSE_LOOK[course.pathId] ?? COURSE_LOOK.foundations
  return (
    <section className={`${panel} overflow-hidden`} aria-labelledby="course-map">
      <div className="flex flex-wrap items-center gap-3 border-b border-[var(--border)] px-4 py-3 sm:px-5">
        <ListChecks className="h-4 w-4 text-[var(--muted-foreground)]" />
        <h2 id="course-map" className="text-sm font-semibold text-[var(--foreground)]">Course content</h2>
        <div className="ml-auto flex gap-1 rounded-lg bg-[var(--muted)]/50 p-0.5" role="tablist" aria-label="Pick a course">
          {courses.map((c) => (
            <button
              key={c.pathId}
              type="button"
              role="tab"
              aria-selected={c.pathId === course.pathId}
              onClick={() => onPick(c.pathId)}
              className={`no-min-size rounded-md px-2 py-1 text-[11px] font-semibold tabular-nums transition-colors ${c.pathId === course.pathId ? 'bg-[var(--card)] text-[var(--foreground)] shadow-sm' : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'}`}
            >
              {c.code.replace('EXO ', '')}
            </button>
          ))}
        </div>
      </div>
      <ol className="divide-y divide-[var(--border)]">
        {course.modules.map((m) => {
          const doneAll = m.lessons > 0 && m.lessonsDone === m.lessons && (!m.hasCheck || m.checkPassed)
          const current = course.currentModule?.id === m.id
          return (
            <li key={m.id}>
              <Link href={moduleHref(course.pathId, m.id)} className={`no-min-size flex items-center gap-3 px-4 py-3 transition-colors hover:bg-[var(--muted)]/50 sm:px-5 ${current ? 'bg-[var(--muted)]/40' : ''}`}>
                {doneAll
                  ? <CheckCircle2 className="h-4 w-4 flex-none exo-ink-teal" aria-label="Done" />
                  : current
                    ? <Play className={`h-4 w-4 flex-none ${look.ink}`} aria-label="You are here" />
                    : <Circle className="h-4 w-4 flex-none text-[var(--muted-foreground)]/60" aria-hidden="true" />}
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-[var(--foreground)]">{m.title}</span>
                  <span className="block text-xs text-[var(--muted-foreground)]">
                    Week {m.week} · {m.lessons > 0 ? `${m.lessonsDone} of ${m.lessons} lessons` : 'Project work'}
                    {m.hasCheck && (m.checkPassed ? ' · Check passed' : ' · Module check')}
                  </span>
                </span>
                <ChevronRight className="h-4 w-4 flex-none text-[var(--muted-foreground)]" />
              </Link>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

/* Work to do */
function WorkToDo({ data }: { data: Dashboard }) {
  const KIND: Record<Todo['kind'], { icon: LucideIcon; label: string }> = {
    review: { icon: RotateCcw, label: 'Review due' },
    check: { icon: ClipboardCheck, label: 'Ready for the check' },
    lesson: { icon: BookOpen, label: 'Half done' },
  }
  return (
    <Widget icon={ListChecks} title="Work to do">
      {data.todo.length === 0 ? (
        <p className="text-sm text-[var(--muted-foreground)]">You are all caught up. Your next lesson is waiting above.</p>
      ) : (
        <ul className="-mx-2 space-y-0.5">
          {data.todo.map((t) => {
            const { icon: Icon, label } = KIND[t.kind]
            const href = t.kind === 'review' ? '/exodology/reviews' : t.kind === 'check' ? checkHref(t.pathId, t.id) : lessonHref(t.pathId, t.id)
            return (
              <li key={`${t.kind}-${t.pathId}-${t.id}`}>
                <Link href={href} className="no-min-size flex items-start gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-[var(--muted)]/50">
                  <Icon className={`mt-0.5 h-4 w-4 flex-none ${(COURSE_LOOK[t.pathId] ?? COURSE_LOOK.foundations).ink}`} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium leading-snug text-[var(--foreground)]">{t.title}</span>
                    <span className="block text-xs text-[var(--muted-foreground)]">{t.code} · {label}</span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </Widget>
  )
}

/* Calendar: the last four weeks of study, and the reviews coming up */
function Calendar({ data }: { data: Dashboard }) {
  const days = useMemo(() => {
    const studied = new Set(data.activity.map((iso) => dayKey(new Date(iso))))
    const today = new Date()
    // Four weeks ending this Saturday, starting on a Sunday
    const end = new Date(today.getFullYear(), today.getMonth(), today.getDate() + (6 - today.getDay()))
    return Array.from({ length: 28 }, (_, i) => {
      const d = new Date(end.getFullYear(), end.getMonth(), end.getDate() - 27 + i)
      return { d, studied: studied.has(dayKey(d)), today: dayKey(d) === dayKey(today), future: d > today }
    })
  }, [data.activity])
  return (
    <Widget icon={CalendarDays} title="Calendar">
      <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-semibold uppercase text-[var(--muted-foreground)]">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((l, i) => <span key={i}>{l}</span>)}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-1" role="img" aria-label={`${days.filter((x) => x.studied).length} study days in the last four weeks`}>
        {days.map(({ d, studied, today, future }) => (
          <span
            key={d.toISOString()}
            className={`flex aspect-square items-center justify-center rounded-md text-[11px] tabular-nums ${
              studied ? 'bg-teal-500/80 font-semibold text-white' : future ? 'text-[var(--muted-foreground)]/50' : 'bg-[var(--muted)]/60 text-[var(--muted-foreground)]'
            } ${today ? 'ring-2 ring-[var(--foreground)]/60' : ''}`}
          >
            {d.getDate()}
          </span>
        ))}
      </div>
      <p className="mt-2 flex items-center gap-1.5 text-[11px] text-[var(--muted-foreground)]">
        <span className="h-2.5 w-2.5 rounded-sm bg-teal-500/80" aria-hidden="true" /> A day you studied
      </p>
      <div className="mt-4 border-t border-[var(--border)] pt-3">
        <p className="mb-2 text-xs font-semibold text-[var(--foreground)]">Coming up</p>
        {data.upcoming.length === 0 ? (
          <p className="text-xs text-[var(--muted-foreground)]">Nothing scheduled this week. Lessons you finish come back for a quick review later.</p>
        ) : (
          <ul className="space-y-1.5">
            {data.upcoming.slice(0, 4).map((u) => (
              <li key={`${u.pathId}-${u.lessonId}`} className="flex items-baseline gap-2 text-xs">
                <span className="w-20 flex-none text-[var(--muted-foreground)]">{shortDate(u.due)}</span>
                <span className="min-w-0 truncate text-[var(--foreground)]">Review: {u.title}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Widget>
  )
}

/* Certificates */
function Certificates({ data }: { data: Dashboard }) {
  return (
    <Widget icon={Award} title="Certificates" action={<Link href="/exodology/certifications" className="no-min-size text-xs font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)]">All</Link>}>
      <ul className="space-y-3">
        {data.certificates.map((c) => {
          const look = COURSE_LOOK[c.pathId] ?? COURSE_LOOK.foundations
          return (
            <li key={c.pathId}>
              <div className="mb-1 flex items-baseline justify-between gap-2">
                <span className="min-w-0 truncate text-sm font-medium text-[var(--foreground)]">{c.name}</span>
                {c.earnedAt ? (
                  <Link href="/exodology/certifications" className="no-min-size flex-none text-xs font-semibold exo-ink-teal">Earned</Link>
                ) : c.ready ? (
                  <Link href="/exodology/certifications" className="no-min-size flex-none text-xs font-semibold exo-ink-gold">Claim it</Link>
                ) : (
                  <span className="flex-none text-xs tabular-nums text-[var(--muted-foreground)]">{c.completed}/{c.required}</span>
                )}
              </div>
              <Bar value={c.earnedAt ? 100 : pct(c.completed, c.required)} className={look.bar} />
              <p className="mt-1 text-[11px] text-[var(--muted-foreground)]">{c.code}: every lesson and module check</p>
            </li>
          )
        })}
      </ul>
    </Widget>
  )
}

/* Notebook: the newest notes, from the module notebooks and the lessons */
function Notes({ data }: { data: Dashboard }) {
  return (
    <Widget icon={NotebookPen} title="My notebook">
      {data.notes.length === 0 ? (
        <p className="text-sm text-[var(--muted-foreground)]">Notes you write in a module&apos;s notebook or a lesson show up here.</p>
      ) : (
        <ul className="-mx-2 space-y-0.5">
          {data.notes.map((n) => (
            <li key={`${n.kind}-${n.pathId}-${n.lessonId ?? n.moduleId}`}>
              <Link
                href={n.kind === 'module' ? moduleHref(n.pathId, n.moduleId, 'notebook') : lessonHref(n.pathId, n.lessonId!)}
                className="no-min-size block rounded-lg px-2 py-2 transition-colors hover:bg-[var(--muted)]/50"
              >
                <span className="block truncate text-sm font-medium text-[var(--foreground)]">{n.title}</span>
                <span className="line-clamp-2 text-xs text-[var(--muted-foreground)]">{n.excerpt}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-3 border-t border-[var(--border)] pt-3 text-xs text-[var(--muted-foreground)]">
        <ArrowRight className="mr-1 inline h-3 w-3" />Open any module for its notebook and discussion.
      </p>
    </Widget>
  )
}
