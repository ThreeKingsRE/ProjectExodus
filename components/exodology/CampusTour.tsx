'use client'

/* eslint-disable @next/next/no-img-element -- page views are plain images inside hand drawn browser frames */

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
  ArrowRight, ArrowUpRight, Award, BookOpen, Briefcase, Camera, ChevronDown, ChevronRight, Droplet, Fish,
  GitBranch, GraduationCap, HelpCircle, Home, Play, Rocket, Scale, Sparkles, Wheat, Zap, type LucideIcon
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
    <div className="max-h-full w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-2xl">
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

/**
 * A real page of the site, captured from the preview build and shown in a browser frame.
 * Phones and tablets get the page as it looks on a phone, so its words are big enough to read;
 * wide screens get the desktop page. The address bar opens the page itself.
 */
function Shot({ src, path, alt }: { src: string; path: string; alt: string }) {
  return (
    <div className="flex min-h-0 w-full flex-1 flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-2xl lg:flex-none">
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

const stops: Stop[] = [
  {
    chapter: 'Ask', icon: HelpCircle, lead: 'Every lesson starts', accent: 'with a question.',
    note: 'Not a formula to memorize. What is a system? Who does it serve? What do you see that others walk past?',
    href: '/exodology/preview', linkLabel: 'Try a sample lesson', tone: 'text-amber-600', hex: '#d97706', deep: '#b45309',
    window: <Shot src="lesson" path="/exodology/preview" alt="The Exodology sample lesson page, opening on the question What is a System? with a reflection prompt" />,
  },
  {
    chapter: 'Look at every answer', icon: Scale, lead: 'There is no', accent: 'one right answer.',
    note: 'The grocery store is closing. Who loses most? What would it cost? Who already shares? The answer is to look at all of them, the way Riverknoll did in the open.',
    href: '/exodology/research/case-studies/riverknoll-renewal', linkLabel: 'Read the Riverknoll case', tone: 'text-rose-500', hex: '#f43f5e', deep: '#be123c',
    window: <Shot src="casestudy" path="/exodology/research/case-studies/riverknoll-renewal" alt="The Riverknoll Renewal case study page" />,
  },
  {
    chapter: 'Words to think with', icon: BookOpen, lead: 'Name what', accent: 'you notice.',
    note: 'A shared language for a new field, so you can see a thing clearly and say it plainly.',
    href: '/exodology/glossary', linkLabel: 'Open the glossary', tone: 'text-teal-600', hex: '#0d9488', deep: '#0f766e',
    window: <Shot src="glossary" path="/exodology/glossary" alt="The Exodology glossary page with 40 terms" />,
  },
  {
    chapter: 'Four courses', icon: GraduationCap, lead: 'You become', accent: 'the answer.',
    note: 'Understand, build, lead, and then carry a real project into the world with the people it is for.',
    href: '#paths', linkLabel: 'See the four courses', tone: 'text-blue-600', hex: '#2563eb', deep: '#1d4ed8',
    window: <Shot src="mastery" path="/exodology/paths/mastery" alt="The EXO 401 Exodology Mastery course page" />,
  },
  {
    chapter: 'Initiatives', icon: Rocket, lead: 'Then go', accent: 'build it.',
    note: 'A startup, a nonprofit, a project for your block. Started in the open, with a team, where anyone can read the plan.',
    href: '/community/projects', linkLabel: 'See the initiatives', tone: 'text-rose-500', hex: '#f43f5e', deep: '#be123c',
    window: <Shot src="initiatives" path="/community/projects" alt="The Initiatives page listing member projects, with Riverknoll Renewal first" />,
  },
  {
    chapter: 'Fish Tank', icon: Fish, lead: 'You are not', accent: 'alone in this.',
    note: 'Meet the members, follow the people you learn from, and find the ones you will build with.',
    href: '/fishbowl', linkLabel: 'Visit the Fish Tank', tone: 'text-teal-600', hex: '#0d9488', deep: '#0f766e',
    window: <Shot src="fishtank" path="/fishbowl" alt="The Fish Tank page for member profiles" />,
  },
  {
    chapter: 'My Career', icon: Briefcase, lead: 'Your work', accent: 'speaks for you.',
    note: 'Every job and every build becomes part of a portfolio that shows who you are becoming.',
    href: '/my/career', linkLabel: 'Start your page', tone: 'text-amber-600', hex: '#d97706', deep: '#b45309', window: CareerWindow,
  },
  {
    chapter: 'Certificates', icon: Award, lead: 'A record of', accent: 'the journey.',
    note: 'Not a grade on one right answer. Proof of the work you did to get there.',
    href: '/exodology/certifications', linkLabel: 'See the certificates', tone: 'text-purple-600', hex: '#9333ea', deep: '#7e22ce',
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
    // Stars placed like seeds in a sunflower: each one turned by the golden angle from the last,
    // with its depth spread by the golden ratio, so the field is even with no clumps or gaps.
    const PHI = (1 + Math.sqrt(5)) / 2
    const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5))
    const stars = Array.from({ length: 144 }, (_, n) => {
      const r = Math.sqrt((n + 0.5) / 144) * 1.2
      return { x: r * Math.cos(n * GOLDEN_ANGLE), y: r * Math.sin(n * GOLDEN_ANGLE), z: (n * PHI) % 1 }
    })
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
      const cx = w / 2
      const cy = h / 2
      const fov = Math.max(w, h) * 0.32
      // A calm drift: the stars ease a little closer as you walk and glow a touch brighter
      // between stops. No streaks, no rush.
      const between = Math.sin(Math.PI * dive)
      for (const star of stars) {
        const z = ((((star.z - raw * 0.16) % 1) + 1) % 1) * 0.94 + 0.06
        const px = cx + (star.x / z) * fov
        const py = cy + (star.y / z) * fov
        if (px < -10 || px > w + 10 || py < -10 || py > h + 10) continue
        const near = 1 - z
        // Fade in from the far distance so no star pops into view
        const arrive = Math.min(1, near * 4)
        ctx.globalAlpha = Math.min(0.6, (0.14 + between * 0.12) * (0.4 + near) * arrive)
        ctx.beginPath()
        ctx.arc(px, py, 0.5 + near * 1.3, 0, Math.PI * 2)
        ctx.fill()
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

      // While pinned, the stage is tied to both edges of the screen, so a phone's address bar can
      // grow and shrink without the stage jumping. Before and after, it sits in the page at one height.
      if (rect.top > 0) {
        Object.assign(pinned.style, { position: 'absolute', top: '0px', bottom: 'auto', height: `${viewport}px`, left: '0px', width: '100%' })
      } else if (rect.bottom < viewport) {
        Object.assign(pinned.style, { position: 'absolute', top: `${travel}px`, bottom: 'auto', height: `${viewport}px`, left: '0px', width: '100%' })
      } else {
        Object.assign(pinned.style, { position: 'fixed', top: '0px', bottom: '0px', height: 'auto', left: `${rect.left}px`, width: `${rect.width}px` })
      }

      const target = clamp(-rect.top / travel) * (count - 1)
      if (eased < 0 || reduced) eased = target
      else eased += (target - eased) * 0.1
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

      // One stop leaves before the next arrives, with the stars drifting in between, so two
      // stops never sit on top of each other (on a phone they share the same column).
      windows.current.forEach((win, i) => {
        if (!win) return
        let opacity = 0
        let scale = 1
        if (i === index) {
          opacity = 1 - smooth(0, 0.5, dive)
          scale = reduced ? 1 : 1 + 0.03 * smooth(0, 0.5, dive)
        } else if (i === index + 1) {
          opacity = smooth(0.5, 0.95, dive)
          scale = reduced ? 1 : 0.975 + 0.025 * smooth(0.5, 1, dive)
        }
        win.style.opacity = opacity.toFixed(3)
        win.style.transform = `translate3d(0,0,0) scale(${scale.toFixed(4)})`
      })

      captions.current.forEach((caption, i) => {
        if (!caption) return
        let shown = 0
        let lift = 0
        if (i === index) {
          shown = 1 - smooth(0, 0.4, dive)
          lift = -8 * (1 - shown)
        } else if (i === index + 1) {
          shown = smooth(0.55, 1, dive)
          lift = 12 * (1 - shown)
        }
        caption.style.opacity = shown.toFixed(3)
        caption.style.transform = reduced ? 'none' : `translate3d(0, ${lift.toFixed(1)}px, 0)`
      })

      drawStars(raw, dive)

      if (bar.current) bar.current.style.transform = `scaleX(${(raw / (count - 1)).toFixed(4)})`
      const current = dive > 0.5 ? index + 1 : index
      if (counter.current) counter.current.textContent = String(Math.max(1, current)).padStart(2, '0')
      if (hint.current) hint.current.style.opacity = String(1 - smooth(0, 0.2, raw))
      // The tour's title line and dots appear once the walk starts.
      if (chrome.current) {
        // Only after the welcome has gone, so the title line never sits over its words.
        const shown = smooth(0.72, 0.95, raw)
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
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)]/70 px-4 py-2 shadow-sm backdrop-blur-sm">
              <GitBranch className="h-4 w-4 text-amber-500" />
              <span className="text-sm font-bold text-[var(--foreground)]">A New Field, Still Being Built</span>
            </div>
            <h1 className="mb-3 bg-gradient-to-r from-amber-400 via-teal-400 to-purple-400 bg-clip-text text-5xl font-black leading-none tracking-tight text-transparent sm:mb-4 sm:text-7xl">
              EXODOLOGY
            </h1>
            <p className="mb-4 text-base font-semibold text-[var(--foreground)] sm:text-2xl">Architecture, entrepreneurship and philanthropy, built with people</p>
            <p className="font-body-serif mx-auto mb-5 hidden max-w-[42rem] text-base leading-relaxed text-[var(--foreground)]/90 sm:block sm:text-lg">
              We leave systems that no longer serve people or the planet and build better ones in their place, with the people who will live with them. Every plan and every number is out in the open, and the people it is for have a real say.
            </p>
            <div className="mb-4 flex flex-wrap justify-center gap-2 sm:mb-5 sm:gap-3">
              {[
                { icon: Home, label: 'Housing', color: 'text-rose-500' },
                { icon: Wheat, label: 'Food', color: 'text-amber-500' },
                { icon: Droplet, label: 'Water', color: 'text-teal-500' },
                { icon: Zap, label: 'Energy', color: 'text-purple-500' },
              ].map(({ icon: Icon, label, color }) => (
                <div key={label} className="flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)]/70 px-3 py-1 shadow-sm sm:gap-2 sm:px-4 sm:py-2">
                  <Icon className={`h-4 w-4 sm:h-5 sm:w-5 ${color}`} />
                  <span className="text-[13px] font-semibold text-[var(--foreground)] sm:text-base">{label}</span>
                </div>
              ))}
            </div>
            <p className="font-body-serif mx-auto mb-5 max-w-2xl text-[15px] italic leading-relaxed text-[var(--foreground)] sm:text-lg">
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

        {/* 1 to N. The stops: a real page of the site, and its label */}
        {stops.map((stop, n) => {
          const i = n + 1
          const Icon = stop.icon
          const last = i === count - 1
          return (
            <div
              key={stop.chapter}
              ref={sceneRef(i)}
              className="invisible absolute inset-0 flex flex-col items-center justify-center gap-3 px-4 pb-[4.75rem] pt-[7.5rem] sm:gap-4 sm:px-8 sm:pt-[8rem] lg:flex-row lg:gap-12 lg:px-12 lg:pb-14 lg:pt-28"
              aria-hidden={active !== i}
            >
              <div
                ref={windowRef(i)}
                className="relative isolate flex min-h-0 w-full max-w-[34rem] flex-1 flex-col justify-center opacity-0 will-change-transform [@media(max-height:540px)]:hidden lg:order-2 lg:block lg:max-h-none lg:max-w-[46rem] lg:flex-1 sm:max-h-[36rem]"
              >
                <div
                  className="pointer-events-none absolute -inset-10 -z-10"
                  aria-hidden="true"
                  style={{ background: `radial-gradient(closest-side, color-mix(in srgb, ${stop.hex} 26%, transparent), transparent)` }}
                />
                {stop.window}
              </div>

              <div ref={captionRef(i)} className="w-full max-w-[34rem] flex-none opacity-0 will-change-transform lg:order-1 lg:w-[24rem] lg:max-w-none">
                <article
                  className="relative overflow-hidden rounded-[1.6rem] border border-[var(--border)] bg-[var(--background)]/92 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.45)]"
                  style={{ boxShadow: `0 24px 60px -24px rgba(0,0,0,0.45), inset 0 1px 0 color-mix(in srgb, ${stop.hex} 18%, transparent)` }}
                >
                  {/* The stop's colour, as a bar along the top */}
                  <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${stop.hex}, color-mix(in srgb, ${stop.hex} 15%, transparent))` }} aria-hidden="true" />
                  {/* The stop number, large and faint, behind the words */}
                  <span
                    className="pointer-events-none absolute -right-1 -top-3 select-none font-black italic leading-none opacity-[0.07]"
                    style={{ color: stop.hex, fontFamily: "'Playfair Display', Georgia, serif", fontSize: 'clamp(5rem, 14vw, 8.5rem)' }}
                    aria-hidden="true"
                  >
                    {String(i).padStart(2, '0')}
                  </span>

                  <div className="relative p-4 sm:p-6">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="flex h-8 w-8 flex-none items-center justify-center rounded-xl sm:h-9 sm:w-9"
                        style={{ background: `color-mix(in srgb, ${stop.hex} 15%, transparent)`, color: stop.hex }}
                      >
                        <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
                      </span>
                      <div className="min-w-0 leading-tight">
                        <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
                          Stop {String(i).padStart(2, '0')} of {String(stops.length).padStart(2, '0')}
                        </div>
                        <div className="truncate text-sm font-bold text-[var(--foreground)]">{stop.chapter}</div>
                      </div>
                    </div>

                    <h2
                      className="mt-3 font-black tracking-tight text-[var(--foreground)] sm:mt-4"
                      style={{ fontSize: 'clamp(1.45rem, 5.6vw, 2.6rem)', lineHeight: 1.06 }}
                    >
                      {stop.lead}{' '}
                      <em className={`font-normal italic ${stop.tone}`} style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{stop.accent}</em>
                    </h2>

                    <p className="mt-2 text-[0.92rem] leading-6 text-[var(--muted-foreground)] [@media(max-height:700px)]:line-clamp-3 sm:mt-3 sm:text-base sm:leading-7">
                      {stop.note}
                    </p>

                    <div className="mt-3 flex items-center justify-between gap-3 sm:mt-5">
                      <Link
                        href={stop.href}
                        className="no-min-size inline-flex min-w-0 items-center gap-2 rounded-full py-2 pl-4 pr-3 text-sm font-bold text-white shadow-md transition-transform hover:-translate-y-0.5"
                        style={{ background: stop.deep }}
                      >
                        <span className="truncate">{stop.linkLabel}</span>
                        <ArrowRight className="h-4 w-4 flex-none" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => (last ? skip() : jump(i + 1))}
                        className="no-min-size inline-flex flex-none items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--card)]/80 py-2 pl-3.5 pr-2.5 text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--card)]"
                      >
                        {last ? 'Finish' : 'Next'} <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </article>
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

        <div ref={hint} className="pointer-events-none absolute bottom-9 left-1/2 flex [@media(max-height:760px)]:hidden -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-[var(--background)]/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--foreground)] backdrop-blur-md">
          Scroll to walk the campus <ChevronDown className="h-3.5 w-3.5" />
        </div>
      </div>
    </section>
  )
}
