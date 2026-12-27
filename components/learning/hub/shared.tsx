'use client'

/**
 * Pieces shared by My Learning (/my/learning) and each course's home inside it
 * (/my/learning/[courseId]): the data from /api/learn/hub, each area's look, the nav bar
 * across every learning area, the course switcher, and small building blocks.
 */

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import {
  Brain, NotebookPen, ChevronDown, Compass, Droplet, GraduationCap, Grid3x3, HardHat, Home, Landmark, LayoutDashboard,
  Leaf, Map, Newspaper, Recycle, RotateCcw, Sprout, Target, Wheat, Zap, type LucideIcon,
} from 'lucide-react'
import { enterExodologyDemo, isExodologyDemo } from '@/lib/exodology/demo'

/* ------------------------------------------------------------------ */
/* Data from /api/learn/hub                                             */
/* ------------------------------------------------------------------ */

export type LessonRef = { pathId: string; lessonId: string; title: string | null; moduleId: string; moduleTitle: string | null; code: string | null }
export type CourseModule = {
  id: string; week: number; title: string; lessons: number; lessonsDone: number; hasCheck: boolean; checkPassed: boolean
  lessonList: { id: string; title: string; done: boolean; opened: boolean }[]
}
export type Course = {
  pathId: string; code: string; title: string; level: string; pillar: string; prerequisite: string; credential: string
  outcomes: string[]; studyTime: string; lessons: number; completed: number; started: boolean
  lastAccessedAt: string | null; activity: string[]; next: LessonRef | null; currentModule: { id: string; title: string; week: number } | null
  modules: CourseModule[]
}
export type ExoTodo = { kind: 'review' | 'check' | 'lesson'; pathId: string; code: string | null; id: string; title: string; moduleTitle: string | null; due?: string }
export type Exodology = {
  resume: (LessonRef & { status: string; at: string }) | null
  courses: Course[]
  todo: ExoTodo[]
  upcoming: (LessonRef & { due: string })[]
  activity: string[]
  notes: { kind: 'module' | 'lesson'; pathId: string; moduleId: string; lessonId: string | null; title: string; excerpt: string; updatedAt: string }[]
  certificates: { pathId: string; code: string; name: string; completed: number; required: number; ready: boolean; earnedAt: string | null }[]
  streak: { currentStreak: number; longestStreak: number; totalLearningDays: number }
}
export type BookModule = { number: number; key: string; title: string; passed: boolean; practiced: boolean; attempts: number; best: number | null; current: boolean }
export type Book = {
  id: string; title: string; modules: number; completed: number; started: boolean; lastAt: string | null; activity: string[]
  next: { key: string; number: number; title: string } | null
  about: string; outcomes: string[]; moduleList: BookModule[]
}
export type Library = {
  books: Book[]
  todo: { bookId: string; book: string; key: string; title: string; retry: boolean; bestScore: number | null }[]
  notes: { bookId: string; book: string; title: string; excerpt: string; updatedAt: string }[]
  activity: string[]
}
export type Architecture = {
  started: boolean; xp: number; games: number; accuracy: number | null; elements: number
  lastPlayedAt: string | null; activity: string[]; structural: { sets: number; elements: number }
}
export type Articles = { reading: { slug: string; title: string; scrollProgress: number; updatedAt: string }[]; finished: number; activity: string[] }
export type Announcement = { id: string; date: string; title: string; body: string; href?: string; linkLabel?: string }
export type Hub = {
  firstName: string | null
  exodology: Exodology
  library: Library
  architecture: Architecture
  articles: Articles
  announcements: Announcement[]
}

/** Loads the learner's hub data (or the made up preview on preview deployments) */
export function useHub() {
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
  return { data, failed, demo }
}

/* ------------------------------------------------------------------ */
/* Look                                                                 */
/* ------------------------------------------------------------------ */

export type Look = { icon: LucideIcon; ink: string; band: string; bar: string; art: 'spiral' | 'pages' | 'arches' | 'truss' | 'lines' }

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
  'life-skills': { icon: Brain, ink: 'text-violet-500', band: 'from-violet-300/70 via-purple-500/60 to-amber-500/50', bar: 'bg-violet-500', art: 'pages' },
  'food-sovereignty': { icon: Wheat, ink: 'text-orange-500', band: 'from-orange-300/70 via-amber-500/60 to-lime-600/50', bar: 'bg-orange-500', art: 'pages' },
}
export const ARCH_LOOK: Look = { icon: Landmark, ink: 'text-amber-600', band: 'from-stone-300/70 via-amber-600/50 to-orange-500/50', bar: 'bg-amber-600', art: 'arches' }
export const STRUCT_LOOK: Look = { icon: HardHat, ink: 'text-indigo-500', band: 'from-slate-300/70 via-blue-500/50 to-indigo-600/60', bar: 'bg-indigo-500', art: 'truss' }
export const ARTICLE_LOOK: Look = { icon: Newspaper, ink: 'text-slate-500', band: 'from-zinc-300/70 via-slate-500/50 to-zinc-600/50', bar: 'bg-slate-500', art: 'lines' }

export const exoLook = (pathId: string) => EXO_LOOK[pathId] ?? EXO_LOOK.foundations
export const bookLook = (id: string) => BOOK_LOOK[id] ?? BOOK_LOOK['green-building']

export const panel = 'rounded-2xl border border-[var(--border)] bg-[var(--card)]/85'
export const btnPrimary = 'inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[var(--foreground)] px-4 text-sm font-semibold text-[var(--background)] transition-opacity hover:opacity-90'
export const btnQuiet = 'inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--card)]/60 px-4 text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--muted)]'
export const linkQuiet = 'no-min-size text-xs font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
export const hideScrollbar = '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden'

export const lessonHref = (pathId: string, lessonId: string) => `/exodology/paths/${pathId}/lessons/${lessonId}`
export const moduleHref = (pathId: string, moduleId: string, tab?: 'notebook' | 'discussion' | 'practice') =>
  `/exodology/paths/${pathId}?module=${moduleId}${tab ? `&tab=${tab}` : ''}#module-${moduleId}`
export const checkHref = (pathId: string, moduleId: string) => `/exodology/paths/${pathId}/assessments/${moduleId}`
export const bookHref = (id: string) => `/learn/topics/${id}`
/** A course's home inside My Learning */
export const courseHomeHref = (id: string, tab?: string) => `/my/learning/${id}${tab ? `?tab=${tab}` : ''}`

export const pct = (a: number, b: number) => (b > 0 ? Math.round((a / b) * 100) : 0)
export const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`
export const shortDate = (iso: string) => new Date(iso).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })
export const monthDay = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`

/* ------------------------------------------------------------------ */
/* Building blocks                                                      */
/* ------------------------------------------------------------------ */

/** A widget's frame: a small title with an icon, then its body */
export function Widget({ icon: Icon, title, action, children, className = '' }: { icon: LucideIcon; title: string; action?: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <section className={`${panel} p-4 ${className}`}>
      <div className="mb-2.5 flex items-center gap-2">
        <Icon className="h-4 w-4 text-[var(--muted-foreground)]" />
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--muted-foreground)]">{title}</h2>
        {action && <div className="ml-auto">{action}</div>}
      </div>
      {children}
    </section>
  )
}

export function Bar({ value, className }: { value: number; className: string }) {
  return (
    <div className="h-1.5 overflow-hidden rounded-full bg-[var(--muted)]" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <div className={`h-full rounded-full ${className}`} style={{ width: `${Math.max(value, value > 0 ? 3 : 0)}%` }} />
    </div>
  )
}

/** Line art on a banner: a golden spiral for Exodology, a book's pages, arches, a truss */
export function BannerArt({ art }: { art: Look['art'] }) {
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
        {art === 'lines' && <path d="M40 20H140M40 32H140M40 44H140M40 56H110" />}
      </g>
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* The nav bar across every learning area, with the course switcher     */
/* ------------------------------------------------------------------ */

const AREAS: { href: string; label: string; icon: LucideIcon }[] = [
  { href: '/my/learning', label: 'My Learning', icon: LayoutDashboard },
  { href: '/my/journal', label: 'My Journal', icon: NotebookPen },
  { href: '/exodology', label: 'Exodology', icon: GraduationCap },
  { href: '/learn', label: 'Library', icon: Leaf },
  { href: '/architecture', label: 'Architecture', icon: Landmark },
  { href: '/architecture/structural', label: 'Structural', icon: HardHat },
  { href: '/articles', label: 'Articles', icon: Newspaper },
]

/** Every course in the hub as one list: Exodology courses, then library books */
export function allCourses(data: Hub) {
  return [
    ...data.exodology.courses.map((c) => ({ id: c.pathId, code: c.code, title: c.title, look: exoLook(c.pathId), started: c.started, at: c.lastAccessedAt ? Date.parse(c.lastAccessedAt) : 0, progress: pct(c.completed, c.lessons) })),
    ...data.library.books.map((b) => ({ id: b.id, code: 'Library', title: b.title, look: bookLook(b.id), started: b.started, at: b.lastAt ? Date.parse(b.lastAt) : 0, progress: pct(b.completed, b.modules) })),
  ]
}

export function LearningNav({ data, current }: { data: Hub | null; current?: string }) {
  return (
    <div className={`${panel} mb-4 flex items-center gap-1 p-1`}>
      <nav aria-label="Learning" className={`flex min-w-0 flex-1 gap-1 overflow-x-auto ${hideScrollbar}`}>
        {AREAS.map(({ href, label, icon: Icon }, i) => (
          <Link
            key={href}
            href={href}
            aria-current={i === 0 && !current ? 'page' : undefined}
            className={`no-min-size flex flex-none items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
              i === 0 ? 'bg-[var(--foreground)] text-[var(--background)]' : 'text-[var(--muted-foreground)] hover:bg-[var(--muted)]/60 hover:text-[var(--foreground)]'
            }`}
          >
            <Icon className="h-4 w-4" /> {label}
          </Link>
        ))}
      </nav>
      {data && <CourseSwitcher data={data} current={current} />}
    </div>
  )
}

/** The course switcher (myCourses' grid button): your courses first, then the rest */
function CourseSwitcher({ data, current }: { data: Hub; current?: string }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const list = useMemo(() => {
    const all = allCourses(data)
    return { mine: all.filter((c) => c.started).sort((a, b) => b.at - a.at), rest: all.filter((c) => !c.started) }
  }, [data])
  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !ref.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', close)
    return () => { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', close) }
  }, [open])

  const Row = ({ c }: { c: (typeof list.mine)[number] }) => {
    const I = c.look.icon
    return (
      <Link
        href={courseHomeHref(c.id)}
        onClick={() => setOpen(false)}
        aria-current={c.id === current ? 'page' : undefined}
        className={`no-min-size flex items-center gap-2.5 rounded-lg px-2 py-1.5 transition-colors hover:bg-[var(--muted)]/60 ${c.id === current ? 'bg-[var(--muted)]/50' : ''}`}
      >
        <span className={`flex h-7 w-7 flex-none items-center justify-center rounded-md bg-gradient-to-br ${c.look.band}`}><I className="h-3.5 w-3.5 text-white" /></span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium text-[var(--foreground)]">{c.title}</span>
          <span className="block text-[11px] text-[var(--muted-foreground)]">{c.code}{c.started ? ` · ${c.progress}%` : ''}</span>
        </span>
      </Link>
    )
  }

  return (
    <div ref={ref} className="relative flex-none">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="true"
        className="no-min-size flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--muted)]/60"
      >
        <Grid3x3 className="h-4 w-4" /> <span className="hidden sm:inline">Courses</span> <ChevronDown className="h-3.5 w-3.5 text-[var(--muted-foreground)]" />
      </button>
      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 max-h-[70vh] w-72 overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--card)] p-2 shadow-2xl">
          <p className="px-2 pb-1 pt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">My courses</p>
          {list.mine.length === 0 ? (
            <p className="px-2 pb-2 text-xs text-[var(--muted-foreground)]">Courses you start show up here first.</p>
          ) : list.mine.map((c) => <Row key={c.id} c={c} />)}
          <p className="mt-1 border-t border-[var(--border)] px-2 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">More courses</p>
          {list.rest.map((c) => <Row key={c.id} c={c} />)}
        </div>
      )}
    </div>
  )
}

/** The frame every My Learning page sits in: the aurora, the veil, the nav bar */
export function HubFrame({ data, demo, current, children }: { data: Hub | null; demo: boolean; current?: string; children: ReactNode }) {
  return (
    <div className="relative" style={{ background: 'linear-gradient(180deg, transparent 0, color-mix(in srgb, var(--background) 82%, transparent) 14rem)' }}>
      <div className="container mx-auto max-w-6xl px-4 pb-16 pt-5 sm:px-6 sm:pt-8 lg:px-8">
        <LearningNav data={data} current={current} />
        {demo && (
          <p className="mb-4 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-xs text-[var(--foreground)]">
            Preview with made up progress. Signed in, this page shows your own.
          </p>
        )}
        {children}
      </div>
    </div>
  )
}

export function LoadFailed() {
  return (
    <div className={`${panel} p-6 text-center`}>
      <p className="mb-4 text-sm text-[var(--muted-foreground)]">This page did not load. Your progress is safe.</p>
      <button type="button" onClick={() => window.location.reload()} className={btnQuiet}><RotateCcw className="h-4 w-4" /> Try again</button>
    </div>
  )
}
