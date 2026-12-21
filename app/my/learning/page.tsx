'use client'

/**
 * My Learning: one home for everything a member studies on Projxodus, laid out like a campus
 * learning system (a nav bar across the top, course tiles, work to do, a calendar and
 * announcements down the side). It covers the Exodology courses, the library books (each a
 * Digital Scroll), Architecture practice, Structural Engineering and the articles being read.
 *
 * Phones get one column in the order a learner needs it: where to pick up, what is due, the
 * courses, then the rest. Wide screens put the widgets in a column on the right.
 * Everything comes from /api/learn/hub, the learner's own records only.
 */

import { useEffect, useMemo, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import {
  ArrowRight, Award, BookOpen, CalendarDays, CheckCircle2, ChevronRight, Circle, ClipboardCheck,
  Compass, Droplet, Flame, GraduationCap, HardHat, Home, Landmark, Layers, LayoutDashboard, Leaf,
  ListChecks, Map, Megaphone, MessagesSquare, Newspaper, NotebookPen, Play, Recycle, RotateCcw,
  Sparkles, Sprout, Target, Wheat, Zap, type LucideIcon,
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
type ExoTodo = { kind: 'review' | 'check' | 'lesson'; pathId: string; code: string | null; id: string; title: string; moduleTitle: string | null; due?: string }
type Exodology = {
  resume: (LessonRef & { status: string; at: string }) | null
  courses: Course[]
  todo: ExoTodo[]
  upcoming: (LessonRef & { due: string })[]
  activity: string[]
  notes: { kind: 'module' | 'lesson'; pathId: string; moduleId: string; lessonId: string | null; title: string; excerpt: string; updatedAt: string }[]
  certificates: { pathId: string; code: string; name: string; completed: number; required: number; ready: boolean; earnedAt: string | null }[]
  streak: { currentStreak: number; longestStreak: number; totalLearningDays: number }
}
type Book = {
  id: string; title: string; modules: number; completed: number; started: boolean; lastAt: string | null
  next: { key: string; number: number; title: string } | null
  outline: { number: number; key: string; title: string; passed: boolean; current: boolean }[]
}
type Library = {
  books: Book[]
  todo: { bookId: string; book: string; key: string; title: string; retry: boolean; bestScore: number | null }[]
  notes: { bookId: string; book: string; title: string; excerpt: string; updatedAt: string }[]
  activity: string[]
}
type Architecture = {
  started: boolean; xp: number; games: number; accuracy: number | null; elements: number
  lastPlayedAt: string | null; activity: string[]; structural: { sets: number; elements: number }
}
type Articles = { reading: { slug: string; title: string; scrollProgress: number; updatedAt: string }[]; finished: number; activity: string[] }
type Announcement = { id: string; date: string; title: string; body: string; href?: string; linkLabel?: string }
type Hub = {
  firstName: string | null
  exodology: Exodology
  library: Library
  architecture: Architecture
  articles: Articles
  announcements: Announcement[]
}

/* ------------------------------------------------------------------ */
/* Look                                                                 */
/* ------------------------------------------------------------------ */

type Look = { icon: LucideIcon; ink: string; band: string; bar: string; art: 'spiral' | 'pages' | 'arches' | 'truss' }

const EXO_LOOK: Record<string, Look> = {
  foundations: { icon: Compass, ink: 'exo-ink-gold', band: 'from-amber-400/70 via-orange-500/60 to-rose-500/50', bar: 'bg-amber-500', art: 'spiral' },
  applied: { icon: Map, ink: 'exo-ink-teal', band: 'from-teal-400/70 via-cyan-500/60 to-sky-500/50', bar: 'bg-teal-500', art: 'spiral' },
  strategic: { icon: Target, ink: 'exo-ink-violet', band: 'from-violet-400/70 via-purple-500/60 to-indigo-500/50', bar: 'bg-violet-500', art: 'spiral' },
  mastery: { icon: GraduationCap, ink: 'exo-ink-blue', band: 'from-sky-400/70 via-blue-500/60 to-indigo-600/50', bar: 'bg-blue-500', art: 'spiral' },
}
const BOOK_LOOK: Record<string, Look> = {
  'renewable-energy': { icon: Zap, ink: 'text-amber-500', band: 'from-yellow-300/70 via-amber-500/60 to-lime-500/50', bar: 'bg-amber-500', art: 'pages' },
  'water-systems': { icon: Droplet, ink: 'text-sky-500', band: 'from-sky-300/70 via-cyan-500/60 to-blue-600/50', bar: 'bg-sky-500', art: 'pages' },
  'regenerative-agriculture': { icon: Sprout, ink: 'text-lime-600', band: 'from-lime-300/70 via-green-500/60 to-emerald-600/50', bar: 'bg-lime-600', art: 'pages' },
  'zero-waste': { icon: Recycle, ink: 'text-emerald-500', band: 'from-emerald-300/70 via-teal-500/60 to-green-600/50', bar: 'bg-emerald-500', art: 'pages' },
  'green-building': { icon: Home, ink: 'text-green-600', band: 'from-green-300/70 via-emerald-500/60 to-teal-600/50', bar: 'bg-green-600', art: 'pages' },
  'food-sovereignty': { icon: Wheat, ink: 'text-orange-500', band: 'from-orange-300/70 via-amber-500/60 to-lime-600/50', bar: 'bg-orange-500', art: 'pages' },
}
const ARCH_LOOK: Look = { icon: Landmark, ink: 'text-amber-600', band: 'from-stone-300/70 via-amber-600/50 to-orange-500/50', bar: 'bg-amber-600', art: 'arches' }
const STRUCT_LOOK: Look = { icon: HardHat, ink: 'text-indigo-500', band: 'from-slate-300/70 via-blue-500/50 to-indigo-600/60', bar: 'bg-indigo-500', art: 'truss' }

const exoLook = (pathId: string) => EXO_LOOK[pathId] ?? EXO_LOOK.foundations
const bookLook = (id: string) => BOOK_LOOK[id] ?? BOOK_LOOK['green-building']

const panel = 'rounded-2xl border border-[var(--border)] bg-[var(--card)]/85'
const btnPrimary = 'inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[var(--foreground)] px-4 text-sm font-semibold text-[var(--background)] transition-opacity hover:opacity-90'
const btnQuiet = 'inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--card)]/60 px-4 text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--muted)]'
const linkQuiet = 'no-min-size text-xs font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
const hideScrollbar = '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden'

const lessonHref = (pathId: string, lessonId: string) => `/exodology/paths/${pathId}/lessons/${lessonId}`
const moduleHref = (pathId: string, moduleId: string, tab?: 'notebook' | 'discussion' | 'practice') =>
  `/exodology/paths/${pathId}?module=${moduleId}${tab ? `&tab=${tab}` : ''}#module-${moduleId}`
const checkHref = (pathId: string, moduleId: string) => `/exodology/paths/${pathId}/assessments/${moduleId}`
const bookHref = (id: string) => `/learn/topics/${id}`

const pct = (a: number, b: number) => (b > 0 ? Math.round((a / b) * 100) : 0)
const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`
const shortDate = (iso: string) => new Date(iso).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })
const monthDay = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`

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

/** Line art on each tile's banner: a golden spiral for Exodology, a book's pages, arches, a truss */
function BannerArt({ art }: { art: Look['art'] }) {
  return (
    <svg className="absolute inset-0 h-full w-full opacity-40" viewBox="0 0 160 80" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
      <g fill="none" stroke="white" strokeWidth="0.8">
        {art === 'spiral' && (
          <>
            <rect x="31" y="0" width="129" height="80" />
            <path d="M111 0V80M111 49H160M141 49V80M141 68H111M111 68" />
            <path d="M31 80A80 80 0 0 1 111 0A49 49 0 0 1 160 49A31 31 0 0 1 129 80" />
          </>
        )}
        {art === 'pages' && (
          <>
            <path d="M84 14C100 8 116 8 132 14V74C116 68 100 68 84 74Z" />
            <path d="M84 14C68 8 52 8 36 14V74C52 68 68 68 84 74" />
            <path d="M92 26H124M92 34H124M92 42H124M92 50H116M44 26H76M44 34H76M44 42H76M44 50H68" />
            <path d="M118 8V30L123 25L128 30V10" />
          </>
        )}
        {art === 'arches' && (
          <>
            <path d="M40 80V40A16 16 0 0 1 72 40V80M72 80V40A16 16 0 0 1 104 40V80M104 80V40A16 16 0 0 1 136 40V80" />
            <path d="M34 24H142M38 18H138" />
          </>
        )}
        {art === 'truss' && (
          <>
            <path d="M30 64H150M30 64L60 30L90 64L120 30L150 64M60 30H120" />
            <path d="M60 30L60 64M90 64V30M120 30V64" />
          </>
        )}
      </g>
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* The nav bar across every learning area                               */
/* ------------------------------------------------------------------ */

const AREAS: { href: string; label: string; icon: LucideIcon }[] = [
  { href: '/my/learning', label: 'My Learning', icon: LayoutDashboard },
  { href: '/exodology', label: 'Exodology', icon: GraduationCap },
  { href: '/learn', label: 'Library', icon: Leaf },
  { href: '/architecture', label: 'Architecture', icon: Landmark },
  { href: '/architecture/structural', label: 'Structural', icon: HardHat },
  { href: '/articles', label: 'Articles', icon: Newspaper },
]

function LearningNav() {
  return (
    <nav aria-label="Learning" className={`${panel} mb-6 flex gap-1 overflow-x-auto p-1 ${hideScrollbar}`}>
      {AREAS.map(({ href, label, icon: Icon }, i) => (
        <Link
          key={href}
          href={href}
          aria-current={i === 0 ? 'page' : undefined}
          className={`no-min-size flex flex-none items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
            i === 0 ? 'bg-[var(--foreground)] text-[var(--background)]' : 'text-[var(--muted-foreground)] hover:bg-[var(--muted)]/60 hover:text-[var(--foreground)]'
          }`}
        >
          <Icon className="h-4 w-4" /> {label}
        </Link>
      ))}
    </nav>
  )
}

/* ------------------------------------------------------------------ */
/* Page                                                                 */
/* ------------------------------------------------------------------ */

export default function MyLearning() {
  const { status } = useSession()
  const [data, setData] = useState<Hub | null>(null)
  const [failed, setFailed] = useState(false)
  const [demo, setDemo] = useState(false)

  useEffect(() => {
    // ?demo=1 works on preview deployments only (the server refuses it elsewhere)
    const wantsDemo = new URLSearchParams(window.location.search).get('demo') === '1' || isExodologyDemo()
    if (!wantsDemo && status !== 'authenticated') return
    setDemo(wantsDemo)
    let live = true
    fetch(wantsDemo ? '/api/learn/hub?demo=1' : '/api/learn/hub', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d: Hub & { demo?: boolean }) => {
        if (d.demo) enterExodologyDemo() // carry the preview on to the course and lesson pages
        if (live) setData(d)
      })
      .catch(() => { if (live) setFailed(true) })
    return () => { live = false }
  }, [status])

  return (
    <div className="exo-classroom min-h-screen">
      <ExodologyBackdrop />
      <div className="relative" style={{ background: 'linear-gradient(180deg, transparent 0, color-mix(in srgb, var(--background) 82%, transparent) 16rem)' }}>
        <div className="container mx-auto max-w-6xl px-4 pb-20 pt-6 sm:px-6 sm:pt-10 lg:px-8">
          <LearningNav />
          {demo && (
            <p className="mb-5 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-xs text-[var(--foreground)]">
              Preview with made up progress. Signed in, this page shows your own.
            </p>
          )}
          {!data && !failed && <Loading />}
          {failed && (
            <div className={`${panel} p-6 text-center`}>
              <p className="mb-4 text-sm text-[var(--muted-foreground)]">Your learning page did not load. Your progress is safe.</p>
              <button type="button" onClick={() => window.location.reload()} className={btnQuiet}><RotateCcw className="h-4 w-4" /> Try again</button>
            </div>
          )}
          {data && <HubHome data={data} />}
        </div>
      </div>
    </div>
  )
}

function Loading() {
  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]" aria-busy="true" aria-label="Loading your learning">
      <div className="space-y-5">
        <div className={`${panel} h-40 animate-pulse`} />
        <div className="grid grid-cols-2 gap-4 xl:grid-cols-3">{[0, 1, 2, 3, 4, 5].map((i) => <div key={i} className={`${panel} h-40 animate-pulse`} />)}</div>
      </div>
      <div className="space-y-5">{[0, 1, 2].map((i) => <div key={i} className={`${panel} h-36 animate-pulse`} />)}</div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Everything merged across the areas                                   */
/* ------------------------------------------------------------------ */

type Pickup = { key: string; area: string; look: Look; title: string; detail: string; href: string; at: number; progress: number | null; cta: string }
type Todo = { key: string; icon: LucideIcon; ink: string; title: string; detail: string; href: string }
type Upcoming = { key: string; due: string; label: string }
type Note = { key: string; title: string; where: string; excerpt: string; href: string; at: number }

function useMerged(data: Hub) {
  return useMemo(() => {
    const { exodology: exo, library, architecture: arch, articles } = data

    // Where to pick up, newest first, across every area
    const pickups: Pickup[] = []
    if (exo.resume) {
      const course = exo.courses.find((c) => c.pathId === exo.resume!.pathId)
      pickups.push({
        key: 'exo', area: exo.resume.code ?? 'Exodology', look: exoLook(exo.resume.pathId), title: exo.resume.title ?? '',
        detail: exo.resume.moduleTitle ?? '', href: lessonHref(exo.resume.pathId, exo.resume.lessonId), at: Date.parse(exo.resume.at),
        progress: course ? pct(course.completed, course.lessons) : null, cta: exo.resume.status === 'IN_PROGRESS' ? 'Continue' : 'Start the lesson',
      })
    }
    for (const b of library.books.filter((x) => x.started && x.next && x.lastAt)) {
      pickups.push({
        key: `book-${b.id}`, area: 'Library', look: bookLook(b.id), title: b.next!.title, detail: `${b.title}, module ${b.next!.number}`,
        href: bookHref(b.id), at: Date.parse(b.lastAt!), progress: pct(b.completed, b.modules), cta: 'Open the book',
      })
    }
    if (arch.started && arch.lastPlayedAt) {
      pickups.push({
        key: 'arch', area: 'Architecture', look: ARCH_LOOK, title: 'Practice architecture elements',
        detail: `${plural(arch.games, 'game')} played${arch.accuracy != null ? `, ${arch.accuracy}% right` : ''}`,
        href: '/architecture/play', at: Date.parse(arch.lastPlayedAt), progress: null, cta: 'Play again',
      })
    }
    for (const a of articles.reading) {
      pickups.push({
        key: `article-${a.slug}`, area: 'Article', look: { ...STRUCT_LOOK, icon: Newspaper, band: 'from-zinc-300/70 via-slate-500/50 to-zinc-600/50', bar: 'bg-slate-500' },
        title: a.title, detail: `${a.scrollProgress}% read`, href: `/articles/${a.slug}`, at: Date.parse(a.updatedAt), progress: a.scrollProgress, cta: 'Keep reading',
      })
    }
    pickups.sort((x, y) => y.at - x.at)

    // Work to do: reviews due, checks and quizzes ready, lessons left half done
    const todo: Todo[] = []
    for (const t of exo.todo.filter((x) => x.kind !== 'lesson')) {
      todo.push({
        key: `exo-${t.kind}-${t.pathId}-${t.id}`, icon: t.kind === 'review' ? RotateCcw : ClipboardCheck, ink: exoLook(t.pathId).ink, title: t.title,
        detail: `${t.code ?? 'Exodology'} · ${t.kind === 'review' ? 'Review due' : 'Ready for the check'}`,
        href: t.kind === 'review' ? '/exodology/reviews' : checkHref(t.pathId, t.id),
      })
    }
    for (const q of library.todo) {
      todo.push({
        key: `lib-${q.bookId}-${q.key}`, icon: ClipboardCheck, ink: bookLook(q.bookId).ink, title: `${q.title} quiz`,
        detail: `${q.book} · ${q.retry ? `Try again${q.bestScore != null ? `, best ${q.bestScore}%` : ''}` : 'Quiz unlocked'}`, href: bookHref(q.bookId),
      })
    }
    for (const t of exo.todo.filter((x) => x.kind === 'lesson')) {
      todo.push({ key: `exo-lesson-${t.pathId}-${t.id}`, icon: BookOpen, ink: exoLook(t.pathId).ink, title: t.title, detail: `${t.code ?? 'Exodology'} · Half done`, href: lessonHref(t.pathId, t.id) })
    }

    // Coming up: the reviews already scheduled
    const upcoming: Upcoming[] = exo.upcoming.map((u) => ({ key: `exo-${u.pathId}-${u.lessonId}`, due: u.due, label: `Review: ${u.title}` }))

    // Study days from every area
    const activity = [...exo.activity, ...library.activity, ...arch.activity, ...articles.activity]
    const studied = new Set(activity.map((iso) => dayKey(new Date(iso))))
    const today = new Date()
    const back = (n: number) => dayKey(new Date(today.getFullYear(), today.getMonth(), today.getDate() - n))
    let streak = 0
    for (let n = studied.has(back(0)) ? 0 : 1; studied.has(back(n)); n++) streak++
    streak = Math.max(streak, exo.streak.currentStreak)
    let monthDays = 0
    for (let n = 0; n < 30; n++) if (studied.has(back(n))) monthDays++

    // Notes from the module notebooks, lessons and library books, newest first
    const notes: Note[] = [
      ...exo.notes.map((n) => ({
        key: `exo-${n.kind}-${n.pathId}-${n.lessonId ?? n.moduleId}`, title: n.title,
        where: exo.courses.find((c) => c.pathId === n.pathId)?.code ?? 'Exodology', excerpt: n.excerpt,
        href: n.kind === 'module' ? moduleHref(n.pathId, n.moduleId, 'notebook') : lessonHref(n.pathId, n.lessonId!), at: Date.parse(n.updatedAt),
      })),
      ...library.notes.map((n) => ({ key: `lib-${n.bookId}-${n.title}`, title: n.title, where: n.book, excerpt: n.excerpt, href: bookHref(n.bookId), at: Date.parse(n.updatedAt) })),
    ].sort((x, y) => y.at - x.at).slice(0, 4)

    const lessonsDone = exo.courses.reduce((n, c) => n + c.completed, 0) + library.books.reduce((n, b) => n + b.completed, 0)
    const certs = exo.certificates.filter((c) => c.earnedAt).length

    return { pickups, todo: todo.slice(0, 8), upcoming, studied, streak, monthDays, notes, lessonsDone, certs }
  }, [data])
}

function HubHome({ data }: { data: Hub }) {
  const m = useMerged(data)
  const fresh = m.lessonsDone === 0 && m.pickups.length === 0

  return (
    <>
      {/* Greeting and the numbers that matter */}
      <header className="mb-6">
        <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">My Learning</p>
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
          {fresh ? 'Welcome' : 'Welcome back'}{data.firstName ? `, ${data.firstName}` : ''}
        </h1>
        <div className="mt-4 flex flex-wrap gap-2">
          {[
            { icon: Flame, label: `${m.streak} day streak`, ink: 'exo-ink-gold' },
            { icon: CalendarDays, label: `${plural(m.monthDays, 'study day')} this month`, ink: 'exo-ink-violet' },
            { icon: CheckCircle2, label: `${m.lessonsDone} lessons and modules done`, ink: 'exo-ink-teal' },
            { icon: Award, label: `${m.certs} of 3 certificates`, ink: 'exo-ink-rose' },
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
          <Resume data={data} pickups={m.pickups} />
          {/* On phones, what is due comes right after where to pick up */}
          <div className="lg:hidden"><WorkToDo todo={m.todo} /></div>
          <MyCourses data={data} />
          <CourseContent data={data} />
        </div>

        {/* Widgets */}
        <aside className="min-w-0 space-y-5">
          <div className="hidden lg:block"><WorkToDo todo={m.todo} /></div>
          <Announcements items={data.announcements} />
          <Calendar studied={m.studied} upcoming={m.upcoming} />
          <Notes notes={m.notes} />
          <Certificates data={data} />
          <nav aria-label="More for learners" className={`${panel} grid grid-cols-2 divide-x divide-y divide-[var(--border)] overflow-hidden`}>
            {[
              { href: '/exodology/reviews', icon: RotateCcw, label: 'Reviews' },
              { href: '/exodology/glossary', icon: Layers, label: 'Glossary' },
              { href: '/exodology/community/discussions', icon: MessagesSquare, label: 'Forum' },
              { href: '/architecture/explore', icon: Landmark, label: 'Elements' },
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

/* Where to pick up: the newest thing in any area, with the others one tap away */
function Resume({ data, pickups }: { data: Hub; pickups: Pickup[] }) {
  const exo = data.exodology
  const first = exo.courses[0]
  // Nothing started yet: offer the first Exodology lesson and the library
  const main: Pickup | null = pickups[0] ?? (first?.next
    ? { key: 'start', area: first.code, look: exoLook(first.pathId), title: first.next.title ?? first.title, detail: first.next.moduleTitle ?? '', href: lessonHref(first.pathId, first.next.lessonId), at: 0, progress: null, cta: 'Start the lesson' }
    : null)
  if (!main) return null
  const others = pickups.filter((p) => p.key !== main.key).slice(0, 3)
  const isExo = main.key === 'exo' || main.key === 'start'
  const exoRef = main.key === 'exo' ? exo.resume : main.key === 'start' && first?.next ? first.next : null
  const course = exoRef ? exo.courses.find((c) => c.pathId === exoRef.pathId) : undefined
  const mod = course && exoRef ? course.modules.find((x) => x.id === exoRef.moduleId) : undefined
  const Icon = main.look.icon
  const label = main.key === 'start' ? 'Start here' : main.cta === 'Continue' || main.cta === 'Keep reading' ? 'Pick up where you left off' : 'Up next'

  return (
    <section className={`relative overflow-hidden ${panel}`}>
      <div className={`h-1 bg-gradient-to-r ${main.look.band}`} aria-hidden="true" />
      <div className="p-5 sm:p-6">
        <p className="mb-2 flex flex-wrap items-center gap-x-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
          <span className={`inline-flex items-center gap-1.5 ${main.look.ink}`}><Icon className="h-3.5 w-3.5" /> {main.area}</span>
          <span aria-hidden="true">·</span>
          <span>{label}</span>
        </p>
        <h2 className="text-xl font-semibold leading-snug text-[var(--foreground)] sm:text-2xl">{main.title}</h2>
        {(mod || main.detail) && (
          <p className="mt-1 text-sm text-[var(--muted-foreground)]">
            {mod ? `Week ${mod.week} · ${mod.title} · ${mod.lessonsDone} of ${mod.lessons} lessons done` : main.detail}
          </p>
        )}
        {main.progress != null && (
          <>
            <div className="mt-4"><Bar value={main.progress} className={main.look.bar} /></div>
            <p className="mt-1.5 text-xs text-[var(--muted-foreground)]">{course ? `${course.title}: ` : ''}{main.progress}% done</p>
          </>
        )}

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link href={main.href} className={`${btnPrimary} sm:w-auto`}><Play className="h-4 w-4" /> {main.cta}</Link>
          {/* An Exodology module's tools, like a course's own nav bar */}
          {isExo && exoRef && (
            <div className="grid grid-cols-4 gap-1 rounded-xl border border-[var(--border)] bg-[var(--muted)]/40 p-1 sm:ml-auto">
              {[
                { href: moduleHref(exoRef.pathId, exoRef.moduleId, 'notebook'), icon: NotebookPen, label: 'Notebook' },
                { href: moduleHref(exoRef.pathId, exoRef.moduleId, 'discussion'), icon: MessagesSquare, label: 'Discuss' },
                { href: moduleHref(exoRef.pathId, exoRef.moduleId, 'practice'), icon: Sparkles, label: 'Practice' },
                mod?.hasCheck
                  ? { href: checkHref(exoRef.pathId, exoRef.moduleId), icon: ClipboardCheck, label: 'Check' }
                  : { href: moduleHref(exoRef.pathId, exoRef.moduleId), icon: BookOpen, label: 'Module' },
              ].map(({ href, icon: I, label: l }) => (
                <Link key={l} href={href} className="no-min-size flex flex-col items-center gap-1 rounded-lg px-2 py-2 text-[11px] font-medium text-[var(--muted-foreground)] transition-colors hover:bg-[var(--card)] hover:text-[var(--foreground)]">
                  <I className="h-4 w-4" /> {l}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {others.length > 0 && (
        <div className="border-t border-[var(--border)] bg-[var(--muted)]/25 px-5 py-3 sm:px-6">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">Also in progress</p>
          <ul className="grid gap-1 sm:grid-cols-3 sm:gap-3">
            {others.map((p) => {
              const I = p.look.icon
              return (
                <li key={p.key} className="min-w-0">
                  <Link href={p.href} className="no-min-size group flex items-center gap-2.5 rounded-lg py-1.5">
                    <span className={`flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-gradient-to-br ${p.look.band}`}><I className="h-4 w-4 text-white" /></span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium text-[var(--foreground)] group-hover:underline">{p.title}</span>
                      <span className="block truncate text-[11px] text-[var(--muted-foreground)]">{p.area} · {p.detail}</span>
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </section>
  )
}

/* Course tiles for every area, with tabs like a campus system's course list */
type TileFilter = 'all' | 'exodology' | 'library' | 'architecture'
type Tile = { key: string; group: Exclude<TileFilter, 'all'>; href: string; look: Look; chip: string; title: string; meta: string; progress: number | null; foot: string; state: string; started: boolean; at: number }

function MyCourses({ data }: { data: Hub }) {
  const [filter, setFilter] = useState<TileFilter>('all')
  const tiles = useMemo(() => {
    const { exodology: exo, library, architecture: arch } = data
    const list: Tile[] = [
      ...exo.courses.map((c) => ({
        key: c.pathId, group: 'exodology' as const, href: `/exodology/paths/${c.pathId}`, look: exoLook(c.pathId), chip: c.code, title: c.title,
        meta: `${c.level} · ${plural(c.modules.length, 'module')}`, progress: pct(c.completed, c.lessons), foot: `${c.completed} of ${c.lessons} lessons`,
        state: c.completed >= c.lessons && c.lessons > 0 ? 'Complete' : c.started ? 'In progress' : 'Not started', started: c.started, at: c.lastAccessedAt ? Date.parse(c.lastAccessedAt) : 0,
      })),
      ...library.books.map((b) => ({
        key: b.id, group: 'library' as const, href: bookHref(b.id), look: bookLook(b.id), chip: 'Library', title: b.title,
        meta: `Digital Scroll · ${plural(b.modules, 'module')}`, progress: pct(b.completed, b.modules), foot: `${b.completed} of ${b.modules} modules`,
        state: b.completed >= b.modules ? 'Complete' : b.started ? 'In progress' : 'Not started', started: b.started, at: b.lastAt ? Date.parse(b.lastAt) : 0,
      })),
      {
        key: 'architecture', group: 'architecture', href: '/architecture', look: ARCH_LOOK, chip: 'Architecture', title: 'Architectural Elements',
        meta: `${arch.elements} elements · games and flashcards`, progress: null,
        foot: arch.started ? `${plural(arch.games, 'game')} · ${arch.xp} XP${arch.accuracy != null ? ` · ${arch.accuracy}% right` : ''}` : 'Play a first game to start',
        state: arch.started ? 'In progress' : 'Not started', started: arch.started, at: arch.lastPlayedAt ? Date.parse(arch.lastPlayedAt) : 0,
      },
      {
        key: 'structural', group: 'architecture', href: '/architecture/structural', look: STRUCT_LOOK, chip: 'Structural', title: 'Structural Engineering',
        meta: `${plural(arch.structural.sets, 'practice set')} · ${arch.structural.elements} elements`, progress: null,
        foot: 'Bracing, trusses, foundations and loads', state: 'Open', started: false, at: 0,
      },
    ]
    // The ones in progress first, newest first; the rest keep their order
    return [...list.filter((t) => t.started).sort((a, b) => b.at - a.at), ...list.filter((t) => !t.started)]
  }, [data])
  const shown = filter === 'all' ? tiles : tiles.filter((t) => t.group === filter)
  const TABS: { id: TileFilter; label: string }[] = [
    { id: 'all', label: 'All' }, { id: 'exodology', label: 'Exodology' }, { id: 'library', label: 'Library' }, { id: 'architecture', label: 'Architecture' },
  ]

  return (
    <section aria-labelledby="my-courses">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 id="my-courses" className="text-lg font-semibold text-[var(--foreground)]">My courses</h2>
        <div className={`flex max-w-full gap-1 overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--card)]/70 p-0.5 ${hideScrollbar}`} role="tablist" aria-label="Show courses from">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={filter === t.id}
              onClick={() => setFilter(t.id)}
              className={`no-min-size flex-none rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${filter === t.id ? 'bg-[var(--foreground)] text-[var(--background)]' : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3">
        {shown.map((t) => {
          const Icon = t.look.icon
          return (
            <Link key={t.key} href={t.href} className={`group no-min-size flex flex-col overflow-hidden ${panel} transition-shadow hover:shadow-lg`}>
              <div className={`relative h-16 flex-none bg-gradient-to-br sm:h-20 ${t.look.band}`}>
                <BannerArt art={t.look.art} />
                <span className="absolute left-2.5 top-2.5 inline-flex max-w-[70%] items-center gap-1.5 truncate rounded-full bg-black/25 px-2 py-0.5 text-[10px] font-semibold tracking-[0.1em] text-white sm:left-3 sm:top-3 sm:px-2.5 sm:py-1 sm:text-[11px]">
                  <Icon className="h-3.5 w-3.5 flex-none" /> {t.chip}
                </span>
                {t.state !== 'Not started' && t.state !== 'Open' && (
                  <span className="absolute bottom-2 right-2.5 rounded-full bg-white/85 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-neutral-800 sm:text-[10px]">{t.state}</span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-3 sm:p-4">
                <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-[var(--foreground)] group-hover:underline sm:text-[15px]">{t.title}</h3>
                <p className="mb-3 mt-0.5 line-clamp-1 text-[11px] text-[var(--muted-foreground)] sm:text-xs">{t.meta}</p>
                <div className="mt-auto">
                  {t.progress != null && <Bar value={t.progress} className={t.look.bar} />}
                  <p className="mt-1.5 flex justify-between gap-2 text-[11px] text-[var(--muted-foreground)] sm:text-xs">
                    <span className="min-w-0 truncate">{t.foot}</span>
                    {t.progress != null && <span className="flex-none font-medium text-[var(--foreground)]">{t.progress}%</span>}
                  </p>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}

/* The modules of whatever is in progress, like the Content list of a campus course */
function CourseContent({ data }: { data: Hub }) {
  const exo = data.exodology
  const options = useMemo(() => {
    const started = [
      ...exo.courses.filter((c) => c.started).map((c) => ({ id: c.pathId, label: c.code.replace('EXO ', 'EXO\u00a0'), at: c.lastAccessedAt ? Date.parse(c.lastAccessedAt) : 0 })),
      ...data.library.books.filter((b) => b.started).map((b) => ({ id: b.id, label: b.title, at: b.lastAt ? Date.parse(b.lastAt) : 0 })),
    ].sort((a, b) => b.at - a.at)
    return started.length ? started : [{ id: exo.courses[0]?.pathId ?? 'foundations', label: exo.courses[0]?.code ?? 'EXO 101', at: 0 }]
  }, [exo.courses, data.library.books])
  const [pick, setPick] = useState<string | null>(null)
  const current = options.find((o) => o.id === pick) ?? options[0]
  const course = exo.courses.find((c) => c.pathId === current.id)
  const book = data.library.books.find((b) => b.id === current.id)

  return (
    <section className={`${panel} overflow-hidden`} aria-labelledby="course-content">
      <div className="flex flex-wrap items-center gap-3 border-b border-[var(--border)] px-4 py-3 sm:px-5">
        <ListChecks className="h-4 w-4 text-[var(--muted-foreground)]" />
        <h2 id="course-content" className="text-sm font-semibold text-[var(--foreground)]">Course content</h2>
        {options.length > 1 && (
          <div className={`flex max-w-full gap-1 overflow-x-auto rounded-lg bg-[var(--muted)]/50 p-0.5 sm:ml-auto ${hideScrollbar}`} role="tablist" aria-label="Pick a course">
            {options.map((o) => (
              <button
                key={o.id}
                type="button"
                role="tab"
                aria-selected={o.id === current.id}
                onClick={() => setPick(o.id)}
                className={`no-min-size flex-none whitespace-nowrap rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${o.id === current.id ? 'bg-[var(--card)] text-[var(--foreground)] shadow-sm' : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'}`}
              >
                {o.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {course && (
        <ol className="divide-y divide-[var(--border)]">
          {course.modules.map((m) => {
            const doneAll = m.lessons > 0 && m.lessonsDone === m.lessons && (!m.hasCheck || m.checkPassed)
            const here = course.currentModule?.id === m.id
            return (
              <li key={m.id}>
                <Link href={moduleHref(course.pathId, m.id)} className={`no-min-size flex items-center gap-3 px-4 py-3 transition-colors hover:bg-[var(--muted)]/50 sm:px-5 ${here ? 'bg-[var(--muted)]/40' : ''}`}>
                  <StepIcon done={doneAll} here={here} ink={exoLook(course.pathId).ink} />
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
      )}

      {book && (
        <>
          <ol className="divide-y divide-[var(--border)]">
            {book.outline.map((m) => (
              <li key={m.key}>
                <Link href={bookHref(book.id)} className={`no-min-size flex items-center gap-3 px-4 py-3 transition-colors hover:bg-[var(--muted)]/50 sm:px-5 ${m.current ? 'bg-[var(--muted)]/40' : ''}`}>
                  <StepIcon done={m.passed} here={m.current} ink={bookLook(book.id).ink} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-[var(--foreground)]">{m.title}</span>
                    <span className="block text-xs text-[var(--muted-foreground)]">Module {m.number} · {m.passed ? 'Quiz passed' : 'Read, practice, then the quiz'}</span>
                  </span>
                  <ChevronRight className="h-4 w-4 flex-none text-[var(--muted-foreground)]" />
                </Link>
              </li>
            ))}
          </ol>
          <p className="border-t border-[var(--border)] px-4 py-3 text-xs text-[var(--muted-foreground)] sm:px-5">
            {book.completed} of {book.modules} modules passed. <Link href={bookHref(book.id)} className={linkQuiet}>Open {book.title}</Link>
          </p>
        </>
      )}
    </section>
  )
}

function StepIcon({ done, here, ink }: { done: boolean; here: boolean; ink: string }) {
  if (done) return <CheckCircle2 className="h-4 w-4 flex-none exo-ink-teal" aria-label="Done" />
  if (here) return <Play className={`h-4 w-4 flex-none ${ink}`} aria-label="You are here" />
  return <Circle className="h-4 w-4 flex-none text-[var(--muted-foreground)]/60" aria-hidden="true" />
}

/* Work to do, from every area */
function WorkToDo({ todo }: { todo: Todo[] }) {
  return (
    <Widget icon={ListChecks} title="Work to do">
      {todo.length === 0 ? (
        <p className="text-sm text-[var(--muted-foreground)]">You are all caught up. Your next step is waiting above.</p>
      ) : (
        <ul className="-mx-2 space-y-0.5">
          {todo.map((t) => {
            const Icon = t.icon
            return (
              <li key={t.key}>
                <Link href={t.href} className="no-min-size flex items-start gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-[var(--muted)]/50">
                  <Icon className={`mt-0.5 h-4 w-4 flex-none ${t.ink}`} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium leading-snug text-[var(--foreground)]">{t.title}</span>
                    <span className="block text-xs text-[var(--muted-foreground)]">{t.detail}</span>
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

/* Announcements */
function Announcements({ items }: { items: Announcement[] }) {
  if (!items.length) return null
  return (
    <Widget icon={Megaphone} title="Announcements">
      <ul className="space-y-3">
        {items.slice(0, 3).map((a, i) => (
          <li key={a.id} className={i > 0 ? 'border-t border-[var(--border)] pt-3' : ''}>
            <p className="text-[11px] text-[var(--muted-foreground)]">{monthDay(a.date)}</p>
            <p className="text-sm font-semibold leading-snug text-[var(--foreground)]">{a.title}</p>
            <p className="mt-0.5 text-xs leading-relaxed text-[var(--muted-foreground)]">{a.body}</p>
            {a.href && (
              <Link href={a.href} className={`${linkQuiet} mt-1 inline-flex items-center gap-1`}>{a.linkLabel ?? 'Open'} <ArrowRight className="h-3 w-3" /></Link>
            )}
          </li>
        ))}
      </ul>
    </Widget>
  )
}

/* Calendar: the last four weeks of study in any area, and the reviews coming up */
function Calendar({ studied, upcoming }: { studied: Set<string>; upcoming: Upcoming[] }) {
  const days = useMemo(() => {
    const today = new Date()
    const due = new Set(upcoming.map((u) => dayKey(new Date(u.due))))
    // Four weeks ending this Saturday, starting on a Sunday
    const end = new Date(today.getFullYear(), today.getMonth(), today.getDate() + (6 - today.getDay()))
    return Array.from({ length: 28 }, (_, i) => {
      const d = new Date(end.getFullYear(), end.getMonth(), end.getDate() - 27 + i)
      return { d, studied: studied.has(dayKey(d)), due: due.has(dayKey(d)), today: dayKey(d) === dayKey(today), future: d > today }
    })
  }, [studied, upcoming])
  return (
    <Widget icon={CalendarDays} title="Calendar">
      <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-semibold uppercase text-[var(--muted-foreground)]">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((l, i) => <span key={i}>{l}</span>)}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-1" role="img" aria-label={`${days.filter((x) => x.studied).length} study days in the last four weeks`}>
        {days.map(({ d, studied: s, due, today, future }) => (
          <span
            key={d.toISOString()}
            className={`relative flex aspect-square items-center justify-center rounded-md text-[11px] tabular-nums ${
              s ? 'bg-teal-500/80 font-semibold text-white' : future ? 'text-[var(--muted-foreground)]/50' : 'bg-[var(--muted)]/60 text-[var(--muted-foreground)]'
            } ${today ? 'ring-2 ring-[var(--foreground)]/60' : ''}`}
          >
            {d.getDate()}
            {due && <span className="absolute bottom-0.5 h-1 w-1 rounded-full bg-amber-500" aria-hidden="true" />}
          </span>
        ))}
      </div>
      <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[var(--muted-foreground)]">
        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-teal-500/80" aria-hidden="true" /> A day you studied</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-amber-500" aria-hidden="true" /> A review is due</span>
      </p>
      <div className="mt-4 border-t border-[var(--border)] pt-3">
        <p className="mb-2 text-xs font-semibold text-[var(--foreground)]">Coming up</p>
        {upcoming.length === 0 ? (
          <p className="text-xs text-[var(--muted-foreground)]">Nothing scheduled this week. Exodology lessons you finish come back for a quick review later.</p>
        ) : (
          <ul className="space-y-1.5">
            {upcoming.slice(0, 4).map((u) => (
              <li key={u.key} className="flex items-baseline gap-2 text-xs">
                <span className="w-20 flex-none text-[var(--muted-foreground)]">{shortDate(u.due)}</span>
                <span className="min-w-0 truncate text-[var(--foreground)]">{u.label}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Widget>
  )
}

/* Notebook: the newest notes from any course or book */
function Notes({ notes }: { notes: Note[] }) {
  return (
    <Widget icon={NotebookPen} title="My notebook">
      {notes.length === 0 ? (
        <p className="text-sm text-[var(--muted-foreground)]">Notes you write in an Exodology module or a library book show up here.</p>
      ) : (
        <ul className="-mx-2 space-y-0.5">
          {notes.map((n) => (
            <li key={n.key}>
              <Link href={n.href} className="no-min-size block rounded-lg px-2 py-2 transition-colors hover:bg-[var(--muted)]/50">
                <span className="block truncate text-sm font-medium text-[var(--foreground)]">{n.title}</span>
                <span className="block text-[11px] text-[var(--muted-foreground)]">{n.where}</span>
                <span className="line-clamp-2 text-xs text-[var(--muted-foreground)]">{n.excerpt}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Widget>
  )
}

/* Certificates and the library books finished */
function Certificates({ data }: { data: Hub }) {
  const booksDone = data.library.books.filter((b) => b.completed >= b.modules).length
  return (
    <Widget icon={Award} title="Certificates" action={<Link href="/exodology/certifications" className={linkQuiet}>All</Link>}>
      <ul className="space-y-3">
        {data.exodology.certificates.map((c) => (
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
            <Bar value={c.earnedAt ? 100 : pct(c.completed, c.required)} className={exoLook(c.pathId).bar} />
            <p className="mt-1 text-[11px] text-[var(--muted-foreground)]">{c.code}: every lesson and module check</p>
          </li>
        ))}
      </ul>
      <p className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-3 text-xs text-[var(--muted-foreground)]">
        <span className="inline-flex items-center gap-1.5"><Leaf className="h-3.5 w-3.5 text-emerald-500" /> Library books finished</span>
        <span className="font-medium tabular-nums text-[var(--foreground)]">{booksDone} of {data.library.books.length}</span>
      </p>
    </Widget>
  )
}
