'use client'

/* eslint-disable @next/next/no-img-element -- page views are plain images with a drawn guide on top */

/**
 * The top of /exodology: a welcome, then a campus tour you click through.
 *
 * Each stop is a full screen view of a real page of the site, ghosted slightly, with a hand drawn
 * guide on top: the stop's headline on a paper note, sketchy rings around the parts that matter,
 * and arrows from short numbered labels. Phones get the page as it looks on a phone; wide screens
 * get the desktop page. Positions are in the picture's own pixels, so the guide stays on its
 * target at any size. The tour moves on by itself every few seconds, and stops while you hover,
 * touch or focus it, or when you press pause. With reduced motion on, it never moves by itself.
 */

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import {
  ArrowRight, BookOpen, Briefcase, ChevronLeft, ChevronRight, Clock, Fish,
  GitBranch, Globe, GraduationCap, HelpCircle, Pause, Play, Rocket, type LucideIcon
} from 'lucide-react'

/** A target on the page: an ellipse in the picture's pixels */
type Ring = [cx: number, cy: number, rx: number, ry: number]

/** One numbered label, the ring it points at, and where the label sits (top left, picture pixels) */
type Mark = { ring: Ring; at: [x: number, y: number]; width?: number; lines?: number }

type View = {
  w: number
  h: number
  /** Where the paper note with the headline sits: x, y, width */
  title: [x: number, y: number, w: number]
  /** One entry per label, in the same order as the stop's labels; null leaves that label out */
  marks: (Mark | null)[]
}

type Stop = {
  chapter: string
  icon: LucideIcon
  lead: string
  accent: string
  labels: string[]
  href: string
  linkLabel: string
  /** The stop's colour, for rings and arrows */
  hex: string
  /** A deeper shade for words on the paper notes and the button */
  deep: string
  page: string
  path: string
  alt: string
  desk: View
  phone: View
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
/* The stops                                                           */
/* ------------------------------------------------------------------ */

const DESK = { w: 1268, h: 800 }
const PHONE = { w: 488, h: 860 }

const stops: Stop[] = [
  {
    chapter: 'Start here', icon: HelpCircle, lead: 'No answer key.', accent: 'You become the answer.',
    labels: ['A real question', 'Your answer, no key', 'Five short steps'],
    href: '/exodology/preview', linkLabel: 'Try a sample lesson', hex: '#d97706', deep: '#b45309',
    page: 'lesson', path: '/exodology/preview', alt: 'The Exodology sample lesson page, opening on the question What is a System? with a reflection prompt',
    desk: { ...DESK, title: [760, 200, 480], marks: [
      { ring: [380, 322, 326, 46], at: [60, 222] },
      { ring: [150, 602, 118, 36], at: [60, 742] },
      { ring: [400, 185, 394, 20], at: [850, 150] },
    ] },
    phone: { ...PHONE, title: [24, 372, 440], marks: [
      { ring: [150, 274, 140, 30], at: [282, 254] },
      { ring: [240, 725, 226, 52], at: [60, 600] },
      { ring: [102, 203, 92, 22], at: [212, 182] },
    ] },
  },
  {
    chapter: 'You learn your way', icon: Clock, lead: 'Class starts', accent: 'when you do.',
    labels: ['A guide, not a deadline', 'Finish, earn a certificate'],
    href: '/exodology/start', linkLabel: 'Find my path', hex: '#0d9488', deep: '#0f766e',
    page: 'course', path: '/exodology/paths/foundations', alt: 'The EXO 101 Foundations of Exodology course page: 6 weeks, about 17 hours, 11 modules, 49 lessons and a certificate of completion',
    desk: { ...DESK, title: [860, 326, 390], marks: [
      { ring: [185, 478, 136, 24], at: [70, 560] },
      { ring: [742, 478, 116, 24], at: [620, 560] },
    ] },
    phone: { ...PHONE, title: [24, 78, 440], marks: [
      { ring: [140, 496, 136, 22], at: [16, 650] },
      { ring: [267, 538, 114, 21], at: [180, 590] },
    ] },
  },
  {
    chapter: 'Digital Scroll', icon: Globe, lead: 'Study with the world,', accent: 'not just your class.',
    labels: ['Read at your level', 'Share notes at your level', 'Talk, translate, team up'],
    href: '/learn', linkLabel: 'Open the library', hex: '#9333ea', deep: '#7e22ce',
    page: 'scroll', path: '/learn/topics/green-building', alt: 'A book open in the Digital Scroll, with the reading level, notes you can share, and a button for the learners in this chapter',
    desk: { ...DESK, title: [40, 470, 520], marks: [
      { ring: [952, 44, 68, 22], at: [670, 26] },
      { ring: [779, 244, 24, 18], at: [820, 320] },
      { ring: [948, 738, 124, 20], at: [830, 640] },
    ] },
    phone: { ...PHONE, title: [24, 420, 440], marks: [
      { ring: [245, 30, 60, 22], at: [16, 62] },
      { ring: [173, 264, 22, 16], at: [190, 300] },
      { ring: [258, 765, 112, 20], at: [110, 650] },
    ] },
  },
  {
    chapter: 'Knowledge shared', icon: BookOpen, lead: 'What you learn,', accent: 'the world learns too.',
    labels: ['Written by members', 'Publish yours, free', 'Free for anyone to read'],
    href: '/articles', linkLabel: 'Read the articles', hex: '#e11d48', deep: '#be123c',
    page: 'articles', path: '/articles', alt: 'The Articles page, Knowledge Shared, with articles written by members of the community on its shelves',
    desk: { ...DESK, title: [390, 598, 490], marks: [
      { ring: [634, 302, 200, 40], at: [240, 232] },
      { ring: [634, 497, 132, 34], at: [812, 516] },
      { ring: [112, 330, 92, 190], at: [240, 430] },
    ] },
    phone: { ...PHONE, title: [24, 655, 440], marks: [
      { ring: [244, 157, 140, 28], at: [133, 78] },
      { ring: [244, 322, 108, 26], at: [128, 388] },
      { ring: [228, 605, 106, 48], at: [110, 470] },
    ] },
  },
  {
    chapter: 'Fish Tank', icon: Fish, lead: 'Find your people', accent: 'before you need them.',
    labels: ['Meet the members', 'Make your profile', 'Follow who you learn from'],
    href: '/fishbowl', linkLabel: 'Visit the Fish Tank', hex: '#2563eb', deep: '#1d4ed8',
    page: 'fishtank', path: '/fishbowl', alt: 'The Fish Tank page, where members browse profiles, follow people and set up their own',
    desk: { ...DESK, title: [30, 170, 446], marks: [
      { ring: [634, 340, 170, 44], at: [900, 250] },
      { ring: [757, 523, 110, 28], at: [930, 500] },
      { ring: [634, 788, 110, 18], at: [250, 676] },
    ] },
    phone: { ...PHONE, title: [24, 684, 440], marks: [
      { ring: [244, 243, 100, 30], at: [16, 112] },
      { ring: [244, 461, 106, 26], at: [16, 530] },
      { ring: [244, 656, 70, 18], at: [200, 580] },
    ] },
  },
  {
    chapter: 'Initiatives', icon: Rocket, lead: 'Don\u2019t just study change.', accent: 'Start it.',
    labels: ['Real projects, in the open', 'Read every plan and source', 'Join a team'],
    href: '/community/projects', linkLabel: 'See the initiatives', hex: '#d97706', deep: '#b45309',
    page: 'initiatives', path: '/community/projects', alt: 'The Initiatives page, with member projects such as Riverknoll Renewal that anyone can read',
    desk: { ...DESK, title: [30, 130, 470], marks: [
      { ring: [222, 728, 200, 74], at: [470, 705] },
      { ring: [634, 375, 322, 34], at: [960, 290] },
      { ring: [757, 467, 110, 28], at: [930, 470] },
    ] },
    phone: { ...PHONE, title: [24, 684, 440], marks: [
      { ring: [127, 165, 112, 125], at: [264, 318], width: 210, lines: 2 },
      { ring: [89, 633, 74, 28], at: [264, 470], width: 210, lines: 2 },
      null,
    ] },
  },
  {
    chapter: 'Credibility', icon: Briefcase, lead: 'Your everyday work', accent: 'becomes your proof.',
    labels: ['A portfolio of real work', 'Your business gets a page', 'Free to start'],
    href: '/my/career', linkLabel: 'Start your page', hex: '#9333ea', deep: '#7e22ce',
    page: 'portfolio', path: '/my/career', alt: 'The Start your portfolio page for My Career: free, add your links and first photo, and your business can have its own page too',
    desk: { ...DESK, title: [700, 380, 500], marks: [
      { ring: [634, 244, 234, 32], at: [930, 118] },
      { ring: [882, 283, 166, 17], at: [960, 316] },
      { ring: [244, 283, 26, 16], at: [60, 322] },
    ] },
    phone: { ...PHONE, title: [24, 600, 440], marks: [
      { ring: [244, 238, 184, 26], at: [190, 112] },
      { ring: [330, 306, 150, 26], at: [120, 452] },
      { ring: [82, 272, 32, 15], at: [16, 520] },
    ] },
  },
]

/** How long each stop stays before the tour moves on by itself */
const STOP_MS = 8000

const tourStyles = `
@keyframes exoTourFill { from { transform: scaleX(0) } to { transform: scaleX(1) } }
.exo-tour-fill { transform-origin: left; animation: exoTourFill ${STOP_MS}ms linear forwards; }
.exo-tour-paused .exo-tour-fill { animation-play-state: paused; }
@keyframes exoDraw { to { stroke-dashoffset: 0 } }
@keyframes exoPop { from { opacity: 0; transform: translate3d(0, 6px, 0) rotate(var(--tilt, 0deg)) scale(.96) } to { opacity: 1; transform: rotate(var(--tilt, 0deg)) } }
@media (prefers-reduced-motion: no-preference) {
  .exo-guide-on .exo-draw { stroke-dasharray: 1; stroke-dashoffset: 1; animation: exoDraw 700ms ease-out forwards; animation-delay: var(--d, 0ms); }
  .exo-guide-on .exo-pop { opacity: 0; animation: exoPop 450ms ease-out forwards; animation-delay: var(--d, 0ms); }
}
`

/* ------------------------------------------------------------------ */
/* The drawn guide                                                     */
/* ------------------------------------------------------------------ */

/** Sizes of the drawn guide, in the picture's pixels, for each kind of view */
const INK = {
  desk: { font: 17, line: 19.5, pad: 8, num: 22, gap: 8, char: 7.8, stroke: 3, titleFont: 40, cta: 40, ctaFont: 15, chapter: 13 },
  phone: { font: 20, line: 23, pad: 10, num: 26, gap: 8, char: 9.2, stroke: 4, titleFont: 34, cta: 46, ctaFont: 17, chapter: 14 },
} as const

const PAPER = '#fffaf0'
const PAPER_INK = '#2f2620'

/** The hand drawn border: uneven corners, like a box drawn with a marker */
const SKETCH_RADIUS = '255px 18px 225px 16px / 16px 225px 18px 255px'

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

function labelBox(mark: Mark, text: string, k: (typeof INK)['desk' | 'phone']) {
  const lines = mark.lines ?? 1
  const width = mark.width ?? Math.round(text.length * k.char + k.num + k.gap + k.pad * 2 + 6)
  const height = lines * k.line + k.pad * 2
  return { x: mark.at[0], y: mark.at[1], width, height }
}

/** A curved arrow from the label's nearest edge to the edge of its ring, with an open arrowhead */
function arrowPath(ring: Ring, box: { x: number; y: number; width: number; height: number }, bend: number) {
  const [cx, cy, rx, ry] = ring
  let sx = clamp(cx, box.x, box.x + box.width)
  let sy = clamp(cy, box.y, box.y + box.height)
  const angle = Math.atan2((sy - cy) / ry, (sx - cx) / rx)
  const ex = cx + rx * 1.08 * Math.cos(angle)
  const ey = cy + ry * 1.08 * Math.sin(angle)
  const len = Math.hypot(ex - sx, ey - sy) || 1
  // Start just off the label
  sx += ((ex - sx) / len) * 5
  sy += ((ey - sy) / len) * 5
  const mx = (sx + ex) / 2
  const my = (sy + ey) / 2
  const qx = mx - ((ey - sy) / len) * len * bend
  const qy = my + ((ex - sx) / len) * len * bend
  const head = Math.atan2(ey - qy, ex - qx)
  const size = Math.min(16, Math.max(9, len * 0.3))
  const h1 = [ex - size * Math.cos(head - 0.5), ey - size * Math.sin(head - 0.5)]
  const h2 = [ex - size * Math.cos(head + 0.5), ey - size * Math.sin(head + 0.5)]
  return {
    line: `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${qx.toFixed(1)} ${qy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`,
    head: `M ${h1[0].toFixed(1)} ${h1[1].toFixed(1)} L ${ex.toFixed(1)} ${ey.toFixed(1)} L ${h2[0].toFixed(1)} ${h2[1].toFixed(1)}`,
    short: len < 14,
  }
}

function GuidedPage({ stop, view, kind, index, count, live, className }: {
  stop: Stop
  view: View
  kind: 'desk' | 'phone'
  index: number
  count: number
  live: boolean
  className: string
}) {
  const k = INK[kind]
  const { w, h } = view
  const u = (n: number) => `calc(var(--u) * ${n})`
  const pct = (n: number, of: number) => `${(n / of) * 100}%`
  const Icon = stop.icon
  const marks = stop.labels
    .map((text, i) => ({ text, i, mark: view.marks[i] }))
    .filter((m): m is { text: string; i: number; mark: Mark } => Boolean(m.mark))
  const width = kind === 'desk'
    ? `min(100%, calc((100svh - 13rem) * ${(w / h).toFixed(4)}))`
    : `min(100%, calc((100svh - 15rem) * ${(w / h).toFixed(4)}))`

  return (
    <div
      className={`relative mx-auto overflow-hidden rounded-xl border border-[var(--border)] ${className}`}
      style={{ width, aspectRatio: `${w} / ${h}`, containerType: 'inline-size', boxShadow: '0 24px 60px -32px rgba(0,0,0,0.55)' }}
    >
      {/* The real page */}
      <img
        src={`/images/exodology/tour/site-${stop.page}${kind === 'phone' ? '-m' : ''}.webp`}
        alt={stop.alt}
        width={w}
        height={h}
        loading="eager"
        fetchPriority="low"
        decoding="async"
        className="absolute inset-0 h-full w-full select-none object-cover"
        draggable={false}
      />
      {/* The ghost: a light wash in the theme's own colour, so the drawing reads first */}
      <div className="pointer-events-none absolute inset-0" style={{ background: 'color-mix(in srgb, var(--background) 24%, transparent)' }} aria-hidden="true" />

      {/* Everything drawn on top, in the picture's own pixels */}
      <div
        key={live ? 'on' : 'off'}
        className={`absolute inset-0 ${live ? 'exo-guide-on' : ''}`}
        style={{ ['--u' as string]: `calc(100cqw / ${w})` } as CSSProperties}
      >
        <svg viewBox={`0 0 ${w} ${h}`} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" fill="none">
          {marks.map(({ mark, text, i }) => {
            const [cx, cy, rx, ry] = mark.ring
            const arrow = arrowPath(mark.ring, labelBox(mark, text, k), i % 2 ? -0.16 : 0.16)
            const delay = 350 + i * 420
            return (
              <g key={i} stroke={stop.hex} strokeLinecap="round" strokeLinejoin="round">
                <ellipse
                  cx={cx} cy={cy} rx={rx} ry={ry} strokeWidth={k.stroke} pathLength={1}
                  transform={`rotate(-2 ${cx} ${cy})`} className="exo-draw" style={{ ['--d' as string]: `${delay}ms` } as CSSProperties}
                />
                <ellipse
                  cx={cx + 2} cy={cy - 1} rx={rx * 1.035} ry={ry * 0.93} strokeWidth={k.stroke * 0.55} strokeOpacity={0.55} pathLength={1}
                  transform={`rotate(2.5 ${cx} ${cy})`} className="exo-draw" style={{ ['--d' as string]: `${delay + 120}ms` } as CSSProperties}
                />
                {!arrow.short && (
                  <>
                    <path d={arrow.line} strokeWidth={k.stroke} pathLength={1} className="exo-draw" style={{ ['--d' as string]: `${delay + 250}ms` } as CSSProperties} />
                    <path d={arrow.head} strokeWidth={k.stroke} pathLength={1} className="exo-draw" style={{ ['--d' as string]: `${delay + 650}ms` } as CSSProperties} />
                  </>
                )}
              </g>
            )
          })}
        </svg>

        {/* Numbered labels */}
        {marks.map(({ mark, text, i }) => {
          const box = labelBox(mark, text, k)
          const tilt = [-1.6, 1.2, -0.8][i % 3]
          return (
            <div
              key={i}
              className="exo-pop pointer-events-none absolute flex items-center"
              style={{
                left: pct(box.x, w), top: pct(box.y, h), width: pct(box.width, w), minHeight: pct(box.height, h),
                padding: `${u(k.pad * 0.6)} ${u(k.pad)}`, gap: u(k.gap),
                background: PAPER, color: PAPER_INK, border: `${u(2.5)} solid ${stop.hex}`, borderRadius: SKETCH_RADIUS,
                boxShadow: `${u(3)} ${u(4)} 0 rgba(0,0,0,0.14)`, transform: `rotate(${tilt}deg)`,
                ['--tilt' as string]: `${tilt}deg`, ['--d' as string]: `${600 + i * 420}ms`,
              } as CSSProperties}
            >
              <span
                className="flex flex-none items-center justify-center rounded-full font-bold"
                style={{ width: u(k.num), height: u(k.num), border: `${u(2)} solid ${stop.deep}`, color: stop.deep, fontFamily: "'Caveat', cursive", fontSize: u(k.font * 0.95), lineHeight: 1 }}
              >
                {i + 1}
              </span>
              <span style={{ fontFamily: "'Caveat', cursive", fontWeight: 700, fontSize: u(k.font), lineHeight: `${k.line / k.font}` }}>{text}</span>
            </div>
          )
        })}

        {/* The stop's headline on a paper note */}
        <div
          className="exo-pop absolute"
          style={{
            left: pct(view.title[0], w), top: pct(view.title[1], h), width: pct(view.title[2], w),
            padding: `${u(kind === 'desk' ? 16 : 12)} ${u(kind === 'desk' ? 18 : 14)}`,
            background: PAPER, color: PAPER_INK, border: `${u(3)} solid ${stop.deep}`, borderRadius: SKETCH_RADIUS,
            boxShadow: `${u(4)} ${u(6)} 0 rgba(0,0,0,0.16)`, transform: 'rotate(-0.8deg)',
            ['--tilt' as string]: '-0.8deg', ['--d' as string]: '80ms',
          } as CSSProperties}
        >
          <div className="flex items-center font-semibold uppercase" style={{ gap: u(6), fontSize: u(k.chapter), letterSpacing: '0.16em', color: '#6b5d52' }}>
            <Icon style={{ width: u(k.chapter + 2), height: u(k.chapter + 2), color: stop.deep }} />
            <span className="truncate">{stop.chapter}</span>
            <span className="ml-auto flex-none tabular-nums">{String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}</span>
          </div>
          <h3 className="font-bold" style={{ marginTop: u(5), fontFamily: "'Caveat', cursive", fontSize: u(k.titleFont), lineHeight: 1.05 }}>
            <span className="block">{stop.lead}</span>
            <span className="block" style={{ color: stop.deep }}>{stop.accent}</span>
          </h3>
          <Link
            href={stop.href}
            tabIndex={live ? 0 : -1}
            className="no-min-size inline-flex max-w-full items-center font-semibold text-white transition-opacity hover:opacity-90"
            style={{ marginTop: u(8), height: u(k.cta), gap: u(6), padding: `0 ${u(14)}`, fontSize: u(k.ctaFont), background: stop.deep, borderRadius: SKETCH_RADIUS }}
          >
            <span className="truncate">{stop.linkLabel}</span>
            <ArrowRight className="flex-none" style={{ width: u(k.ctaFont + 1), height: u(k.ctaFont + 1) }} />
          </Link>
        </div>

      </div>
    </div>
  )
}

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
        className={`relative scroll-mt-16 px-3 pb-16 pt-4 sm:px-8 sm:pb-20 ${playing ? '' : 'exo-tour-paused'}`}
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
        <div className="mx-auto mb-4 max-w-6xl text-center sm:mb-6">
          <div className="mb-2 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">
            <span className="h-px w-6 bg-[var(--border)]" aria-hidden="true" />
            Campus tour
            <span className="h-px w-6 bg-[var(--border)]" aria-hidden="true" />
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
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
              const on = i === index
              return (
                <article
                  key={s.chapter}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${count}: ${s.chapter}. ${s.lead} ${s.accent}`}
                  aria-hidden={!on}
                  inert={!on}
                  className={`relative w-full min-w-0 [grid-area:1/1] ${reduced ? '' : 'transition-opacity duration-700 ease-out'} ${on ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
                >
                  <GuidedPage stop={s} view={s.phone} kind="phone" index={i} count={count} live={on} className="lg:hidden" />
                  <GuidedPage stop={s} view={s.desk} kind="desk" index={i} count={count} live={on} className="hidden lg:block" />
                  <p className="sr-only">{s.labels.join('. ')}.</p>
                  <div className="mt-2 text-center">
                    <Link
                      href={s.path}
                      tabIndex={on ? 0 : -1}
                      className="no-min-size inline-flex items-center gap-1 text-[11px] font-medium text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
                    >
                      A real page: projxodus.com{s.path}
                      <ArrowRight className="h-3 w-3" />
                    </Link>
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
