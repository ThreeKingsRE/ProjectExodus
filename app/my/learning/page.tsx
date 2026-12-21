'use client'

/**
 * My Learning: one home for everything a member studies on Projxodus, built on the layout
 * students already know from RIT myCourses. A nav bar with a course switcher across the top,
 * the courses you are taking as tiles, then Work To Do, a calendar and announcements down
 * the side. Each course opens its own course home (/my/learning/[courseId]) with Content,
 * Calendar and Progress tabs, so this page stays short.
 *
 * What you are taking always comes first: the tiles open on your courses, and Work To Do and
 * the calendar only list courses you have started.
 */

import { useMemo, useState } from 'react'
import Link from 'next/link'
import {
  ArrowRight, Award, BookOpen, CalendarDays, CheckCircle2, ChevronLeft, ChevronRight, ClipboardCheck, Flame, LayoutGrid,
  Leaf, ListChecks, Megaphone, NotebookPen, Play, RotateCcw, type LucideIcon,
} from 'lucide-react'
import ExodologyBackdrop from '@/components/exodology/ExodologyBackdrop'
import {
  ARCH_LOOK, ARTICLE_LOOK, BannerArt, Bar, HubFrame, LoadFailed, STRUCT_LOOK, Widget, bookHref, bookLook, btnPrimary, checkHref,
  courseHomeHref, dayKey, exoLook, hideScrollbar, lessonHref, linkQuiet, monthDay, moduleHref, panel, pct, plural, shortDate, useHub,
  type Hub, type Look,
} from '@/components/learning/hub/shared'

export default function MyLearning() {
  const { data, failed, demo } = useHub()
  return (
    <div className="exo-classroom min-h-screen">
      <ExodologyBackdrop />
      <HubFrame data={data} demo={demo}>
        {!data && !failed && <Loading />}
        {failed && <LoadFailed />}
        {data && <HubHome data={data} />}
      </HubFrame>
    </div>
  )
}

function Loading() {
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_19rem]" aria-busy="true" aria-label="Loading your learning">
      <div className="space-y-4">
        <div className={`${panel} h-28 animate-pulse`} />
        <div className="grid grid-cols-2 gap-3 xl:grid-cols-3">{[0, 1, 2, 3].map((i) => <div key={i} className={`${panel} h-36 animate-pulse`} />)}</div>
      </div>
      <div className="space-y-4">{[0, 1].map((i) => <div key={i} className={`${panel} h-40 animate-pulse`} />)}</div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Everything merged across the areas                                   */
/* ------------------------------------------------------------------ */

type Pickup = { key: string; area: string; look: Look; title: string; detail: string; href: string; home?: string; at: number; progress: number | null; cta: string }
type Todo = { key: string; icon: LucideIcon; ink: string; title: string; detail: string; href: string; group: 'now' | 'keep' }
type Event = { key: string; due: string; label: string; course: string; href: string }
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
        detail: course?.currentModule ? `Week ${course.currentModule.week} · ${course.currentModule.title}` : exo.resume.moduleTitle ?? '',
        href: lessonHref(exo.resume.pathId, exo.resume.lessonId), home: courseHomeHref(exo.resume.pathId, 'content'), at: Date.parse(exo.resume.at),
        progress: course ? pct(course.completed, course.lessons) : null, cta: exo.resume.status === 'IN_PROGRESS' ? 'Continue' : 'Start the lesson',
      })
    }
    for (const b of library.books.filter((x) => x.started && x.next && x.lastAt)) {
      pickups.push({
        key: `book-${b.id}`, area: b.title, look: bookLook(b.id), title: b.next!.title, detail: `Module ${b.next!.number} of ${b.modules}`,
        href: bookHref(b.id), home: courseHomeHref(b.id, 'content'), at: Date.parse(b.lastAt!), progress: pct(b.completed, b.modules), cta: 'Open the book',
      })
    }
    if (arch.started && arch.lastPlayedAt) {
      pickups.push({
        key: 'arch', area: 'Architecture', look: ARCH_LOOK, title: 'Practice architecture elements',
        detail: `${plural(arch.games, 'game')} played${arch.accuracy != null ? `, ${arch.accuracy}% right` : ''}`,
        href: '/architecture/play', at: Date.parse(arch.lastPlayedAt), progress: null, cta: 'Play again',
      })
    }
    pickups.sort((x, y) => y.at - x.at)

    // Work to do, from courses you have started only: what is due now, then what to keep going on
    const todo: Todo[] = []
    for (const t of exo.todo.filter((x) => x.kind !== 'lesson')) {
      todo.push({
        key: `exo-${t.kind}-${t.pathId}-${t.id}`, group: 'now', icon: t.kind === 'review' ? RotateCcw : ClipboardCheck, ink: exoLook(t.pathId).ink, title: t.title,
        detail: `${t.code ?? 'Exodology'} · ${t.kind === 'review' ? 'Review due' : 'Ready for the check'}`,
        href: t.kind === 'review' ? '/exodology/reviews' : checkHref(t.pathId, t.id),
      })
    }
    for (const q of library.todo) {
      todo.push({
        key: `lib-${q.bookId}-${q.key}`, group: 'now', icon: ClipboardCheck, ink: bookLook(q.bookId).ink, title: `${q.title} quiz`,
        detail: `${q.book} · ${q.retry ? `Try again${q.bestScore != null ? `, best ${q.bestScore}%` : ''}` : 'Quiz unlocked'}`, href: bookHref(q.bookId),
      })
    }
    for (const t of exo.todo.filter((x) => x.kind === 'lesson')) {
      todo.push({ key: `exo-lesson-${t.pathId}-${t.id}`, group: 'keep', icon: BookOpen, ink: exoLook(t.pathId).ink, title: t.title, detail: `${t.code ?? 'Exodology'} · Half done`, href: lessonHref(t.pathId, t.id) })
    }
    for (const a of articles.reading) {
      todo.push({ key: `article-${a.slug}`, group: 'keep', icon: ARTICLE_LOOK.icon, ink: ARTICLE_LOOK.ink, title: a.title, detail: `Article · ${a.scrollProgress}% read`, href: `/articles/${a.slug}` })
    }

    // Calendar events: reviews scheduled in your courses
    const codeOf = (pathId: string) => exo.courses.find((c) => c.pathId === pathId)?.code ?? 'Exodology'
    const events: Event[] = exo.upcoming.map((u) => ({ key: `exo-${u.pathId}-${u.lessonId}`, due: u.due, label: `Review: ${u.title}`, course: codeOf(u.pathId), href: '/exodology/reviews' }))
    for (const t of exo.todo.filter((x) => x.kind === 'review' && x.due)) {
      events.push({ key: `due-${t.pathId}-${t.id}`, due: t.due!, label: `Review: ${t.title}`, course: t.code ?? 'Exodology', href: '/exodology/reviews' })
    }
    events.sort((a, b) => Date.parse(a.due) - Date.parse(b.due))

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
        key: `exo-${n.kind}-${n.pathId}-${n.lessonId ?? n.moduleId}`, title: n.title, where: codeOf(n.pathId), excerpt: n.excerpt,
        href: n.kind === 'module' ? moduleHref(n.pathId, n.moduleId, 'notebook') : lessonHref(n.pathId, n.lessonId!), at: Date.parse(n.updatedAt),
      })),
      ...library.notes.map((n) => ({ key: `lib-${n.bookId}-${n.title}`, title: n.title, where: n.book, excerpt: n.excerpt, href: bookHref(n.bookId), at: Date.parse(n.updatedAt) })),
    ].sort((x, y) => y.at - x.at)

    const lessonsDone = exo.courses.reduce((n, c) => n + c.completed, 0) + library.books.reduce((n, b) => n + b.completed, 0)
    return { pickups, todo, events, studied, streak, monthDays, notes, lessonsDone }
  }, [data])
}

function HubHome({ data }: { data: Hub }) {
  const m = useMerged(data)
  const fresh = m.lessonsDone === 0 && m.pickups.length === 0

  return (
    <>
      {/* Greeting and the numbers that matter, on one line */}
      <header className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl">
          {fresh ? 'Welcome' : 'Welcome back'}{data.firstName ? `, ${data.firstName}` : ''}
        </h1>
        <div className="flex flex-wrap gap-1.5">
          {[
            { icon: Flame, label: `${m.streak} day streak`, ink: 'exo-ink-gold' },
            { icon: CalendarDays, label: `${m.monthDays} days this month`, ink: 'exo-ink-violet' },
            { icon: CheckCircle2, label: `${m.lessonsDone} done`, ink: 'exo-ink-teal' },
          ].map(({ icon: Icon, label, ink }) => (
            <span key={label} className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)]/80 px-2.5 py-1 text-xs font-medium text-[var(--foreground)]">
              <Icon className={`h-3.5 w-3.5 ${ink}`} /> {label}
            </span>
          ))}
        </div>
      </header>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <div className="min-w-0 space-y-4">
          <Resume data={data} pickups={m.pickups} />
          <div className="lg:hidden"><WorkToDo todo={m.todo} /></div>
          <MyCourses data={data} />
        </div>
        <aside className="min-w-0 space-y-4">
          <div className="hidden lg:block"><WorkToDo todo={m.todo} /></div>
          <Calendar studied={m.studied} events={m.events} />
          <Announcements items={data.announcements} />
          <Notes notes={m.notes} />
          <Certificates data={data} />
        </aside>
      </div>
    </>
  )
}

/* Where to pick up: one row, the newest thing in any course */
function Resume({ data, pickups }: { data: Hub; pickups: Pickup[] }) {
  const first = data.exodology.courses[0]
  const main: Pickup | null = pickups[0] ?? (first?.next
    ? { key: 'start', area: first.code, look: exoLook(first.pathId), title: first.next.title ?? first.title, detail: first.next.moduleTitle ?? '', href: lessonHref(first.pathId, first.next.lessonId), home: courseHomeHref(first.pathId), at: 0, progress: null, cta: 'Start the lesson' }
    : null)
  if (!main) return null
  const Icon = main.look.icon
  const label = main.key === 'start' ? 'Start here' : main.cta === 'Continue' ? 'Pick up where you left off' : 'Up next'
  return (
    <section className={`relative overflow-hidden ${panel}`}>
      <div className={`h-1 bg-gradient-to-r ${main.look.band}`} aria-hidden="true" />
      <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:gap-4">
        <span className={`hidden h-12 w-12 flex-none items-center justify-center rounded-xl bg-gradient-to-br sm:flex ${main.look.band}`}><Icon className="h-6 w-6 text-white" /></span>
        <div className="min-w-0 flex-1">
          <p className="mb-0.5 flex flex-wrap items-center gap-x-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--muted-foreground)]">
            <span className={main.look.ink}>{main.area}</span><span aria-hidden="true">·</span><span>{label}</span>
          </p>
          <h2 className="truncate text-lg font-semibold leading-snug text-[var(--foreground)]">{main.title}</h2>
          <p className="truncate text-xs text-[var(--muted-foreground)]">{main.detail}{main.progress != null ? ` · ${main.progress}% of the course done` : ''}</p>
          {main.progress != null && <div className="mt-2 max-w-md"><Bar value={main.progress} className={main.look.bar} /></div>}
        </div>
        <div className="flex flex-none gap-2">
          <Link href={main.href} className={`${btnPrimary} flex-1 sm:flex-none`}><Play className="h-4 w-4" /> {main.cta}</Link>
          {main.home && <Link href={main.home} className="no-min-size inline-flex h-10 items-center rounded-lg border border-[var(--border)] px-3 text-sm font-medium text-[var(--foreground)] hover:bg-[var(--muted)]">Course</Link>}
        </div>
      </div>
    </section>
  )
}

/* Course tiles. They open on the courses you are taking, like myCourses' pinned courses */
type TileFilter = 'mine' | 'all' | 'exodology' | 'library' | 'architecture'
type Tile = { key: string; group: 'exodology' | 'library' | 'architecture'; href: string; look: Look; chip: string; title: string; progress: number | null; foot: string; started: boolean; done: boolean; at: number }

function MyCourses({ data }: { data: Hub }) {
  const tiles = useMemo(() => {
    const { exodology: exo, library, architecture: arch } = data
    const list: Tile[] = [
      ...exo.courses.map((c) => ({
        key: c.pathId, group: 'exodology' as const, href: courseHomeHref(c.pathId), look: exoLook(c.pathId), chip: c.code, title: c.title,
        progress: pct(c.completed, c.lessons), foot: `${c.completed} of ${c.lessons} lessons`, started: c.started, done: c.lessons > 0 && c.completed >= c.lessons,
        at: c.lastAccessedAt ? Date.parse(c.lastAccessedAt) : 0,
      })),
      ...library.books.map((b) => ({
        key: b.id, group: 'library' as const, href: courseHomeHref(b.id), look: bookLook(b.id), chip: 'Library', title: b.title,
        progress: pct(b.completed, b.modules), foot: `${b.completed} of ${b.modules} modules`, started: b.started, done: b.completed >= b.modules,
        at: b.lastAt ? Date.parse(b.lastAt) : 0,
      })),
      {
        key: 'architecture', group: 'architecture', href: '/architecture', look: ARCH_LOOK, chip: 'Architecture', title: 'Architectural Elements', progress: null,
        foot: arch.started ? `${plural(arch.games, 'game')} · ${arch.xp} XP` : `${arch.elements} elements to learn`, started: arch.started, done: false,
        at: arch.lastPlayedAt ? Date.parse(arch.lastPlayedAt) : 0,
      },
      {
        key: 'structural', group: 'architecture', href: '/architecture/structural', look: STRUCT_LOOK, chip: 'Structural', title: 'Structural Engineering', progress: null,
        foot: `${plural(arch.structural.sets, 'practice set')}`, started: false, done: false, at: 0,
      },
    ]
    return [...list.filter((t) => t.started).sort((a, b) => b.at - a.at), ...list.filter((t) => !t.started)]
  }, [data])
  const mineCount = tiles.filter((t) => t.started).length
  const [filter, setFilter] = useState<TileFilter>(mineCount > 0 ? 'mine' : 'all')
  const shown = filter === 'mine' ? tiles.filter((t) => t.started) : filter === 'all' ? tiles : tiles.filter((t) => t.group === filter)
  const TABS: { id: TileFilter; label: string }[] = [
    { id: 'mine', label: `My courses (${mineCount})` }, { id: 'all', label: 'All' }, { id: 'exodology', label: 'Exodology' }, { id: 'library', label: 'Library' }, { id: 'architecture', label: 'Architecture' },
  ]

  return (
    <section aria-labelledby="my-courses" className={`${panel} p-3 sm:p-4`}>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <LayoutGrid className="h-4 w-4 text-[var(--muted-foreground)]" />
        <h2 id="my-courses" className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--muted-foreground)]">Courses</h2>
        <div className={`flex w-full gap-1 overflow-x-auto rounded-lg bg-[var(--muted)]/50 p-0.5 sm:ml-auto sm:w-auto ${hideScrollbar}`} role="tablist" aria-label="Show courses">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={filter === t.id}
              onClick={() => setFilter(t.id)}
              className={`no-min-size flex-none whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${filter === t.id ? 'bg-[var(--card)] text-[var(--foreground)] shadow-sm' : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 xl:grid-cols-3">
        {shown.map((t) => {
          const Icon = t.look.icon
          return (
            <Link key={t.key} href={t.href} className="group no-min-size flex flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card)] transition-shadow hover:shadow-lg">
              <div className={`relative h-14 flex-none bg-gradient-to-br sm:h-16 ${t.look.band}`}>
                <BannerArt art={t.look.art} />
                <span className="absolute left-2 top-2 inline-flex max-w-[85%] items-center gap-1 truncate rounded-full bg-black/25 px-2 py-0.5 text-[10px] font-semibold tracking-[0.08em] text-white">
                  <Icon className="h-3 w-3 flex-none" /> {t.chip}
                </span>
                {t.done && <CheckCircle2 className="absolute bottom-1.5 right-2 h-4 w-4 text-white" aria-label="Complete" />}
              </div>
              <div className="flex flex-1 flex-col p-2.5 sm:p-3">
                <h3 className="line-clamp-2 text-[13px] font-semibold leading-snug text-[var(--foreground)] group-hover:underline sm:text-sm">{t.title}</h3>
                <div className="mt-auto pt-2">
                  {t.progress != null && <Bar value={t.progress} className={t.look.bar} />}
                  <p className="mt-1 flex justify-between gap-2 text-[11px] text-[var(--muted-foreground)]">
                    <span className="min-w-0 truncate">{t.foot}</span>
                    {t.progress != null && t.started && <span className="flex-none font-medium text-[var(--foreground)]">{t.progress}%</span>}
                  </p>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
      {filter === 'mine' && (
        <button type="button" onClick={() => setFilter('all')} className={`${linkQuiet} mt-3 inline-flex items-center gap-1`}>Browse all courses <ArrowRight className="h-3 w-3" /></button>
      )}
    </section>
  )
}

/* Work to do, like myCourses: what is due now, then what to keep going on */
function WorkToDo({ todo }: { todo: Todo[] }) {
  const [all, setAll] = useState(false)
  const limit = all ? todo.length : 5
  const now = todo.filter((t) => t.group === 'now')
  const keep = todo.filter((t) => t.group === 'keep')
  const groups = [
    { id: 'now', label: 'Due now', items: now.slice(0, limit) },
    { id: 'keep', label: 'Keep going', items: keep.slice(0, Math.max(0, limit - Math.min(now.length, limit))) },
  ]
  return (
    <Widget icon={ListChecks} title="Work to do">
      {todo.length === 0 ? (
        <p className="text-sm text-[var(--muted-foreground)]">You are all caught up.</p>
      ) : (
        <>
          {groups.filter((g) => g.items.length).map((g) => (
            <div key={g.id} className="mb-1">
              <p className="mb-0.5 text-[11px] font-semibold text-[var(--foreground)]">{g.label}</p>
              <ul className="-mx-2">
                {g.items.map((t) => {
                  const Icon = t.icon
                  return (
                    <li key={t.key}>
                      <Link href={t.href} className="no-min-size flex items-start gap-2.5 rounded-lg px-2 py-1.5 transition-colors hover:bg-[var(--muted)]/50">
                        <Icon className={`mt-0.5 h-4 w-4 flex-none ${t.ink}`} />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium text-[var(--foreground)]">{t.title}</span>
                          <span className="block truncate text-[11px] text-[var(--muted-foreground)]">{t.detail}</span>
                        </span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
          {todo.length > 5 && (
            <button type="button" onClick={() => setAll((a) => !a)} className={`${linkQuiet} mt-1`}>{all ? 'Show less' : `Show all ${todo.length}`}</button>
          )}
        </>
      )}
    </Widget>
  )
}

/* Calendar: a month at a time, with the days you studied and what is due in your courses */
function Calendar({ studied, events }: { studied: Set<string>; events: Event[] }) {
  const [offset, setOffset] = useState(0)
  const days = useMemo(() => {
    const today = new Date()
    const month = new Date(today.getFullYear(), today.getMonth() + offset, 1)
    const due = new Set(events.map((e) => dayKey(new Date(e.due))))
    const start = new Date(month.getFullYear(), month.getMonth(), 1 - month.getDay())
    const count = Math.ceil((month.getDay() + new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()) / 7) * 7
    return {
      month,
      cells: Array.from({ length: count }, (_, i) => {
        const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i)
        return { d, inMonth: d.getMonth() === month.getMonth(), studied: studied.has(dayKey(d)), due: due.has(dayKey(d)), today: dayKey(d) === dayKey(today) }
      }),
    }
  }, [studied, events, offset])
  const startOfToday = new Date(new Date().toDateString()).getTime()
  const coming = events.filter((e) => Date.parse(e.due) >= startOfToday).slice(0, 3)
  return (
    <Widget
      icon={CalendarDays}
      title="Calendar"
      action={
        <div className="flex items-center gap-1">
          <button type="button" onClick={() => setOffset((o) => o - 1)} aria-label="Previous month" className="no-min-size rounded p-1 text-[var(--muted-foreground)] hover:bg-[var(--muted)]"><ChevronLeft className="h-3.5 w-3.5" /></button>
          <span className="min-w-[4.5rem] text-center text-xs font-medium text-[var(--foreground)]">{days.month.toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}</span>
          <button type="button" onClick={() => setOffset((o) => o + 1)} aria-label="Next month" className="no-min-size rounded p-1 text-[var(--muted-foreground)] hover:bg-[var(--muted)]"><ChevronRight className="h-3.5 w-3.5" /></button>
        </div>
      }
    >
      <div className="grid grid-cols-7 gap-0.5 text-center text-[10px] font-semibold uppercase text-[var(--muted-foreground)]">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((l, i) => <span key={i}>{l}</span>)}
      </div>
      <div className="mt-0.5 grid grid-cols-7 gap-0.5">
        {days.cells.map(({ d, inMonth, studied: s, due, today: t }) => (
          <span
            key={d.toISOString()}
            className={`relative flex h-8 items-center justify-center rounded-md text-[11px] tabular-nums ${
              !inMonth ? 'text-[var(--muted-foreground)]/35' : s ? 'bg-teal-500/80 font-semibold text-white' : 'text-[var(--muted-foreground)]'
            } ${t ? 'ring-2 ring-[var(--foreground)]/60' : ''}`}
          >
            {d.getDate()}
            {due && inMonth && <span className="absolute bottom-0.5 h-1 w-1 rounded-full bg-amber-500" aria-hidden="true" />}
          </span>
        ))}
      </div>
      <p className="mt-1.5 flex flex-wrap gap-x-3 text-[10px] text-[var(--muted-foreground)]">
        <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-teal-500/80" aria-hidden="true" /> Studied</span>
        <span className="inline-flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-amber-500" aria-hidden="true" /> Due</span>
      </p>
      <div className="mt-3 border-t border-[var(--border)] pt-2.5">
        <p className="mb-1.5 text-[11px] font-semibold text-[var(--foreground)]">Upcoming events</p>
        {coming.length === 0 ? (
          <p className="text-xs text-[var(--muted-foreground)]">Nothing due in your courses this week.</p>
        ) : (
          <ul className="space-y-1">
            {coming.map((e) => (
              <li key={e.key}>
                <Link href={e.href} className="no-min-size flex items-baseline gap-2 text-xs hover:underline">
                  <span className="w-20 flex-none text-[var(--muted-foreground)]">{shortDate(e.due)}</span>
                  <span className="min-w-0 truncate text-[var(--foreground)]">{e.label}</span>
                  <span className="ml-auto flex-none text-[10px] text-[var(--muted-foreground)]">{e.course}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Widget>
  )
}

/* Announcements: the newest two, the rest one tap away */
function Announcements({ items }: { items: Hub['announcements'] }) {
  const [all, setAll] = useState(false)
  if (!items.length) return null
  const shown = all ? items : items.slice(0, 2)
  return (
    <Widget icon={Megaphone} title="Announcements">
      <ul className="space-y-2.5">
        {shown.map((a, i) => (
          <li key={a.id} className={i > 0 ? 'border-t border-[var(--border)] pt-2.5' : ''}>
            <p className="text-sm font-semibold leading-snug text-[var(--foreground)]">{a.title} <span className="ml-1 text-[11px] font-normal text-[var(--muted-foreground)]">{monthDay(a.date)}</span></p>
            <p className="mt-0.5 text-xs leading-relaxed text-[var(--muted-foreground)]">{a.body}</p>
            {a.href && <Link href={a.href} className={`${linkQuiet} mt-0.5 inline-flex items-center gap-1`}>{a.linkLabel ?? 'Open'} <ArrowRight className="h-3 w-3" /></Link>}
          </li>
        ))}
      </ul>
      {items.length > 2 && <button type="button" onClick={() => setAll((a) => !a)} className={`${linkQuiet} mt-2`}>{all ? 'Show less' : `Show all ${items.length}`}</button>}
    </Widget>
  )
}

/* Notebook: the newest two notes from any course */
function Notes({ notes }: { notes: Note[] }) {
  return (
    <Widget icon={NotebookPen} title="My notebook">
      {notes.length === 0 ? (
        <p className="text-xs text-[var(--muted-foreground)]">Notes you write in an Exodology module or a library book show up here.</p>
      ) : (
        <ul className="-mx-2">
          {notes.slice(0, 2).map((n) => (
            <li key={n.key}>
              <Link href={n.href} className="no-min-size block rounded-lg px-2 py-1.5 transition-colors hover:bg-[var(--muted)]/50">
                <span className="block truncate text-sm font-medium text-[var(--foreground)]">{n.title} <span className="text-[11px] font-normal text-[var(--muted-foreground)]">· {n.where}</span></span>
                <span className="line-clamp-1 text-xs text-[var(--muted-foreground)]">{n.excerpt}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Widget>
  )
}

/* Certificates: the ones for courses you are taking, and the books finished */
function Certificates({ data }: { data: Hub }) {
  const taking = data.exodology.certificates.filter((c) => c.earnedAt || c.completed > 0)
  const booksDone = data.library.books.filter((b) => b.completed >= b.modules).length
  const earned = data.exodology.certificates.filter((c) => c.earnedAt).length
  return (
    <Widget icon={Award} title="Certificates" action={<Link href="/exodology/certifications" className={linkQuiet}>All</Link>}>
      {taking.length > 0 && (
        <ul className="mb-2.5 space-y-2">
          {taking.map((c) => (
            <li key={c.pathId}>
              <div className="mb-1 flex items-baseline justify-between gap-2 text-xs">
                <span className="min-w-0 truncate font-medium text-[var(--foreground)]">{c.name}</span>
                {c.earnedAt ? <span className="flex-none font-semibold exo-ink-teal">Earned</span>
                  : c.ready ? <Link href="/exodology/certifications" className="no-min-size flex-none font-semibold exo-ink-gold">Claim it</Link>
                  : <span className="flex-none tabular-nums text-[var(--muted-foreground)]">{c.completed}/{c.required}</span>}
              </div>
              <Bar value={c.earnedAt ? 100 : pct(c.completed, c.required)} className={exoLook(c.pathId).bar} />
            </li>
          ))}
        </ul>
      )}
      <p className="flex items-center justify-between gap-2 text-xs text-[var(--muted-foreground)]">
        <span className="inline-flex items-center gap-1.5"><Award className="h-3.5 w-3.5 exo-ink-rose" /> Exodology certificates</span>
        <span className="font-medium tabular-nums text-[var(--foreground)]">{earned} of 3</span>
      </p>
      <p className="mt-1 flex items-center justify-between gap-2 text-xs text-[var(--muted-foreground)]">
        <span className="inline-flex items-center gap-1.5"><Leaf className="h-3.5 w-3.5 text-emerald-500" /> Library books finished</span>
        <span className="font-medium tabular-nums text-[var(--foreground)]">{booksDone} of {data.library.books.length}</span>
      </p>
    </Widget>
  )
}
