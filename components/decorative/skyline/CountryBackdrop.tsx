import React from 'react'
void React

/**
 * Depth for the farmland at both ends of the skyline (x 0–800 and 3800–5000).
 *
 * CountryRidges goes behind the existing hills: two misty ridges, a forest
 * tree line, distant farms and a few wind turbines on the far ridge.
 * CountryFields goes on top of the front hill (clipped to it): a patchwork of
 * crop fields with rows, hedgerows, hay bales and an orchard, so the hillside
 * reads as farmland instead of one flat green band.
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

export function CountryRidges({ isNightTime, iteration }: { isNightTime: boolean; iteration: number }) {
  const r = rng(71)
  const trees: React.ReactElement[] = []
  // Forest tree line along the near ridge, in patches.
  for (let u = U0 + 120; u < U1 - 120; u += 3.2) {
    const patch = Math.sin(u / 57) + 0.6 * Math.sin(u / 23 + 1.7)
    if (patch < -0.2) continue
    const y = nearRidge(u)
    const h = 3.5 + r() * 4.5
    const x = toX(u) + r() * 1.5
    if (x > 4999 || x < 0.5) continue
    if (r() > 0.45) {
      trees.push(<path key={`ct-${u.toFixed(1)}`} d={`M ${(x - h * 0.32).toFixed(1)},${(y + 1).toFixed(1)} L ${x.toFixed(1)},${(y - h).toFixed(1)} L ${(x + h * 0.32).toFixed(1)},${(y + 1).toFixed(1)} Z`} fill={r() > 0.5 ? '#4f7d5b' : '#5a8763'} />)
    } else {
      trees.push(<ellipse key={`cd-${u.toFixed(1)}`} cx={x.toFixed(1)} cy={(y - h * 0.4).toFixed(1)} rx={(1.6 + r() * 1.4).toFixed(1)} ry={(h * 0.45).toFixed(1)} fill={r() > 0.5 ? '#628f63' : '#6d9a69'} />)
    }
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
      {STRETCHES.map(([a, b]) => (
        <g key={`far-${a}`}>
          <path d={ridgePath(farRidge, a, b)} fill="#a9c2b6" />
        </g>
      ))}
      {turbines}
      {STRETCHES.map(([a, b]) => (
        <path key={`mist-${a}`} d={ridgePath(farRidge, a, b)} fill={`url(#country-mist-${iteration})`} />
      ))}
      {STRETCHES.map(([a, b]) => (
        <path key={`near-${a}`} d={ridgePath(nearRidge, a, b)} fill="#86a98d" />
      ))}
      {trees}
      {farms}
    </g>
  )
}

type Crop = { base: string; row: string }
const CROPS: Record<string, Crop> = {
  wheat: { base: '#c6b06c', row: '#b09a58' },
  young: { base: '#9cc47f', row: '#84ad6a' },
  plowed: { base: '#a98a66', row: '#8f7253' },
  lavender: { base: '#a89cc4', row: '#9387b2' },
  hay: { base: '#b9c27a', row: '#a3ad67' },
}

// Field layout along u: [start, end, crop]. Gaps are left as pasture.
const ALL_FIELDS: [number, number, keyof typeof CROPS | 'orchard'][] = [
  [3880, 3960, 'young'],
  [3960, 4050, 'wheat'],
  [4120, 4200, 'plowed'],
  [4200, 4290, 'orchard'],
  [4290, 4360, 'lavender'],
  [4440, 4530, 'hay'],
  [4530, 4600, 'young'],
  [4660, 4760, 'wheat'],
  [4860, 4930, 'plowed'],
  [5040, 5130, 'wheat'],
  [5130, 5200, 'young'],
  [5260, 5330, 'lavender'],
  [5330, 5420, 'plowed'],
  [5480, 5560, 'orchard'],
  [5560, 5650, 'hay'],
  [5700, 5760, 'young'],
]

/**
 * Crop fields on the front hill of the opening or closing farmland. `clip` is
 * that stretch's existing front-hill path, used to keep the fields on the hill.
 */
export function CountryFields({ iteration, part, clip }: { iteration: number; part: 'open' | 'close'; clip: string }) {
  const r = rng(part === 'open' ? 133 : 177)
  const id = (n: string) => `cf-${part}-${n}-${iteration}`
  const FIELDS = ALL_FIELDS.filter(([ua]) => (part === 'open' ? ua >= 5000 : ua < 5000))
  const TOP = 176
  const BOTTOM = 211

  const patches = FIELDS.map(([ua, ub, crop], i) => {
    const xa = toX(ua)
    const xb = ub > 5000 && ua < 5000 ? 5000 : toX(ub)
    const lean = (i % 2 === 0 ? 1 : -1) * 6
    const poly = `M ${xa + lean},${TOP} L ${xb + lean},${TOP} L ${xb},${BOTTOM} L ${xa},${BOTTOM} Z`
    if (crop === 'orchard') {
      const trees: React.ReactElement[] = []
      for (let row = 0; row < 4; row++) {
        const y = 192 + row * 4.5
        for (let x = xa + 3 + (row % 2) * 2.5; x < xb - 2; x += 6) {
          trees.push(<g key={`o-${i}-${row}-${x.toFixed(0)}`}>
            <rect x={x - 0.25} y={y} width={0.5} height={1.6} fill="#6b5a45" />
            <circle cx={x} cy={y - 0.4} r={1.7 + row * 0.15} fill={r() > 0.3 ? '#5f9157' : '#6fa062'} />
            {r() > 0.6 && <circle cx={x + 0.6} cy={y - 0.8} r={0.35} fill="#c4523f" />}
          </g>)
        }
      }
      return <g key={`f-${i}`}><path d={poly} fill="#93bd80" />{trees}</g>
    }
    const c = CROPS[crop]
    const bales: React.ReactElement[] = []
    if (crop === 'hay' || crop === 'wheat') {
      for (let k = 0; k < 4; k++) {
        const bx = xa + 8 + r() * (xb - xa - 16)
        const by = 196 + r() * 10
        bales.push(<g key={`b-${i}-${k}`}>
          <ellipse cx={bx} cy={by + 1.3} rx={1.9} ry={0.5} fill="#6f7f4f" opacity="0.35" />
          <circle cx={bx} cy={by} r={1.5} fill="#caa95c" />
          <circle cx={bx} cy={by} r={0.8} fill="none" stroke="#a98c48" strokeWidth={0.35} />
        </g>)
      }
    }
    return (
      <g key={`f-${i}`}>
        <path d={poly} fill={`url(#${id(crop)})`} />
        {bales}
      </g>
    )
  })

  // Hedgerows along field edges.
  const hedges = FIELDS.flatMap(([ua, ub], i) => {
    const xa = toX(ua)
    const xb = ub > 5000 && ua < 5000 ? 5000 : toX(ub)
    const lean = (i % 2 === 0 ? 1 : -1) * 6
    return [xa, xb].map((x0, k) => {
      const bumps: React.ReactElement[] = []
      for (let t = 0; t <= 1.001; t += 0.09) {
        const x = x0 + lean * (1 - t)
        const y = TOP + (BOTTOM - TOP) * t
        bumps.push(<circle key={t.toFixed(2)} cx={x} cy={y} r={0.9 + t * 0.9} fill={k === 0 ? '#557f4e' : '#4f7849'} />)
      }
      return <g key={`h-${i}-${k}`}>{bumps}</g>
    })
  })

  return (
    <g>
      <defs>
        {Object.entries(CROPS).map(([name, c]) => (
          <pattern key={name} id={id(name)} width="40" height="2.6" patternUnits="userSpaceOnUse">
            <rect width="40" height="2.6" fill={c.base} />
            <rect y="1.6" width="40" height="0.7" fill={c.row} />
          </pattern>
        ))}
        <clipPath id={id('clip')}>
          <path d={clip} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id('clip')})`}>
        {patches}
        {hedges}
      </g>
    </g>
  )
}
