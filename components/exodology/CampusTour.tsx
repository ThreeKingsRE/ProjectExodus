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
  ArrowRight, BookOpen, Briefcase, ChevronDown, ChevronLeft, ChevronRight, Clock, Fish,
  GitBranch, Globe, GraduationCap, HelpCircle, Pause, Play, Rocket, type LucideIcon
} from 'lucide-react'

/** A target on the page: an ellipse in the picture's pixels */
type Ring = [cx: number, cy: number, rx: number, ry: number]

/** One numbered label, the ring it points at, and where the label sits (top left, picture pixels); text swaps in shorter words for this view */
type Mark = { ring: Ring; at: [x: number, y: number]; width?: number; lines?: number; text?: string }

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
    labels: ['It starts with a real question', 'You answer it from your own life', 'Then see why systems resist change'],
    href: '/exodology/preview', linkLabel: 'Try a sample lesson', hex: '#d97706', deep: '#b45309',
    page: 'lesson', path: '/exodology/preview', alt: 'The Exodology sample lesson page, opening on the question What is a System? with a reflection prompt',
    desk: { ...DESK, title: [740, 196, 500], marks: [
      { ring: [380, 322, 326, 46], at: [60, 222] },
      { ring: [355, 628, 312, 36], at: [60, 742] },
      { ring: [400, 185, 394, 20], at: [840, 140] },
    ] },
    phone: { ...PHONE, title: [24, 372, 440], marks: [
      { ring: [178, 274, 112, 26], at: [179, 318] },
      { ring: [244, 725, 226, 52], at: [163, 600] },
      { ring: [102, 203, 92, 22], at: [147, 116] },
    ] },
  },
  {
    chapter: 'You learn your way', icon: Clock, lead: 'Class starts', accent: 'when you do.',
    labels: ['Six weeks is a guide, not a deadline', 'Small lessons that fit your day', 'Finish, and the certificate is yours'],
    href: '/exodology/start', linkLabel: 'Find my path', hex: '#0d9488', deep: '#0f766e',
    page: 'course', path: '/exodology/paths/foundations', alt: 'The EXO 101 Foundations of Exodology course page: 6 weeks, about 17 hours, 11 modules, 49 lessons and a certificate of completion',
    desk: { ...DESK, title: [860, 326, 390], marks: [
      { ring: [199, 478, 145, 22], at: [40, 548] },
      { ring: [483, 478, 140, 22], at: [330, 612] },
      { ring: [742, 478, 116, 22], at: [640, 548] },
    ] },
    phone: { ...PHONE, title: [24, 78, 440], marks: [
      { ring: [152, 495, 140, 20], at: [16, 408], width: 250 },
      { ring: [361, 495, 64, 18], at: [276, 408], width: 200 },
      { ring: [267, 538, 114, 20], at: [130, 580] },
    ] },
  },
  {
    chapter: 'Digital Scroll', icon: Globe, lead: 'Study with the world,', accent: 'not just your class.',
    labels: ['Read it at your level, Elementary to PhD', 'Share your notes with others at your level', 'Then meet everyone reading this page'],
    href: '/learn', linkLabel: 'Open the library', hex: '#9333ea', deep: '#7e22ce',
    page: 'scroll', path: '/learn/topics/green-building', alt: 'A book open in the Digital Scroll, with the reading level, notes you can share, and a button for the learners in this chapter',
    desk: { ...DESK, title: [40, 470, 520], marks: [
      { ring: [952, 44, 68, 22], at: [520, 26] },
      { ring: [717, 244, 66, 16], at: [800, 300] },
      { ring: [948, 738, 124, 20], at: [820, 650] },
    ] },
    phone: { ...PHONE, title: [24, 420, 440], marks: [
      { ring: [245, 30, 60, 22], at: [16, 64] },
      { ring: [130, 264, 86, 16], at: [190, 300], width: 290 },
      { ring: [258, 765, 112, 20], at: [60, 650] },
    ] },
  },
  {
    chapter: 'Knowledge shared', icon: BookOpen, lead: 'What you learn,', accent: 'the world learns too.',
    labels: ['Members shelve what they learned', 'Anyone can read them, no account needed', 'Your turn: write one, free'],
    href: '/articles', linkLabel: 'Read the articles', hex: '#e11d48', deep: '#be123c',
    page: 'articles', path: '/articles', alt: 'The Articles page, Knowledge Shared, with articles written by members of the community on its shelves',
    desk: { ...DESK, title: [390, 598, 490], marks: [
      { ring: [112, 350, 92, 200], at: [232, 196] },
      { ring: [634, 422, 108, 26], at: [790, 368] },
      { ring: [634, 497, 132, 34], at: [800, 536] },
    ] },
    phone: { ...PHONE, title: [24, 655, 440], marks: [
      { ring: [228, 605, 106, 48], at: [163, 470] },
      { ring: [244, 262, 80, 22], at: [24, 92] },
      { ring: [244, 322, 108, 26], at: [120, 380] },
    ] },
  },
  {
    chapter: 'Fish Tank', icon: Fish, lead: 'Find your people', accent: 'before you need them.',
    labels: ['See who else is learning here', 'Follow the people you learn from', 'Set up yours so they find you too'],
    href: '/fishbowl', linkLabel: 'Visit the Fish Tank', hex: '#2563eb', deep: '#1d4ed8',
    page: 'fishtank', path: '/fishbowl', alt: 'The Fish Tank page, where members browse each other, follow people and set up their own profile',
    desk: { ...DESK, title: [24, 40, 420], marks: [
      { ring: [222, 668, 204, 40], at: [40, 520] },
      { ring: [634, 668, 204, 40], at: [470, 520] },
      { ring: [1046, 668, 204, 40], at: [880, 520] },
    ] },
    phone: { ...PHONE, title: [24, 684, 440], marks: [
      { ring: [89, 646, 76, 32], at: [16, 560], text: 'See who is here' },
      { ring: [244, 646, 76, 32], at: [120, 480], text: 'Follow who you learn from' },
      { ring: [398, 646, 76, 32], at: [284, 560], text: 'Let them find you' },
    ] },
  },
  {
    chapter: 'Initiatives', icon: Rocket, lead: 'Don\u2019t just study change.', accent: 'Start it.',
    labels: ['Members start real projects', 'Every plan and number is open', 'Message the team to join in'],
    href: '/community/projects', linkLabel: 'See the initiatives', hex: '#d97706', deep: '#b45309',
    page: 'initiatives', path: '/community/projects/riverknoll-renewal', alt: 'The Riverknoll Renewal initiative page, with its plan, a render of the new homes, the latest pitch deck and financial model, and buttons to follow it or message the organizer',
    desk: { ...DESK, title: [30, 290, 500], marks: [
      { ring: [252, 214, 232, 34], at: [620, 108] },
      { ring: [431, 696, 410, 40], at: [870, 606] },
      { ring: [138, 614, 116, 28], at: [470, 556] },
    ] },
    phone: { ...PHONE, title: [24, 232, 440], marks: [
      { ring: [151, 190, 140, 22], at: [203, 100] },
      { ring: [244, 643, 226, 112], at: [16, 775], text: 'Every plan is open to read' },
      { ring: [122, 488, 108, 24], at: [234, 468], width: 250 },
    ] },
  },
  {
    chapter: 'Credibility', icon: Briefcase, lead: 'Your everyday work', accent: 'becomes your proof.',
    labels: ['Post the work you do every day', 'It adds up to proof anyone can see', 'Your business gets a page too'],
    href: '/my/career', linkLabel: 'Start your page', hex: '#9333ea', deep: '#7e22ce',
    page: 'portfolio', path: '/my/career', alt: 'The Start your portfolio page for My Career: free, add your links and first photo, and your business can have its own page too',
    desk: { ...DESK, title: [700, 380, 500], marks: [
      { ring: [562, 284, 152, 15], at: [60, 322] },
      { ring: [634, 242, 226, 26], at: [860, 118] },
      { ring: [885, 284, 158, 16], at: [900, 322] },
    ] },
    phone: { ...PHONE, title: [24, 600, 440], marks: [
      { ring: [150, 296, 92, 12], at: [16, 350] },
      { ring: [244, 238, 184, 24], at: [147, 112] },
      { ring: [345, 306, 100, 22], at: [187, 440] },
    ] },
  },
]

/** How long each stop stays before the tour moves on by itself */
const STOP_MS = 10000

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
  desk: { font: 20, line: 22, pad: 8, num: 26, gap: 8, char: 7.4, stroke: 3, titleFont: 44, cta: 44, ctaFont: 16, chapter: 14 },
  phone: { font: 22, line: 25, pad: 10, num: 28, gap: 8, char: 8.1, stroke: 4, titleFont: 34, cta: 46, ctaFont: 17, chapter: 14 },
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
    .map((label, i) => ({ text: view.marks[i]?.text ?? label, i, mark: view.marks[i] }))
    .filter((m): m is { text: string; i: number; mark: Mark } => Boolean(m.mark))
  // The whole stop fits in the window: on wide screens the page beside the
  // controls; on phones the headline note, the page and the controls together
  // (11.5rem covers the note, the caption, the controls and a little room).
  const width = kind === 'desk'
    ? `min(100%, calc((100svh - 13rem) * ${(w / h).toFixed(4)}))`
    : `min(100%, 34rem, calc((100svh - 11.5rem) * ${(w / h).toFixed(4)}))`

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
        // The first stop loads at once; the rest load as the tour comes near, and the phone or
        // desktop copy that this screen hides never loads at all
        loading={index === 0 ? 'eager' : 'lazy'}
        fetchPriority={index === 0 ? 'high' : 'low'}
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

        {/* The stop's headline on a paper note (on phones it sits above the page instead, see PhoneHeadline) */}
        {kind === 'desk' && <div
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
        </div>}

      </div>
    </div>
  )
}

/** On phones the headline sits above the page, so it never covers what the notes point at */
function PhoneHeadline({ stop, index, count, live, className }: { stop: Stop; index: number; count: number; live: boolean; className: string }) {
  const Icon = stop.icon
  return (
    <div
      className={`exo-pop mx-auto mb-2 w-full ${className}`}
      style={{
        maxWidth: '34rem', padding: '7px 12px', background: PAPER, color: PAPER_INK,
        border: `2.5px solid ${stop.deep}`, borderRadius: SKETCH_RADIUS, boxShadow: '3px 5px 0 rgba(0,0,0,0.16)',
        transform: 'rotate(-0.6deg)', ['--tilt' as string]: '-0.6deg', ['--d' as string]: '60ms',
      } as CSSProperties}
    >
      <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em]" style={{ color: '#6b5d52' }}>
        <Icon className="h-3.5 w-3.5" style={{ color: stop.deep }} />
        <span className="truncate">{stop.chapter}</span>
        <span className="ml-auto flex-none tabular-nums">{String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}</span>
      </div>
      <div className="mt-1 flex items-end justify-between gap-3">
        <h3 className="min-w-0 font-bold" style={{ fontFamily: "'Caveat', cursive", fontSize: 23, lineHeight: 1.05 }}>
          <span className="block">{stop.lead}</span>
          <span className="block" style={{ color: stop.deep }}>{stop.accent}</span>
        </h3>
        <Link
          href={stop.href}
          tabIndex={live ? 0 : -1}
          aria-label={stop.linkLabel}
          className="no-min-size inline-flex h-10 flex-none items-center gap-1 px-3 text-[13px] font-semibold text-white transition-opacity hover:opacity-90"
          style={{ background: stop.deep, borderRadius: SKETCH_RADIUS }}
        >
          <span className="max-w-[10.5rem] truncate">{stop.linkLabel}</span>
          <ArrowRight className="h-4 w-4 flex-none" />
        </Link>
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
    // Phones and tablets go straight to the stop, so the headline, page and controls all show
    const target = window.matchMedia('(min-width: 1024px)').matches ? 'campus-tour' : 'campus-tour-stops'
    document.getElementById(target)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  }, [reduced])

  const toClassroom = useCallback(() => {
    document.getElementById('classroom')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  }, [reduced])

  const stop = stops[index]

  return (
    <>
      <style>{tourStyles}</style>

      {/* Welcome: the brand and the creed */}
      <section aria-label="Exodology" className="relative flex min-h-[calc(100svh-4rem)] items-center justify-center px-4 pb-20 pt-12 sm:min-h-[calc(100svh-5rem)]">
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
          {/* Two doors, each saying what is behind it */}
          <div className="mx-auto grid max-w-xl gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={toTour}
              className="group flex items-center gap-3 rounded-xl bg-[var(--foreground)] px-4 py-3 text-left text-[var(--background)] transition-opacity hover:opacity-90"
            >
              <Play className="h-5 w-5 flex-none" />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold">Take the campus tour</span>
                <span className="block text-xs opacity-75">7 stops, about a minute</span>
              </span>
              <ChevronDown className="h-4 w-4 flex-none opacity-70 transition-transform group-hover:translate-y-0.5" />
            </button>
            <button
              type="button"
              onClick={toClassroom}
              className="group flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--card)]/85 px-4 py-3 text-left text-[var(--foreground)] transition-colors hover:bg-[var(--card)]"
            >
              <GraduationCap className="exo-ink-teal h-5 w-5 flex-none" />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold">Go to the classroom</span>
                <span className="block text-xs text-[var(--muted-foreground)]">4 courses, free with an account</span>
              </span>
              <ChevronDown className="h-4 w-4 flex-none text-[var(--muted-foreground)] transition-transform group-hover:translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* The page in three parts, so a visitor knows what is coming and how far there is to go */}
        <nav aria-label="On this page" className="absolute inset-x-0 bottom-5 hidden justify-center sm:flex">
          <ol className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
            {[
              { n: '01', label: 'Welcome', on: undefined },
              { n: '02', label: 'Campus tour', on: toTour },
              { n: '03', label: 'Classroom', on: toClassroom },
            ].map((part, i) => (
              <li key={part.n} className="flex items-center gap-3">
                {i > 0 && <span className="h-px w-8 bg-[var(--border)]" aria-hidden="true" />}
                {part.on ? (
                  <button type="button" onClick={part.on} className="no-min-size uppercase tracking-[0.2em] transition-colors hover:text-[var(--foreground)]">
                    <span className="tabular-nums opacity-60">{part.n}</span> {part.label}
                  </button>
                ) : (
                  <span className="text-[var(--foreground)]" aria-current="step"><span className="tabular-nums opacity-60">{part.n}</span> {part.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      </section>

      {/* The campus tour: a carousel of real pages */}
      <section
        id="campus-tour"
        aria-roledescription="carousel"
        aria-label="Exodology campus tour"
        className={`relative scroll-mt-16 px-2 pb-16 pt-4 sm:px-8 sm:pb-20 ${playing ? '' : 'exo-tour-paused'}`}
        // Only a real mouse holds the tour; a tap on a phone also sends mouse events, and those
        // would pause it for good
        onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHeld(true) }}
        onPointerLeave={(event) => { if (event.pointerType === 'mouse') setHeld(false) }}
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
            <span className="tabular-nums opacity-60">02</span> Campus tour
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
          id="campus-tour-stops"
          className="mx-auto max-w-6xl scroll-mt-2"
          // A swipe moves the tour. Touching it to scroll the page does nothing else: no pause,
          // no restart of the progress bar, and no redraw of the slides in the middle of a scroll.
          onTouchStart={(event) => {
            const t = event.touches[0]
            touchStart.current = { x: t.clientX, y: t.clientY }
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
                  <div key={on ? 'on' : 'off'} className={on ? 'exo-guide-on lg:hidden' : 'lg:hidden'}>
                    <PhoneHeadline stop={s} index={i} count={count} live={on} className="" />
                  </div>
                  <GuidedPage stop={s} view={s.phone} kind="phone" index={i} count={count} live={on} className="lg:hidden" />
                  <GuidedPage stop={s} view={s.desk} kind="desk" index={i} count={count} live={on} className="hidden lg:block" />
                  <p className="sr-only">{s.labels.join('. ')}.</p>
                  <div className="mt-1 text-center sm:mt-2">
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
          <div className="mt-3 flex items-center justify-center gap-2 sm:mt-6 sm:gap-3">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous stop"
              className="no-min-size flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)]/90 text-[var(--foreground)] transition-colors hover:bg-[var(--card)]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)]/90 px-3 py-2">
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
              className="no-min-size flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)]/90 text-[var(--foreground)] transition-colors hover:bg-[var(--card)]"
            >
              {stopped ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>}
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next stop"
              className="no-min-size flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)]/90 text-[var(--foreground)] transition-colors hover:bg-[var(--card)]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* The hand-off: the tour ends by walking you to your seat */}
        <div className="mx-auto mt-10 flex max-w-md flex-col items-center gap-3 text-center sm:mt-14">
          <p className="font-body-serif text-[15px] italic text-[var(--foreground)]/85 sm:text-base">
            That is the campus. Your seat is in the classroom.
          </p>
          <button
            type="button"
            onClick={toClassroom}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--card)]/85 px-4 text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--card)]"
          >
            Take your seat
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>
      </section>
    </>
  )
}
