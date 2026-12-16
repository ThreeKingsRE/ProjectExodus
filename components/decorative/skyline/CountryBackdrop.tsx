import React from 'react'
void React

/**
 * Depth for the farmland at both ends of the skyline (x 0–800 and 3800–5000).
 *
 * CountryRidges goes behind the existing hills: a forested mountain range with
 * a solid conifer silhouette, a near ridge carrying one continuous tree line,
 * and distant farms. The front hills stay plain grass.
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

// The range runs the whole width of the skyline as one continuous landscape:
// u goes from 3000 to 8000 (x = u mod 5000), so its one join sits at x = 3000,
// deep behind the city towers, and the loop seam at x = 0 / 5000 lines up.
const U0 = 3000
const U1 = 8000
const toX = (u: number) => (u >= 5000 ? u - 5000 : u)
const smooth = (t: number) => {
  const c = Math.max(0, Math.min(1, t))
  return c * c * (3 - 2 * c)
}

// Pin the ridge to one height only at the hidden join behind the city.
function edge(u: number) {
  return smooth(Math.min(u - U0, U1 - u) / 200)
}

// How tall the range stands over each zone: full over the farmland, a touch
// lower behind the suburbs, lower again behind the city, easing between them.
function zone(u: number) {
  const x = toX(u)
  const sub = smooth((x - 700) / 300) * (1 - smooth((x - 1900) / 300)) // suburbs 800–2000
  const city = smooth((x - 1900) / 300) * (1 - smooth((x - 3650) / 300)) // city 2000–3800
  return 1 - 0.12 * sub - 0.35 * city
}

const farRidge = (u: number) =>
  194 + (166 + 7 * Math.sin(u / 95) + 4 * Math.sin(u / 41 + 1.3) + 5 * Math.sin(u / 260 + 0.4) - 194) * edge(u) * zone(u)
const nearRidge = (u: number) =>
  198 + (180 + 4 * Math.sin(u / 70 + 2) + 3 * Math.sin(u / 29) + 3 * Math.sin(u / 190 + 1) - 198) * edge(u) * zone(u)

// Polygon under a ridge for one stretch of u, drawn at its x position.
function ridgePath(f: (u: number) => number, ua: number, ub: number) {
  const off = ua >= 5000 ? 5000 : 0
  const pts: string[] = []
  for (let u = ua; u <= ub + 0.01; u += 8) pts.push(`${(u - off).toFixed(1)},${f(u).toFixed(1)}`)
  return `M ${ua - off},230 L ${pts.join(' L ')} L ${ub - off},230 Z`
}

// The two halves of the loop: x 3000–5000, then x 0–3000 (u 5000–8000).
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
    pts.push(`${(u - off).toFixed(0)},${(g - h * 0.3).toFixed(0)}`)
    pts.push(`${(u - off + w * 0.5).toFixed(0)},${(g - h).toFixed(0)}`)
  }
  pts.push(`${(ub - off).toFixed(0)},${f(ub).toFixed(0)}`)
  return `M ${ua - off},230 L ${pts.join(' L ')} L ${ub - off},230 Z`
}

// Rounded broadleaf crowns in front of the pines, so the tree line reads as mixed forest.
function crowns(f: (u: number) => number, ua: number, ub: number, r: () => number) {
  const off = ua >= 5000 ? 5000 : 0
  let d = `M ${ua - off},230 L ${ua - off},${(f(ua) + 2).toFixed(0)}`
  let u = ua
  while (u < ub) {
    const w = 3.5 + r() * 3
    const un = Math.min(ub, u + w)
    const e = edge(u + w / 2)
    const h = (3 + r() * 2.5) * e
    const y0 = f(u) + 2
    const y1 = f(un) + 2
    d += ` Q ${(u - off + w / 2).toFixed(0)},${(Math.min(y0, y1) - h * 1.6).toFixed(0)} ${(un - off).toFixed(0)},${y1.toFixed(0)}`
    u = un
  }
  return d + ` L ${ub - off},230 Z`
}

// Light and shade across the slopes: the sun sits to the upper left, so faces
// that fall away to the right sit in shadow and faces that climb catch light.
// Returned as smooth gradient stops along one stretch, clipped to the forest.
function slopeStops(f: (u: number) => number, ua: number, ub: number, kShade: number, kLight: number) {
  const shade: [number, number][] = []
  const light: [number, number][] = []
  const step = 32
  for (let u = ua; u <= ub + 0.01; u += step) {
    const slope = (f(u + step) - f(u - step)) / (2 * step)
    const t = (u - ua) / (ub - ua)
    shade.push([t, Math.min(1, Math.max(0, slope * kShade))])
    light.push([t, Math.min(1, Math.max(0, -slope * kLight))])
  }
  return { shade, light }
}

// Stands of darker and sunlit trees in the tree line, so the forest varies.
// Each stand swells from nothing and settles back, so it has no hard ends.
function stand(f: (u: number) => number, ua: number, ub: number, r: () => number) {
  const off = ua >= 5000 ? 5000 : 0
  const env = (u: number) => Math.sin(Math.PI * Math.max(0, Math.min(1, (u - ua) / (ub - ua))))
  const top: string[] = []
  const w = 2.6
  for (let u = ua; u < ub; u += w * (0.75 + r() * 0.5)) {
    const e = env(u)
    const h = (2 + r() * 3) * e * edge(u)
    const g = f(u) + 2.5
    top.push(`${(u - off).toFixed(0)},${(g - h * 0.3).toFixed(0)}`)
    top.push(`${(u - off + w * 0.5).toFixed(0)},${(g - h).toFixed(0)}`)
  }
  top.push(`${(ub - off).toFixed(0)},${(f(ub) + 2.5).toFixed(0)}`)
  const bottom: string[] = []
  for (let u = ub; u >= ua - 0.01; u -= 4) bottom.push(`${(u - off).toFixed(0)},${(f(u) + 2.5 + 3.5 * env(u)).toFixed(0)}`)
  return `M ${top.join(' L ')} L ${bottom.join(' L ')} Z`
}

function clumps(f: (u: number) => number, ua: number, ub: number, r: () => number) {
  const dark: string[] = []
  const lit: string[] = []
  let u = ua + 20 + r() * 40
  while (u < ub - 40) {
    const len = 18 + r() * 44
    const d = stand(f, u, Math.min(ub, u + len), r)
    if (r() < 0.6) dark.push(d)
    else lit.push(d)
    u += len + 20 + r() * 60
  }
  return { dark, lit }
}

export function CountryRidges({ isNightTime, iteration }: { isNightTime: boolean; iteration: number }) {
  const farForest: string[] = []
  const nearPines: string[] = []
  const nearCrowns: string[] = []
  const darkClumps: string[] = []
  const litClumps: string[] = []
  const lights: { ua: number; ub: number; far: ReturnType<typeof slopeStops>; near: ReturnType<typeof slopeStops> }[] = []
  for (const [ua, ub] of STRETCHES) {
    farForest.push(conifers(farRidge, ua, ub, rng(ua + 11), 2.4, 3.2, 2.6, -1))
    nearPines.push(conifers(nearRidge, ua, ub, rng(ua + 23), 2.8, 5, 3.5, 1.5))
    nearCrowns.push(crowns(nearRidge, ua, ub, rng(ua + 37)))
    const c = clumps(nearRidge, ua, ub, rng(ua + 53))
    darkClumps.push(...c.dark)
    litClumps.push(...c.lit)
    lights.push({ ua, ub, far: slopeStops(farRidge, ua, ub, 1.6, 1.2), near: slopeStops(nearRidge, ua, ub, 2.4, 1.5) })
  }
  const id = (n: string) => `country-${n}-${iteration}`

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

  return (
    <g>
      <defs>
        <linearGradient id={`country-mist-${iteration}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dfe9e4" stopOpacity="0" />
          <stop offset="100%" stopColor="#dfe9e4" stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id={id('foot')} gradientUnits="userSpaceOnUse" x1="0" y1="186" x2="0" y2="206">
          <stop offset="0%" stopColor="#24432d" stopOpacity="0" />
          <stop offset="100%" stopColor="#24432d" stopOpacity="0.35" />
        </linearGradient>
        {lights.map(({ ua, ub, far, near }) => {
          const off = ua >= 5000 ? 5000 : 0
          const grad = (name: string, stops: [number, number][], color: string) => (
            <linearGradient key={name} id={id(name)} gradientUnits="userSpaceOnUse" x1={ua - off} y1="0" x2={ub - off} y2="0">
              {stops.map(([t, o], i) => (
                <stop key={i} offset={t.toFixed(3)} stopColor={color} stopOpacity={o.toFixed(2)} />
              ))}
            </linearGradient>
          )
          return (
            <React.Fragment key={ua}>
              {grad(`far-shade-${ua}`, far.shade, '#3c5d52')}
              {grad(`far-light-${ua}`, far.light, '#f4f8f1')}
              {grad(`near-shade-${ua}`, near.shade, '#2f523a')}
              {grad(`near-light-${ua}`, near.light, '#f2f7e8')}
            </React.Fragment>
          )
        })}
        {([['dark-stand', '#47704f'], ['lit-stand', '#6f9a72']] as const).map(([n, c]) => (
          <linearGradient key={n} id={id(n)} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={c} stopOpacity="1" />
            <stop offset="0.6" stopColor={c} stopOpacity="0.85" />
            <stop offset="1" stopColor={c} stopOpacity="0" />
          </linearGradient>
        ))}
        <clipPath id={id('far-clip')}>
          {farForest.map((_, i) => <use key={i} href={`#${id(`far-forest-${i}`)}`} />)}
        </clipPath>
        <clipPath id={id('near-clip')}>
          {STRETCHES.map(([a]) => <use key={`r${a}`} href={`#${id(`near-${a}`)}`} />)}
          {nearPines.map((_, i) => <use key={`p${i}`} href={`#${id(`near-pines-${i}`)}`} />)}
          {nearCrowns.map((_, i) => <use key={`c${i}`} href={`#${id(`near-crowns-${i}`)}`} />)}
        </clipPath>
      </defs>
      {/* Forested mountain range: the ridge and its conifer silhouette as one shape */}
      {STRETCHES.map(([a, b]) => (
        <path key={`far-${a}`} d={ridgePath(farRidge, a, b)} fill="#9bb6aa" />
      ))}
      {farForest.map((d, i) => (
        <path key={`far-forest-${i}`} id={id(`far-forest-${i}`)} d={d} fill="#8fac9f" />
      ))}
      {/* Sunlit and shaded faces across the far range */}
      <g clipPath={`url(#${id('far-clip')})`}>
        {lights.map(({ ua, ub }) => {
          const off = ua >= 5000 ? 5000 : 0
          return (
            <React.Fragment key={ua}>
              <rect x={ua - off} y="130" width={ub - ua} height="100" fill={`url(#${id(`far-shade-${ua}`)})`} opacity="0.34" />
              <rect x={ua - off} y="130" width={ub - ua} height="100" fill={`url(#${id(`far-light-${ua}`)})`} opacity="0.24" />
            </React.Fragment>
          )
        })}
      </g>
      {STRETCHES.map(([a, b]) => (
        <path key={`mist-${a}`} d={ridgePath(farRidge, a, b)} fill={`url(#country-mist-${iteration})`} />
      ))}
      {/* Near ridge with one continuous tree line */}
      {STRETCHES.map(([a, b]) => (
        <path key={`near-${a}`} id={id(`near-${a}`)} d={ridgePath(nearRidge, a, b)} fill="#7fa486" />
      ))}
      {nearPines.map((d, i) => (
        <path key={`near-pines-${i}`} id={id(`near-pines-${i}`)} d={d} fill="#557f5e" />
      ))}
      {nearCrowns.map((d, i) => (
        <path key={`near-crowns-${i}`} id={id(`near-crowns-${i}`)} d={d} fill="#648d67" />
      ))}
      {/* Darker stands and sunlit stands of trees break up the tree line */}
      {darkClumps.map((d, i) => (
        <path key={`dark-clump-${i}`} d={d} fill={`url(#${id('dark-stand')})`} />
      ))}
      {litClumps.map((d, i) => (
        <path key={`lit-clump-${i}`} d={d} fill={`url(#${id('lit-stand')})`} />
      ))}
      {/* Light and shade across the near ridge, and shadow pooling at its foot */}
      <g clipPath={`url(#${id('near-clip')})`}>
        {lights.map(({ ua, ub }) => {
          const off = ua >= 5000 ? 5000 : 0
          return (
            <React.Fragment key={ua}>
              <rect x={ua - off} y="130" width={ub - ua} height="100" fill={`url(#${id(`near-shade-${ua}`)})`} opacity="0.42" />
              <rect x={ua - off} y="130" width={ub - ua} height="100" fill={`url(#${id(`near-light-${ua}`)})`} opacity="0.22" />
            </React.Fragment>
          )
        })}
        <rect x="0" y="180" width="5000" height="50" fill={`url(#${id('foot')})`} />
      </g>
      {farms}
    </g>
  )
}
