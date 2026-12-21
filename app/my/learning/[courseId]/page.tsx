'use client'

/**
 * A course's home inside My Learning, laid out like a course in RIT myCourses: the course
 * banner, then the course nav bar (Course Home, Content, Calendar, Progress). Content works like
 * myCourses' Content tool: a table of contents of the modules on the left, the chosen module's
 * topics on the right with what is done ticked off.
 *
 * Works for the four Exodology courses (by path id) and the six library books (by topic id).
 */

import { useEffect, useMemo, useState, type ChangeEvent, type ReactNode } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import {
  ArrowRight, BookOpen, CalendarDays, CheckCircle2, ChevronRight, Circle, ClipboardCheck, Clock, Home as HomeIcon,
  ListChecks, MessagesSquare, NotebookPen, Play, RotateCcw, Sparkles, Target, TrendingUp,
} from 'lucide-react'
import ExodologyBackdrop from '@/components/exodology/ExodologyBackdrop'
import {
  BannerArt, Bar, HubFrame, LoadFailed, Widget, bookHref, bookLook, btnPrimary, btnQuiet, checkHref, dayKey, exoLook,
  hideScrollbar, lessonHref, linkQuiet, moduleHref, panel, pct, plural, shortDate, useHub,
  type Book, type Course, type Hub, type Look,
} from '@/components/learning/hub/shared'

type Tab = 'home' | 'content' | 'calendar' | 'progress'
const TABS: { id: Tab; label: string; icon: typeof HomeIcon }[] = [
  { id: 'home', label: 'Course Home', icon: HomeIcon },
  { id: 'content', label: 'Content', icon: BookOpen },
  { id: 'calendar', label: 'Calendar', icon: CalendarDays },
  { id: 'progress', label: 'Progress', icon: TrendingUp },
]

export default function CourseHome() {
  const { courseId } = useParams<{ courseId: string }>()
  const { data, failed, demo } = useHub()
  const [tab, setTab] = useState<Tab>('home')

  // The tab lives in the address (?tab=content), so links and the back button land on it
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get('tab') as Tab | null
    if (t && TABS.some((x) => x.id === t)) setTab(t)
  }, [])
  const pick = (t: Tab) => {
    setTab(t)
    const url = new URL(window.location.href)
    if (t === 'home') url.searchParams.delete('tab')
    else url.searchParams.set('tab', t)
    window.history.replaceState(null, '', url)
  }

  const course = data?.exodology.courses.find((c) => c.pathId === courseId)
  const book = data?.library.books.find((b) => b.id === courseId)

  return (
    <div className="exo-classroom min-h-screen">
      <ExodologyBackdrop />
      <HubFrame data={data} demo={demo} current={courseId}>
        {!data && !failed && <div className={`${panel} h-64 animate-pulse`} aria-busy="true" />}
        {failed && <LoadFailed />}
        {data && !course && !book && (
          <div className={`${panel} p-6 text-center text-sm text-[var(--muted-foreground)]`}>
            That course is not here. <Link href="/my/learning" className="underline">Back to My Learning</Link>
          </div>
        )}
        {data && (course || book) && (
          <>
            <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-1.5 text-xs text-[var(--muted-foreground)]">
              <Link href="/my/learning" className="no-min-size text-[var(--muted-foreground)] hover:text-[var(--foreground)]">My Learning</Link>
              <ChevronRight className="h-3 w-3" />
              <span className="text-[var(--foreground)]" aria-current="page">{course?.code ?? book!.title}</span>
            </nav>
            <Banner course={course} book={book} />
            {/* The course nav bar */}
            <div className={`${panel} mb-4 mt-3 flex gap-1 overflow-x-auto p-1 ${hideScrollbar}`} role="tablist" aria-label="Course">
              {TABS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={tab === id}
                  onClick={() => pick(id)}
                  className={`no-min-size flex flex-none items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium transition-colors ${tab === id ? 'bg-[var(--muted)] text-[var(--foreground)]' : 'text-[var(--muted-foreground)] hover:bg-[var(--muted)]/50 hover:text-[var(--foreground)]'}`}
                >
                  <Icon className="h-4 w-4" /> {label}
                </button>
              ))}
            </div>
            {course && tab === 'home' && <ExoHome data={data} course={course} onTab={pick} />}
            {course && tab === 'content' && <ExoContent course={course} />}
            {course && tab === 'calendar' && <CourseCalendar activity={course.activity} events={data.exodology.upcoming.filter((u) => u.pathId === course.pathId).map((u) => ({ due: u.due, label: `Review: ${u.title}` }))} />}
            {course && tab === 'progress' && <ExoProgress data={data} course={course} />}
            {book && tab === 'home' && <BookHome data={data} book={book} onTab={pick} />}
            {book && tab === 'content' && <BookContent book={book} />}
            {book && tab === 'calendar' && <CourseCalendar activity={book.activity} events={[]} />}
            {book && tab === 'progress' && <BookProgress book={book} />}
          </>
        )}
      </HubFrame>
    </div>
  )
}

/* The course banner, like a course image in myCourses */
function Banner({ course, book }: { course?: Course; book?: Book }) {
  const look: Look = course ? exoLook(course.pathId) : bookLook(book!.id)
  const Icon = look.icon
  const progress = course ? pct(course.completed, course.lessons) : pct(book!.completed, book!.modules)
  return (
    <header className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${look.band}`}>
      <BannerArt art={look.art} />
      <div className="relative flex items-end justify-between gap-3 p-4 sm:p-5">
        <div className="min-w-0">
          <span className="mb-1.5 inline-flex items-center gap-1.5 rounded-full bg-black/25 px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.1em] text-white">
            <Icon className="h-3.5 w-3.5" /> {course ? course.code : 'Library · Digital Scroll'}
          </span>
          <h1 className="text-2xl font-semibold tracking-tight text-white drop-shadow sm:text-3xl">{course ? course.title : book!.title}</h1>
          <p className="text-xs text-white/85">{course ? `${course.level} · ${plural(course.modules.length, 'module')} · ${course.studyTime}` : `${plural(book!.modules, 'module')}`}</p>
        </div>
        <span className="flex-none rounded-full bg-white/85 px-2.5 py-1 text-xs font-semibold tabular-nums text-neutral-800">{progress}% done</span>
      </div>
    </header>
  )
}

/* ------------------------------------------------------------------ */
/* Exodology course                                                     */
/* ------------------------------------------------------------------ */

function ExoHome({ data, course, onTab }: { data: Hub; course: Course; onTab: (t: Tab) => void }) {
  const look = exoLook(course.pathId)
  const next = course.next
  const mod = next ? course.modules.find((m) => m.id === next.moduleId) : undefined
  const todo = data.exodology.todo.filter((t) => t.pathId === course.pathId)
  const upcoming = data.exodology.upcoming.filter((u) => u.pathId === course.pathId)
  const [allOutcomes, setAllOutcomes] = useState(false)
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_19rem]">
      <div className="min-w-0 space-y-4">
        {next ? (
          <section className={`${panel} p-4`}>
            <p className="mb-0.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--muted-foreground)]">
              <span className={look.ink}>{course.started ? 'Up next' : 'Start here'}</span>{mod ? ` · Week ${mod.week} · ${mod.title}` : ''}
            </p>
            <h2 className="text-lg font-semibold text-[var(--foreground)]">{next.title}</h2>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
              <Link href={lessonHref(course.pathId, next.lessonId)} className={btnPrimary}><Play className="h-4 w-4" /> {course.started ? 'Continue' : 'Start the course'}</Link>
              <div className="grid grid-cols-4 gap-1 rounded-xl border border-[var(--border)] bg-[var(--muted)]/40 p-1 sm:ml-auto">
                {[
                  { href: moduleHref(course.pathId, next.moduleId, 'notebook'), icon: NotebookPen, label: 'Notebook' },
                  { href: moduleHref(course.pathId, next.moduleId, 'discussion'), icon: MessagesSquare, label: 'Discuss' },
                  { href: moduleHref(course.pathId, next.moduleId, 'practice'), icon: Sparkles, label: 'Practice' },
                  mod?.hasCheck ? { href: checkHref(course.pathId, next.moduleId), icon: ClipboardCheck, label: 'Check' } : { href: moduleHref(course.pathId, next.moduleId), icon: BookOpen, label: 'Module' },
                ].map(({ href, icon: I, label }) => (
                  <Link key={label} href={href} className="no-min-size flex flex-col items-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-medium text-[var(--muted-foreground)] transition-colors hover:bg-[var(--card)] hover:text-[var(--foreground)]">
                    <I className="h-4 w-4" /> {label}
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ) : (
          <section className={`${panel} p-4 text-sm text-[var(--foreground)]`}>Every lesson in this course is done. <Link href="/exodology/certifications" className="underline">See your certificate</Link></section>
        )}

        <section className={`${panel} p-4`}>
          <h2 className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--muted-foreground)]">About this course</h2>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:grid-cols-4">
            {[
              ['Level', course.level],
              ['Study time', course.studyTime],
              ['Before this', course.prerequisite],
              ['Certificate', course.credential],
            ].map(([k, v]) => (
              <div key={k}><dt className="text-[var(--muted-foreground)]">{k}</dt><dd className="font-medium text-[var(--foreground)]">{v}</dd></div>
            ))}
          </dl>
          <p className="mb-1 mt-3 text-xs font-semibold text-[var(--foreground)]">By the end you can</p>
          <ul className="space-y-1 text-xs leading-relaxed text-[var(--muted-foreground)]">
            {(allOutcomes ? course.outcomes : course.outcomes.slice(0, 3)).map((o) => (
              <li key={o} className="flex gap-2"><Target className={`mt-0.5 h-3 w-3 flex-none ${look.ink}`} /> {o}</li>
            ))}
          </ul>
          {course.outcomes.length > 3 && (
            <button type="button" onClick={() => setAllOutcomes((a) => !a)} className={`${linkQuiet} mt-1.5`}>{allOutcomes ? 'Show less' : `Show all ${course.outcomes.length}`}</button>
          )}
          <div className="mt-3 flex flex-wrap gap-2 border-t border-[var(--border)] pt-3">
            <button type="button" onClick={() => onTab('content')} className={`${btnQuiet} h-9`}><ListChecks className="h-4 w-4" /> Content</button>
            <Link href={`/exodology/paths/${course.pathId}`} className={`${btnQuiet} h-9`}>Open the course page <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </section>
      </div>

      <aside className="min-w-0 space-y-4">
        <Widget icon={ListChecks} title="Work to do">
          {todo.length === 0 ? <p className="text-xs text-[var(--muted-foreground)]">Nothing due in this course.</p> : (
            <ul className="-mx-2">
              {todo.map((t) => (
                <li key={`${t.kind}-${t.id}`}>
                  <Link href={t.kind === 'review' ? '/exodology/reviews' : t.kind === 'check' ? checkHref(t.pathId, t.id) : lessonHref(t.pathId, t.id)} className="no-min-size flex items-start gap-2.5 rounded-lg px-2 py-1.5 hover:bg-[var(--muted)]/50">
                    {t.kind === 'review' ? <RotateCcw className={`mt-0.5 h-4 w-4 flex-none ${look.ink}`} /> : t.kind === 'check' ? <ClipboardCheck className={`mt-0.5 h-4 w-4 flex-none ${look.ink}`} /> : <BookOpen className={`mt-0.5 h-4 w-4 flex-none ${look.ink}`} />}
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium text-[var(--foreground)]">{t.title}</span>
                      <span className="block text-[11px] text-[var(--muted-foreground)]">{t.kind === 'review' ? 'Review due' : t.kind === 'check' ? 'Ready for the check' : 'Half done'}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Widget>
        <Widget icon={CalendarDays} title="Upcoming events" action={<button type="button" onClick={() => onTab('calendar')} className={linkQuiet}>Calendar</button>}>
          {upcoming.length === 0 ? <p className="text-xs text-[var(--muted-foreground)]">Nothing scheduled this week. Lessons you finish come back for a short review.</p> : (
            <ul className="space-y-1">
              {upcoming.slice(0, 4).map((u) => (
                <li key={u.lessonId} className="flex items-baseline gap-2 text-xs">
                  <span className="w-20 flex-none text-[var(--muted-foreground)]">{shortDate(u.due)}</span>
                  <span className="min-w-0 truncate text-[var(--foreground)]">Review: {u.title}</span>
                </li>
              ))}
            </ul>
          )}
        </Widget>
      </aside>
    </div>
  )
}

/* Content, like myCourses' Content tool: the table of contents, then the chosen module */
function ExoContent({ course }: { course: Course }) {
  const look = exoLook(course.pathId)
  const [pickId, setPickId] = useState(course.currentModule?.id ?? course.modules[0]?.id)
  const mod = course.modules.find((m) => m.id === pickId) ?? course.modules[0]
  if (!mod) return null
  const topics = mod.lessonList.length + (mod.hasCheck ? 1 : 0)
  const doneTopics = mod.lessonsDone + (mod.checkPassed ? 1 : 0)
  return (
    <ContentLayout
      toc={course.modules.map((m) => ({
        id: m.id, title: m.title, sub: `Week ${m.week}`,
        count: m.lessons > 0 ? `${m.lessonsDone + (m.checkPassed ? 1 : 0)}/${m.lessons + (m.hasCheck ? 1 : 0)}` : '',
        done: m.lessons > 0 && m.lessonsDone === m.lessons && (!m.hasCheck || m.checkPassed), here: course.currentModule?.id === m.id,
      }))}
      picked={mod.id}
      onPick={setPickId}
      ink={look.ink}
    >
      <div className="border-b border-[var(--border)] p-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--muted-foreground)]">Week {mod.week}</p>
        <h2 className="text-lg font-semibold text-[var(--foreground)]">{mod.title}</h2>
        {topics > 0 && (
          <>
            <div className="mt-2 max-w-sm"><Bar value={pct(doneTopics, topics)} className={look.bar} /></div>
            <p className="mt-1 text-[11px] text-[var(--muted-foreground)]">{doneTopics} of {topics} topics complete</p>
          </>
        )}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {[
            { href: moduleHref(course.pathId, mod.id, 'notebook'), icon: NotebookPen, label: 'Notebook' },
            { href: moduleHref(course.pathId, mod.id, 'discussion'), icon: MessagesSquare, label: 'Discussion' },
            { href: moduleHref(course.pathId, mod.id, 'practice'), icon: Sparkles, label: 'Practice' },
          ].map(({ href, icon: I, label }) => (
            <Link key={label} href={href} className="no-min-size inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-2.5 py-1.5 text-xs font-medium text-[var(--foreground)] hover:bg-[var(--muted)]">
              <I className="h-3.5 w-3.5" /> {label}
            </Link>
          ))}
        </div>
      </div>
      <ol className="divide-y divide-[var(--border)]">
        {mod.lessonList.map((l, i) => (
          <li key={l.id}>
            <Link href={lessonHref(course.pathId, l.id)} className="no-min-size flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-[var(--muted)]/50">
              <TopicIcon done={l.done} here={!l.done && l.opened} ink={look.ink} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm text-[var(--foreground)]">{l.title}</span>
                <span className="block text-[11px] text-[var(--muted-foreground)]">Lesson {i + 1}{l.done ? ' · Done' : l.opened ? ' · Started' : ''}</span>
              </span>
              <ChevronRight className="h-4 w-4 flex-none text-[var(--muted-foreground)]" />
            </Link>
          </li>
        ))}
        {mod.hasCheck && (
          <li>
            <Link href={checkHref(course.pathId, mod.id)} className="no-min-size flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-[var(--muted)]/50">
              {mod.checkPassed ? <CheckCircle2 className="h-4 w-4 flex-none exo-ink-teal" /> : <ClipboardCheck className={`h-4 w-4 flex-none ${look.ink}`} />}
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium text-[var(--foreground)]">Module check</span>
                <span className="block text-[11px] text-[var(--muted-foreground)]">{mod.checkPassed ? 'Passed' : mod.lessonsDone === mod.lessons ? 'Ready when you are' : 'After the lessons'}</span>
              </span>
              <ChevronRight className="h-4 w-4 flex-none text-[var(--muted-foreground)]" />
            </Link>
          </li>
        )}
        {mod.lessonList.length === 0 && !mod.hasCheck && (
          <li className="px-4 py-3 text-sm text-[var(--muted-foreground)]">Project work. <Link href={moduleHref(course.pathId, mod.id)} className="underline">Open the module</Link></li>
        )}
      </ol>
    </ContentLayout>
  )
}

function ExoProgress({ data, course }: { data: Hub; course: Course }) {
  const look = exoLook(course.pathId)
  const cert = data.exodology.certificates.find((c) => c.pathId === course.pathId)
  return (
    <div className="space-y-4">
      {cert && (
        <section className={`${panel} p-4`}>
          <div className="mb-1 flex items-baseline justify-between gap-2">
            <h2 className="text-sm font-semibold text-[var(--foreground)]">{cert.name} certificate</h2>
            <span className="text-xs tabular-nums text-[var(--muted-foreground)]">{cert.earnedAt ? 'Earned' : `${cert.completed} of ${cert.required}`}</span>
          </div>
          <Bar value={cert.earnedAt ? 100 : pct(cert.completed, cert.required)} className={look.bar} />
          <p className="mt-1 text-[11px] text-[var(--muted-foreground)]">Every lesson and module check counts toward it.</p>
        </section>
      )}
      <section className={`${panel} overflow-hidden`}>
        <table className="w-full text-left text-xs">
          <thead className="bg-[var(--muted)]/40 text-[var(--muted-foreground)]">
            <tr><th className="px-4 py-2 font-semibold">Module</th><th className="px-2 py-2 font-semibold">Lessons</th><th className="px-4 py-2 text-right font-semibold">Check</th></tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {course.modules.map((m) => (
              <tr key={m.id}>
                <td className="px-4 py-2 text-[var(--foreground)]">{m.title}</td>
                <td className="whitespace-nowrap px-2 py-2 tabular-nums text-[var(--muted-foreground)]">{m.lessons > 0 ? `${m.lessonsDone}/${m.lessons}` : 'Project'}</td>
                <td className="whitespace-nowrap px-4 py-2 text-right">{!m.hasCheck ? <span className="text-[var(--muted-foreground)]">None</span> : m.checkPassed ? <span className="font-semibold exo-ink-teal">Passed</span> : <span className="text-[var(--muted-foreground)]">Not yet</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Library book                                                         */
/* ------------------------------------------------------------------ */

function BookHome({ data, book, onTab }: { data: Hub; book: Book; onTab: (t: Tab) => void }) {
  const look = bookLook(book.id)
  const quizzes = data.library.todo.filter((q) => q.bookId === book.id)
  const [more, setMore] = useState(false)
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_19rem]">
      <div className="min-w-0 space-y-4">
        <section className={`${panel} p-4`}>
          <p className="mb-0.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--muted-foreground)]">
            <span className={look.ink}>{book.started ? 'Up next' : 'Start here'}</span>{book.next ? ` · Module ${book.next.number}` : ''}
          </p>
          <h2 className="text-lg font-semibold text-[var(--foreground)]">{book.next?.title ?? 'Every module is passed'}</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link href={bookHref(book.id)} className={btnPrimary}><BookOpen className="h-4 w-4" /> {book.started ? 'Open the book' : 'Start reading'}</Link>
            <button type="button" onClick={() => onTab('content')} className={btnQuiet}><ListChecks className="h-4 w-4" /> Content</button>
          </div>
        </section>
        <section className={`${panel} p-4`}>
          <h2 className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--muted-foreground)]">About this book</h2>
          <p className={`text-sm leading-relaxed text-[var(--muted-foreground)] ${more ? '' : 'line-clamp-3'}`}>{book.about}</p>
          <button type="button" onClick={() => setMore((m) => !m)} className={`${linkQuiet} mt-1`}>{more ? 'Show less' : 'Read more'}</button>
          <p className="mb-1 mt-3 text-xs font-semibold text-[var(--foreground)]">What you will learn</p>
          <ul className="space-y-1 text-xs text-[var(--muted-foreground)]">
            {book.outcomes.map((o) => <li key={o} className="flex gap-2"><Target className={`mt-0.5 h-3 w-3 flex-none ${look.ink}`} /> {o}</li>)}
          </ul>
          <p className="mt-3 border-t border-[var(--border)] pt-3 text-[11px] text-[var(--muted-foreground)]">Each module: read it at your level, finish a practice activity, then pass the short quiz.</p>
        </section>
      </div>
      <aside className="min-w-0 space-y-4">
        <Widget icon={ListChecks} title="Work to do">
          {quizzes.length === 0 ? <p className="text-xs text-[var(--muted-foreground)]">No quiz waiting in this book.</p> : (
            <ul className="-mx-2">
              {quizzes.map((q) => (
                <li key={q.key}>
                  <Link href={bookHref(book.id)} className="no-min-size flex items-start gap-2.5 rounded-lg px-2 py-1.5 hover:bg-[var(--muted)]/50">
                    <ClipboardCheck className={`mt-0.5 h-4 w-4 flex-none ${look.ink}`} />
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium text-[var(--foreground)]">{q.title} quiz</span>
                      <span className="block text-[11px] text-[var(--muted-foreground)]">{q.retry ? `Try again${q.bestScore != null ? `, best ${q.bestScore}%` : ''}` : 'Quiz unlocked'}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Widget>
        <Widget icon={TrendingUp} title="Progress" action={<button type="button" onClick={() => onTab('progress')} className={linkQuiet}>Details</button>}>
          <Bar value={pct(book.completed, book.modules)} className={look.bar} />
          <p className="mt-1 text-xs text-[var(--muted-foreground)]">{book.completed} of {book.modules} modules passed</p>
        </Widget>
      </aside>
    </div>
  )
}

function BookContent({ book }: { book: Book }) {
  const look = bookLook(book.id)
  const [pickKey, setPickKey] = useState(book.moduleList.find((m) => m.current)?.key ?? book.moduleList[0]?.key)
  const mod = book.moduleList.find((m) => m.key === pickKey) ?? book.moduleList[0]
  if (!mod) return null
  const steps = [
    { label: 'Read the module', done: mod.practiced || mod.passed },
    { label: 'Finish a practice activity (opens the quiz)', done: mod.practiced || mod.passed },
    { label: mod.attempts > 0 && !mod.passed ? `Pass the quiz (best so far ${mod.best ?? 0}%)` : 'Pass the quiz', done: mod.passed },
  ]
  return (
    <ContentLayout
      toc={book.moduleList.map((m) => ({ id: m.key, title: m.title, sub: `Module ${m.number}`, count: '', done: m.passed, here: m.current && book.started }))}
      picked={mod.key}
      onPick={setPickKey}
      ink={look.ink}
    >
      <div className="border-b border-[var(--border)] p-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--muted-foreground)]">Module {mod.number} of {book.modules}</p>
        <h2 className="text-lg font-semibold text-[var(--foreground)]">{mod.title}</h2>
        <p className="mt-1 text-[11px] text-[var(--muted-foreground)]">{mod.passed ? 'Quiz passed' : mod.practiced ? 'Practice done, the quiz is open' : 'Not started'}</p>
      </div>
      <ol className="divide-y divide-[var(--border)]">
        {steps.map((s) => (
          <li key={s.label} className="flex items-center gap-3 px-4 py-2.5">
            <TopicIcon done={s.done} here={false} ink={look.ink} />
            <span className="text-sm text-[var(--foreground)]">{s.label}</span>
          </li>
        ))}
      </ol>
      <div className="border-t border-[var(--border)] p-4">
        <Link href={bookHref(book.id)} className={btnPrimary}><BookOpen className="h-4 w-4" /> Open in the book</Link>
      </div>
    </ContentLayout>
  )
}

function BookProgress({ book }: { book: Book }) {
  const tried = book.moduleList.filter((m) => m.passed || m.attempts > 0 || m.practiced)
  return (
    <section className={`${panel} overflow-hidden`}>
      <div className="p-4">
        <Bar value={pct(book.completed, book.modules)} className={bookLook(book.id).bar} />
        <p className="mt-1 text-xs text-[var(--muted-foreground)]">{book.completed} of {book.modules} modules passed</p>
      </div>
      {tried.length === 0 ? (
        <p className="border-t border-[var(--border)] px-4 py-3 text-xs text-[var(--muted-foreground)]">Quiz results show up here once you take one.</p>
      ) : (
        <table className="w-full border-t border-[var(--border)] text-left text-xs">
          <thead className="bg-[var(--muted)]/40 text-[var(--muted-foreground)]">
            <tr><th className="px-4 py-2 font-semibold">Module</th><th className="px-2 py-2 font-semibold">Best quiz</th><th className="px-4 py-2 text-right font-semibold">Status</th></tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {tried.map((m) => (
              <tr key={m.key}>
                <td className="px-4 py-2 text-[var(--foreground)]">{m.number}. {m.title}</td>
                <td className="px-2 py-2 tabular-nums text-[var(--muted-foreground)]">{m.best != null ? `${m.best}%` : 'None yet'}</td>
                <td className="whitespace-nowrap px-4 py-2 text-right">{m.passed ? <span className="font-semibold exo-ink-teal">Passed</span> : <span className="text-[var(--muted-foreground)]">{m.attempts > 0 ? 'Try again' : 'Quiz open'}</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Shared parts                                                         */
/* ------------------------------------------------------------------ */

type TocItem = { id: string; title: string; sub: string; count: string; done: boolean; here: boolean }

/** The Content tool: table of contents on the left (a picker on phones), the module on the right */
function ContentLayout({ toc, picked, onPick, ink, children }: { toc: TocItem[]; picked: string; onPick: (id: string) => void; ink: string; children: ReactNode }) {
  return (
    <div className="grid gap-4 lg:grid-cols-[17rem_minmax(0,1fr)]">
      {/* Phones: a picker, so the long list does not push the module off the screen */}
      <label className="lg:hidden">
        <span className="sr-only">Module</span>
        <select
          value={picked}
          onChange={(e: ChangeEvent<HTMLSelectElement>) => onPick(e.target.value)}
          className="w-full rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 py-2.5 text-sm text-[var(--foreground)]"
        >
          {toc.map((t) => <option key={t.id} value={t.id}>{t.done ? '✓ ' : ''}{t.sub}: {t.title}</option>)}
        </select>
      </label>
      <nav aria-label="Table of contents" className={`${panel} hidden max-h-[70vh] overflow-y-auto p-2 lg:block`}>
        <p className="px-2 pb-1 pt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">Table of contents</p>
        <ul>
          {toc.map((t) => (
            <li key={t.id}>
              <button
                type="button"
                onClick={() => onPick(t.id)}
                aria-current={t.id === picked ? 'true' : undefined}
                className={`no-min-size flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left transition-colors hover:bg-[var(--muted)]/60 ${t.id === picked ? 'bg-[var(--muted)]' : ''}`}
              >
                <TopicIcon done={t.done} here={t.here} ink={ink} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-medium text-[var(--foreground)]">{t.title}</span>
                  <span className="block text-[10px] text-[var(--muted-foreground)]">{t.sub}</span>
                </span>
                {t.count && <span className="flex-none text-[10px] tabular-nums text-[var(--muted-foreground)]">{t.count}</span>}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <section className={`${panel} min-w-0 overflow-hidden`}>{children}</section>
    </div>
  )
}

function TopicIcon({ done, here, ink }: { done: boolean; here: boolean; ink: string }) {
  if (done) return <CheckCircle2 className="h-4 w-4 flex-none exo-ink-teal" aria-label="Done" />
  if (here) return <Play className={`h-4 w-4 flex-none ${ink}`} aria-label="You are here" />
  return <Circle className="h-4 w-4 flex-none text-[var(--muted-foreground)]/60" aria-hidden="true" />
}

/* The course's calendar: a month view and an agenda, like myCourses' Calendar tool */
function CourseCalendar({ activity, events }: { activity: string[]; events: { due: string; label: string }[] }) {
  const [offset, setOffset] = useState(0)
  const view = useMemo(() => {
    const today = new Date()
    const month = new Date(today.getFullYear(), today.getMonth() + offset, 1)
    const studied = new Set(activity.map((iso) => dayKey(new Date(iso))))
    const due = new Map<string, string[]>()
    for (const e of events) { const k = dayKey(new Date(e.due)); due.set(k, [...(due.get(k) ?? []), e.label]) }
    const start = new Date(month.getFullYear(), month.getMonth(), 1 - month.getDay())
    const count = Math.ceil((month.getDay() + new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()) / 7) * 7
    return {
      month,
      cells: Array.from({ length: count }, (_, i) => {
        const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i)
        return { d, inMonth: d.getMonth() === month.getMonth(), studied: studied.has(dayKey(d)), due: due.get(dayKey(d)) ?? [], today: dayKey(d) === dayKey(today) }
      }),
    }
  }, [activity, events, offset])
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_19rem]">
      <section className={`${panel} p-4`}>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-[var(--foreground)]">{view.month.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}</h2>
          <div className="flex gap-1">
            <button type="button" onClick={() => setOffset((o) => o - 1)} className={`${btnQuiet} h-8 px-2.5 text-xs`}>Previous</button>
            <button type="button" onClick={() => setOffset(0)} className={`${btnQuiet} h-8 px-2.5 text-xs`}>Today</button>
            <button type="button" onClick={() => setOffset((o) => o + 1)} className={`${btnQuiet} h-8 px-2.5 text-xs`}>Next</button>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-semibold uppercase text-[var(--muted-foreground)]">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((l) => <span key={l}>{l}</span>)}
        </div>
        <div className="mt-1 grid grid-cols-7 gap-1">
          {view.cells.map(({ d, inMonth, studied, due, today }) => (
            <div
              key={d.toISOString()}
              className={`min-h-[3rem] rounded-lg border p-1 text-[11px] sm:min-h-[4rem] ${inMonth ? 'border-[var(--border)]' : 'border-transparent opacity-40'} ${today ? 'ring-2 ring-[var(--foreground)]/60' : ''} ${studied ? 'bg-teal-500/15' : ''}`}
            >
              <span className={`tabular-nums ${studied ? 'font-semibold text-teal-600 dark:text-teal-300' : 'text-[var(--muted-foreground)]'}`}>{d.getDate()}</span>
              {due.length > 0 && <span className="mt-0.5 block truncate rounded bg-amber-500/20 px-1 text-[9px] text-[var(--foreground)] sm:text-[10px]">{due.length > 1 ? `${due.length} reviews` : 'Review'}</span>}
            </div>
          ))}
        </div>
        <p className="mt-2 flex gap-3 text-[10px] text-[var(--muted-foreground)]">
          <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-teal-500/40" /> Studied this course</span>
          <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-amber-500/40" /> Review due</span>
        </p>
      </section>
      <Widget icon={Clock} title="Agenda">
        {events.length === 0 ? <p className="text-xs text-[var(--muted-foreground)]">Nothing scheduled in this course.</p> : (
          <ul className="space-y-1.5">
            {events.map((e) => (
              <li key={`${e.due}-${e.label}`} className="text-xs">
                <span className="block text-[var(--muted-foreground)]">{shortDate(e.due)}</span>
                <Link href="/exodology/reviews" className="no-min-size text-[var(--foreground)] hover:underline">{e.label}</Link>
              </li>
            ))}
          </ul>
        )}
      </Widget>
    </div>
  )
}
