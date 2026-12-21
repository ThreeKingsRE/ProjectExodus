'use client'

/* eslint-disable @next/next/no-img-element -- page views are plain images inside hand drawn browser frames */

/**
 * The top of /exodology: a welcome, then a campus tour you click through.
 *
 * The tour is a carousel of real pages of the site that learners can use, each with its label.
 * It moves on by itself every few seconds, and stops while you hover, touch or focus it, or when
 * you press pause. Arrows, dots, swipes and the arrow keys move it by hand. Slides fade gently into
 * one another; with reduced motion on, it never moves by itself.
 */

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import {
  ArrowRight, ArrowUpRight, Award, BookOpen, Briefcase, Camera, CheckCircle2, ChevronLeft, ChevronRight, Clock, Fish,
  GitBranch, Globe, GraduationCap, HelpCircle, Pause, Play, Rocket, type LucideIcon
} from 'lucide-react'

type Stop = {
  chapter: string
  icon: LucideIcon
  lead: string
  accent: string
  note: string
  href: string
  linkLabel: string
  /** Text colour class for the accent word */
  tone: string
  /** The stop's colour, for the label's bar, icon and glow */
  hex: string
  /** A deeper shade of the same colour for the button, so white text stays readable */
  deep: string
  window: ReactNode
  /** Replay the window's entrance each time the stop comes round */
  replay?: boolean
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return reduced
}

/* ------------------------------------------------------------------ */
/* Windows: small drawings of each feature, in the site's own colours  */
/* ------------------------------------------------------------------ */

function Frame({ label, children }: { label: string; children?: ReactNode }) {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden">
      <div className="flex items-center gap-1.5 border-b border-[var(--border)] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-teal-400/80" />
        <span className="ml-3 truncate text-[11px] font-semibold text-[var(--muted-foreground)]">{label}</span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col justify-center p-4 sm:p-5">{children}</div>
    </div>
  )
}

/**
 * A real page of the site, captured from the preview build and shown in a browser frame.
 * Phones and tablets get the page as it looks on a phone, so its words are big enough to read;
 * wide screens get the desktop page. The address bar opens the page itself.
 */
function Shot({ src, path, alt }: { src: string; path: string; alt: string }) {
  return (
    <div className="flex h-full min-h-0 w-full flex-1 flex-col overflow-hidden">
      <div className="flex flex-none items-center gap-1.5 border-b border-[var(--border)] px-3 py-2 sm:px-4">
        <span className="h-2.5 w-2.5 flex-none rounded-full bg-rose-400/80" />
        <span className="h-2.5 w-2.5 flex-none rounded-full bg-amber-400/80" />
        <span className="h-2.5 w-2.5 flex-none rounded-full bg-teal-400/80" />
        <Link
          href={path}
          className="no-min-size group ml-2 flex min-w-0 flex-1 items-center justify-between gap-2 rounded-md bg-[var(--muted)] py-0.5 pl-2 pr-1 text-[11px] font-medium text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
        >
          <span className="truncate">projxodus.com{path}</span>
          <span className="inline-flex flex-none items-center gap-0.5 rounded bg-[var(--card)] px-1.5 py-px font-semibold text-[var(--foreground)]">
            Open <ArrowUpRight className="h-3 w-3" />
          </span>
        </Link>
      </div>
      <picture className="contents">
        <source media="(min-width: 1024px)" srcSet={`/images/exodology/tour/${src}.webp`} />
        <img
          src={`/images/exodology/tour/${src}-m.webp`}
          alt={alt}
          width={488}
          height={712}
          // Load every stop's picture up front (quietly), so a stop never arrives blank
          loading="eager"
          fetchPriority="low"
          decoding="async"
          className="block min-h-0 w-full flex-1 object-cover object-top lg:aspect-[1264/592] lg:flex-none"
        />
      </picture>
    </div>
  )
}

const CareerWindow = (
  <Frame label="My Career · sketch of a portfolio">
    <div className="grid grid-cols-3 gap-1.5">
      {['from-amber-300 to-orange-400', 'from-teal-300 to-cyan-500', 'from-stone-300 to-stone-500', 'from-purple-300 to-indigo-400', 'from-rose-300 to-amber-300', 'from-sky-300 to-blue-500'].map((g) => (
        <div key={g} className={`flex aspect-[4/3] items-center justify-center rounded-lg bg-gradient-to-br ${g}`}><Camera className="h-4 w-4 text-white/80" /></div>
      ))}
    </div>
    <div className="mt-3 flex items-center justify-between">
      <span className="text-xs font-semibold text-[var(--foreground)]">Photos of your work, in one link</span>
      <span className="rounded-full bg-[var(--foreground)] px-2.5 py-1 text-[11px] font-bold text-[var(--background)]">Post work</span>
    </div>
    <div className="mt-2.5 flex flex-wrap gap-1.5">
      <span className="rounded-full border border-[var(--border)] px-2 py-0.5 text-[10px] font-semibold text-[var(--muted-foreground)]">Crewmates tagged</span>
      <span className="rounded-full border border-[var(--border)] px-2 py-0.5 text-[10px] font-semibold text-[var(--muted-foreground)]">Business page</span>
      <span className="rounded-full border border-[var(--border)] px-2 py-0.5 text-[10px] font-semibold text-[var(--muted-foreground)]">#carpentry</span>
      <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] px-2 py-0.5 text-[10px] font-semibold text-[var(--muted-foreground)]"><Award className="exo-ink-violet h-3 w-3" />EXO 101 certificate</span>
    </div>
  </Frame>
)

/* The opener: one real question, four answers that can all be right */

const answers = [
  { lens: 'Architecture', ink: 'exo-ink-gold', dot: '#d97706', text: 'Turn the empty store into a market hall' },
  { lens: 'Entrepreneurship', ink: 'exo-ink-teal', dot: '#0d9488', text: 'Start a cooperative the neighbors own' },
  { lens: 'Philanthropy', ink: 'exo-ink-violet', dot: '#9333ea', text: 'Fund a delivery run for those who cannot drive' },
  { lens: 'People', ink: 'exo-ink-rose', dot: '#e11d48', text: 'Ask the neighbors what they need first' },
]

const QuestionWindow = (
  <Frame label="Every lesson starts with a real question">
    <p className="font-body-serif mb-3 text-center text-[15px] font-semibold italic leading-snug text-[var(--foreground)] sm:mb-4 sm:text-xl">
      The only grocery store in town is closing. What do you do?
    </p>
    <ul className="mx-auto w-full max-w-md space-y-1.5 sm:space-y-2">
      {answers.map((a, i) => (
        <li
          key={a.lens}
          className="exo-answer flex items-start gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--background)]/70 px-3 py-1.5 sm:py-2"
          style={{ animationDelay: `${350 + i * 450}ms` }}
        >
          <CheckCircle2 className={`mt-0.5 h-4 w-4 flex-none ${a.ink}`} />
          <span className="min-w-0">
            <span className={`block text-[10px] font-bold uppercase tracking-[0.14em] ${a.ink}`}>{a.lens}</span>
            <span className="block text-xs leading-snug text-[var(--foreground)] sm:text-sm">{a.text}</span>
          </span>
        </li>
      ))}
    </ul>
    <p className="exo-answer mt-3 text-center text-xs font-semibold text-[var(--foreground)] sm:text-sm" style={{ animationDelay: '2300ms' }}>
      All four can be right. <span className="exo-ink-gradient">Which one is yours?</span>
    </p>
  </Frame>
)

/* The Digital Scroll's chapter discussion. It needs a sign in, so this is a labeled sketch of it. */

const ScrollWindow = (
  <Frame label="Digital Scroll · sketch of a chapter discussion">
    <div className="mb-2.5 flex items-center justify-between gap-2">
      <div className="flex gap-1">
        <span className="rounded-full bg-[var(--foreground)] px-2.5 py-1 text-[10px] font-bold text-[var(--background)] sm:text-[11px]">Discussion</span>
        <span className="rounded-full border border-[var(--border)] px-2.5 py-1 text-[10px] font-semibold text-[var(--muted-foreground)] sm:text-[11px]">Shared notes</span>
      </div>
      <span className="truncate text-[10px] font-semibold text-[var(--muted-foreground)] sm:text-[11px]">Chapter 3 · your level</span>
    </div>
    <ul className="space-y-1.5 sm:space-y-2">
      {[
        { who: 'A', ring: 'from-amber-300 to-orange-400', place: 'Ana', text: 'Our town tried a food cooperative. Here is what went wrong first.', translate: true },
        { who: 'K', ring: 'from-teal-300 to-cyan-500', place: 'Kofi', text: 'My note on page 4 maps who depends on the store. Steal it.', translate: false },
        { who: 'M', ring: 'from-purple-300 to-indigo-400', place: 'Mateo', text: 'Anyone want to turn this into a real initiative for my block?', translate: true },
      ].map((post) => (
        <li key={post.who} className="flex items-start gap-2 rounded-xl border border-[var(--border)] bg-[var(--background)]/70 px-2.5 py-1.5 sm:px-3 sm:py-2">
          <span className={`flex h-6 w-6 flex-none items-center justify-center rounded-full bg-gradient-to-br ${post.ring} text-[10px] font-bold text-white`}>{post.who}</span>
          <span className="min-w-0">
            <span className="block text-[10px] font-semibold text-[var(--muted-foreground)]">
              {post.place}
              {post.translate && <span className="exo-ink-teal ml-1.5 font-semibold">Translate</span>}
            </span>
            <span className="block text-[11px] leading-snug text-[var(--foreground)] sm:text-xs">{post.text}</span>
          </span>
        </li>
      ))}
    </ul>
    <p className="mt-2.5 text-center text-[10px] text-[var(--muted-foreground)] sm:text-[11px]">Learners reading the same chapter, at the same level, in your age group</p>
  </Frame>
)

const stops: Stop[] = [
  {
    chapter: 'Start here', icon: HelpCircle, lead: 'No answer key.', accent: 'You become the answer.',
    note: 'Every lesson opens on a real problem with more than one good answer. You weigh them all, ask who each one serves, and choose your own.',
    href: '/exodology/preview', linkLabel: 'Try a sample lesson', tone: 'exo-ink-gold', hex: '#d97706', deep: '#b45309',
    window: QuestionWindow, replay: true,
  },
  {
    chapter: 'You learn your way', icon: Clock, lead: 'Class starts', accent: 'when you do.',
    note: 'No bell, no semester, no deadline. Open a lesson at midnight or on the bus, take it as fast or as slow as you like, and pick up right where you left off.',
    href: '/exodology/start', linkLabel: 'Find my path', tone: 'exo-ink-teal', hex: '#0d9488', deep: '#0f766e',
    window: <Shot src="lesson" path="/exodology/preview" alt="An Exodology lesson page, opening on the question What is a System? with a reflection prompt" />,
  },
  {
    chapter: 'A classroom without walls', icon: Globe, lead: 'Study with the world,', accent: 'not just your class.',
    note: 'In the Digital Scroll, the books in our library, you discuss each chapter with learners reading it at your level, wherever they live. Share notes, trade advice, translate posts, and find people to build with.',
    href: '/learn', linkLabel: 'Open the library', tone: 'exo-ink-violet', hex: '#9333ea', deep: '#7e22ce',
    window: ScrollWindow,
  },
  {
    chapter: 'Knowledge shared', icon: BookOpen, lead: 'What you learn,', accent: 'the world learns too.',
    note: 'Nothing here is locked in a classroom. Any member can write up what they found and publish it free, for anyone anywhere to read.',
    href: '/articles', linkLabel: 'Read the articles', tone: 'exo-ink-rose', hex: '#f43f5e', deep: '#be123c',
    window: <Shot src="articles" path="/articles" alt="The Articles page, Knowledge Shared, with articles written by members of the community" />,
  },
  {
    chapter: 'Fish Tank', icon: Fish, lead: 'Find your people', accent: 'before you need them.',
    note: 'Meet the members, follow the people you learn from, and connect with the ones you will build with next.',
    href: '/fishbowl', linkLabel: 'Visit the Fish Tank', tone: 'exo-ink-blue', hex: '#2563eb', deep: '#1d4ed8',
    window: <Shot src="fishtank" path="/fishbowl" alt="The Fish Tank page for member profiles" />,
  },
  {
    chapter: 'Initiatives', icon: Rocket, lead: 'Don\u2019t just study change.', accent: 'Start it.',
    note: 'Turn an idea from class into a real startup, nonprofit or project for your block. Build a team, plan in the open, and work with the people it is for.',
    href: '/community/projects', linkLabel: 'See the initiatives', tone: 'exo-ink-gold', hex: '#d97706', deep: '#b45309',
    window: <Shot src="initiatives" path="/community/projects" alt="The Initiatives page listing member projects, with Riverknoll Renewal first" />,
  },
  {
    chapter: 'Credibility', icon: Briefcase, lead: 'Your everyday work', accent: 'becomes your proof.',
    note: 'Every shift, every build and every course you finish adds up. Post it to your My Career page, tag the crew you built it with, and earn certificates along the way.',
    href: '/my/career', linkLabel: 'Start your page', tone: 'exo-ink-violet', hex: '#9333ea', deep: '#7e22ce',
    window: CareerWindow,
  },
]

/** How long each stop stays before the tour moves on by itself */
const STOP_MS = 7000

const tourStyles = `
@keyframes exoTourFill { from { transform: scaleX(0) } to { transform: scaleX(1) } }
.exo-tour-fill { transform-origin: left; animation: exoTourFill ${STOP_MS}ms linear forwards; }
.exo-tour-paused .exo-tour-fill { animation-play-state: paused; }
@keyframes exoAnswerIn { from { opacity: 0; transform: translate3d(0,8px,0) } to { opacity: 1; transform: none } }
.exo-replay .exo-answer { opacity: 0; animation: exoAnswerIn 600ms ease-out forwards; }
`

/* ------------------------------------------------------------------ */
/* Welcome and tour                                                    */
/* ------------------------------------------------------------------ */

export default function CampusTour() {
  const reduced = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [held, setHeld] = useState(false) // hover, touch or focus
  const [stopped, setStopped] = useState(false) // the pause button
  const [hidden, setHidden] = useState(false) // the tab is in the background
  const [round, setRound] = useState(0) // restarts the timer after a manual move
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const count = stops.length
  const playing = !reduced && !stopped && !held && !hidden

  const go = useCallback((next: number) => {
    setIndex(((next % count) + count) % count)
    setRound((r) => r + 1)
  }, [count])

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden)
    onVisibility()
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  useEffect(() => {
    if (!playing) return
    const timer = window.setTimeout(() => {
      setIndex((i) => (i + 1) % count)
      setRound((r) => r + 1)
    }, STOP_MS)
    return () => window.clearTimeout(timer)
  }, [playing, index, round, count])

  const toTour = useCallback(() => {
    document.getElementById('campus-tour')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  }, [reduced])

  const toClassroom = useCallback(() => {
    document.getElementById('classroom')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  }, [reduced])

  const stop = stops[index]

  return (
    <>
      <style>{tourStyles}</style>

      {/* Welcome: the brand and the creed */}
      <section aria-label="Exodology" className="relative flex min-h-[calc(100svh-4rem)] items-center justify-center px-4 py-16 sm:min-h-[calc(100svh-5rem)]">
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{ background: 'radial-gradient(ellipse 60% 55% at 50% 50%, color-mix(in srgb, var(--background) 82%, transparent) 0%, color-mix(in srgb, var(--background) 55%, transparent) 45%, transparent 75%)' }}
        />
        <div className="relative max-w-4xl text-center">
          <p className="mb-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">
            <GitBranch className="exo-ink-gold h-3.5 w-3.5" />
            A new field, still being built
          </p>
          <h1 className="exo-ink-gradient mb-3 text-5xl font-black leading-none tracking-tight sm:mb-4 sm:text-7xl">
            EXODOLOGY
          </h1>
          <p className="mb-4 text-base font-medium text-[var(--foreground)] sm:text-xl">Architecture, entrepreneurship and philanthropy, built with people</p>
          <p className="mb-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm text-[var(--muted-foreground)]">
            {[
              { label: 'Housing', dot: 'bg-rose-500' },
              { label: 'Food', dot: 'bg-amber-500' },
              { label: 'Water', dot: 'bg-teal-500' },
              { label: 'Energy', dot: 'bg-purple-500' },
            ].map(({ label, dot }) => (
              <span key={label} className="inline-flex items-center gap-1.5">
                <span className={`h-1.5 w-1.5 rounded-full ${dot}`} aria-hidden="true" />
                {label}
              </span>
            ))}
          </p>
          <p className="font-body-serif mx-auto mb-7 max-w-2xl text-[15px] italic leading-relaxed text-[var(--foreground)]/90 sm:text-lg">
            Exodology is the class with no single right answer. You look at every answer, ask who each one serves, and become the answer yourself.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={toTour}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[var(--foreground)] px-5 text-sm font-semibold text-[var(--background)] transition-opacity hover:opacity-90"
            >
              <Play className="h-4 w-4" />
              Take the campus tour
            </button>
            <button
              type="button"
              onClick={toClassroom}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--card)]/50 px-5 text-sm font-semibold text-[var(--foreground)] backdrop-blur-sm transition-colors hover:bg-[var(--card)]"
            >
              <GraduationCap className="h-4 w-4" />
              Go to the classroom
            </button>
          </div>
        </div>
      </section>

      {/* The campus tour: a carousel of real pages */}
      <section
        id="campus-tour"
        aria-roledescription="carousel"
        aria-label="Exodology campus tour"
        className={`relative scroll-mt-16 px-4 pb-16 pt-6 sm:px-8 sm:pb-20 ${playing ? '' : 'exo-tour-paused'}`}
        onMouseEnter={() => setHeld(true)}
        onMouseLeave={() => setHeld(false)}
        onFocusCapture={() => setHeld(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHeld(false)
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') { event.preventDefault(); go(index + 1) }
          if (event.key === 'ArrowLeft') { event.preventDefault(); go(index - 1) }
        }}
      >
        <div className="mx-auto mb-6 max-w-6xl text-center sm:mb-8">
          <div className="mb-2 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">
            <span className="h-px w-6 bg-[var(--border)]" aria-hidden="true" />
            Campus tour
            <span className="h-px w-6 bg-[var(--border)]" aria-hidden="true" />
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
            The classroom is{' '}
            <em
              className="exo-ink-gradient pr-1 font-normal italic"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              the whole site
            </em>
          </h2>
        </div>

        <div
          className="mx-auto max-w-6xl"
          onTouchStart={(event) => {
            const t = event.touches[0]
            touchStart.current = { x: t.clientX, y: t.clientY }
            setHeld(true)
          }}
          onTouchEnd={(event) => {
            const start = touchStart.current
            touchStart.current = null
            const t = event.changedTouches[0]
            if (start && t) {
              const dx = t.clientX - start.x
              const dy = t.clientY - start.y
              if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) go(index + (dx < 0 ? 1 : -1))
            }
            setHeld(false)
          }}
        >
          {/* Every slide sits in the same grid cell, so the height never jumps between stops */}
          <div className="grid grid-cols-1" aria-live={playing ? 'off' : 'polite'}>
            {stops.map((s, i) => {
              const Icon = s.icon
              const on = i === index
              return (
                <article
                  key={s.chapter}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${count}: ${s.chapter}`}
                  aria-hidden={!on}
                  inert={!on}
                  className={`relative mx-auto flex w-full min-w-0 max-w-[34rem] flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--background)]/90 backdrop-blur-sm [grid-area:1/1] lg:max-w-none lg:flex-row ${reduced ? '' : 'transition-[opacity,transform] duration-700 ease-out'} ${on ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
                  style={{ boxShadow: '0 20px 50px -30px rgba(0,0,0,0.5)', ...(reduced ? {} : { transform: on ? 'translate3d(0,0,0)' : 'translate3d(0,6px,0)' }) }}
                >
                  {/* One card: the stop's colour along the top, the words, then the page itself */}
                  <div className="absolute inset-x-0 top-0 z-10 h-0.5" style={{ background: `linear-gradient(90deg, ${s.hex}, color-mix(in srgb, ${s.hex} 10%, transparent))` }} aria-hidden="true" />
                  <div className="relative flex flex-none flex-col justify-center p-4 sm:p-6 lg:w-[22rem] lg:p-8">
                    <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
                      <Icon className={`h-3.5 w-3.5 flex-none ${s.tone}`} />
                      <span className="truncate">{s.chapter}</span>
                      <span className="ml-auto flex-none tabular-nums">{String(i + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}</span>
                    </div>
                    <h3
                      className="mt-3 font-semibold tracking-tight text-[var(--foreground)]"
                      style={{ fontSize: 'clamp(1.35rem, 4.8vw, 2.1rem)', lineHeight: 1.1 }}
                    >
                      {s.lead}{' '}
                      <em className={`font-normal italic ${s.tone}`} style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{s.accent}</em>
                    </h3>
                    <p className="mt-2 text-[0.92rem] leading-6 text-[var(--muted-foreground)] sm:mt-3 sm:leading-7">{s.note}</p>
                    <Link
                      href={s.href}
                      className="no-min-size mt-4 inline-flex h-10 max-w-full items-center gap-2 self-start rounded-lg px-4 text-sm font-semibold text-white transition-opacity hover:opacity-90 sm:mt-5"
                      style={{ background: s.deep }}
                    >
                      <span className="truncate">{s.linkLabel}</span>
                      <ArrowRight className="h-4 w-4 flex-none" />
                    </Link>
                  </div>
                  <div
                    className="relative flex h-[min(38svh,22rem)] min-w-0 flex-col border-t border-[var(--border)] lg:h-auto lg:flex-1 lg:border-l lg:border-t-0"
                    style={{ background: `color-mix(in srgb, ${s.hex} 6%, var(--card))` }}
                  >
                    {s.replay ? <div key={on ? `on-${round}` : 'off'} className={`flex h-full min-h-0 flex-1 flex-col ${on && !reduced ? 'exo-replay' : ''}`}>{s.window}</div> : s.window}
                  </div>
                </article>
              )
            })}
          </div>

          {/* Controls: back, a dot for each stop (the current one fills while it plays), pause, next */}
          <div className="mt-6 flex items-center justify-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous stop"
              className="no-min-size flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)]/70 text-[var(--foreground)] backdrop-blur-sm transition-colors hover:bg-[var(--card)]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)]/70 px-3 py-2 backdrop-blur-sm">
              {stops.map((s, i) => (
                <button
                  key={s.chapter}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Go to stop ${i + 1}: ${s.chapter}`}
                  aria-current={i === index ? 'step' : undefined}
                  className={`no-min-size relative h-2 overflow-hidden rounded-full transition-all duration-300 ${i === index ? 'w-8 bg-[var(--muted-foreground)]/25' : 'w-2 bg-[var(--muted-foreground)]/35 hover:bg-[var(--muted-foreground)]/70'}`}
                >
                  {i === index && (
                    <span
                      key={`${index}-${round}-${playing}`}
                      className={`absolute inset-0 rounded-full ${reduced ? '' : 'exo-tour-fill'}`}
                      style={{ background: stop.hex }}
                      aria-hidden="true"
                    />
                  )}
                </button>
              ))}
            </div>
            {!reduced && <button
              type="button"
              onClick={() => setStopped((v) => !v)}
              aria-label={stopped ? 'Play the tour' : 'Pause the tour'}
              aria-pressed={stopped}
              className="no-min-size flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)]/70 text-[var(--foreground)] backdrop-blur-sm transition-colors hover:bg-[var(--card)]"
            >
              {stopped ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>}
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next stop"
              className="no-min-size flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)]/70 text-[var(--foreground)] backdrop-blur-sm transition-colors hover:bg-[var(--card)]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>
    </>
  )
}
