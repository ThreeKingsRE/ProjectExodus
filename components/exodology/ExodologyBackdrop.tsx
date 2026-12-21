'use client'

/**
 * The art behind the Exodology page: many ways out, drawn with the golden ratio.
 *
 * One idea, repeated at many sizes and never quite the same twice:
 * - At the bottom, one starting point with many paths leaving it: golden spirals (each grows by
 *   the golden ratio, about 1.618, every quarter turn), 13 turning one way and 21 the other, two
 *   Fibonacci numbers, as in a sunflower head. Rings around it are spaced by the golden ratio, and
 *   seeds are set by the golden angle (about 137.5 degrees).
 * - Across the sky, golden rectangles cut again and again into squares, each with its quarter
 *   circle, so a small golden spiral sits inside every one. They come at golden ratio sizes,
 *   turned by the golden angle, some mirrored, some showing only the squares or only the spiral.
 * - Small sunflowers of 21, 34 or 55 seeds sit between them.
 * - From the lower corners and the top, branches split in two again and again, each a golden
 *   ratio shorter than the one before, at angles from the pentagon (36 degrees), each a little bent.
 * - Specimens, as if under a microscope: golden cells cut inside golden cells, finer and finer
 *   toward the middle, with small spirals, nuclei and seeds inside, each fading at its edge.
 * Every variation comes from one fixed seed, so the drawing is the same for everyone and on every
 * visit. Spots are chosen by a golden ratio sequence, so they spread evenly with no clumps.
 *
 * Underneath it all, an aurora: soft curtains of gold, teal, violet, rose and blue drifting slowly.
 * Day: a pale morning sky that settles into the page colour, with ink lines.
 * Dusk and night: the site's own starry sky stays visible, and the lines glow softly.
 * The drawing is worked out once and never animates, so it costs nothing while scrolling.
 *
 * Smooth scrolling on phones:
 * - The layer is as tall as the largest viewport (100lvh) and pinned to the top, so it does not
 *   resize (and redraw the whole drawing) each time a phone's address bar slides in or out.
 * - The curtains blend normally, not with a blend mode, so the browser only moves finished
 *   layers; a blend mode made it mix every curtain with the sky again on every frame.
 * - The rays are still, and the drawing sits on its own layer, painted once.
 */

import { useMemo } from 'react'
import { useSkyTheme } from '@/components/theme/SkyThemeProvider'

const NIGHT_PHASES = ['dusk', 'evening', 'night', 'midnight']
/** Where every path starts: the middle of the bottom edge, just below it */
const CENTER = { x: 720, y: 960 }


const PHI = (1 + Math.sqrt(5)) / 2
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5))
const f1 = (n: number) => n.toFixed(1)

/** A small random number source that gives the same numbers every time for the same seed */
function seeded(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** One dot as a closed path piece, so thousands of dots can share one path */
const dot = (x: number, y: number, r: number) =>
  `M${f1(x - r)} ${f1(y)}a${r.toFixed(2)} ${r.toFixed(2)} 0 1 0 ${(2 * r).toFixed(2)} 0a${r.toFixed(2)} ${r.toFixed(2)} 0 1 0 ${(-2 * r).toFixed(2)} 0`

/**
 * A golden rectangle cut into squares again and again. Returns the squares and the golden spiral
 * that runs through them as two path strings, in the rectangle's own space (top left at 0,0).
 */
function goldenRectangle(height: number, steps: number) {
  let x = 0
  let y = 0
  let w = height * PHI
  let h = height
  let squares = `M0 0H${f1(w)}V${f1(h)}H0Z`
  let spiral = `M0 ${f1(h)}`
  for (let k = 0; k < steps; k++) {
    const side = k % 4
    if (side === 0) { // cut a square off the left
      const q = h
      squares += `M${f1(x + q)} ${f1(y)}V${f1(y + q)}`
      spiral += `A${f1(q)} ${f1(q)} 0 0 1 ${f1(x + q)} ${f1(y)}`
      x += q; w -= q
    } else if (side === 1) { // off the top
      const q = w
      squares += `M${f1(x)} ${f1(y + q)}H${f1(x + q)}`
      spiral += `A${f1(q)} ${f1(q)} 0 0 1 ${f1(x + q)} ${f1(y + q)}`
      y += q; h -= q
    } else if (side === 2) { // off the right
      const q = h
      squares += `M${f1(x + w - q)} ${f1(y)}V${f1(y + q)}`
      spiral += `A${f1(q)} ${f1(q)} 0 0 1 ${f1(x + w - q)} ${f1(y + q)}`
      w -= q
    } else { // off the bottom
      const q = w
      squares += `M${f1(x)} ${f1(y + h - q)}H${f1(x + q)}`
      spiral += `A${f1(q)} ${f1(q)} 0 0 1 ${f1(x)} ${f1(y + h - q)}`
      h -= q
    }
  }
  return { squares, spiral, width: height * PHI }
}

/** Branches that split in two, each a golden ratio shorter, at pentagon angles with a little bend */
function goldenTree(rand: () => number, x: number, y: number, angle: number, length: number, depth: number) {
  let d = ''
  const grow = (px: number, py: number, a: number, len: number, level: number) => {
    const bend = (rand() - 0.5) * 0.35
    const ex = px + Math.cos(a) * len
    const ey = py + Math.sin(a) * len
    const mx = px + Math.cos(a + bend) * len * 0.5
    const my = py + Math.sin(a + bend) * len * 0.5
    d += `M${f1(px)} ${f1(py)}Q${f1(mx)} ${f1(my)} ${f1(ex)} ${f1(ey)}`
    if (level <= 1) return
    const spread = (Math.PI / 5) * (0.85 + rand() * 0.3) // 36 degrees, give or take
    const next = len / PHI
    grow(ex, ey, a - spread, next * (0.92 + rand() * 0.16), level - 1)
    grow(ex, ey, a + spread, next * (0.92 + rand() * 0.16), level - 1)
  }
  grow(x, y, angle, length, depth)
  return d
}


/**
 * A specimen, as if under a microscope: a square cut by the golden ratio again and again, the
 * cells getting finer toward the middle until they are a couple of pixels wide. Some cells hold a
 * quarter circle, some a small golden spiral of their own (the same figure, one size smaller),
 * some a dot like a cell's nucleus, and golden angle seeds are sprinkled through it all.
 * Drawn around 0,0 in a square of side 2R.
 */
function specimen(rand: () => number, R: number, finest: number) {
  let lines = ''
  let arcs = ''
  let nuclei = ''
  const cellSize = (x: number, y: number) => finest + Math.pow(Math.min(1, Math.hypot(x, y) / R), 2.1) * R * 0.3
  const line = (x1: number, y1: number, x2: number, y2: number) => {
    if (Math.hypot((x1 + x2) / 2, (y1 + y2) / 2) > R * 1.05) return
    lines += `M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}`
  }
  const innerSpiral = (x0: number, y0: number, w0: number, h0: number) => {
    let x = x0, y = y0, w = w0, h = h0
    const start = Math.floor(rand() * 4)
    const steps = 4 + Math.floor(rand() * 3)
    for (let k = 0; k < steps; k++) {
      const side = (start + k) % 4
      if (side === 0) { const q = Math.min(h, w); arcs += `M${f1(x)} ${f1(y + q)}A${f1(q)} ${f1(q)} 0 0 1 ${f1(x + q)} ${f1(y)}`; x += q; w -= q }
      else if (side === 1) { const q = Math.min(w, h); arcs += `M${f1(x + w - q)} ${f1(y)}A${f1(q)} ${f1(q)} 0 0 1 ${f1(x + w)} ${f1(y + q)}`; y += q; h -= q }
      else if (side === 2) { const q = Math.min(h, w); arcs += `M${f1(x + w)} ${f1(y + h - q)}A${f1(q)} ${f1(q)} 0 0 1 ${f1(x + w - q)} ${f1(y + h)}`; w -= q }
      else { const q = Math.min(w, h); arcs += `M${f1(x + q)} ${f1(y + h)}A${f1(q)} ${f1(q)} 0 0 1 ${f1(x)} ${f1(y + h - q)}`; h -= q }
      if (w < 0.6 || h < 0.6) break
    }
  }
  const leaf = (x: number, y: number, w: number, h: number) => {
    const cx = x + w / 2
    const cy = y + h / 2
    if (Math.hypot(cx, cy) > R) return
    const q = Math.min(w, h)
    const r = rand()
    if (q > 5 && r < 0.45) { innerSpiral(x, y, w, h); return }
    if (r < 0.75) {
      const c = Math.floor(rand() * 4)
      const [sx, sy, ex, ey] = c === 0 ? [x, y + q, x + q, y] : c === 1 ? [x + w - q, y, x + w, y + q] : c === 2 ? [x + w, y + h - q, x + w - q, y + h] : [x + q, y + h, x, y + h - q]
      arcs += `M${f1(sx)} ${f1(sy)}A${f1(q)} ${f1(q)} 0 0 1 ${f1(ex)} ${f1(ey)}`
    } else if (r < 0.88 && q > 2.2) {
      nuclei += dot(cx, cy, Math.min(1.2, q / 6))
    }
  }
  const cut = (x: number, y: number, w: number, h: number) => {
    const cx = x + w / 2
    const cy = y + h / 2
    if (Math.hypot(cx, cy) - Math.hypot(w, h) / 2 > R) return // wholly outside the circle
    if (Math.max(w, h) < cellSize(cx, cy) * PHI) { leaf(x, y, w, h); return }
    const bigFirst = rand() < 0.5
    if (w >= h) {
      const a = w / PHI
      const xs = bigFirst ? x + a : x + w - a
      line(xs, y, xs, y + h)
      cut(x, y, xs - x, h)
      cut(xs, y, x + w - xs, h)
    } else {
      const a = h / PHI
      const ys = bigFirst ? y + a : y + h - a
      line(x, ys, x + w, ys)
      cut(x, y, w, ys - y)
      cut(x, ys, w, y + h - ys)
    }
  }
  cut(-R, -R, 2 * R, 2 * R)
  let seeds = ''
  const n = Math.round(R * 0.9)
  for (let i = 1; i <= n; i++) {
    const r = R * 0.98 * Math.sqrt(i / n)
    const a = i * GOLDEN_ANGLE
    seeds += dot(r * Math.cos(a), r * Math.sin(a), 0.35 + 0.25 * rand())
  }
  return { lines, arcs, nuclei, seeds }
}

function buildArt() {
  const rand = seeded(1618)
  const c = CENTER

  // 1. The start: golden spirals, golden rings, golden angle seeds
  const growth = Math.log(PHI) / (Math.PI / 2)
  const r0 = 6
  const turnEnd = Math.log(1500 / r0) / growth
  const spiral = (rotation: number, direction: 1 | -1) => {
    const step = 0.25
    const at = (t: number) => {
      const r = r0 * Math.exp(growth * t)
      const a = direction * t + rotation
      const cos = Math.cos(a)
      const sin = Math.sin(a)
      return { x: c.x + r * cos, y: c.y - r * sin, dx: growth * r * cos - direction * r * sin, dy: -growth * r * sin - direction * r * cos }
    }
    let prev = at(0)
    let d = `M${f1(prev.x)} ${f1(prev.y)}`
    for (let t = step; t <= turnEnd + step; t += step) {
      const next = at(t)
      const k = step / 3
      d += `C${f1(prev.x + prev.dx * k)} ${f1(prev.y + prev.dy * k)} ${f1(next.x - next.dx * k)} ${f1(next.y - next.dy * k)} ${f1(next.x)} ${f1(next.y)}`
      prev = next
    }
    return d
  }
  const spirals = [
    ...Array.from({ length: 13 }, (_, k) => spiral((2 * Math.PI * k) / 13, -1)),
    ...Array.from({ length: 21 }, (_, k) => spiral((2 * Math.PI * k) / 21 + 0.11, 1)),
  ]
  const rings = Array.from({ length: 9 }, (_, k) => 34 * Math.pow(PHI, k))
  let seeds = ''
  for (let n = 1; n <= 377; n++) {
    const r = 52 * Math.sqrt(n)
    const a = n * GOLDEN_ANGLE
    seeds += dot(c.x + r * Math.cos(a), c.y - r * Math.sin(a), 0.9 + 1.7 * (n / 377))
  }

  // 2. Golden rectangles and small sunflowers across the sky, spread by a golden ratio sequence
  // (the "R2" sequence), skipping the middle where the words sit
  const motifs: { x: number; y: number; rotate: number; mirror: boolean; squares?: string; spiral?: string; width: number; height: number; strength: number }[] = []
  let rosettes = ''
  const g = 1.32471795724474602596 // the plastic number, partner of PHI for two dimensions
  for (let n = 1; motifs.length + 0 < 26 && n < 80; n++) {
    const x = ((0.5 + n / g) % 1) * 1520 - 40
    const y = ((0.5 + n / (g * g)) % 1) * 960 - 40
    const inWords = ((x - 720) / 470) ** 2 + ((y - 420) / 300) ** 2 < 1
    if (inWords) continue
    if (n % 4 === 0) {
      // a little sunflower: 21, 34 or 55 seeds
      const count = [21, 34, 55][Math.floor(rand() * 3)]
      const scale = 2.2 + rand() * 1.6
      for (let i = 1; i <= count; i++) {
        const r = scale * Math.sqrt(i)
        const a = i * GOLDEN_ANGLE + rand() * 0.04
        rosettes += dot(x + r * Math.cos(a), y + r * Math.sin(a), 0.6 + 0.9 * (i / count))
      }
      continue
    }
    const height = 18 * Math.pow(PHI, Math.floor(rand() * 5)) // 18, 29, 47, 76, 123
    const steps = 5 + Math.floor(rand() * 5)
    const shape = goldenRectangle(height, steps)
    const look = rand()
    motifs.push({
      x, y,
      rotate: ((n * GOLDEN_ANGLE) * 180) / Math.PI % 360,
      mirror: rand() < 0.5,
      squares: look < 0.78 ? shape.squares : undefined,
      spiral: look > 0.22 ? shape.spiral : undefined,
      width: shape.width,
      height,
      strength: 0.55 + rand() * 0.45,
    })
  }

  // On a phone only the middle band of the drawing shows, so add a few smaller rectangles there too
  for (let n = 1; n <= 14; n++) {
    const x = 470 + ((0.5 + n / g) % 1) * 500
    const y = ((0.5 + n / (g * g)) % 1) * 900
    const height = 14 * Math.pow(PHI, Math.floor(rand() * 3)) // 14, 23, 37
    const shape = goldenRectangle(height, 5 + Math.floor(rand() * 4))
    const look = rand()
    motifs.push({
      x, y,
      rotate: ((n * 3 * GOLDEN_ANGLE) * 180) / Math.PI % 360,
      mirror: rand() < 0.5,
      squares: look < 0.7 ? shape.squares : undefined,
      spiral: look > 0.3 ? shape.spiral : undefined,
      width: shape.width,
      height,
      strength: 0.45 + rand() * 0.3,
    })
  }

  // 3. Branching from the lower corners and down from the top
  const trees = [
    goldenTree(rand, 70, 930, -Math.PI / 2 + 0.28, 150, 8),
    goldenTree(rand, 1370, 930, -Math.PI / 2 - 0.28, 150, 8),
    goldenTree(rand, 330, -30, Math.PI / 2 + 0.2, 95, 7),
    goldenTree(rand, 1110, -30, Math.PI / 2 - 0.2, 95, 7),
  ]

  // 4. Specimens under the microscope, each turned by the golden angle from the one before.
  // Some sit where a phone can see them (the middle band), some overlap at the edges.
  const sampleRand = seeded(6180)
  const specimens = ([
    [200, 200, 240], [1250, 170, 210], [1205, 720, 260], [230, 770, 230],
    [610, 110, 150], [880, 790, 175], [1010, 330, 120], [520, 600, 125],
    [725, 905, 140], [55, 470, 120], [1405, 445, 130],
  ] as const).map(([x, y, R], k) => ({
    x, y, R,
    rotate: ((k * GOLDEN_ANGLE * 180) / Math.PI) % 360,
    ...specimen(sampleRand, R, 2.2),
  }))

  return { spirals, rings, seeds, motifs, rosettes, trees, specimens }
}

const styles = `
@keyframes exoAuroraA { 0% { transform: translate3d(-6%, -2%, 0) rotate(-14deg) scale(1) } 100% { transform: translate3d(8%, 4%, 0) rotate(-6deg) scale(1.12) } }
@keyframes exoAuroraB { 0% { transform: translate3d(4%, -4%, 0) rotate(8deg) scale(1.05) } 100% { transform: translate3d(-7%, 3%, 0) rotate(-4deg) scale(0.95) } }
@keyframes exoAuroraC { 0% { transform: translate3d(0, 3%, 0) rotate(-20deg) scale(1) } 100% { transform: translate3d(-6%, -4%, 0) rotate(-10deg) scale(1.15) } }
@keyframes exoAuroraD { 0% { transform: translate3d(-4%, 4%, 0) rotate(12deg) scale(1.08) } 100% { transform: translate3d(6%, -2%, 0) rotate(22deg) scale(0.96) } }
@keyframes exoAuroraE { 0% { transform: translate3d(5%, 0, 0) rotate(-8deg) scale(1) } 100% { transform: translate3d(-4%, 5%, 0) rotate(4deg) scale(1.1) } }
.exo-aurora { position: absolute; border-radius: 50%; will-change: transform; }
.exo-aurora-a { animation: exoAuroraA 44s ease-in-out infinite alternate; }
.exo-aurora-b { animation: exoAuroraB 52s ease-in-out infinite alternate; }
.exo-aurora-c { animation: exoAuroraC 60s ease-in-out infinite alternate; }
.exo-aurora-d { animation: exoAuroraD 48s ease-in-out infinite alternate; }
.exo-aurora-e { animation: exoAuroraE 56s ease-in-out infinite alternate; }
.exo-aurora-veil { position: absolute; }
@media (prefers-reduced-motion: reduce) {
  .exo-aurora { animation: none !important; }
}
`

export default function ExodologyBackdrop() {
  const { currentPhase } = useSkyTheme()
  const night = NIGHT_PHASES.includes(currentPhase)

  const art = useMemo(() => buildArt(), [])

  const ink = night ? '#e2e8f0' : 'var(--foreground)'

  return (
    <div
      className="pointer-events-none fixed left-0 top-0 -z-10 h-[100lvh] w-full overflow-hidden print:hidden"
      style={{ contain: 'strict' }}
      aria-hidden="true"
    >
      <style>{styles}</style>

      {/* Base: a pale morning sky by day; by night the site's starry sky shows through */}
      <div
        className="absolute inset-0"
        style={{
          background: night
            ? 'linear-gradient(180deg, rgba(2, 6, 23, 0) 0%, rgba(2, 6, 23, 0.2) 55%, rgba(2, 6, 23, 0.5) 100%)'
            : 'linear-gradient(180deg, color-mix(in srgb, #e0f2fe 45%, var(--background)) 0%, color-mix(in srgb, #f5f3ff 30%, var(--background)) 40%, var(--background) 80%)',
        }}
      />

      {/* Aurora: soft curtains of the five Exodology colours, drifting slowly. Only transforms move,
          so the browser just slides finished layers around. Phones get three curtains, not five. */}
      <div className="absolute inset-0" style={{ opacity: night ? 0.75 : 0.8 }}>
        {[
          { cls: 'exo-aurora-a', box: { left: '-25%', top: '-8%', width: '85%', height: '46%' }, day: ['rgba(251,191,36,0.55)', 'rgba(251,146,60,0.25)'], dark: ['rgba(245,158,11,0.42)', 'rgba(234,88,12,0.16)'], phone: true },
          { cls: 'exo-aurora-b', box: { left: '10%', top: '-14%', width: '90%', height: '52%' }, day: ['rgba(45,212,191,0.55)', 'rgba(56,189,248,0.22)'], dark: ['rgba(45,212,191,0.5)', 'rgba(14,165,233,0.2)'], phone: true },
          { cls: 'exo-aurora-c', box: { right: '-28%', top: '6%', width: '80%', height: '50%' }, day: ['rgba(192,132,252,0.55)', 'rgba(167,139,250,0.22)'], dark: ['rgba(168,85,247,0.48)', 'rgba(124,58,237,0.18)'], phone: true },
          { cls: 'exo-aurora-d', box: { left: '-20%', top: '48%', width: '70%', height: '40%' }, day: ['rgba(251,113,133,0.4)', 'rgba(244,114,182,0.16)'], dark: ['rgba(244,63,94,0.32)', 'rgba(219,39,119,0.12)'], phone: false },
          { cls: 'exo-aurora-e', box: { right: '-18%', top: '52%', width: '72%', height: '42%' }, day: ['rgba(96,165,250,0.45)', 'rgba(129,140,248,0.18)'], dark: ['rgba(59,130,246,0.38)', 'rgba(99,102,241,0.14)'], phone: false },
        ].map(({ cls, box, day, dark, phone }) => {
          const [inner, outer] = night ? dark : day
          return (
            <div
              key={cls}
              className={`exo-aurora ${cls} ${phone ? '' : 'hidden sm:block'}`}
              style={{ ...box, background: `radial-gradient(closest-side, ${inner}, ${outer} 55%, transparent 78%)` }}
            />
          )
        })}
        {/* Faint rays falling from the top, like the folds of an aurora curtain */}
        <div
          className="exo-aurora-veil"
          style={{
            left: '-20%', right: '-20%', top: '-10%', height: '80%',
            opacity: night ? 0.55 : 0.4,
            background: `repeating-conic-gradient(from 160deg at 50% -20%, transparent 0deg, ${night ? 'rgba(94,234,212,0.10)' : 'rgba(45,212,191,0.10)'} 3deg, transparent 7deg, ${night ? 'rgba(196,181,253,0.08)' : 'rgba(167,139,250,0.08)'} 11deg, transparent 15deg)`,
            WebkitMaskImage: 'linear-gradient(180deg, #000 0%, rgba(0,0,0,0.6) 45%, transparent 85%)',
            maskImage: 'linear-gradient(180deg, #000 0%, rgba(0,0,0,0.6) 45%, transparent 85%)',
          }}
        />
      </div>

      {/* Many ways out: golden spirals from one start, golden rings, golden angle seeds */}
      <svg className="absolute inset-0 h-full w-full" style={{ transform: 'translateZ(0)' }} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice">
        <defs>
          {/* Quiet at the very start, where the lines crowd, and fading again far out */}
          <radialGradient id="exo-golden-fade" gradientUnits="userSpaceOnUse" cx={CENTER.x} cy={CENTER.y} r="1300">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.05" stopColor="#fff" stopOpacity="0.15" />
            <stop offset="0.22" stopColor="#fff" stopOpacity="1" />
            <stop offset="0.62" stopColor="#fff" stopOpacity="0.85" />
            <stop offset="1" stopColor="#fff" stopOpacity="0.25" />
          </radialGradient>
          {/* Each specimen fades out toward its edge, like the round view of a microscope */}
          <radialGradient id="exo-specimen-fade" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#fff" stopOpacity="1" />
            <stop offset="0.55" stopColor="#fff" stopOpacity="0.85" />
            <stop offset="0.85" stopColor="#fff" stopOpacity="0.3" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id="exo-specimen-mask" maskUnits="objectBoundingBox" maskContentUnits="objectBoundingBox" x="0" y="0" width="1" height="1">
            <rect x="0" y="0" width="1" height="1" fill="url(#exo-specimen-fade)" />
          </mask>
          {/* Quieter behind the words in the middle of the first screen */}
          <radialGradient id="exo-words-fade" gradientUnits="userSpaceOnUse" cx="720" cy="420" r="460">
            <stop offset="0" stopColor="#fff" stopOpacity="0.3" />
            <stop offset="0.6" stopColor="#fff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#fff" stopOpacity="1" />
          </radialGradient>
          <mask id="exo-words-mask" maskUnits="userSpaceOnUse" x="-100" y="-100" width="1640" height="1100">
            <rect x="-100" y="-100" width="1640" height="1100" fill="url(#exo-words-fade)" />
          </mask>
          <mask id="exo-golden-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1440" height="900">
            <rect x="0" y="0" width="1440" height="900" fill="url(#exo-golden-fade)" />
          </mask>
        </defs>
        {/* Specimens under the microscope: golden cells within golden cells, finest at the middle */}
        <g mask="url(#exo-words-mask)">
          {art.specimens.map((sp, k) => (
            <g key={k} transform={`translate(${sp.x} ${sp.y}) rotate(${sp.rotate.toFixed(1)})`} mask="url(#exo-specimen-mask)">
              <rect x={-sp.R} y={-sp.R} width={2 * sp.R} height={2 * sp.R} fill="none" stroke="none" />
              <g fill="none" strokeLinecap="round" style={{ stroke: ink }}>
                <path d={sp.lines} strokeWidth={0.35} style={{ strokeOpacity: night ? 0.2 : 0.14 }} />
                <path d={sp.arcs} strokeWidth={0.42} style={{ strokeOpacity: night ? 0.26 : 0.17 }} />
              </g>
              <path d={sp.nuclei} style={{ fill: ink, fillOpacity: night ? 0.3 : 0.18 }} />
              <path d={sp.seeds} style={{ fill: ink, fillOpacity: night ? 0.32 : 0.18 }} />
            </g>
          ))}
        </g>

        {/* The golden rectangles, the small sunflowers and the branches, all across the sky */}
        <g fill="none" strokeLinecap="round" style={{ stroke: ink }}>
          {art.motifs.map((m, k) => (
            <g
              key={k}
              transform={`translate(${f1(m.x)} ${f1(m.y)}) rotate(${m.rotate.toFixed(1)}) scale(${m.mirror ? -1 : 1} 1) translate(${f1(-m.width / 2)} ${f1(-m.height / 2)})`}
              style={{ strokeOpacity: (night ? 0.24 : 0.16) * m.strength }}
            >
              {m.squares && <path d={m.squares} strokeWidth={0.6} />}
              {m.spiral && <path d={m.spiral} strokeWidth={0.9} />}
            </g>
          ))}
          <g style={{ strokeOpacity: night ? 0.2 : 0.13 }} strokeWidth={0.8}>
            {art.trees.map((d, k) => (
              <path key={k} d={d} />
            ))}
          </g>
        </g>
        <path d={art.rosettes} style={{ fill: ink, fillOpacity: night ? 0.45 : 0.25 }} />

        {/* The start: golden spirals, golden rings and golden angle seeds */}
        <g mask="url(#exo-golden-mask)">
          <g fill="none" strokeWidth={0.85} strokeLinecap="round" style={{ stroke: ink, strokeOpacity: night ? 0.24 : 0.17 }}>
            {art.spirals.map((d, k) => (
              <path key={k} d={d} />
            ))}
          </g>
          <g fill="none" strokeWidth={0.8} strokeDasharray="2 7" style={{ stroke: ink, strokeOpacity: night ? 0.22 : 0.14 }}>
            {art.rings.map((r, k) => (
              <circle key={k} cx={CENTER.x} cy={CENTER.y} r={r} />
            ))}
          </g>
          <path d={art.seeds} style={{ fill: ink, fillOpacity: night ? 0.55 : 0.3 }} />
        </g>
      </svg>

      {/* The place every path starts from: a low glow on the horizon, like first light */}
      <div
        className="absolute left-1/2 top-full h-[70vh] w-[140vw] -translate-x-1/2 -translate-y-[42%] rounded-[50%] sm:w-[90vw]"
        style={{
          background: night
            ? 'radial-gradient(closest-side, rgba(45, 212, 191, 0.28), rgba(168, 85, 247, 0.12) 55%, transparent)'
            : 'radial-gradient(closest-side, rgba(251, 191, 36, 0.45), rgba(45, 212, 191, 0.16) 55%, transparent)',
        }}
      />
    </div>
  )
}
