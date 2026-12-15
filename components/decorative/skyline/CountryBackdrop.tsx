import React from 'react'
void React

/**
 * Depth for the farmland at both ends of the skyline (x 0–800 and 3800–5000).
 *
 * CountryRidges goes behind the existing hills: a forested mountain range with
 * a solid conifer silhouette, a near ridge carrying one continuous tree line,
 * distant farms and a few wind turbines. The front hills stay plain grass.
 *
 * Both ends are drawn from one continuous coordinate u (3800–5800, where
 * u = x + 5000 for the opening stretch), so the loop seam at x = 0 / 5000 lines up.
 * Deterministic, so the pre-rendered files stay stable.
 */

const LIT = '#ffcc66'

function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const U0 = 3800
const U1 = 5800
const toX = (u: number) => (u >= 5000 ? u - 5000 : u)

// Fade the ridges down to the existing hill height near the suburbs and the city.
function edge(u: number) {
  const d = Math.min(u - U0, U1 - u)
  const t = Math.max(0, Math.min(1, d / 220))
  return t * t * (3 - 2 * t)
}

const farRidge = (u: number) =>
  194 + (166 + 7 * Math.sin(u / 95) + 4 * Math.sin(u / 41 + 1.3) + 5 * Math.sin(u / 260 + 0.4) - 194) * edge(u)
const nearRidge = (u: number) =>
  198 + (180 + 4 * Math.sin(u / 70 + 2) + 3 * Math.sin(u / 29) + 3 * Math.sin(u / 190 + 1) - 198) * edge(u)

// Polygon under a ridge for one stretch of u, drawn at its x position.
function ridgePath(f: (u: number) => number, ua: number, ub: number) {
  const off = ua >= 5000 ? 5000 : 0
  const pts: string[] = []
  for (let u = ua; u <= ub + 0.01; u += 8) pts.push(`${(u - off).toFixed(1)},${f(u).toFixed(1)}`)
  return `M ${ua - off},230 L ${pts.join(' L ')} L ${ub - off},230 Z`
}

// The two stretches: closing farmland (3800–5000) and opening farmland (5000–5800 = x 0–800).
const STRETCHES: [number, number][] = [
  [U0, 5000],
  [5000, U1],
]

// A solid band of conifers riding a ridge: a jagged top line, filled down to the ground.
// Tree height fades to nothing at the stretch ends so the seams and the hill joins stay smooth.
function conifers(f: (u: number) => number, ua: number, ub: number, r: () => number, w: number, hMin: number, hVar: number, sink: number) {
  const off = ua >= 5000 ? 5000 : 0
  const pts: string[] = []
  for (let u = ua; u < ub; u += w * (0.75 + r() * 0.5)) {
    const e = edge(u)
    const h = (hMin + r() * hVar) * e
    const g = f(u) + sink
    pts.push(`${(u - off).toFixed(1)},${(g - h * 0.3).toFixed(1)}`)
    pts.push(`${(u - off + w * 0.5).toFixed(1)},${(g - h).toFixed(1)}`)
  }
  pts.push(`${(ub - off).toFixed(1)},${f(ub).toFixed(1)}`)
  return `M ${ua - off},230 L ${pts.join(' L ')} L ${ub - off},230 Z`
}

// Rounded broadleaf crowns in front of the pines, so the tree line reads as mixed forest.
function crowns(f: (u: number) => number, ua: number, ub: number, r: () => number) {
  const off = ua >= 5000 ? 5000 : 0
  let d = `M ${ua - off},230 L ${ua - off},${(f(ua) + 2).toFixed(1)}`
  let u = ua
  while (u < ub) {
    const w = 3.5 + r() * 3
    const un = Math.min(ub, u + w)
    const e = edge(u + w / 2)
    const h = (3 + r() * 2.5) * e
    const y0 = f(u) + 2
    const y1 = f(un) + 2
    d += ` Q ${(u - off + w / 2).toFixed(1)},${(Math.min(y0, y1) - h * 1.6).toFixed(1)} ${(un - off).toFixed(1)},${y1.toFixed(1)}`
    u = un
  }
  return d + ` L ${ub - off},230 Z`
}

export function CountryRidges({ isNightTime, iteration }: { isNightTime: boolean; iteration: number }) {
  const farForest: string[] = []
  const nearPines: string[] = []
  const nearCrowns: string[] = []
  for (const [ua, ub] of STRETCHES) {
    farForest.push(conifers(farRidge, ua, ub, rng(ua + 11), 2.4, 3.2, 2.6, -1))
    nearPines.push(conifers(nearRidge, ua, ub, rng(ua + 23), 2.8, 5, 3.5, 1.5))
    nearCrowns.push(crowns(nearRidge, ua, ub, rng(ua + 37)))
  }

  // Distant farmsteads on the near ridge (tiny barn + silo, a house).
  const farms = [3990, 4380, 4760, 5150, 5520].map((u, i) => {
    const x = toX(u)
    const y = nearRidge(u) + 1
    const barn = i % 2 === 0
    return (
      <g key={`farm-${i}`}>
        {barn ? (
          <>
            <rect x={x} y={y - 5} width={7} height={5} fill="#9c5a4c" />
            <path d={`M ${x - 0.6},${y - 5} L ${x + 3.5},${y - 7.6} L ${x + 7.6},${y - 5} Z`} fill="#7d4a40" />
            <rect x={x + 7.6} y={y - 8} width={2} height={8} fill="#b9c0c0" />
            <path d={`M ${x + 7.6},${y - 8} Q ${x + 8.6},${y - 9.4} ${x + 9.6},${y - 8} Z`} fill="#9aa3a4" />
          </>
        ) : (
          <>
            <rect x={x} y={y - 4} width={6} height={4} fill="#d8d2c4" />
            <path d={`M ${x - 0.5},${y - 4} L ${x + 3},${y - 6.4} L ${x + 6.5},${y - 4} Z`} fill="#6b6460" />
            {isNightTime && <rect x={x + 1.2} y={y - 3} width={1.2} height={1.1} fill={LIT} />}
            {isNightTime && <rect x={x + 3.8} y={y - 3} width={1.2} height={1.1} fill={LIT} />}
          </>
        )}
      </g>
    )
  })

  // Wind turbines on the far ridge.
  const turbines = [4230, 4320, 5290, 5370].map((u, i) => {
    const x = toX(u)
    const base = farRidge(u) + 1
    const hub = base - 26
    return (
      <g key={`turbine-${i}`}>
        <path d={`M ${x - 0.7},${base} L ${x - 0.3},${hub} L ${x + 0.3},${hub} L ${x + 0.7},${base} Z`} fill="#e3e8ea" />
        <g className="windmill-blades" style={{ transformOrigin: `${x}px ${hub}px`, animationDuration: `${7 + i * 1.3}s` }}>
          {[0, 120, 240].map((a) => (
            <path key={a} d={`M ${x - 0.45},${hub} L ${x},${hub - 11} L ${x + 0.45},${hub} Z`} fill="#eef2f3" transform={`rotate(${a + i * 17} ${x} ${hub})`} />
          ))}
        </g>
        <circle cx={x} cy={hub} r={0.8} fill="#c9d1d4" />
      </g>
    )
  })

  return (
    <g>
      <defs>
        <linearGradient id={`country-mist-${iteration}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dfe9e4" stopOpacity="0" />
          <stop offset="100%" stopColor="#dfe9e4" stopOpacity="0.5" />
        </linearGradient>
      </defs>
      {/* Forested mountain range: the ridge and its conifer silhouette as one shape */}
      {STRETCHES.map(([a, b]) => (
        <path key={`far-${a}`} d={ridgePath(farRidge, a, b)} fill="#9bb6aa" />
      ))}
      {farForest.map((d, i) => (
        <path key={`far-forest-${i}`} d={d} fill="#8fac9f" />
      ))}
      {turbines}
      {STRETCHES.map(([a, b]) => (
        <path key={`mist-${a}`} d={ridgePath(farRidge, a, b)} fill={`url(#country-mist-${iteration})`} />
      ))}
      {/* Near ridge with one continuous tree line */}
      {STRETCHES.map(([a, b]) => (
        <path key={`near-${a}`} d={ridgePath(nearRidge, a, b)} fill="#7fa486" />
      ))}
      {nearPines.map((d, i) => (
        <path key={`near-pines-${i}`} d={d} fill="#557f5e" />
      ))}
      {nearCrowns.map((d, i) => (
        <path key={`near-crowns-${i}`} d={d} fill="#648d67" />
      ))}
      {farms}
    </g>
  )
}
