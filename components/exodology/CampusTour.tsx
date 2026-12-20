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
  ArrowRight, ArrowUpRight, Award, BookOpen, Briefcase, Camera, ChevronLeft, ChevronRight, Droplet, Fish,
  CheckCircle2, Compass, GitBranch, Globe, GraduationCap, HelpCircle, Home, Layers, Lightbulb, Network, Pause, Play, Rocket, Scale, Sparkles, Wheat, Zap, type LucideIcon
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
    </div>
  </Frame>
)

/* The ideas behind the field, drawn as small windows of their own */

const CompareWindow = (
  <Frame label="Sustainability and Exodology">
    <div className="grid grid-cols-2 gap-3 sm:gap-5">
      {[
        { name: 'Sustainability', icon: Globe, ink: 'text-[var(--muted-foreground)]', lead: 'Improves and maintains', rest: 'the systems we have.', points: ['Reform from within', 'Small steps', 'Optimize what exists'] },
        { name: 'Exodology', icon: Compass, ink: 'exo-ink-gold', lead: 'Leaves what no longer works', rest: 'and builds better, with the people it affects.', points: ['A fair way out', 'A better alternative', 'Plans and numbers in the open'] },
      ].map(({ name, icon: Icon, ink, lead, rest, points }) => (
        <div key={name} className="min-w-0 rounded-xl border border-[var(--border)] bg-[var(--background)]/60 p-3 sm:p-4">
          <div className="mb-1.5 flex items-center gap-1.5">
            <Icon className={`h-3.5 w-3.5 flex-none ${ink}`} />
            <span className="text-xs font-semibold text-[var(--foreground)] sm:text-sm">{name}</span>
          </div>
          <p className="mb-2 text-[11px] leading-snug text-[var(--muted-foreground)] sm:text-xs">
            <strong className="font-semibold text-[var(--foreground)]">{lead}</strong> {rest}
          </p>
          <ul className="space-y-1">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-1.5 text-[11px] leading-snug text-[var(--muted-foreground)] sm:text-xs">
                <CheckCircle2 className={`mt-px h-3 w-3 flex-none ${ink}`} />
                {point}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    <p className="mt-3 text-center text-[11px] text-[var(--muted-foreground)] sm:text-xs">
      <strong className="font-semibold text-[var(--foreground)]">Exodology picks up where reform runs out.</strong>
    </p>
  </Frame>
)

const DisciplineWindow = (
  <Frame label="Where four kinds of work meet">
    <svg viewBox="0 0 440 380" className="mx-auto block h-full max-h-[19rem] w-auto max-w-full" role="img" aria-label="Four overlapping circles: Architecture, Entrepreneurship, Philanthropy and People. Where all four meet is Exodology.">
      <defs>
        <linearGradient id="exoTourHub" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="35%" stopColor="#14b8a6" />
          <stop offset="70%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#f43f5e" />
        </linearGradient>
      </defs>
      <circle cx="140" cy="125" r="118" fill="#f59e0b" fillOpacity="0.12" stroke="#f59e0b" strokeOpacity="0.5" strokeWidth="1" />
      <circle cx="300" cy="125" r="118" fill="#14b8a6" fillOpacity="0.12" stroke="#14b8a6" strokeOpacity="0.5" strokeWidth="1" />
      <circle cx="300" cy="255" r="118" fill="#8b5cf6" fillOpacity="0.12" stroke="#8b5cf6" strokeOpacity="0.5" strokeWidth="1" />
      <circle cx="140" cy="255" r="118" fill="#f43f5e" fillOpacity="0.1" stroke="#f43f5e" strokeOpacity="0.45" strokeWidth="1" />
      <circle cx="220" cy="190" r="46" style={{ fill: 'var(--card)' }} stroke="url(#exoTourHub)" strokeWidth="2" />
      <g textAnchor="middle" fontFamily="inherit">
        <text x="102" y="95" fontSize="16" fontWeight="700" style={{ fill: 'var(--foreground)' }}>Architecture</text>
        <text x="102" y="114" fontSize="12.5" style={{ fill: 'var(--muted-foreground)' }}>Design it</text>
        <text x="338" y="95" fontSize="16" fontWeight="700" style={{ fill: 'var(--foreground)' }}>Entrepreneurship</text>
        <text x="338" y="114" fontSize="12.5" style={{ fill: 'var(--muted-foreground)' }}>Pay for it</text>
        <text x="338" y="288" fontSize="16" fontWeight="700" style={{ fill: 'var(--foreground)' }}>Philanthropy</text>
        <text x="338" y="307" fontSize="12.5" style={{ fill: 'var(--muted-foreground)' }}>Keep it in reach</text>
        <text x="102" y="288" fontSize="16" fontWeight="700" style={{ fill: 'var(--foreground)' }}>People</text>
        <text x="102" y="307" fontSize="12.5" style={{ fill: 'var(--muted-foreground)' }}>Build it together</text>
        <text x="220" y="195" fontSize="14" fontWeight="700" style={{ fill: 'var(--foreground)' }}>Exodology</text>
      </g>
    </svg>
  </Frame>
)

const MindsetWindow = (
  <Frame label="How an Exodologist thinks">
    <div className="grid grid-cols-2 gap-2 sm:gap-3">
      {[
        { icon: Sparkles, ink: 'exo-ink-gold', name: 'Social entrepreneur', text: 'Starts things that do good and can keep going.' },
        { icon: Network, ink: 'exo-ink-teal', name: 'Systems thinker', text: 'Sees who depends on what, and what breaks if one part fails.' },
        { icon: Lightbulb, ink: 'exo-ink-violet', name: 'Design thinker', text: 'Starts with the people, tests early, changes the plan.' },
        { icon: Rocket, ink: 'exo-ink-rose', name: 'Resourceful', text: 'Starts with what is on hand and finds the rest along the way.' },
      ].map(({ icon: Icon, ink, name, text }) => (
        <div key={name} className="min-w-0 rounded-xl border border-[var(--border)] bg-[var(--background)]/60 p-2.5 sm:p-3.5">
          <Icon className={`mb-1.5 h-4 w-4 ${ink}`} />
          <div className="text-xs font-semibold text-[var(--foreground)] sm:text-sm">{name}</div>
          <p className="mt-0.5 text-[11px] leading-snug text-[var(--muted-foreground)] sm:text-xs">{text}</p>
        </div>
      ))}
    </div>
  </Frame>
)

const CourseWindow = (
  <Frame label="Four courses, from literacy to mastery">
    <svg viewBox="0 0 400 360" className="mx-auto block h-full max-h-[19rem] w-auto max-w-full" role="img" aria-label="Four overlapping circles around Exodology: Literacy (EXO 101), Application (EXO 201), Stewardship (EXO 301) and Mastery (EXO 401).">
      <defs>
        <linearGradient id="exoTourCourseRing" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="35%" stopColor="#14b8a6" />
          <stop offset="70%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
      <circle cx="130" cy="120" r="108" fill="#f59e0b" fillOpacity="0.12" stroke="#f59e0b" strokeOpacity="0.5" strokeWidth="1" />
      <circle cx="270" cy="120" r="108" fill="#14b8a6" fillOpacity="0.12" stroke="#14b8a6" strokeOpacity="0.5" strokeWidth="1" />
      <circle cx="270" cy="240" r="108" fill="#8b5cf6" fillOpacity="0.12" stroke="#8b5cf6" strokeOpacity="0.5" strokeWidth="1" />
      <circle cx="130" cy="240" r="108" fill="#3b82f6" fillOpacity="0.12" stroke="#3b82f6" strokeOpacity="0.5" strokeWidth="1" />
      <circle cx="200" cy="180" r="44" style={{ fill: 'var(--card)' }} stroke="url(#exoTourCourseRing)" strokeWidth="2" />
      <g textAnchor="middle" fontFamily="inherit">
        <text x="96" y="74" fontSize="10.5" fontWeight="600" letterSpacing="1.5" style={{ fill: 'var(--muted-foreground)' }}>EXO 101</text>
        <text x="96" y="95" fontSize="16" fontWeight="700" style={{ fill: 'var(--foreground)' }}>Literacy</text>
        <text x="96" y="113" fontSize="12.5" style={{ fill: 'var(--muted-foreground)' }}>Understand</text>
        <text x="304" y="74" fontSize="10.5" fontWeight="600" letterSpacing="1.5" style={{ fill: 'var(--muted-foreground)' }}>EXO 201</text>
        <text x="304" y="95" fontSize="16" fontWeight="700" style={{ fill: 'var(--foreground)' }}>Application</text>
        <text x="304" y="113" fontSize="12.5" style={{ fill: 'var(--muted-foreground)' }}>Build</text>
        <text x="304" y="258" fontSize="10.5" fontWeight="600" letterSpacing="1.5" style={{ fill: 'var(--muted-foreground)' }}>EXO 301</text>
        <text x="304" y="279" fontSize="16" fontWeight="700" style={{ fill: 'var(--foreground)' }}>Stewardship</text>
        <text x="304" y="297" fontSize="12.5" style={{ fill: 'var(--muted-foreground)' }}>Lead</text>
        <text x="96" y="258" fontSize="10.5" fontWeight="600" letterSpacing="1.5" style={{ fill: 'var(--muted-foreground)' }}>EXO 401</text>
        <text x="96" y="279" fontSize="16" fontWeight="700" style={{ fill: 'var(--foreground)' }}>Mastery</text>
        <text x="96" y="297" fontSize="12.5" style={{ fill: 'var(--muted-foreground)' }}>Research</text>
        <text x="200" y="185" fontSize="13.5" fontWeight="700" style={{ fill: 'var(--foreground)' }}>Exodology</text>
      </g>
    </svg>
  </Frame>
)

const stops: Stop[] = [
  {
    chapter: 'What it is', icon: Compass, lead: 'Where reform runs out,', accent: 'we build what comes next.',
    note: 'We leave systems that no longer serve people or the planet and build better ones in their place, with the people who will live with them.',
    href: '/exodology/guide', linkLabel: 'Read the quick guide', tone: 'exo-ink-gold', hex: '#d97706', deep: '#b45309', window: CompareWindow,
  },
  {
    chapter: 'The practice', icon: Layers, lead: 'Four kinds of work,', accent: 'one practice.',
    note: 'Design it, pay for it, keep it in reach, and build it together with the people it is for. Leave one out and the work falls short.',
    href: '/exodology/about/charter', linkLabel: 'Read the founding documents', tone: 'exo-ink-teal', hex: '#0d9488', deep: '#0f766e', window: DisciplineWindow,
  },
  {
    chapter: 'The mindset', icon: Lightbulb, lead: 'Think like', accent: 'a social entrepreneur.',
    note: 'See the whole system, start with the people, test ideas early, and begin with what is on hand.',
    href: '/exodology/start', linkLabel: 'Find my path', tone: 'exo-ink-violet', hex: '#9333ea', deep: '#7e22ce', window: MindsetWindow,
  },
  {
    chapter: 'Ask', icon: HelpCircle, lead: 'Every lesson starts', accent: 'with a question.',
    note: 'Not a formula to memorize. What is a system? Who does it serve? What do you see that others walk past?',
    href: '/exodology/preview', linkLabel: 'Try a sample lesson', tone: 'exo-ink-gold', hex: '#d97706', deep: '#b45309',
    window: <Shot src="lesson" path="/exodology/preview" alt="The Exodology sample lesson page, opening on the question What is a System? with a reflection prompt" />,
  },
  {
    chapter: 'Look at every answer', icon: Scale, lead: 'There is no', accent: 'one right answer.',
    note: 'The grocery store is closing. Who loses most? What would it cost? Who already shares? The answer is to look at all of them, the way Riverknoll did in the open.',
    href: '/exodology/research/case-studies/riverknoll-renewal', linkLabel: 'Read the Riverknoll case', tone: 'exo-ink-rose', hex: '#f43f5e', deep: '#be123c',
    window: <Shot src="casestudy" path="/exodology/research/case-studies/riverknoll-renewal" alt="The Riverknoll Renewal case study page" />,
  },
  {
    chapter: 'Words to think with', icon: BookOpen, lead: 'Name what', accent: 'you notice.',
    note: 'A shared language for a new field, so you can see a thing clearly and say it plainly.',
    href: '/exodology/glossary', linkLabel: 'Open the glossary', tone: 'exo-ink-teal', hex: '#0d9488', deep: '#0f766e',
    window: <Shot src="glossary" path="/exodology/glossary" alt="The Exodology glossary page with 40 terms" />,
  },
  {
    chapter: 'Four courses', icon: GraduationCap, lead: 'You become', accent: 'the answer.',
    note: 'Understand, build, lead, and then carry a real project into the world with the people it is for.',
    href: '#classroom', linkLabel: 'Go to the classroom', tone: 'exo-ink-blue', hex: '#2563eb', deep: '#1d4ed8', window: CourseWindow,
  },
  {
    chapter: 'Initiatives', icon: Rocket, lead: 'Then go', accent: 'build it.',
    note: 'A startup, a nonprofit, a project for your block. Started in the open, with a team, where anyone can read the plan.',
    href: '/community/projects', linkLabel: 'See the initiatives', tone: 'exo-ink-rose', hex: '#f43f5e', deep: '#be123c',
    window: <Shot src="initiatives" path="/community/projects" alt="The Initiatives page listing member projects, with Riverknoll Renewal first" />,
  },
  {
    chapter: 'Fish Tank', icon: Fish, lead: 'You are not', accent: 'alone in this.',
    note: 'Meet the members, follow the people you learn from, and find the ones you will build with.',
    href: '/fishbowl', linkLabel: 'Visit the Fish Tank', tone: 'exo-ink-teal', hex: '#0d9488', deep: '#0f766e',
    window: <Shot src="fishtank" path="/fishbowl" alt="The Fish Tank page for member profiles" />,
  },
  {
    chapter: 'My Career', icon: Briefcase, lead: 'Your work', accent: 'speaks for you.',
    note: 'Every job and every build becomes part of a portfolio that shows who you are becoming.',
    href: '/my/career', linkLabel: 'Start your page', tone: 'exo-ink-gold', hex: '#d97706', deep: '#b45309', window: CareerWindow,
  },
  {
    chapter: 'Certificates', icon: Award, lead: 'A record of', accent: 'the journey.',
    note: 'Not a grade on one right answer. Proof of the work you did to get there. They are not college credit or a professional license.',
    href: '/exodology/certifications', linkLabel: 'See the certificates', tone: 'exo-ink-violet', hex: '#9333ea', deep: '#7e22ce',
    window: <Shot src="cert" path="/exodology/certifications" alt="The Exodology certifications page" />,
  },
]

/** How long each stop stays before the tour moves on by itself */
const STOP_MS = 7000

const tourStyles = `
@keyframes exoTourFill { from { transform: scaleX(0) } to { transform: scaleX(1) } }
.exo-tour-fill { transform-origin: left; animation: exoTourFill ${STOP_MS}ms linear forwards; }
.exo-tour-paused .exo-tour-fill { animation-play-state: paused; }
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
                    {s.window}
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
