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
 * Every variation comes from one fixed seed, so the drawing is the same for everyone and on every
 * visit. Spots are chosen by a golden ratio sequence, so they spread evenly with no clumps.
 *
 * Day: a pale morning sky that settles into the page colour, with ink lines.
 * Dusk and night: the site's own starry sky stays visible, and the lines glow softly.
 * The drawing is worked out once and never animates, so it costs nothing while scrolling.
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

  return { spirals, rings, seeds, motifs, rosettes, trees }
}

const styles = `
@keyframes exoDriftA { from { transform: translate3d(-4%, 0, 0) scale(1) } to { transform: translate3d(5%, 3%, 0) scale(1.08) } }
@keyframes exoDriftB { from { transform: translate3d(3%, 2%, 0) scale(1.05) } to { transform: translate3d(-5%, -2%, 0) scale(0.97) } }
@keyframes exoDriftC { from { transform: translate3d(0, -3%, 0) scale(1) } to { transform: translate3d(-3%, 4%, 0) scale(1.1) } }
.exo-ribbon { position: absolute; border-radius: 9999px; will-change: transform; }
.exo-ribbon-a { animation: exoDriftA 38s ease-in-out infinite alternate; }
.exo-ribbon-b { animation: exoDriftB 46s ease-in-out infinite alternate; }
.exo-ribbon-c { animation: exoDriftC 54s ease-in-out infinite alternate; }
@media (prefers-reduced-motion: reduce) { .exo-ribbon-a, .exo-ribbon-b, .exo-ribbon-c { animation: none; } }
`

export default function ExodologyBackdrop() {
  const { currentPhase } = useSkyTheme()
  const night = NIGHT_PHASES.includes(currentPhase)

  const art = useMemo(buildArt, [])

  const ink = night ? '#e2e8f0' : 'var(--foreground)'

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <style>{styles}</style>

      {/* Base: a pale morning sky by day; by night the site's starry sky shows through */}
      <div
        className="absolute inset-0"
        style={{
          background: night
            ? 'linear-gradient(180deg, rgba(2, 6, 23, 0) 0%, rgba(2, 6, 23, 0.2) 55%, rgba(2, 6, 23, 0.5) 100%)'
            : 'linear-gradient(180deg, color-mix(in srgb, #bae6fd 55%, var(--background)) 0%, color-mix(in srgb, #e0f2fe 30%, var(--background)) 38%, var(--background) 78%)',
        }}
      />

      {/* Ribbons of light in the Exodology colours */}
      <div className="absolute inset-0" style={{ opacity: night ? 0.75 : 0.9, mixBlendMode: night ? 'screen' : 'multiply' }}>
        <div
          className="exo-ribbon exo-ribbon-a"
          style={{ left: '-20%', top: '8%', width: '75%', height: '42%', background: `radial-gradient(closest-side, ${night ? 'rgba(245, 158, 11, 0.35)' : 'rgba(251, 191, 36, 0.6)'}, transparent)` }}
        />
        <div
          className="exo-ribbon exo-ribbon-b"
          style={{ left: '22%', top: '-6%', width: '70%', height: '48%', background: `radial-gradient(closest-side, ${night ? 'rgba(45, 212, 191, 0.38)' : 'rgba(45, 212, 191, 0.55)'}, transparent)` }}
        />
        <div
          className="exo-ribbon exo-ribbon-c"
          style={{ right: '-22%', top: '18%', width: '70%', height: '46%', background: `radial-gradient(closest-side, ${night ? 'rgba(168, 85, 247, 0.4)' : 'rgba(192, 132, 252, 0.55)'}, transparent)` }}
        />
      </div>

      {/* Many ways out: golden spirals from one start, golden rings, golden angle seeds */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice">
        <defs>
          {/* Quiet at the very start, where the lines crowd, and fading again far out */}
          <radialGradient id="exo-golden-fade" gradientUnits="userSpaceOnUse" cx={CENTER.x} cy={CENTER.y} r="1300">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.05" stopColor="#fff" stopOpacity="0.15" />
            <stop offset="0.22" stopColor="#fff" stopOpacity="1" />
            <stop offset="0.62" stopColor="#fff" stopOpacity="0.85" />
            <stop offset="1" stopColor="#fff" stopOpacity="0.25" />
          </radialGradient>
          <mask id="exo-golden-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1440" height="900">
            <rect x="0" y="0" width="1440" height="900" fill="url(#exo-golden-fade)" />
          </mask>
        </defs>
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
