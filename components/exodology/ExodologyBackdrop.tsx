'use client'

/**
 * The art behind the Exodology page: many ways out, drawn with the golden ratio.
 *
 * Exodology is the class with no single right answer, so the page is drawn as one starting point
 * with many paths leaving it. The paths are golden spirals (each grows by the golden ratio, about
 * 1.618, every quarter turn): 13 turn one way and 21 the other, two Fibonacci numbers, the same
 * pattern as the seeds in a sunflower head. Where they cross, they form a net, like people
 * meeting on the way. Around the start sit faint rings spaced by the golden ratio, and seeds placed
 * by the golden angle (about 137.5 degrees). Behind it all, three slow ribbons of light in the
 * Exodology colours.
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

  const art = useMemo(() => {
    const PHI = (1 + Math.sqrt(5)) / 2
    const GROWTH = Math.log(PHI) / (Math.PI / 2) // a golden spiral grows by PHI each quarter turn
    const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5))
    const c = CENTER
    const r0 = 6
    const rMax = 1500
    const turnEnd = Math.log(rMax / r0) / GROWTH
    // Each spiral is drawn as smooth curves: every piece is a cubic whose handles follow the
    // spiral's own direction, so the line has no corners however large the screen.
    const spiral = (rotation: number, direction: 1 | -1) => {
      const step = 0.25
      const at = (t: number) => {
        const r = r0 * Math.exp(GROWTH * t)
        const a = direction * t + rotation
        const cos = Math.cos(a)
        const sin = Math.sin(a)
        return {
          x: c.x + r * cos,
          y: c.y - r * sin,
          // the spiral's direction at this point (how x and y change as t grows)
          dx: GROWTH * r * cos - direction * r * sin,
          dy: -GROWTH * r * sin - direction * r * cos,
        }
      }
      let prev = at(0)
      let d = `M${prev.x.toFixed(1)} ${prev.y.toFixed(1)}`
      for (let t = step; t <= turnEnd + step; t += step) {
        const next = at(t)
        const k = step / 3
        d += `C${(prev.x + prev.dx * k).toFixed(1)} ${(prev.y + prev.dy * k).toFixed(1)} ${(next.x - next.dx * k).toFixed(1)} ${(next.y - next.dy * k).toFixed(1)} ${next.x.toFixed(1)} ${next.y.toFixed(1)}`
        prev = next
      }
      return d
    }
    // 13 one way, 21 the other: neighbouring Fibonacci numbers, as in a sunflower
    const spirals = [
      ...Array.from({ length: 13 }, (_, k) => spiral((2 * Math.PI * k) / 13, -1)),
      ...Array.from({ length: 21 }, (_, k) => spiral((2 * Math.PI * k) / 21 + 0.11, 1)),
    ]
    // Rings at 34 times each power of the golden ratio: 34, 55, 89, 144, 233, 377, 610, 987, 1597
    const rings = Array.from({ length: 9 }, (_, k) => 34 * Math.pow(PHI, k))
    // 377 seeds, each a golden angle round from the last
    const seeds = Array.from({ length: 377 }, (_, i) => {
      const n = i + 1
      const r = 52 * Math.sqrt(n)
      const a = n * GOLDEN_ANGLE
      return { x: c.x + r * Math.cos(a), y: c.y - r * Math.sin(a), size: 0.9 + 1.7 * (n / 377) }
    })
    return { spirals, rings, seeds }
  }, [])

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
          <g style={{ fill: ink, fillOpacity: night ? 0.55 : 0.3 }}>
            {art.seeds.map((p, k) => (
              <circle key={k} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} r={p.size.toFixed(2)} />
            ))}
          </g>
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
