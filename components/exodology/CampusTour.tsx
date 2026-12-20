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
  ArrowRight, Camera, ChevronDown, Droplet, GitBranch, Home, Play, Sparkles, Wheat, Zap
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

/** A real page of the site, captured from the preview build and shown in a browser frame. */
function Shot({ src, path, alt }: { src: string; path: string; alt: string }) {
  return (
    <div className="w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-2xl">
      <div className="flex items-center gap-1.5 border-b border-[var(--border)] px-3 py-2 sm:px-4">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-teal-400/80" />
        <span className="ml-2 truncate rounded-md bg-[var(--muted)] px-2 py-0.5 text-[11px] font-medium text-[var(--muted-foreground)]">projxodus.com{path}</span>
      </div>
      <img src={`/images/exodology/tour/${src}.webp`} alt={alt} width={1264} height={592} loading="lazy" decoding="async" className="block aspect-[1264/592] w-full object-cover object-top" />
    </div>
  )
}

const CareerWindow = (
  <Frame label="My Career · sketch of a portfolio">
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

const stops: Stop[] = [
  {
    chapter: 'Ask', lead: 'Every lesson starts', accent: 'with a question.',
    note: 'Not a formula to memorize. What is a system? Who does it serve? What do you see that others walk past?',
    href: '/exodology/preview', linkLabel: 'Try a sample lesson', tone: 'text-amber-600', glow: 'bg-amber-500/20',
    window: <Shot src="lesson" path="/exodology/preview" alt="The Exodology sample lesson page, opening on the question What is a System? with a reflection prompt" />,
  },
  {
    chapter: 'Look at every answer', lead: 'There is no', accent: 'one right answer.',
    note: 'The grocery store is closing. Who loses most? What would it cost? Who already shares? The answer is to look at all of them, and Riverknoll kept every version in the open to do just that.',
    href: '/exodology/research/case-studies/riverknoll-renewal', linkLabel: 'Read the Riverknoll case', tone: 'text-rose-500', glow: 'bg-rose-500/20',
    window: <Shot src="casestudy" path="/exodology/research/case-studies/riverknoll-renewal" alt="The Riverknoll Renewal case study page" />,
  },
  {
    chapter: 'Words to think with', lead: 'Name what', accent: 'you notice.',
    note: 'A shared language for a new field, so you can see a thing clearly and say it plainly.',
    href: '/exodology/glossary', linkLabel: 'Open the glossary', tone: 'text-teal-600', glow: 'bg-teal-500/20',
    window: <Shot src="glossary" path="/exodology/glossary" alt="The Exodology glossary page with 40 terms" />,
  },
  {
    chapter: 'Four courses', lead: 'You become', accent: 'the answer.',
    note: 'Understand, build, lead, and then carry a real project into the world with the people it is for.',
    href: '#paths', linkLabel: 'See the courses', tone: 'text-blue-600', glow: 'bg-blue-500/20',
    window: <Shot src="mastery" path="/exodology/paths/mastery" alt="The EXO 401 Exodology Mastery course page" />,
  },
  {
    chapter: 'Initiatives', lead: 'Then go', accent: 'build it.',
    note: 'A startup, a nonprofit, a project for your block. Started in the open, with a team, where anyone can read the plan.',
    href: '/community/projects', linkLabel: 'See the initiatives', tone: 'text-rose-500', glow: 'bg-rose-500/20',
    window: <Shot src="initiatives" path="/community/projects" alt="The Initiatives page listing member projects, with Riverknoll Renewal first" />,
  },
  {
    chapter: 'Fish Tank', lead: 'You are not', accent: 'alone in this.',
    note: 'Meet the members, follow the people you learn from, and find the ones you will build with.',
    href: '/fishbowl', linkLabel: 'Visit the Fish Tank', tone: 'text-teal-600', glow: 'bg-teal-500/20',
    window: <Shot src="fishtank" path="/fishbowl" alt="The Fish Tank page for member profiles" />,
  },
  {
    chapter: 'My Career', lead: 'Your work', accent: 'speaks for you.',
    note: 'Every job and every build becomes part of a portfolio that shows who you are becoming.',
    href: '/my/career', linkLabel: 'Start your page', tone: 'text-amber-600', glow: 'bg-amber-500/20', window: CareerWindow,
  },
  {
    chapter: 'Certificates', lead: 'A record of', accent: 'the journey.',
    note: 'Not a grade on one right answer. Proof of the work you did to get there.',
    href: '/exodology/certifications', linkLabel: 'See the certificates', tone: 'text-purple-600', glow: 'bg-purple-500/20',
    window: <Shot src="cert" path="/exodology/certifications" alt="The Exodology certifications page" />,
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
            <p className="font-body-serif mx-auto mb-6 max-w-2xl text-base italic text-[var(--foreground)] sm:text-lg">
              Exodology is the class with no single right answer. You look at every answer, ask who each one serves, and become the answer yourself.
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
              className="invisible absolute inset-0 flex flex-col items-center justify-start gap-4 px-4 pb-10 pt-32 sm:gap-5 sm:px-8 sm:pt-36 lg:flex-row lg:justify-center lg:gap-10 lg:px-12 lg:pt-28"
              aria-hidden={active !== i}
            >
              <div ref={windowRef(i)} className="relative w-full max-w-[34rem] opacity-0 will-change-transform lg:order-2 lg:max-w-[46rem] lg:flex-1">
                <div className={`pointer-events-none absolute -inset-8 rounded-full ${stop.glow} blur-3xl`} aria-hidden="true" />
                <div className="relative">{stop.window}</div>
              </div>
              <div ref={captionRef(i)} className="w-full max-w-[34rem] rounded-3xl lg:max-w-sm lg:flex-none border border-[var(--border)] bg-[var(--background)]/85 p-4 opacity-0 shadow-xl will-change-transform sm:p-6 lg:order-1">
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
