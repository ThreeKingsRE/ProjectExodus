'use client'

/* eslint-disable @next/next/no-img-element -- the Riverknoll render sits inside a hand drawn window */

/**
 * "Walk the Exodology campus": the hero of /exodology.
 *
 * A pinned, full screen stage, built like the Riverknoll walkthrough: scrolling holds each stop,
 * then dives through it into the next while the caption rises in. Each stop is a real feature
 * of the site that learners can use. The stage is transparent so the site's own sky shows behind
 * it, the same as the hero it replaces. Between stops the camera flies through a field of stars
 * drawn on a canvas in the theme's own text colour, so it works on the night, starry and day skies.
 * Words sit on soft glass panels so they stay readable over any sky.
 *
 * The site's hidden page overflow breaks CSS "sticky", so the stage is pinned by hand (fixed while
 * the section is on screen, absolute before and after).
 */

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import {
  ArrowRight, BookOpen, Check, ChevronDown, Download, Droplet, Flame, GitBranch, GraduationCap, Home, Library,
  Play, Sparkles, StickyNote, Users, Wheat, Zap, Award, CalendarDays, Camera, RotateCcw, MessageCircle
} from 'lucide-react'

type Stop = {
  chapter: string
  lead: string
  accent: string
  note: string
  href?: string
  linkLabel?: string
  /** Text color for the stop number, the accent word and the link */
  tone: string
  /** Soft glow behind the window */
  glow: string
  window?: ReactNode
}

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value))
const smooth = (edge0: number, edge1: number, value: number) => {
  const t = clamp((value - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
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
    <div className="w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-2xl">
      <div className="flex items-center gap-1.5 border-b border-[var(--border)] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-teal-400/80" />
        <span className="ml-3 truncate text-[11px] font-semibold text-[var(--muted-foreground)]">{label}</span>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  )
}

const CoursesWindow = (
  <Frame label="Exodology · four courses">
    <div className="grid grid-cols-2 gap-2.5">
      {[
        { code: 'EXO 101', name: 'Literacy', q: 'Who does a system serve?', dot: 'bg-amber-500' },
        { code: 'EXO 201', name: 'Application', q: 'How do we build the alternative?', dot: 'bg-teal-500' },
        { code: 'EXO 301', name: 'Stewardship', q: 'How do we pay for it and lead?', dot: 'bg-purple-500' },
        { code: 'EXO 401', name: 'Mastery', q: 'Can we build it with them?', dot: 'bg-blue-500' },
      ].map((c, i) => (
        <div key={c.code} className="rounded-xl border border-[var(--border)] bg-[var(--background)]/60 p-3">
          <div className="flex items-center gap-2">
            <span className={`flex h-5 w-5 items-center justify-center rounded-full ${c.dot} text-[10px] font-black text-white`}>{i + 1}</span>
            <span className="text-[10px] font-bold tracking-widest text-[var(--muted-foreground)]">{c.code}</span>
          </div>
          <p className="mt-1.5 text-sm font-bold text-[var(--foreground)]">{c.name}</p>
          <p className="text-[11px] leading-snug text-[var(--muted-foreground)]">{c.q}</p>
        </div>
      ))}
    </div>
  </Frame>
)

const PracticeWindow = (
  <Frame label="Guided exercise · step 2 of 4">
    <p className="text-[11px] font-bold uppercase tracking-widest text-teal-600">Scenario</p>
    <p className="mt-1 text-sm font-semibold leading-snug text-[var(--foreground)]">The only grocery store on the block is closing. What do you look at first?</p>
    <div className="mt-3 space-y-2">
      {['Who loses the most if it closes', 'What the building costs to buy', 'Which neighbors already share food'].map((o, i) => (
        <div key={o} className={`flex items-center gap-2.5 rounded-lg border px-3 py-2 text-xs ${i === 0 ? 'border-teal-500/60 bg-teal-500/10 font-semibold text-[var(--foreground)]' : 'border-[var(--border)] text-[var(--muted-foreground)]'}`}>
          <span className={`flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full border ${i === 0 ? 'border-teal-500 bg-teal-500 text-white' : 'border-[var(--border)]'}`}>{i === 0 && <Check className="h-3 w-3" />}</span>
          {o}
        </div>
      ))}
    </div>
    <p className="mt-3 text-[11px] text-[var(--muted-foreground)]">Guidance appears after you choose.</p>
  </Frame>
)

const FlashcardWindow = (
  <Frame label="Flashcards">
    <div className="exo-tour-flip mx-auto h-36 w-full max-w-[19rem] [perspective:900px]">
      <div className="exo-tour-flip-inner relative h-full w-full">
        <div className="absolute inset-0 flex flex-col items-center justify-center rounded-xl border border-amber-500/40 bg-amber-500/10 [backface-visibility:hidden]">
          <span className="text-[10px] font-bold uppercase tracking-widest text-amber-600">Term</span>
          <span className="mt-1 text-2xl font-black text-[var(--foreground)]">Stewardship</span>
        </div>
        <div className="absolute inset-0 flex items-center justify-center rounded-xl border border-amber-500/40 bg-[var(--background)] p-4 text-center text-xs leading-relaxed text-[var(--foreground)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
          Guiding a transition toward good outcomes while taking responsibility for its consequences.
        </div>
      </div>
    </div>
    <div className="mt-4 flex items-center justify-between rounded-lg border border-[var(--border)] px-3 py-2">
      <span className="text-xs font-semibold text-[var(--foreground)]">Module assessment</span>
      <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[11px] font-bold text-amber-600">Pass at 70%</span>
    </div>
  </Frame>
)

const ReflectWindow = (
  <Frame label="Reflection · your answers">
    <p className="text-xs font-semibold text-[var(--foreground)]">Whose home is this plan really for?</p>
    <div className="mt-2 rounded-lg border border-[var(--border)] bg-[var(--background)]/60 p-3 text-xs leading-relaxed text-[var(--muted-foreground)]">
      The people who live there now. I want them in the room before anything is drawn<span className="exo-tour-caret ml-0.5 inline-block h-3.5 w-px translate-y-0.5 bg-[var(--foreground)]" />
    </div>
    <div className="mt-3 flex flex-wrap items-center gap-2">
      <span className="inline-flex items-center gap-1 rounded-full bg-teal-500/15 px-2.5 py-1 text-[11px] font-bold text-teal-600"><Check className="h-3 w-3" /> Saved</span>
      <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-2.5 py-1 text-[11px] font-semibold text-[var(--foreground)]"><Download className="h-3 w-3" /> Download my answers</span>
    </div>
    <div className="mt-3 flex items-start gap-2 rounded-lg bg-amber-500/10 p-2.5 text-[11px] text-[var(--foreground)]">
      <StickyNote className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-amber-500" /> Lesson notes: ask about the survey results next week.
    </div>
  </Frame>
)

const ReviewWindow = (
  <Frame label="Your dashboard">
    <div className="flex items-center justify-between">
      <span className="text-xs font-bold text-[var(--foreground)]">Due for review today</span>
      <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/15 px-2 py-0.5 text-[11px] font-bold text-rose-500"><Flame className="h-3 w-3" /> 5 day streak</span>
    </div>
    <div className="mt-2 space-y-1.5">
      {['Dependency mapping', 'Partial and hybrid exits'].map((t) => (
        <div key={t} className="flex items-center gap-2 rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--foreground)]">
          <RotateCcw className="h-3.5 w-3.5 text-purple-500" /> {t}
        </div>
      ))}
    </div>
    <div className="mt-3 space-y-2">
      {[
        { name: 'EXO 101', pct: 80, bar: 'bg-amber-500' },
        { name: 'EXO 201', pct: 35, bar: 'bg-teal-500' },
        { name: 'EXO 301', pct: 0, bar: 'bg-purple-500' },
      ].map((c) => (
        <div key={c.name} className="flex items-center gap-2 text-[11px] text-[var(--muted-foreground)]">
          <span className="w-12 font-bold">{c.name}</span>
          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--muted)]"><span className={`block h-full ${c.bar}`} style={{ width: `${c.pct}%` }} /></span>
          <span className="w-8 text-right tabular-nums">{c.pct}%</span>
        </div>
      ))}
    </div>
  </Frame>
)

const LibraryWindow = (
  <Frame label="Exodology library">
    <div className="rounded-xl border border-purple-500/40 bg-purple-500/10 p-3">
      <p className="text-[10px] font-bold uppercase tracking-widest text-purple-600">Glossary</p>
      <p className="mt-0.5 text-base font-black text-[var(--foreground)]">Transition</p>
      <p className="text-[11px] leading-snug text-[var(--muted-foreground)]">A deep change in a system from one stable way of working to another.</p>
    </div>
    <div className="mt-3 grid grid-cols-2 gap-2">
      {[
        { label: 'Case studies', icon: BookOpen },
        { label: 'Bibliography', icon: Library },
        { label: 'The charter', icon: GitBranch },
        { label: 'Style guide', icon: Sparkles },
      ].map(({ label, icon: Icon }) => (
        <div key={label} className="flex items-center gap-2 rounded-lg border border-[var(--border)] px-2.5 py-2 text-xs font-semibold text-[var(--foreground)]">
          <Icon className="h-3.5 w-3.5 text-purple-500" /> {label}
        </div>
      ))}
    </div>
  </Frame>
)

const CaseWindow = (
  <Frame label="Case study · Riverknoll Renewal">
    <div className="relative overflow-hidden rounded-xl">
      <img
        src="/images/riverknoll-renewal/courtyard-site-plan-tour-20261214-small.webp"
        alt="Proposed Riverknoll townhome rows on the RIT campus, seen from above at golden hour"
        className="aspect-[16/10] w-full object-cover"
        loading="lazy"
        decoding="async"
      />
      <span className="absolute left-2 top-2 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-white">Proposal</span>
    </div>
    <p className="mt-2.5 text-xs text-[var(--muted-foreground)]">A real housing proposal, with every version kept public side by side.</p>
  </Frame>
)

const InitiativeWindow = (
  <Frame label="Initiatives · your project">
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-widest text-rose-500">Nonprofit · Housing</p>
        <p className="text-base font-black text-[var(--foreground)]">Your initiative</p>
      </div>
      <span className="rounded-full bg-teal-500/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-teal-600">Public</span>
    </div>
    <div className="mt-3 space-y-1.5">
      {[
        { v: 'Version 3', note: 'Budget after the resident survey', now: true },
        { v: 'Version 2', note: 'First design with neighbors', now: false },
        { v: 'Version 1', note: 'The idea', now: false },
      ].map((r) => (
        <div key={r.v} className={`flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs ${r.now ? 'border-rose-500/50 bg-rose-500/10' : 'border-[var(--border)]'}`}>
          <span className="w-16 font-bold text-[var(--foreground)]">{r.v}</span>
          <span className="flex-1 text-[var(--muted-foreground)]">{r.note}</span>
        </div>
      ))}
    </div>
    <div className="mt-3 flex items-center justify-between">
      <span className="flex -space-x-1.5">
        {['bg-amber-500', 'bg-teal-500', 'bg-purple-500', 'bg-blue-500'].map((c) => <span key={c} className={`h-6 w-6 rounded-full border-2 border-[var(--card)] ${c}`} />)}
      </span>
      <span className="rounded-full bg-[var(--foreground)] px-2.5 py-1 text-[11px] font-bold text-[var(--background)]">Join the team</span>
    </div>
  </Frame>
)

const CommunityWindow = (
  <Frame label="Fish Tank · member profiles">
    <div className="flex -space-x-2">
      {['bg-amber-500', 'bg-teal-500', 'bg-purple-500', 'bg-blue-500', 'bg-rose-500'].map((c) => (
        <span key={c} className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-[var(--card)] ${c} text-white`}><Users className="h-3.5 w-3.5" /></span>
      ))}
      <span className="flex h-8 items-center pl-4 text-[11px] font-semibold text-[var(--muted-foreground)]">See profiles, follow people</span>
    </div>
    <div className="mt-3 space-y-2">
      <div className="flex items-center gap-2.5 rounded-lg border border-[var(--border)] px-3 py-2 text-xs text-[var(--foreground)]">
        <CalendarDays className="h-4 w-4 text-teal-500" />
        <span className="flex-1"><span className="font-semibold">Town meeting</span><span className="block text-[11px] text-[var(--muted-foreground)]">Agenda, how to join, minutes after</span></span>
      </div>
      <div className="flex items-center gap-2.5 rounded-lg border border-dashed border-[var(--border)] px-3 py-2 text-xs text-[var(--muted-foreground)]">
        <MessageCircle className="h-4 w-4" />
        <span className="flex-1">Course discussions</span>
        <span className="rounded-full bg-[var(--muted)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide">Coming soon</span>
      </div>
    </div>
  </Frame>
)

const CareerWindow = (
  <Frame label="My Career · portfolio">
    <div className="grid grid-cols-3 gap-1.5">
      {['from-amber-300 to-orange-400', 'from-teal-300 to-cyan-500', 'from-stone-300 to-stone-500', 'from-purple-300 to-indigo-400', 'from-rose-300 to-amber-300', 'from-sky-300 to-blue-500'].map((g) => (
        <div key={g} className={`flex aspect-square items-center justify-center rounded-lg bg-gradient-to-br ${g}`}><Camera className="h-4 w-4 text-white/80" /></div>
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

const CertificateWindow = (
  <Frame label="Certificates">
    <div className="rounded-xl border-2 border-amber-500/40 bg-gradient-to-br from-amber-500/10 to-purple-500/10 p-4 text-center">
      <Award className="mx-auto h-9 w-9 text-amber-500" />
      <p className="mt-1.5 text-[10px] font-bold uppercase tracking-widest text-[var(--muted-foreground)]">Certificate of completion · EXO 101</p>
      <p className="text-lg font-black text-[var(--foreground)]">Exodological Literacy</p>
      <p className="text-[11px] text-[var(--muted-foreground)]">Every lesson done and every module passed</p>
    </div>
    <div className="mt-3 flex items-center justify-center gap-2">
      <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-2.5 py-1 text-[11px] font-semibold text-[var(--foreground)]"><Download className="h-3 w-3" /> Download</span>
      <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/40 px-2.5 py-1 text-[11px] font-semibold text-blue-600"><GraduationCap className="h-3 w-3" /> Master Exodologist</span>
    </div>
  </Frame>
)

const stops: Stop[] = [
  {
    chapter: 'The courses', lead: 'Four courses,', accent: 'one path.',
    note: 'Start with Literacy in EXO 101 and finish with a Mastery capstone in EXO 401, where your team builds a real project with the people it serves.',
    href: '#paths', linkLabel: 'See the courses', tone: 'text-amber-600', glow: 'bg-amber-500/20', window: CoursesWindow,
  },
  {
    chapter: 'Practice', lead: 'Learn by', accent: 'doing it.',
    note: 'Every module has guided exercises and scenario choices, so you practice the decision instead of only reading about it.',
    href: '/exodology/preview', linkLabel: 'Try a sample lesson', tone: 'text-teal-600', glow: 'bg-teal-500/20', window: PracticeWindow,
  },
  {
    chapter: 'Games and quizzes', lead: 'Remember', accent: 'what matters.',
    note: 'Some lessons add flashcards, matching, sorting and timeline games, and modules in the first three courses end with a short assessment. Pass at 70% to move on.',
    tone: 'text-amber-600', glow: 'bg-amber-500/20', window: FlashcardWindow,
  },
  {
    chapter: 'Notes and reflections', lead: 'Your thinking,', accent: 'kept.',
    note: 'Keep notes on any lesson. Reflection answers save as you write, and you can download them any time.',
    tone: 'text-teal-600', glow: 'bg-teal-500/20', window: ReflectWindow,
  },
  {
    chapter: 'Review and progress', lead: 'Lessons that', accent: 'come back.',
    note: 'Finished lessons return for a quick review so they stick. Your dashboard shows each course and your learning streak.',
    href: '/exodology/dashboard', linkLabel: 'Open the dashboard', tone: 'text-purple-600', glow: 'bg-purple-500/20', window: ReviewWindow,
  },
  {
    chapter: 'The library', lead: 'A new field,', accent: 'in its own words.',
    note: 'A glossary, case studies, a bibliography of real sources and the Exodology charter, all open to read.',
    href: '/exodology/research', linkLabel: 'Visit the library', tone: 'text-purple-600', glow: 'bg-purple-500/20', window: LibraryWindow,
  },
  {
    chapter: 'Real cases', lead: 'Learn from', accent: 'a real proposal.',
    note: 'Riverknoll Renewal, a housing proposal on Projxodus, runs through the lessons as a worked example.',
    href: '/exodology/research/case-studies/riverknoll-renewal', linkLabel: 'Read the case study', tone: 'text-rose-500', glow: 'bg-rose-500/20', window: CaseWindow,
  },
  {
    chapter: 'Initiatives', lead: 'Turn what you learn', accent: 'into something real.',
    note: 'Start your own initiative on Projxodus, a startup, a nonprofit or a project for your block. Make it public so every plan and number is out in the open, and build it with a team.',
    href: '/community/projects', linkLabel: 'See the initiatives', tone: 'text-rose-500', glow: 'bg-rose-500/20', window: InitiativeWindow,
  },
  {
    chapter: 'Community and networking', lead: 'Learn', accent: 'with others.',
    note: 'Meet members from anywhere in the Fish Tank, follow them and find the people to build an initiative with. Keep up with local government meetings that members add. Course discussions are coming soon.',
    href: '/fishbowl', linkLabel: 'Visit the Fish Tank', tone: 'text-teal-600', glow: 'bg-teal-500/20', window: CommunityWindow,
  },
  {
    chapter: 'My Career', lead: 'Build credibility', accent: 'one job at a time.',
    note: 'Document your work as you go. A photo and a caption land on your My Career portfolio, you can tag the crewmates who worked with you, and one account runs your own page and a business page.',
    href: '/my/career', linkLabel: 'Start a portfolio', tone: 'text-amber-600', glow: 'bg-amber-500/20', window: CareerWindow,
  },
  {
    chapter: 'Certificates', lead: 'Finish with', accent: 'a record.',
    note: 'Each course ends in a certificate of completion you can download. They are not college credit; they show the work you finished here.',
    href: '/exodology/certifications', linkLabel: 'See the certificates', tone: 'text-blue-600', glow: 'bg-blue-500/20', window: CertificateWindow,
  },
]

const tourStyles = `
@keyframes exoTourFlip { 0%, 38% { transform: rotateY(0deg) } 50%, 88% { transform: rotateY(180deg) } 100% { transform: rotateY(360deg) } }
.exo-tour-flip-inner { transform-style: preserve-3d; animation: exoTourFlip 7s ease-in-out infinite; }
@keyframes exoTourCaret { 0%, 49% { opacity: 1 } 50%, 100% { opacity: 0 } }
.exo-tour-caret { animation: exoTourCaret 1s steps(1) infinite; }
@media (prefers-reduced-motion: reduce) { .exo-tour-flip-inner, .exo-tour-caret { animation: none; } }
`

/* ------------------------------------------------------------------ */
/* The tour                                                           */
/* ------------------------------------------------------------------ */

export default function CampusTour() {
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const scenes = useRef<(HTMLDivElement | null)[]>([])
  const windows = useRef<(HTMLDivElement | null)[]>([])
  const captions = useRef<(HTMLDivElement | null)[]>([])
  const bar = useRef<HTMLDivElement>(null)
  const counter = useRef<HTMLSpanElement>(null)
  const hint = useRef<HTMLDivElement>(null)
  const chrome = useRef<HTMLDivElement>(null)
  const starCanvas = useRef<HTMLCanvasElement>(null)
  const [active, setActive] = useState(0)
  const reduced = useReducedMotion()
  // Scene 0 is the welcome; the stops follow it.
  const count = stops.length + 1

  useEffect(() => {
    let frame = 0
    let lastActive = -1
    // The visuals follow an eased copy of the scroll position, so a jumpy scroll (a phone flick,
    // a mouse wheel notch) still glides from stop to stop instead of snapping.
    let eased = -1
    let starColor = ''
    const readColor = () => { starColor = getComputedStyle(document.documentElement).getPropertyValue('--foreground').trim() || '#ffffff' }
    readColor()
    const themeWatch = new MutationObserver(readColor)
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style', 'data-theme'] })
    // Stars for the flight between stops: x and y spread around the centre, z is depth (0 near, 1 far).
    const stars = Array.from({ length: 140 }, () => ({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random() }))
    const drawStars = (raw: number, dive: number) => {
      const canvas = starCanvas.current
      if (!canvas) return
      const ratio = Math.min(2, window.devicePixelRatio || 1)
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
        canvas.width = Math.round(w * ratio)
        canvas.height = Math.round(h * ratio)
      }
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      ctx.clearRect(0, 0, w, h)
      if (reduced) return
      ctx.fillStyle = starColor
      ctx.strokeStyle = starColor
      ctx.lineCap = 'round'
      const cx = w / 2
      const cy = h / 2
      const fov = Math.max(w, h) * 0.32
      // Speed peaks in the middle of each dive; at rest the stars only drift.
      const rush = Math.sin(Math.PI * dive)
      const trail = 0.012 + rush * 0.14
      for (const star of stars) {
        const z = ((((star.z - raw * 0.9) % 1) + 1) % 1) * 0.98 + 0.02
        const px = cx + (star.x / z) * fov
        const py = cy + (star.y / z) * fov
        if (px < -40 || px > w + 40 || py < -40 || py > h + 40) continue
        const near = 1 - z
        ctx.globalAlpha = Math.min(0.85, (0.12 + rush * 0.6) * (0.35 + near))
        const tz = Math.min(1, z + trail)
        const tx = cx + (star.x / tz) * fov
        const ty = cy + (star.y / tz) * fov
        ctx.lineWidth = 0.6 + near * 1.8
        ctx.beginPath()
        ctx.moveTo(tx, ty)
        ctx.lineTo(px, py)
        ctx.stroke()
      }
      ctx.globalAlpha = 1
    }
    const draw = () => {
      frame = 0
      const node = section.current
      const pinned = stage.current
      if (!node || !pinned) return
      const viewport = window.innerHeight
      const rect = node.getBoundingClientRect()
      const travel = Math.max(1, rect.height - viewport)

      pinned.style.height = `${viewport}px`
      if (rect.top > 0) {
        Object.assign(pinned.style, { position: 'absolute', top: '0px', left: '0px', width: '100%' })
      } else if (rect.bottom < viewport) {
        Object.assign(pinned.style, { position: 'absolute', top: `${travel}px`, left: '0px', width: '100%' })
      } else {
        Object.assign(pinned.style, { position: 'fixed', top: '0px', left: `${rect.left}px`, width: `${rect.width}px` })
      }

      const target = clamp(-rect.top / travel) * (count - 1)
      if (eased < 0 || reduced) eased = target
      else eased += (target - eased) * 0.14
      if (Math.abs(target - eased) < 0.0005) eased = target
      const raw = eased
      const index = Math.min(count - 1, Math.floor(raw))
      const local = raw - index
      const dive = index === count - 1 ? 0 : smooth(0.5, 1, local)

      scenes.current.forEach((scene, i) => {
        if (!scene) return
        const presence = i === index ? 1 - dive : i === index + 1 ? dive : 0
        scene.style.visibility = presence > 0.001 ? 'visible' : 'hidden'
        scene.style.pointerEvents = presence > 0.5 ? 'auto' : 'none'
      })

      windows.current.forEach((win, i) => {
        if (!win) return
        let opacity = 0
        let scale = 1
        if (i === index) {
          opacity = 1 - smooth(0, 0.85, dive)
          scale = reduced ? 1 : 1 + 0.02 * local + 0.35 * dive * dive
        } else if (i === index + 1) {
          opacity = smooth(0.15, 1, dive)
          scale = reduced ? 1 : 0.86 + 0.14 * dive
        }
        win.style.opacity = opacity.toFixed(3)
        win.style.transform = `translate3d(0,0,0) scale(${scale.toFixed(4)})`
      })

      captions.current.forEach((caption, i) => {
        if (!caption) return
        const presence = i === index ? 1 - dive : i === index + 1 ? dive : 0
        const shown = smooth(0.35, 1, presence)
        caption.style.opacity = shown.toFixed(3)
        caption.style.transform = reduced ? 'none' : `translate3d(0, ${((1 - shown) * (i === index ? -14 : 22)).toFixed(1)}px, 0)`
      })

      drawStars(raw, dive)

      if (bar.current) bar.current.style.transform = `scaleX(${(raw / (count - 1)).toFixed(4)})`
      const current = dive > 0.5 ? index + 1 : index
      if (counter.current) counter.current.textContent = String(Math.max(1, current)).padStart(2, '0')
      if (hint.current) hint.current.style.opacity = String(1 - smooth(0, 0.35, raw))
      // The tour's title line and dots appear once the walk starts.
      if (chrome.current) {
        const shown = smooth(0.35, 0.9, raw)
        chrome.current.style.opacity = String(shown)
        chrome.current.style.visibility = shown > 0.01 ? 'visible' : 'hidden'
      }
      if (current !== lastActive) {
        lastActive = current
        setActive(current)
      }
      if (eased !== target) request()
    }
    const request = () => { if (!frame) frame = requestAnimationFrame(draw) }
    draw()
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    return () => {
      cancelAnimationFrame(frame)
      themeWatch.disconnect()
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
    }
  }, [count, reduced])

  const skip = useCallback(() => {
    const node = section.current
    if (!node) return
    const end = node.getBoundingClientRect().top + window.scrollY + node.offsetHeight
    window.scrollTo({ top: end - 72, behavior: reduced ? 'auto' : 'smooth' })
  }, [reduced])

  const jump = useCallback((i: number) => {
    const node = section.current
    if (!node) return
    const travel = node.offsetHeight - window.innerHeight
    const top = node.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + (i / (count - 1)) * travel + 2, behavior: reduced ? 'auto' : 'smooth' })
  }, [count, reduced])

  const sceneRef = (i: number) => (node: HTMLDivElement | null) => { scenes.current[i] = node }
  const windowRef = (i: number) => (node: HTMLDivElement | null) => { windows.current[i] = node }
  const captionRef = (i: number) => (node: HTMLDivElement | null) => { captions.current[i] = node }

  return (
    <section ref={section} aria-label="Walk the Exodology campus" className="relative" style={{ height: `${count * 80}svh` }}>
      <style>{tourStyles}</style>
      <div
        ref={stage}
        onClick={(event) => {
          if ((event.target as HTMLElement).closest('a, button')) return
          if (active >= count - 1) skip()
          else jump(active + 1)
        }}
        className="absolute left-0 top-0 z-30 h-screen w-full cursor-pointer overflow-hidden"
      >
        {/* The star field the camera flies through between stops */}
        <canvas ref={starCanvas} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />

        {/* A faint warm glow so the words read over any sky */}
        <div className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-[46rem] max-w-[100vw] -translate-x-1/2 rounded-full bg-teal-500/10 blur-3xl" aria-hidden="true" />

        {/* 0. Welcome: the brand, then an invitation to walk */}
        <div ref={sceneRef(0)} className="absolute inset-0 flex items-center justify-center px-4 pt-16" aria-hidden={active !== 0}>
          {/* A soft wash of the page colour behind the words, so stars never sit right under the text */}
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
            style={{ background: 'radial-gradient(ellipse 60% 55% at 50% 55%, color-mix(in srgb, var(--background) 82%, transparent) 0%, color-mix(in srgb, var(--background) 55%, transparent) 45%, transparent 75%)' }}
          />
          <div ref={(node) => { windows.current[0] = node; captions.current[0] = null }} className="relative max-w-4xl text-center will-change-transform">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)]/70 px-4 py-2 shadow-sm backdrop-blur-sm">
              <GitBranch className="h-4 w-4 text-amber-500" />
              <span className="text-sm font-bold text-[var(--foreground)]">A New Field, Still Being Built</span>
            </div>
            <h1
              className="mb-5 bg-gradient-to-r from-amber-400 via-teal-400 to-purple-400 bg-clip-text text-5xl font-black leading-none tracking-tight text-transparent sm:text-7xl lg:text-8xl"
              style={{ filter: 'drop-shadow(0 0 28px rgba(45, 212, 191, 0.22))' }}
            >
              EXODOLOGY
            </h1>
            <p className="mb-5 text-xl font-semibold text-[var(--foreground)] sm:text-2xl">Architecture, entrepreneurship and philanthropy, built with people</p>
            <p className="font-body-serif mx-auto mb-7 max-w-[42rem] text-base leading-relaxed text-[var(--foreground)]/90 sm:text-xl">
              We leave systems that no longer serve people or the planet and build better ones in their place, with the people who will live with them. Every plan and every number is out in the open, and the people it is for have a real say.
            </p>
            <div className="mb-7 flex flex-wrap justify-center gap-2.5 sm:gap-4">
              {[
                { icon: Home, label: 'Housing', color: 'text-rose-500' },
                { icon: Wheat, label: 'Food', color: 'text-amber-500' },
                { icon: Droplet, label: 'Water', color: 'text-teal-500' },
                { icon: Zap, label: 'Energy', color: 'text-purple-500' },
              ].map(({ icon: Icon, label, color }) => (
                <div key={label} className="flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)]/70 px-3.5 py-1.5 shadow-sm backdrop-blur-sm sm:px-4 sm:py-2">
                  <Icon className={`h-4 w-4 sm:h-5 sm:w-5 ${color}`} />
                  <span className="text-sm font-semibold text-[var(--foreground)] sm:text-base">{label}</span>
                </div>
              ))}
            </div>
            <p className="mx-auto mb-5 max-w-xl text-sm font-semibold text-[var(--foreground)] sm:text-base">
              The classroom is the whole site: lessons, real initiatives, a network and a portfolio, all built around Exodology.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => jump(1)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--foreground)] px-6 py-3 text-base font-bold text-[var(--background)] shadow-lg transition-opacity hover:opacity-90"
              >
                <Play className="h-5 w-5" />
                Take the campus tour
              </button>
              <Link
                href="/exodology/start"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)]/60 px-6 py-3 text-base font-bold text-[var(--foreground)] backdrop-blur-sm transition-colors hover:bg-[var(--card)]"
              >
                <Sparkles className="h-5 w-5" />
                Find My Path
              </Link>
            </div>
          </div>
        </div>

        {/* 1 to N. The stops */}
        {stops.map((stop, n) => {
          const i = n + 1
          return (
            <div
              key={stop.chapter}
              ref={sceneRef(i)}
              className="invisible absolute inset-0 flex flex-col items-center justify-start gap-4 px-5 pb-12 pt-36 sm:gap-5 sm:pt-40 lg:flex-row lg:justify-center lg:gap-16 lg:px-16 lg:pt-28"
              aria-hidden={active !== i}
            >
              <div ref={windowRef(i)} className="relative w-full max-w-[19rem] opacity-0 will-change-transform sm:max-w-[27rem] lg:order-2 lg:max-w-[30rem]">
                <div className={`pointer-events-none absolute -inset-8 rounded-full ${stop.glow} blur-3xl`} aria-hidden="true" />
                <div className="relative">{stop.window}</div>
              </div>
              <div ref={captionRef(i)} className="w-full max-w-md rounded-3xl border border-[var(--border)] bg-[var(--background)]/85 p-4 opacity-0 shadow-xl will-change-transform sm:p-6 lg:order-1">
                <div className={`mb-2 text-[11px] font-bold uppercase tracking-[0.22em] sm:text-xs ${stop.tone}`}>
                  {String(i).padStart(2, '0')} · {stop.chapter}
                </div>
                <h2 className="font-black tracking-tight text-[var(--foreground)]" style={{ fontSize: 'clamp(1.6rem, 4.4vw, 3.4rem)', lineHeight: 1.05 }}>
                  {stop.lead}{' '}
                  <em className={`font-normal italic ${stop.tone}`} style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{stop.accent}</em>
                </h2>
                <p className="mt-3 text-sm leading-6 text-[var(--muted-foreground)] sm:text-base sm:leading-7">{stop.note}</p>
                {stop.href && (
                  <Link href={stop.href} className={`mt-3 inline-flex items-center gap-1.5 text-sm font-bold ${stop.tone} hover:underline`}>
                    {stop.linkLabel} <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </div>
          )
        })}

        {/* Title line, counter and skip, once the walk has started */}
        <div ref={chrome} className="pointer-events-none invisible absolute inset-0 opacity-0">
          <div className="mx-auto mt-[4.75rem] flex w-fit items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--background)]/70 py-1.5 pl-4 pr-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--foreground)] backdrop-blur-md sm:mt-[5.25rem] sm:gap-4 sm:text-xs sm:tracking-[0.22em]">
            <span>Campus tour</span>
            <span aria-hidden="true" className="opacity-50">·</span>
            <span className="tabular-nums"><span ref={counter}>01</span> / {String(stops.length).padStart(2, '0')}</span>
            <button type="button" onClick={skip} aria-label="Skip the tour" className="no-min-size pointer-events-auto ml-1 rounded-full border border-[var(--border)] bg-[var(--card)] px-2.5 py-1 text-[11px] font-semibold normal-case tracking-normal text-[var(--foreground)] backdrop-blur sm:px-3 sm:text-xs">
              <span className="sm:hidden">Skip</span><span className="hidden sm:inline">Skip the tour</span>
            </button>
          </div>
          <nav aria-label="Tour stops" className="pointer-events-auto absolute right-4 top-1/2 hidden -translate-y-1/2 flex-col gap-2.5 lg:flex">
            {stops.map((stop, n) => (
              <button
                key={stop.chapter}
                type="button"
                onClick={() => jump(n + 1)}
                aria-label={`Go to ${stop.chapter}`}
                aria-current={n + 1 === active ? 'step' : undefined}
                className={`no-min-size h-2 rounded-full transition-all duration-300 ${n + 1 === active ? 'w-6 bg-teal-500' : 'w-2 bg-[var(--muted-foreground)]/40 hover:bg-[var(--muted-foreground)]/80'}`}
              />
            ))}
          </nav>
        </div>

        <div className="absolute inset-x-0 bottom-0 px-5 pb-5 sm:px-10">
          <div className="mx-auto h-px w-full max-w-3xl bg-[var(--border)]">
            <div ref={bar} className="h-px origin-left bg-teal-500" style={{ transform: 'scaleX(0)' }} />
          </div>
        </div>

        <div ref={hint} className="pointer-events-none absolute bottom-9 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-[var(--background)]/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--foreground)] backdrop-blur-md">
          Scroll to walk the campus <ChevronDown className="h-3.5 w-3.5" />
        </div>
      </div>
    </section>
  )
}
