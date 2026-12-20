'use client'

/**
 * The art behind the Exodology page: "many ways out".
 *
 * Exodology is the class with no single right answer, so the page is drawn as one starting point
 * with many paths fanning out from it. A few of the paths are joined where they cross the same
 * height, like a constellation or a network of people. Under them sits a faint drafting grid
 * (the architecture side of the field) and three slow ribbons of light in the Exodology colours.
 *
 * Day: a pale morning sky that settles into the page colour, with ink lines.
 * Dusk and night: the site's own starry sky stays visible, and the lines and ribbons glow softly.
 * Everything is static or moves only with transform, so it stays smooth on phones.
 */

import { useMemo } from 'react'
import { useSkyTheme } from '@/components/theme/SkyThemeProvider'

const NIGHT_PHASES = ['dusk', 'evening', 'night', 'midnight']

type Pt = { x: number; y: number }
const bezier = (p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt => {
  const u = 1 - t
  return {
    x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
    y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y,
  }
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

  // The paths: one origin below the screen, fanning out to the top edge.
  const art = useMemo(() => {
    const origin = { x: 720, y: 930 }
    const count = 29
    const curves: { d: string; points: Pt[]; weight: number }[] = []
    for (let k = 0; k < count; k++) {
      const f = k / (count - 1)
      const end = { x: -260 + f * 1960, y: -60 }
      const spread = end.x - origin.x
      // A gentle, repeatable wobble so the fan feels drawn, not ruled.
      const wobble = Math.sin(k * 1.7) * 60
      const c1 = { x: origin.x + spread * 0.12, y: 760 + wobble * 0.4 }
      const c2 = { x: origin.x + spread * 1.05 + wobble, y: 380 - Math.abs(wobble) }
      const d = `M${origin.x} ${origin.y} C${c1.x.toFixed(1)} ${c1.y.toFixed(1)} ${c2.x.toFixed(1)} ${c2.y.toFixed(1)} ${end.x.toFixed(1)} ${end.y}`
      const points = [0.42, 0.62, 0.8].map((t) => bezier(origin, c1, c2, end, t))
      curves.push({ d, points, weight: k % 4 === 0 ? 1.4 : 0.8 })
    }
    // Nodes on every third path, joined to the next node at the same height: a loose network.
    const marked = curves.filter((_, k) => k % 3 === 1)
    const links: string[] = []
    const nodes: Pt[] = []
    marked.forEach((curve, i) => {
      curve.points.forEach((p, j) => {
        nodes.push(p)
        const next = marked[i + 1]?.points[j]
        if (next && (i + j) % 2 === 0) links.push(`M${p.x.toFixed(1)} ${p.y.toFixed(1)} L${next.x.toFixed(1)} ${next.y.toFixed(1)}`)
      })
    })
    return { curves, nodes, links }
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
            ? 'linear-gradient(180deg, rgba(2, 6, 23, 0.15) 0%, rgba(2, 6, 23, 0.35) 55%, rgba(2, 6, 23, 0.6) 100%)'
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

      {/* A faint drafting grid, strongest in the middle of the screen */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(circle, color-mix(in srgb, ${ink} ${night ? 22 : 16}%, transparent) 1px, transparent 1.4px)`,
          backgroundSize: '26px 26px',
          maskImage: 'radial-gradient(ellipse 75% 65% at 50% 45%, #000 20%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 65% at 50% 45%, #000 20%, transparent 80%)',
        }}
      />

      {/* Many ways out: one start, many paths, some of them joined */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="exo-path-fade" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" style={{ stopColor: ink, stopOpacity: night ? 0.1 : 0.08 }} />
            <stop offset="0.45" style={{ stopColor: ink, stopOpacity: night ? 0.32 : 0.22 }} />
            <stop offset="1" style={{ stopColor: ink, stopOpacity: night ? 0.12 : 0.08 }} />
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#exo-path-fade)" strokeLinecap="round">
          {art.curves.map((curve, k) => (
            <path key={k} d={curve.d} strokeWidth={curve.weight} />
          ))}
        </g>
        <g fill="none" strokeWidth={0.8} strokeDasharray="3 6" style={{ stroke: ink, strokeOpacity: night ? 0.26 : 0.16 }}>
          {art.links.map((d, k) => (
            <path key={k} d={d} />
          ))}
        </g>
        <g style={{ fill: ink, fillOpacity: night ? 0.7 : 0.4 }}>
          {art.nodes.map((p, k) => (
            <circle key={k} cx={p.x} cy={p.y} r={k % 5 === 0 ? 3.2 : 2} />
          ))}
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
