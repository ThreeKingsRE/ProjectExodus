'use client'

/**
 * My Volition: one home for everything a member does on Projxodus, on the same layout as
 * My Learning (itself built on RIT myCourses). A nav bar across the top with a Create menu,
 * one row to pick up where you left off, your work as tiles (initiatives, articles,
 * discussions, My Career work and the courses you take), then the network feed. Down the side:
 * your business card from My Career, work to do, a calendar, notifications, people and goals.
 *
 * Everything loads in one request (/api/my/volition), learning comes from the same source as
 * My Learning, and the network feed and the numbers load only when their tab is open.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import {
  ArrowRight, Award, BarChart3, Bell, BookOpen, CalendarDays, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, ClipboardCheck,
  Compass, ExternalLink, Fish, Flame, GraduationCap, Hammer, IdCard, LayoutGrid, ListChecks, Mail, MapPin, MessagesSquare,
  Newspaper, PenLine, Play, Plus, Printer, QrCode, Rocket, RotateCcw, Trash2, UserPlus, Users, Zap, type LucideIcon,
} from 'lucide-react'
import ExodologyBackdrop from '@/components/exodology/ExodologyBackdrop'
import {
  ARTICLE_LOOK, BannerArt, Bar, LoadFailed, Widget, allCourses, bookHref, bookLook, btnPrimary, btnQuiet, checkHref, courseHomeHref, dayKey,
  exoLook, hideScrollbar, lessonHref, linkQuiet, panel, pct, plural, shortDate, useHub, type Hub, type Look,
} from '@/components/learning/hub/shared'
import { DeleteConfirmationModal } from '@/components/ui/DeleteConfirmationModal'
import { ProfileBusinessCard } from '@/components/profile/ProfileBusinessCard'
import { FishSVG, getTierFromScore, getTierName, type FishCustomization } from '@/components/fishbowl/FishSpecies'
import { FishCustomizer } from '@/components/fishbowl/FishCustomizer'
import { isExodologyDemo } from '@/lib/exodology/demo'
import type { Volition } from '@/lib/volition/dashboardData'

/* ------------------------------------------------------------------ */
/* Looks for each part of the site                                      */
/* ------------------------------------------------------------------ */

const INITIATIVE_LOOK: Look = { icon: Rocket, ink: 'text-emerald-600', band: 'from-emerald-300/70 via-teal-500/50 to-cyan-600/50', bar: 'bg-emerald-500', art: 'arches' }
const POST_LOOK: Look = { icon: MessagesSquare, ink: 'text-sky-600', band: 'from-sky-300/70 via-blue-500/45 to-indigo-500/50', bar: 'bg-sky-500', art: 'lines' }
const CAREER_LOOK: Look = { icon: Hammer, ink: 'text-orange-600', band: 'from-amber-300/70 via-orange-500/50 to-rose-500/45', bar: 'bg-orange-500', art: 'truss' }
const WRITE_LOOK: Look = { ...ARTICLE_LOOK, art: 'pages' }

const STATUS_WORD: Record<string, string> = { PLANNING: 'Planning', ACTIVE: 'Active', COMPLETED: 'Completed', ARCHIVED: 'Archived' }
const ROLE_WORD: Record<string, string> = { OWNER: 'You lead it', ADMIN: 'Admin', MODERATOR: 'Moderator', CONTRIBUTOR: 'Contributor', VIEWER: 'Following' }

type Extras = { network: FeedItem[]; analytics: Analytics }
type Data = Volition & { extras?: Extras }
type FeedItem = { id: string; type: string; title: string; author: { name: string | null; image: string | null }; createdAt: string; href: string }
type Analytics = {
  articles: { total: number; published: number; drafts: number; totalViews: number; totalLikes: number }
  projects: { total: number; created: number; memberOf: number }
  posts: { total: number; totalLikes: number }
  connections: { followers: number; following: number; mutual: number }
  learning: { modulesStarted: number; modulesCompleted: number; totalProgress: number }
  engagement: { last7days: { articleViews: number; newFollowers: number; postLikes: number }; last30days: { articleViews: number; newFollowers: number; postLikes: number } }
  stockScore: number
}

/** Loads the member's activity (or the made up preview on preview deployments) */
function useVolition() {
  const { status } = useSession()
  const [data, setData] = useState<Data | null>(null)
  const [failed, setFailed] = useState(false)
  const [demo, setDemo] = useState(false)
  const load = useCallback((wantsDemo: boolean) => {
    return fetch(wantsDemo ? '/api/my/volition?demo=1' : '/api/my/volition', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d: Data) => setData(d))
      .catch(() => setFailed(true))
  }, [])
  useEffect(() => {
    // ?demo=1 works on preview deployments only (the server refuses it elsewhere)
    const wantsDemo = new URLSearchParams(window.location.search).get('demo') === '1' || isExodologyDemo()
    if (!wantsDemo && status !== 'authenticated') return
    setDemo(wantsDemo)
    load(wantsDemo)
  }, [status, load])
  return { data, failed, demo, status, reload: () => load(demo), setData }
}

export default function MyVolition() {
  const { data, failed, demo, status, reload, setData } = useVolition()
  const hub = useHub()
  return (
    <div className="exo-classroom min-h-screen">
      <ExodologyBackdrop />
      <div className="relative" style={{ background: 'linear-gradient(180deg, transparent 0, color-mix(in srgb, var(--background) 82%, transparent) 14rem)' }}>
        <div className="container mx-auto max-w-6xl px-4 pb-16 pt-5 sm:px-6 sm:pt-8 lg:px-8">
          <VolitionNav />
          {demo && (
            <p className="mb-4 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-xs text-[var(--foreground)]">
              Preview with made up activity. Signed in, this page shows your own.
            </p>
          )}
          {status === 'unauthenticated' && !demo && (
            <div className={`${panel} p-6 text-center`}>
              <p className="mb-4 text-sm text-[var(--muted-foreground)]">Sign in to see your Volition.</p>
              <Link href="/auth/signin?callbackUrl=%2Fmy%2Fvolition" className={btnPrimary}>Sign in</Link>
            </div>
          )}
          {!data && !failed && status !== 'unauthenticated' && <Loading />}
          {!data && !failed && status === 'unauthenticated' && demo && <Loading />}
          {failed && <LoadFailed />}
          {data && <Home data={data} hub={hub.data} demo={demo} reload={reload} setData={setData} />}
        </div>
      </div>
    </div>
  )
}

function Loading() {
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_19rem]" aria-busy="true" aria-label="Loading your Volition">
      <div className="space-y-4">
        <div className={`${panel} h-28 animate-pulse`} />
        <div className="grid grid-cols-2 gap-3 xl:grid-cols-3">{[0, 1, 2, 3].map((i) => <div key={i} className={`${panel} h-36 animate-pulse`} />)}</div>
      </div>
      <div className="space-y-4">{[0, 1].map((i) => <div key={i} className={`${panel} h-40 animate-pulse`} />)}</div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* The nav bar: every part of the site you take part in, and Create     */
/* ------------------------------------------------------------------ */

const AREAS: { href: string; label: string; icon: LucideIcon }[] = [
  { href: '/my/volition', label: 'My Volition', icon: Compass },
  { href: '/my/learning', label: 'My Learning', icon: GraduationCap },
  { href: '/my/career', label: 'My Career', icon: Hammer },
  { href: '/community/projects', label: 'Initiatives', icon: Rocket },
  { href: '/articles', label: 'Articles', icon: Newspaper },
  { href: '/community/discussions', label: 'Discussions', icon: MessagesSquare },
  { href: '/fishbowl', label: 'Fish Tank', icon: Fish },
]

const CREATE: { href: string; label: string; icon: LucideIcon }[] = [
  { href: '/community/projects/new', label: 'Start an initiative', icon: Rocket },
  { href: '/articles/write', label: 'Write an article', icon: PenLine },
  { href: '/community/forum/new', label: 'Start a discussion', icon: MessagesSquare },
  { href: '/my/career?post=1', label: 'Add work to My Career', icon: Hammer },
]

function VolitionNav() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !ref.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', close)
    return () => { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', close) }
  }, [open])
  return (
    <div className={`${panel} mb-4 flex items-center gap-1 p-1`}>
      <nav aria-label="My Volition" className={`flex min-w-0 flex-1 gap-1 overflow-x-auto ${hideScrollbar}`}>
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
      <div ref={ref} className="relative flex-none">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-haspopup="true"
          className="no-min-size flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--muted)]/60"
        >
          <Plus className="h-4 w-4" /> <span className="hidden sm:inline">Create</span> <ChevronDown className="h-3.5 w-3.5 text-[var(--muted-foreground)]" />
        </button>
        {open && (
          <div className="absolute right-0 top-full z-50 mt-2 w-64 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-2 shadow-2xl">
            {CREATE.map(({ href, label, icon: Icon }) => (
              <Link key={href} href={href} onClick={() => setOpen(false)} className="no-min-size flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--muted)]/60">
                <Icon className="h-4 w-4 text-[var(--muted-foreground)]" /> {label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Everything merged across the site                                    */
/* ------------------------------------------------------------------ */

type Pickup = { key: string; area: string; look: Look; title: string; detail: string; href: string; second?: { href: string; label: string }; at: number; progress: number | null; cta: string }
type Todo = { key: string; icon: LucideIcon; ink: string; title: string; detail: string; href: string; group: 'now' | 'keep' }
type Ev = { key: string; due: string; label: string; where: string; href: string }

function useMerged(data: Data, hub: Hub | null) {
  return useMemo(() => {
    const pickups: Pickup[] = []
    const draft = data.articles.find((a) => a.status === 'DRAFT')
    if (draft) {
      pickups.push({ key: `draft-${draft.id}`, area: 'Articles', look: WRITE_LOOK, title: draft.title || 'Untitled draft', detail: 'Draft', href: `/articles/write?edit=${draft.id}`, at: Date.parse(draft.updatedAt), progress: null, cta: 'Keep writing' })
    }
    const lead = data.initiatives[0]
    if (lead) {
      pickups.push({ key: `init-${lead.id}`, area: 'Initiatives', look: INITIATIVE_LOOK, title: lead.name, detail: `${STATUS_WORD[lead.status] ?? lead.status} · ${plural(lead.members, 'member')}`, href: `/community/projects/${lead.slug}`, at: Date.parse(lead.updatedAt), progress: null, cta: 'Open' })
    }
    if (hub?.exodology.resume) {
      const r = hub.exodology.resume
      const course = hub.exodology.courses.find((c) => c.pathId === r.pathId)
      pickups.push({
        key: 'exo', area: r.code ?? 'Exodology', look: exoLook(r.pathId), title: r.title ?? '', detail: r.moduleTitle ?? '', href: lessonHref(r.pathId, r.lessonId),
        second: { href: courseHomeHref(r.pathId, 'content'), label: 'Course' }, at: Date.parse(r.at), progress: course ? pct(course.completed, course.lessons) : null,
        cta: r.status === 'IN_PROGRESS' ? 'Continue' : 'Start the lesson',
      })
    }
    for (const b of hub?.library.books.filter((x) => x.started && x.next && x.lastAt) ?? []) {
      pickups.push({ key: `book-${b.id}`, area: b.title, look: bookLook(b.id), title: b.next!.title, detail: `Module ${b.next!.number} of ${b.modules}`, href: bookHref(b.id), second: { href: courseHomeHref(b.id, 'content'), label: 'Course' }, at: Date.parse(b.lastAt!), progress: pct(b.completed, b.modules), cta: 'Open the book' })
    }
    const lastWork = data.work[0]
    if (lastWork) pickups.push({ key: `work-${lastWork.id}`, area: 'My Career', look: CAREER_LOOK, title: lastWork.title, detail: lastWork.place ?? 'Work post', href: '/my/career?view=page', at: Date.parse(lastWork.createdAt), progress: null, cta: 'Open' })
    pickups.sort((x, y) => y.at - x.at)

    // Work to do: what needs you now, then what to keep going on
    const todo: Todo[] = []
    for (const i of data.invites) todo.push({ key: `inv-${i.id}`, group: 'now', icon: Mail, ink: INITIATIVE_LOOK.ink, title: `Invite to ${i.project}`, detail: 'Initiative · Waiting for your answer', href: `/community/projects/${i.slug}` })
    for (const t of data.tasks) {
      todo.push({ key: `task-${t.id}`, group: 'now', icon: CheckCircle2, ink: INITIATIVE_LOOK.ink, title: t.title, detail: `${t.project}${t.due ? ` · Due ${shortDate(t.due)}` : ''}`, href: `/community/projects/${t.slug}` })
    }
    if (data.unread > 0) todo.push({ key: 'unread', group: 'now', icon: Bell, ink: 'text-rose-500', title: plural(data.unread, 'unread notification'), detail: 'Notifications', href: '/notifications' })
    if (hub) {
      for (const t of hub.exodology.todo.filter((x) => x.kind !== 'lesson')) {
        todo.push({ key: `exo-${t.kind}-${t.pathId}-${t.id}`, group: 'now', icon: t.kind === 'review' ? RotateCcw : ClipboardCheck, ink: exoLook(t.pathId).ink, title: t.title, detail: `${t.code ?? 'Exodology'} · ${t.kind === 'review' ? 'Review due' : 'Ready for the check'}`, href: t.kind === 'review' ? '/exodology/reviews' : checkHref(t.pathId, t.id) })
      }
      for (const q of hub.library.todo) {
        todo.push({ key: `lib-${q.bookId}-${q.key}`, group: 'now', icon: ClipboardCheck, ink: bookLook(q.bookId).ink, title: `${q.title} quiz`, detail: `${q.book} · ${q.retry ? 'Try again' : 'Quiz unlocked'}`, href: bookHref(q.bookId) })
      }
    }
    for (const a of data.articles.filter((x) => x.status === 'DRAFT')) {
      todo.push({ key: `draft-${a.id}`, group: 'keep', icon: PenLine, ink: ARTICLE_LOOK.ink, title: a.title || 'Untitled draft', detail: 'Article · Draft', href: `/articles/write?edit=${a.id}` })
    }
    if (hub) {
      for (const t of hub.exodology.todo.filter((x) => x.kind === 'lesson')) {
        todo.push({ key: `exo-lesson-${t.pathId}-${t.id}`, group: 'keep', icon: BookOpen, ink: exoLook(t.pathId).ink, title: t.title, detail: `${t.code ?? 'Exodology'} · Half done`, href: lessonHref(t.pathId, t.id) })
      }
    }
    if (!data.card) todo.push({ key: 'card', group: 'keep', icon: IdCard, ink: CAREER_LOOK.ink, title: 'Set up your business card', detail: 'My Career', href: '/my/career?view=page' })

    // Calendar: what is coming up in your initiatives and events, and reviews in your courses
    const events: Ev[] = [...data.events]
    if (hub) {
      const codeOf = (pathId: string) => hub.exodology.courses.find((c) => c.pathId === pathId)?.code ?? 'Exodology'
      for (const u of hub.exodology.upcoming) events.push({ key: `exo-${u.pathId}-${u.lessonId}`, due: u.due, label: `Review: ${u.title}`, where: codeOf(u.pathId), href: '/exodology/reviews' })
    }
    events.sort((a, b) => Date.parse(a.due) - Date.parse(b.due))

    // Active days from everything you did, learning included
    const activity = [
      ...data.activity,
      ...(hub ? [...hub.exodology.activity, ...hub.library.activity, ...hub.architecture.activity, ...hub.articles.activity] : []),
    ]
    const active = new Set(activity.map((iso) => dayKey(new Date(iso))))
    const today = new Date()
    const back = (n: number) => dayKey(new Date(today.getFullYear(), today.getMonth(), today.getDate() - n))
    let streak = 0
    for (let n = active.has(back(0)) ? 0 : 1; active.has(back(n)); n++) streak++
    let monthDays = 0
    for (let n = 0; n < 30; n++) if (active.has(back(n))) monthDays++

    return { pickups, todo, events, active, streak, monthDays }
  }, [data, hub])
}

function Home({ data, hub, demo, reload, setData }: { data: Data; hub: Hub | null; demo: boolean; reload: () => void; setData: (d: Data) => void }) {
  const m = useMerged(data, hub)
  const [fullProfile, setFullProfile] = useState(false)
  const fresh = data.activity.length === 0 && m.pickups.length === 0
  const name = data.firstName ?? hub?.firstName ?? null

  return (
    <>
      <header className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl">{fresh ? 'Welcome' : 'Welcome back'}{name ? `, ${name}` : ''}</h1>
        <div className="flex flex-wrap gap-1.5">
          {[
            { icon: Flame, label: `${m.streak} day streak`, ink: 'exo-ink-gold' },
            { icon: CalendarDays, label: `${m.monthDays} active days this month`, ink: 'exo-ink-violet' },
            { icon: Users, label: plural(data.counts.followers, 'follower'), ink: 'exo-ink-teal' },
          ].map(({ icon: Icon, label, ink }) => (
            <span key={label} className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)]/80 px-2.5 py-1 text-xs font-medium text-[var(--foreground)]">
              <Icon className={`h-3.5 w-3.5 ${ink}`} /> {label}
            </span>
          ))}
        </div>
      </header>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <div className="min-w-0 space-y-4">
          <Resume pickups={m.pickups} />
          <div className="space-y-4 lg:hidden">
            <BusinessCard data={data} demo={demo} onFullProfile={() => setFullProfile(true)} />
            <WorkToDo todo={m.todo} />
          </div>
          <MyWork data={data} hub={hub} demo={demo} onDeleted={reload} />
          <Activity data={data} demo={demo} />
        </div>
        <aside className="min-w-0 space-y-4">
          <div className="hidden space-y-4 lg:block">
            <BusinessCard data={data} demo={demo} onFullProfile={() => setFullProfile(true)} />
            <WorkToDo todo={m.todo} />
          </div>
          <Calendar active={m.active} events={m.events} />
          <Notifications data={data} />
          <People data={data} demo={demo} setData={setData} />
          <Goals data={data} />
        </aside>
      </div>

      {fullProfile && !demo && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm" onClick={() => setFullProfile(false)}>
          <div className="my-8 w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <ProfileBusinessCard userId={data.user.id} onClose={() => setFullProfile(false)} onSave={() => { setFullProfile(false); reload() }} isFullView />
          </div>
        </div>
      )}
    </>
  )
}

/* Where to pick up: one row, the newest thing anywhere on the site */
function Resume({ pickups }: { pickups: Pickup[] }) {
  const main = pickups[0]
  if (!main) {
    return (
      <section className={`${panel} flex flex-col gap-3 p-4 sm:flex-row sm:items-center`}>
        <div className="min-w-0 flex-1">
          <p className="mb-0.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--muted-foreground)]">Start here</p>
          <h2 className="text-lg font-semibold leading-snug text-[var(--foreground)]">Join an initiative, write, or start a course</h2>
          <p className="text-xs text-[var(--muted-foreground)]">Everything you do on Projxodus collects on this page.</p>
        </div>
        <Link href="/community/projects" className={btnPrimary}><Rocket className="h-4 w-4" /> Browse initiatives</Link>
      </section>
    )
  }
  const Icon = main.look.icon
  return (
    <section className={`relative overflow-hidden ${panel}`}>
      <div className={`h-1 bg-gradient-to-r ${main.look.band}`} aria-hidden="true" />
      <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:gap-4">
        <span className={`hidden h-12 w-12 flex-none items-center justify-center rounded-xl bg-gradient-to-br sm:flex ${main.look.band}`}><Icon className="h-6 w-6 text-white" /></span>
        <div className="min-w-0 flex-1">
          <p className="mb-0.5 flex flex-wrap items-center gap-x-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--muted-foreground)]">
            <span className={main.look.ink}>{main.area}</span><span aria-hidden="true">·</span><span>Pick up where you left off</span>
          </p>
          <h2 className="truncate text-lg font-semibold leading-snug text-[var(--foreground)]">{main.title}</h2>
          <p className="truncate text-xs text-[var(--muted-foreground)]">{main.detail}{main.progress != null ? ` · ${main.progress}% of the course done` : ''}</p>
          {main.progress != null && <div className="mt-2 max-w-md"><Bar value={main.progress} className={main.look.bar} /></div>}
        </div>
        <div className="flex flex-none gap-2">
          <Link href={main.href} className={`${btnPrimary} flex-1 sm:flex-none`}><Play className="h-4 w-4" /> {main.cta}</Link>
          {main.second && <Link href={main.second.href} className="no-min-size inline-flex h-10 items-center rounded-lg border border-[var(--border)] px-3 text-sm font-medium text-[var(--foreground)] hover:bg-[var(--muted)]">{main.second.label}</Link>}
        </div>
      </div>
    </section>
  )
}

/* Your work as tiles, newest first, with a tab for each part of the site */
type Group = 'initiatives' | 'articles' | 'discussions' | 'career' | 'learning'
type Filter = 'all' | Group
type Removal = { type: 'project' | 'article' | 'discussion'; id: string; title: string }
type Tile = { key: string; group: Group; href: string; look: Look; chip: string; title: string; foot: string; tag?: string; image?: string | null; progress: number | null; at: number; remove?: Removal }

function MyWork({ data, hub, demo, onDeleted }: { data: Data; hub: Hub | null; demo: boolean; onDeleted: () => void }) {
  const tiles = useMemo(() => {
    const list: Tile[] = [
      ...data.initiatives.map((i): Tile => ({
        key: `i-${i.id}`, group: 'initiatives', href: `/community/projects/${i.slug}`, look: INITIATIVE_LOOK, chip: 'Initiative', title: i.name, image: i.coverImage,
        foot: `${ROLE_WORD[i.role] ?? 'Member'} · ${plural(i.members, 'member')}`, tag: STATUS_WORD[i.status], progress: null, at: Date.parse(i.updatedAt),
        remove: i.mine ? { type: 'project', id: i.id, title: i.name } : undefined,
      })),
      ...data.articles.map((a): Tile => ({
        key: `a-${a.id}`, group: 'articles', href: a.status === 'PUBLISHED' ? `/articles/${a.slug}` : `/articles/write?edit=${a.id}`, look: WRITE_LOOK, chip: 'Article', title: a.title || 'Untitled draft', image: a.coverImage,
        foot: a.status === 'PUBLISHED' ? `${plural(a.views, 'view')}${a.readTime ? ` · ${a.readTime} min read` : ''}` : 'Not published yet', tag: a.status === 'PUBLISHED' ? undefined : 'Draft', progress: null, at: Date.parse(a.updatedAt),
        remove: { type: 'article', id: a.id, title: a.title },
      })),
      ...data.posts.map((p): Tile => ({
        key: `p-${p.id}`, group: 'discussions', href: `/community/discussions/${p.id}`, look: POST_LOOK, chip: p.where ?? 'Discussion', title: p.title,
        foot: `${plural(p.likes, 'like')} · ${plural(p.comments, 'reply', 'replies')}`, progress: null, at: Date.parse(p.createdAt),
        remove: { type: 'discussion', id: p.id, title: p.title },
      })),
      ...data.work.map((w): Tile => ({
        key: `w-${w.id}`, group: 'career', href: '/my/career?view=page', look: CAREER_LOOK, chip: 'My Career', title: w.title, image: w.photo,
        foot: w.place ?? 'Work post', tag: w.pinned ? 'Pinned' : undefined, progress: null, at: Date.parse(w.createdAt),
      })),
      ...(hub ? allCourses(hub).filter((c) => c.started).map((c): Tile => ({
        key: `c-${c.id}`, group: 'learning', href: courseHomeHref(c.id), look: c.look, chip: c.code ?? 'Course', title: c.title,
        foot: `${c.progress}% done`, progress: c.progress, at: c.at,
      })) : []),
    ]
    return list.sort((a, b) => b.at - a.at)
  }, [data, hub])

  const [filter, setFilter] = useState<Filter>('all')
  const [all, setAll] = useState(false)
  const [remove, setRemove] = useState<Removal | null>(null)
  const [busy, setBusy] = useState(false)
  const count = (g: Group) => tiles.filter((t) => t.group === g).length
  const matching = filter === 'all' ? tiles : tiles.filter((t) => t.group === filter)
  const shown = all ? matching : matching.slice(0, 9)
  const TABS: { id: Filter; label: string }[] = [
    { id: 'all', label: `All (${tiles.length})` },
    { id: 'initiatives', label: `Initiatives (${count('initiatives')})` },
    { id: 'articles', label: `Articles (${count('articles')})` },
    { id: 'discussions', label: `Discussions (${count('discussions')})` },
    { id: 'career', label: `My Career (${count('career')})` },
    { id: 'learning', label: `Learning (${count('learning')})` },
  ]
  const EMPTY: Record<Filter, { text: string; href: string; label: string }> = {
    all: { text: 'Nothing here yet.', href: '/community/projects', label: 'Browse initiatives' },
    initiatives: { text: 'Initiatives you start or join show up here.', href: '/community/projects', label: 'Browse initiatives' },
    articles: { text: 'Articles and drafts you write show up here.', href: '/articles/write', label: 'Write an article' },
    discussions: { text: 'Discussions you post show up here.', href: '/community/forum/new', label: 'Start a discussion' },
    career: { text: 'Work you add to My Career shows up here.', href: '/my/career?post=1', label: 'Add work' },
    learning: { text: 'Courses you start show up here.', href: '/my/learning', label: 'Open My Learning' },
  }

  const doDelete = async () => {
    if (!remove) return
    setBusy(true)
    const url = remove.type === 'project' ? `/api/projects/${remove.id}` : remove.type === 'article' ? `/api/articles/${remove.id}` : `/api/social/post/${remove.id}`
    try {
      const r = await fetch(url, { method: 'DELETE' })
      if (r.ok) { setRemove(null); onDeleted() }
    } finally { setBusy(false) }
  }

  return (
    <section aria-labelledby="my-work" className={`${panel} p-3 sm:p-4`}>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <LayoutGrid className="h-4 w-4 text-[var(--muted-foreground)]" />
        <h2 id="my-work" className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--muted-foreground)]">My work</h2>
        <div className={`flex w-full gap-1 overflow-x-auto rounded-lg bg-[var(--muted)]/50 p-0.5 sm:ml-auto sm:w-auto ${hideScrollbar}`} role="tablist" aria-label="Show work">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={filter === t.id}
              onClick={() => { setFilter(t.id); setAll(false) }}
              className={`no-min-size flex-none whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${filter === t.id ? 'bg-[var(--card)] text-[var(--foreground)] shadow-sm' : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
      {shown.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[var(--border)] p-5 text-center">
          <p className="mb-3 text-sm text-[var(--muted-foreground)]">{EMPTY[filter].text}</p>
          <Link href={EMPTY[filter].href} className={btnQuiet}>{EMPTY[filter].label}</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2.5 sm:gap-3 xl:grid-cols-3">
          {shown.map((t) => {
            const Icon = t.look.icon
            return (
              <div key={t.key} className="group relative flex flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card)] transition-shadow hover:shadow-lg">
                <Link href={t.href} className="no-min-size flex flex-1 flex-col">
                  <div className={`relative h-14 flex-none bg-gradient-to-br sm:h-16 ${t.look.band}`}>
                    {t.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={t.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-80" />
                    ) : <BannerArt art={t.look.art} />}
                    <span className="absolute left-2 top-2 inline-flex max-w-[80%] items-center gap-1 truncate rounded-full bg-black/30 px-2 py-0.5 text-[10px] font-semibold tracking-[0.08em] text-white">
                      <Icon className="h-3 w-3 flex-none" /> <span className="truncate">{t.chip}</span>
                    </span>
                    {t.tag && <span className="absolute bottom-1.5 right-2 rounded-full bg-black/30 px-1.5 py-0.5 text-[10px] font-semibold text-white">{t.tag}</span>}
                  </div>
                  <div className="flex flex-1 flex-col p-2.5 sm:p-3">
                    <h3 className="line-clamp-2 text-[13px] font-semibold leading-snug text-[var(--foreground)] group-hover:underline sm:text-sm">{t.title}</h3>
                    <div className="mt-auto pt-2">
                      {t.progress != null && <Bar value={t.progress} className={t.look.bar} />}
                      <p className="mt-1 truncate text-[11px] text-[var(--muted-foreground)]">{t.foot}</p>
                    </div>
                  </div>
                </Link>
                {t.remove && !demo && (
                  <button
                    type="button"
                    onClick={() => setRemove(t.remove ?? null)}
                    aria-label={`Delete ${t.title}`}
                    className="no-min-size absolute right-1.5 top-1.5 rounded-md bg-black/30 p-1 text-white opacity-0 transition-opacity hover:bg-red-600/80 focus:opacity-100 group-hover:opacity-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            )
          })}
        </div>
      )}
      {matching.length > 9 && (
        <button type="button" onClick={() => setAll((a) => !a)} className={`${linkQuiet} mt-3 inline-flex items-center gap-1`}>{all ? 'Show less' : `Show all ${matching.length}`} <ArrowRight className="h-3 w-3" /></button>
      )}
      <DeleteConfirmationModal
        isOpen={!!remove}
        onClose={() => setRemove(null)}
        onConfirm={doDelete}
        title={remove?.type === 'project' ? 'Delete initiative' : remove?.type === 'article' ? 'Delete article' : 'Delete post'}
        description={remove?.type === 'project' ? 'This permanently deletes the initiative and removes its members.' : remove?.type === 'article' ? 'This permanently deletes the article.' : 'This permanently deletes the post and its replies.'}
        isLoading={busy}
      />
    </section>
  )
}

/* The network feed and your numbers, each loaded when its tab opens */
const FEED_ICON: Record<string, LucideIcon> = { article: Newspaper, post: MessagesSquare, project: Rocket, follower: UserPlus, learning: GraduationCap }
const FEED_VERB: Record<string, string> = { article: 'published an article', post: 'posted', project: 'started an initiative', follower: '', learning: 'finished a module' }
const feedHref = (h: string) => h.replace(/^\/projects\//, '/community/projects/').replace(/^\/social\/post\//, '/community/discussions/').replace(/^\/learn\/[^/]+$/, '/learn')

function Activity({ data, demo }: { data: Data; demo: boolean }) {
  const [tab, setTab] = useState<'network' | 'numbers'>('network')
  const [feed, setFeed] = useState<FeedItem[] | null>(data.extras?.network ?? null)
  const [nums, setNums] = useState<Analytics | null>(data.extras?.analytics ?? null)
  useEffect(() => {
    if (demo) return
    if (tab === 'network' && feed === null) {
      fetch('/api/users/activity-feed').then((r) => r.json()).then((j) => setFeed(j.success ? j.data : [])).catch(() => setFeed([]))
    }
    if (tab === 'numbers' && nums === null) {
      fetch('/api/users/analytics').then((r) => r.json()).then((j) => { if (j.success) setNums(j.data) }).catch(() => {})
    }
  }, [tab, feed, nums, demo])

  return (
    <section aria-labelledby="activity" className={`${panel} p-3 sm:p-4`}>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Zap className="h-4 w-4 text-[var(--muted-foreground)]" />
        <h2 id="activity" className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--muted-foreground)]">Activity</h2>
        <div className="ml-auto flex gap-1 rounded-lg bg-[var(--muted)]/50 p-0.5" role="tablist" aria-label="Show activity">
          {([['network', 'People you follow'], ['numbers', 'Your numbers']] as const).map(([id, label]) => (
            <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)}
              className={`no-min-size whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${tab === id ? 'bg-[var(--card)] text-[var(--foreground)] shadow-sm' : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'}`}>
              {label}
            </button>
          ))}
        </div>
      </div>
      {tab === 'network' ? (
        feed === null ? <div className="h-24 animate-pulse rounded-xl bg-[var(--muted)]/40" /> : feed.length === 0 ? (
          <p className="text-sm text-[var(--muted-foreground)]">Follow people in the <Link href="/fishbowl" className="underline">Fish Tank</Link> and what they share shows up here.</p>
        ) : (
          <ul className="-mx-2">
            {feed.slice(0, 6).map((f) => {
              const Icon = FEED_ICON[f.type] ?? Zap
              return (
                <li key={`${f.type}-${f.id}`}>
                  <Link href={feedHref(f.href)} className="no-min-size flex items-start gap-2.5 rounded-lg px-2 py-1.5 transition-colors hover:bg-[var(--muted)]/50">
                    <Icon className="mt-0.5 h-4 w-4 flex-none text-[var(--muted-foreground)]" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-[var(--foreground)]">{f.title}</span>
                      <span className="block truncate text-[11px] text-[var(--muted-foreground)]">{f.type === 'follower' ? 'New follower' : `${f.author?.name ?? 'Someone'} ${FEED_VERB[f.type] ?? ''}`} · {shortDate(f.createdAt)}</span>
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        )
      ) : nums === null ? <div className="h-24 animate-pulse rounded-xl bg-[var(--muted)]/40" /> : (
        <>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { label: 'Article views', value: nums.articles.totalViews, note: `${nums.engagement.last30days.articleViews} in 30 days` },
              { label: 'Post likes', value: nums.posts.totalLikes, note: `${nums.engagement.last30days.postLikes} in 30 days` },
              { label: 'Followers', value: nums.connections.followers, note: `${nums.engagement.last30days.newFollowers} new in 30 days` },
              { label: 'Initiatives', value: nums.projects.total, note: `${nums.projects.created} started by you` },
            ].map((s) => (
              <div key={s.label} className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-3">
                <p className="text-[11px] font-medium text-[var(--muted-foreground)]">{s.label}</p>
                <p className="text-xl font-semibold tabular-nums text-[var(--foreground)]">{s.value.toLocaleString()}</p>
                <p className="truncate text-[10px] text-[var(--muted-foreground)]">{s.note}</p>
              </div>
            ))}
          </div>
          <p className="mt-2 text-xs text-[var(--muted-foreground)]">
            {plural(nums.articles.published, 'article')} published, {plural(nums.articles.drafts, 'draft')}, {plural(nums.posts.total, 'post')}, {plural(nums.connections.mutual, 'mutual follow')}.
            {' '}<Link href="/my/analytics" className="underline">All analytics</Link>
          </p>
        </>
      )}
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Side column                                                          */
/* ------------------------------------------------------------------ */

/* The business card comes from My Career, so it is the same card people see there */
function BusinessCard({ data, demo, onFullProfile }: { data: Data; demo: boolean; onFullProfile: () => void }) {
  const c = data.card
  const initials = data.user.name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase()
  const small = 'no-min-size inline-flex h-8 items-center justify-center gap-1 rounded-lg border border-[var(--border)] text-xs font-medium text-[var(--foreground)] hover:bg-[var(--muted)] disabled:opacity-50'
  return (
    <Widget icon={IdCard} title="Business card" action={<Link href="/my/career?view=page" className={linkQuiet}>My Career</Link>}>
      <div className="flex items-start gap-3">
        <span className="relative flex h-12 w-12 flex-none items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-amber-300/70 via-orange-500/50 to-rose-500/45 text-sm font-semibold text-white">
          {data.user.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={data.user.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
          ) : initials}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-[var(--foreground)]">{data.user.name}</p>
          <p className="line-clamp-2 text-xs text-[var(--muted-foreground)]">{c?.headline || data.user.headline || 'Add a headline on My Career'}</p>
          {(c?.serviceArea || data.user.location) && (
            <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-[var(--muted-foreground)]"><MapPin className="h-3 w-3" /> {c?.serviceArea || data.user.location}</p>
          )}
        </div>
        {c && (demo ? (
          <span className="flex h-14 w-14 flex-none items-center justify-center rounded-lg border border-[var(--border)] bg-white"><QrCode className="h-9 w-9 text-black/70" /></span>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={`/api/career/qr/${c.handle}`} alt="QR code for your My Career page" className="h-14 w-14 flex-none rounded-lg border border-[var(--border)] bg-white p-0.5" />
        ))}
      </div>
      {c && c.trades.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1">
          {c.trades.slice(0, 4).map((t) => <span key={t} className="rounded-full bg-[var(--muted)]/60 px-2 py-0.5 text-[10px] font-medium text-[var(--foreground)]">#{t}</span>)}
        </div>
      )}
      <p className="mt-2 text-[11px] text-[var(--muted-foreground)]">
        {plural(data.counts.followers, 'follower')} · {data.counts.following} following{c ? ` · ${plural(c.workCount, 'work post')}` : ''}
      </p>
      {c ? (
        <div className="mt-2.5 grid grid-cols-3 gap-1.5">
          <Link href={`/career/${c.handle}`} className={small}><ExternalLink className="h-3.5 w-3.5" /> Public</Link>
          <Link href={`/career/${c.handle}/print`} className={small}><Printer className="h-3.5 w-3.5" /> Print</Link>
          <button type="button" onClick={onFullProfile} disabled={demo} className={small}><IdCard className="h-3.5 w-3.5" /> Profile</button>
        </div>
      ) : (
        <Link href="/my/career?view=page" className={`${btnQuiet} mt-2.5 w-full`}><Hammer className="h-4 w-4" /> Set up your card on My Career</Link>
      )}
    </Widget>
  )
}

function WorkToDo({ todo }: { todo: Todo[] }) {
  const [all, setAll] = useState(false)
  const limit = all ? todo.length : 5
  const now = todo.filter((t) => t.group === 'now')
  const keep = todo.filter((t) => t.group === 'keep')
  const groups = [
    { id: 'now', label: 'Needs you', items: now.slice(0, limit) },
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
          {todo.length > 5 && <button type="button" onClick={() => setAll((a) => !a)} className={`${linkQuiet} mt-1`}>{all ? 'Show less' : `Show all ${todo.length}`}</button>}
        </>
      )}
    </Widget>
  )
}

/* Calendar: the days you were active, and what is coming up */
function Calendar({ active, events }: { active: Set<string>; events: Ev[] }) {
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
        return { d, inMonth: d.getMonth() === month.getMonth(), on: active.has(dayKey(d)), due: due.has(dayKey(d)), today: dayKey(d) === dayKey(today) }
      }),
    }
  }, [active, events, offset])
  const startOfToday = new Date(new Date().toDateString()).getTime()
  const coming = events.filter((e) => Date.parse(e.due) >= startOfToday).slice(0, 4)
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
        {days.cells.map(({ d, inMonth, on, due, today: t }) => (
          <span key={d.toISOString()} className={`relative flex h-8 items-center justify-center rounded-md text-[11px] tabular-nums ${!inMonth ? 'text-[var(--muted-foreground)]/35' : on ? 'bg-teal-500/80 font-semibold text-white' : 'text-[var(--muted-foreground)]'} ${t ? 'ring-2 ring-[var(--foreground)]/60' : ''}`}>
            {d.getDate()}
            {due && inMonth && <span className="absolute bottom-0.5 h-1 w-1 rounded-full bg-amber-500" aria-hidden="true" />}
          </span>
        ))}
      </div>
      <p className="mt-1.5 flex flex-wrap gap-x-3 text-[10px] text-[var(--muted-foreground)]">
        <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-teal-500/80" aria-hidden="true" /> Active</span>
        <span className="inline-flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-amber-500" aria-hidden="true" /> Coming up</span>
      </p>
      <div className="mt-3 border-t border-[var(--border)] pt-2.5">
        <p className="mb-1.5 text-[11px] font-semibold text-[var(--foreground)]">Upcoming events</p>
        {coming.length === 0 ? (
          <p className="text-xs text-[var(--muted-foreground)]">Nothing on the calendar in your initiatives or courses.</p>
        ) : (
          <ul className="space-y-1.5">
            {coming.map((e) => (
              <li key={e.key}>
                <Link href={e.href} className="no-min-size flex items-baseline gap-2 text-xs hover:underline">
                  <span className="w-20 flex-none text-[var(--muted-foreground)]">{shortDate(e.due)}</span>
                  <span className="min-w-0">
                    <span className="block truncate text-[var(--foreground)]">{e.label}</span>
                    <span className="block truncate text-[10px] text-[var(--muted-foreground)]">{e.where}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Widget>
  )
}

/* Notifications: the newest two, the rest on the notifications page */
function Notifications({ data }: { data: Data }) {
  const [all, setAll] = useState(false)
  const items = data.notices
  const shown = all ? items : items.slice(0, 2)
  return (
    <Widget icon={Bell} title={data.unread > 0 ? `Notifications · ${data.unread} new` : 'Notifications'} action={<Link href="/notifications" className={linkQuiet}>All</Link>}>
      {items.length === 0 ? (
        <p className="text-xs text-[var(--muted-foreground)]">Replies, follows and initiative updates show up here.</p>
      ) : (
        <ul className="space-y-2.5">
          {shown.map((n, i) => {
            const body = (
              <>
                <p className="flex items-baseline gap-1.5 text-sm font-semibold leading-snug text-[var(--foreground)]">
                  {!n.read && <span className="h-1.5 w-1.5 flex-none -translate-y-px rounded-full bg-rose-500" aria-label="New" />}
                  <span className="min-w-0">{n.title}</span>
                  <span className="ml-auto flex-none text-[11px] font-normal text-[var(--muted-foreground)]">{new Date(n.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                </p>
                <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-[var(--muted-foreground)]">{n.message}</p>
              </>
            )
            return (
              <li key={n.id} className={i > 0 ? 'border-t border-[var(--border)] pt-2.5' : ''}>
                {n.link && n.link.startsWith('/') ? <Link href={n.link} className="no-min-size block hover:opacity-80">{body}</Link> : body}
              </li>
            )
          })}
        </ul>
      )}
      {items.length > 2 && <button type="button" onClick={() => setAll((a) => !a)} className={`${linkQuiet} mt-2`}>{all ? 'Show less' : `Show ${items.length - 2} more`}</button>}
    </Widget>
  )
}

/* People: who you follow, people to meet, and your fish in the Fish Tank */
type Suggestion = { id: string; name: string | null; image: string | null; headline?: string | null }

function Avatar({ p }: { p: { name: string | null; image: string | null } }) {
  return (
    <span className="relative flex h-8 w-8 flex-none items-center justify-center overflow-hidden rounded-full border-2 border-[var(--card)] bg-gradient-to-br from-sky-300/70 via-blue-500/45 to-indigo-500/50 text-[11px] font-semibold text-white">
      {p.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={p.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
      ) : (p.name ?? '?').slice(0, 1).toUpperCase()}
    </span>
  )
}

function People({ data, demo, setData }: { data: Data; demo: boolean; setData: (d: Data) => void }) {
  const [suggest, setSuggest] = useState<Suggestion[] | null>(null)
  const [followed, setFollowed] = useState<Set<string>>(new Set())
  const [customize, setCustomize] = useState(false)
  const tier = getTierFromScore(data.fish.stockScore)
  const custom = (data.fish.customization as FishCustomization | null) ?? null

  const loadSuggestions = () => {
    if (demo) {
      setSuggest([{ id: 'd-s1', name: 'Morgan', image: null, headline: 'Also in Rain Gardens on Elm Street' }, { id: 'd-s2', name: 'Taylor', image: null, headline: 'Writes about salvaged materials' }])
      return
    }
    fetch('/api/network/suggestions?limit=3').then((r) => r.json()).then((j) => setSuggest(j.success ? j.data.suggestions : [])).catch(() => setSuggest([]))
  }
  const follow = async (id: string) => {
    if (demo) return
    const r = await fetch('/api/connections/follow', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ followingId: id }) })
    if (r.ok) setFollowed((s) => new Set(s).add(id))
  }
  const saveFish = async (c: FishCustomization) => {
    const r = await fetch('/api/fishbowl/personal/customize', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(c) })
    const j = await r.json()
    if (!j.success) throw new Error(j.error)
    setData({ ...data, fish: { ...data.fish, customization: c } })
    setCustomize(false)
  }

  return (
    <Widget icon={Users} title="People" action={<Link href="/fishbowl?view=directory" className={linkQuiet}>Find people</Link>}>
      <div className="grid grid-cols-2 gap-2 text-center">
        <div className="rounded-lg bg-[var(--muted)]/40 py-1.5"><p className="text-lg font-semibold tabular-nums text-[var(--foreground)]">{data.counts.followers}</p><p className="text-[10px] text-[var(--muted-foreground)]">Followers</p></div>
        <div className="rounded-lg bg-[var(--muted)]/40 py-1.5"><p className="text-lg font-semibold tabular-nums text-[var(--foreground)]">{data.counts.following}</p><p className="text-[10px] text-[var(--muted-foreground)]">Following</p></div>
      </div>
      {data.following.length > 0 && (
        <div className="mt-2.5 flex items-center">
          <div className="flex -space-x-2">{data.following.slice(0, 6).map((p) => <Link key={p.id} href={demo ? '/fishbowl' : `/profile/${p.id}`} title={p.name} className="no-min-size"><Avatar p={p} /></Link>)}</div>
          <span className="ml-2 text-[11px] text-[var(--muted-foreground)]">People you follow</span>
        </div>
      )}
      <div className="mt-2.5 border-t border-[var(--border)] pt-2.5">
        {suggest === null ? (
          <button type="button" onClick={loadSuggestions} className={`${linkQuiet} inline-flex items-center gap-1`}><UserPlus className="h-3.5 w-3.5" /> People you might know</button>
        ) : suggest.length === 0 ? (
          <p className="text-xs text-[var(--muted-foreground)]">No suggestions right now.</p>
        ) : (
          <ul className="space-y-1.5">
            {suggest.map((s) => (
              <li key={s.id} className="flex items-center gap-2">
                <Avatar p={s} />
                <span className="min-w-0 flex-1">
                  <Link href={demo ? '/fishbowl' : `/profile/${s.id}`} className="no-min-size block truncate text-sm font-medium text-[var(--foreground)] hover:underline">{s.name ?? 'Member'}</Link>
                  {s.headline && <span className="block truncate text-[10px] text-[var(--muted-foreground)]">{s.headline}</span>}
                </span>
                <button type="button" onClick={() => follow(s.id)} disabled={followed.has(s.id)} className="no-min-size rounded-md border border-[var(--border)] px-2 py-1 text-[11px] font-semibold text-[var(--foreground)] hover:bg-[var(--muted)] disabled:opacity-60">
                  {followed.has(s.id) ? 'Following' : 'Follow'}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="mt-2.5 flex items-center gap-2.5 rounded-xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 p-2">
        <span className="flex h-11 w-14 flex-none items-center justify-center"><FishSVG tier={tier} size={44} customization={custom} id="volition-fish" /></span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-medium text-[var(--foreground)]">Your fish: {getTierName(tier)}</span>
          <span className="block text-[11px] text-[var(--muted-foreground)]">Stock score {data.fish.stockScore}</span>
        </span>
        <div className="flex flex-col items-end gap-0.5">
          <Link href="/fishbowl" className={linkQuiet}>Fish Tank</Link>
          {!demo && <button type="button" onClick={() => setCustomize(true)} className={linkQuiet}>Change fish</button>}
        </div>
      </div>
      {customize && <FishCustomizer stockScore={data.fish.stockScore} currentCustomization={custom} onSave={saveFish} onClose={() => setCustomize(false)} />}
    </Widget>
  )
}

/* Goals and badges, like the certificates on My Learning */
function Goals({ data }: { data: Data }) {
  const earned = data.goals.filter((g) => g.current >= g.target).length
  const next = data.goals.filter((g) => g.current < g.target).slice(0, 3)
  return (
    <Widget icon={Award} title="Goals">
      {next.length > 0 && (
        <ul className="mb-2.5 space-y-2">
          {next.map((g) => (
            <li key={g.id}>
              <div className="mb-1 flex items-baseline justify-between gap-2 text-xs">
                <span className="min-w-0 truncate font-medium text-[var(--foreground)]">{g.description}</span>
                <span className="flex-none tabular-nums text-[var(--muted-foreground)]">{Math.min(g.current, g.target)}/{g.target}</span>
              </div>
              <Bar value={pct(Math.min(g.current, g.target), g.target)} className="bg-emerald-500" />
            </li>
          ))}
        </ul>
      )}
      <p className="flex items-center justify-between gap-2 text-xs text-[var(--muted-foreground)]">
        <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 exo-ink-teal" /> Goals reached</span>
        <span className="font-medium tabular-nums text-[var(--foreground)]">{earned} of {data.goals.length}</span>
      </p>
      <p className="mt-1 flex items-center justify-between gap-2 text-xs text-[var(--muted-foreground)]">
        <span className="inline-flex items-center gap-1.5"><Award className="h-3.5 w-3.5 exo-ink-rose" /> Badges earned</span>
        <span className="font-medium tabular-nums text-[var(--foreground)]">{data.badges.length}</span>
      </p>
      <p className="mt-1 flex items-center justify-between gap-2 text-xs text-[var(--muted-foreground)]">
        <span className="inline-flex items-center gap-1.5"><BarChart3 className="h-3.5 w-3.5 exo-ink-violet" /> Courses and certificates</span>
        <Link href="/my/learning" className="no-min-size font-medium text-[var(--foreground)] hover:underline">My Learning</Link>
      </p>
    </Widget>
  )
}
