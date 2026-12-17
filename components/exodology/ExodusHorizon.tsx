'use client'

import { useMemo, useSyncExternalStore } from 'react'
import { useSkyTheme } from '@/components/theme/SkyThemeProvider'

/**
 * ExodusHorizon: the illustrated landscape under the Exodology heroes.
 *
 * It tells the course's story in one picture. On the left stands the old city,
 * the system being left. A path leaves it, crosses the river on a small bridge
 * and climbs to a new settlement on the hill: cottages with rooftop solar, a
 * greenhouse, crop rows and wind turbines (food, water, energy). Lanterns in
 * the path's colour light the way, and a few walkers are on the road.
 *
 * The drawing follows the site's sky (day, dusk, night) like the homepage
 * skyline. Everything is generated from fixed seeds, so it is the same on every
 * visit. The important parts sit in the middle of the picture, so a phone,
 * which crops the sides, still sees the city's edge, the bridge, the walkers
 * and the first houses.
 *
 * variant "scene" is the full picture; "ridge" is a slim strip of hills and
 * trees for the lesson pages.
 */

type Variant = 'scene' | 'ridge'
type Mood = 'night' | 'dusk' | 'day'

const W = 1600
const H = 300

interface Palette {
  far: string
  farTrees: string
  mid: string
  midTrees: string
  near: string
  ground: string
  groundEdge: string
  city: string[]
  cityWindow: string
  lit: string
  litShare: number
  river: string
  riverShine: string
  path: string
  pathEdge: string
  house: string[]
  roof: string
  solar: string
  field: string
  fieldRow: string
  turbine: string
  greenhouse: string
  greenhouseGlow: number
  treeDark: string
  walker: string
  smoke: string
  lanternGlow: number
}

const PALETTES: Record<Mood, Palette> = {
  night: {
    far: '#243248',
    farTrees: '#1f2b3e',
    mid: '#203036',
    midTrees: '#1a282d',
    near: '#1b282b',
    ground: '#151f22',
    groundEdge: '#22343a',
    city: ['#262e36', '#2a333b', '#2f3841', '#323d4c', '#282f3a'],
    cityWindow: '#333d49',
    lit: '#e8c069',
    litShare: 0.1,
    river: '#22405a',
    riverShine: '#4d7394',
    path: '#4d565e',
    pathEdge: '#3a4249',
    house: ['#4a5560', '#525c66', '#465260'],
    roof: '#33302f',
    solar: '#2c4a6b',
    field: '#223024',
    fieldRow: '#3b5a3c',
    turbine: '#8a94a0',
    greenhouse: '#9ad9a8',
    greenhouseGlow: 0.35,
    treeDark: '#132022',
    walker: '#0d1416',
    smoke: '#6a6e7b',
    lanternGlow: 0.55,
  },
  dusk: {
    far: '#526679',
    farTrees: '#4a5d6e',
    mid: '#445e4e',
    midTrees: '#3b5244',
    near: '#3b4f43',
    ground: '#2e3d34',
    groundEdge: '#4e6557',
    city: ['#576261', '#4d5757', '#61646b', '#5c6978', '#4a4441'],
    cityWindow: '#6c7476',
    lit: '#e3b849',
    litShare: 0.08,
    river: '#4f6f8a',
    riverShine: '#8fb0c8',
    path: '#949b9e',
    pathEdge: '#75807f',
    house: ['#a6a9b0', '#9c9b9a', '#949b9e'],
    roof: '#5a4a45',
    solar: '#3d5d80',
    field: '#5d6a45',
    fieldRow: '#77845a',
    turbine: '#d8dce0',
    greenhouse: '#c7e6cf',
    greenhouseGlow: 0.18,
    treeDark: '#26332b',
    walker: '#1e2420',
    smoke: '#949b9e',
    lanternGlow: 0.4,
  },
  day: {
    far: '#9bb6c9',
    farTrees: '#8aa8bb',
    mid: '#6a9469',
    midTrees: '#5a8459',
    near: '#5d8762',
    ground: '#4a7a4a',
    groundEdge: '#6a9a62',
    city: ['#a8b8a8', '#9aa6b0', '#7d93a4', '#b0b6bc', '#8a9aa6'],
    cityWindow: '#d8e0e8',
    lit: '#f4f1ea',
    litShare: 0,
    river: '#5f97bf',
    riverShine: '#bfe0f2',
    path: '#d8c8a0',
    pathEdge: '#b8a47c',
    house: ['#f4f1ea', '#e8e0d0', '#f5f5f5'],
    roof: '#9a5a45',
    solar: '#3d5d80',
    field: '#9ab05a',
    fieldRow: '#7f9a46',
    turbine: '#f5f5f5',
    greenhouse: '#d8f0e0',
    greenhouseGlow: 0,
    treeDark: '#3d6a40',
    walker: '#2f2f2f',
    smoke: '#d8e0d8',
    lanternGlow: 0,
  },
}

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

const f1 = (n: number) => n.toFixed(1)

// Ridge lines, as functions of x.
const farRidge = (x: number) =>
  150 + 14 * Math.sin(x / 140 + 0.6) + 8 * Math.sin(x / 57 + 2.1) + 5 * Math.sin(x / 23)
const midRidge = (x: number) =>
  196 + 9 * Math.sin(x / 110 + 1.4) + 5 * Math.sin(x / 41) + 3 * Math.sin(x / 17 + 0.7)

// The new settlement's hill on the right, and flat land under the city.
function hill(x: number) {
  const rise = Math.max(0, Math.min(1, (x - 860) / 420))
  const s = rise * rise * (3 - 2 * rise)
  return 254 - 38 * s + 3 * Math.sin(x / 37)
}

function ridgePoly(f: (x: number) => number, base = H) {
  const pts: string[] = []
  for (let x = 0; x <= W; x += 10) pts.push(`${x},${f1(f(x))}`)
  return `M0,${base} L${pts.join(' L')} L${W},${base} Z`
}

// A jagged band of conifers riding a ridge, filled down to the base.
function coniferBand(f: (x: number) => number, r: () => number, from: number, to: number, hMin: number, hVar: number, step: number) {
  const pts: string[] = [`${from},${f1(f(from))}`]
  for (let x = from; x < to; x += step * (0.7 + r() * 0.6)) {
    const h = hMin + r() * hVar
    const w = step * (0.45 + r() * 0.2)
    const y = f(x)
    pts.push(`${f1(x - w)},${f1(y)}`, `${f1(x)},${f1(y - h)}`, `${f1(x + w)},${f1(y)}`)
  }
  pts.push(`${to},${f1(f(to))}`)
  return `M${from},${H} L${pts.join(' L')} L${to},${H} Z`
}

// The road from the city to the settlement, as a cubic Bezier chain.
type Pt = [number, number]
const ROAD: [Pt, Pt, Pt, Pt][] = [
  [[520, 252], [600, 254], [640, 272], [705, 276]],
  [[705, 276], [740, 278], [790, 277], [820, 272]],
  [[820, 272], [900, 260], [980, 250], [1060, 244]],
  [[1060, 244], [1110, 240], [1150, 234], [1200, 230]],
]

function bez(seg: [Pt, Pt, Pt, Pt], t: number): Pt {
  const [p0, p1, p2, p3] = seg
  const u = 1 - t
  const a = u * u * u
  const b = 3 * u * u * t
  const c = 3 * u * t * t
  const d = t * t * t
  return [a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1]]
}

const roadD = `M${ROAD[0][0].join(',')} ` + ROAD.map(([, a, b, c]) => `C${a.join(',')} ${b.join(',')} ${c.join(',')}`).join(' ')

function roadPoints(every: number): Pt[] {
  // Walk the road in small steps and drop a point every `every` units.
  const out: Pt[] = []
  let acc = every / 2
  let prev = ROAD[0][0]
  for (const seg of ROAD) {
    for (let i = 1; i <= 60; i++) {
      const p = bez(seg, i / 60)
      acc += Math.hypot(p[0] - prev[0], p[1] - prev[1])
      if (acc >= every) {
        out.push(p)
        acc = 0
      }
      prev = p
    }
  }
  return out
}

interface Scene {
  farTrees: string
  midTrees: string
  towers: { x: number; y: number; w: number; h: number; c: number; windows: { x: number; y: number }[]; roofAntenna: boolean }[]
  houses: { x: number; y: number; w: number; h: number; c: number; solar: boolean; windows: { x: number; y: number; lit: boolean }[] }[]
  lanterns: Pt[]
  fgTrees: { x: number; y: number; s: number; kind: 'round' | 'pine' }[]
  rows: string[]
}

function buildScene(variant: Variant): Scene {
  const r = rng(variant === 'scene' ? 41 : 7)
  const farTrees = coniferBand(farRidge, r, 0, W, 4, 6, 9)
  const midTrees = coniferBand(midRidge, r, 0, W, 6, 9, 12)

  const towers: Scene['towers'] = []
  const houses: Scene['houses'] = []
  const rows: string[] = []
  const lanterns: Pt[] = []
  const fgTrees: Scene['fgTrees'] = []
  if (variant === 'ridge') {
    return { farTrees, midTrees, towers, houses, lanterns, fgTrees, rows }
  }

  // The old city: towers packed between x 30 and 540, tallest in the middle.
  let x = 24
  while (x < 520) {
    const w = 26 + Math.floor(r() * 30)
    const centre = 1 - Math.abs((x + w / 2 - 280) / 280)
    const h = 50 + centre * 90 + r() * 50
    const base = 254
    const windows: { x: number; y: number }[] = []
    for (let wy = base - h + 8; wy < base - 8; wy += 9) {
      for (let wx = x + 5; wx < x + w - 5; wx += 7) {
        if (r() < 0.75) windows.push({ x: wx, y: wy })
      }
    }
    towers.push({ x, y: base - h, w, h, c: Math.floor(r() * 5), windows, roofAntenna: r() < 0.25 })
    x += w + 2 + Math.floor(r() * 6)
  }
  // The new settlement on the hill.
  const houseXs = [1150, 1196, 1238, 1290, 1340, 1392, 1440]
  for (const hx of houseXs) {
    const w = 30 + Math.floor(r() * 12)
    const h = 16 + Math.floor(r() * 7)
    const y = hill(hx + w / 2) - h + 2
    const windows = [
      { x: hx + 6, y: y + 6, lit: r() < 0.8 },
      { x: hx + w - 12, y: y + 6, lit: r() < 0.6 },
    ]
    houses.push({ x: hx, y, w, h, c: Math.floor(r() * 3), solar: r() < 0.7, windows })
  }

  // Crop rows on the slope below the houses.
  for (let i = 0; i < 9; i++) {
    const y0 = 262 - i * 3.2
    const xa = 905 + i * 9
    const xb = 1090 + i * 5
    rows.push(`M${xa},${f1(y0)} L${xb},${f1(y0 - 7)}`)
  }

  lanterns.push(...roadPoints(58))

  // Foreground trees, kept to the edges and the gaps.
  const spots: [number, 'round' | 'pine'][] = [
    [560, 'pine'], [588, 'round'], [664, 'round'], [880, 'pine'], [1010, 'round'],
    [1548, 'pine'], [1574, 'round'], [1596, 'pine'], [12, 'round'], [36, 'pine'],
  ]
  for (const [tx, kind] of spots) {
    fgTrees.push({ x: tx, y: tx > 860 ? hill(tx) + 4 : 262, s: 0.8 + r() * 0.5, kind })
  }

  return { farTrees, midTrees, towers, houses, lanterns, fgTrees, rows }
}

const noopSubscribe = () => () => {}

export function ExodusHorizon({
  accent = '#f59e0b',
  variant = 'scene',
  className = '',
}: {
  /** The course colour, used for the lanterns along the road. */
  accent?: string
  variant?: Variant
  className?: string
}) {
  const { currentPhase } = useSkyTheme()
  const mood: Mood = ['night', 'midnight'].includes(currentPhase)
    ? 'night'
    : ['dusk', 'evening', 'dawn'].includes(currentPhase)
      ? 'dusk'
      : 'day'
  // The server can't know the visitor's clock, so draw only on the client.
  const isClient = useSyncExternalStore(noopSubscribe, () => true, () => false)
  const scene = useMemo(() => buildScene(variant), [variant])
  const litMask = useMemo(() => {
    const r = rng(99)
    return scene.towers.map((t) => t.windows.map(() => r()))
  }, [scene])

  if (!isClient) return null
  const p = PALETTES[mood]
  const id = `exo-hz-${variant}`

  return (
    <div className={`pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden ${className}`} aria-hidden="true">
      <style>{`
        @keyframes exoTurbine { to { transform: rotate(360deg); } }
        .exo-turbine { animation: exoTurbine 9s linear infinite; transform-box: view-box; }
        @keyframes exoWalk { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-0.8px); } }
        .exo-walker { animation: exoWalk 0.9s ease-in-out infinite; }
        @keyframes exoFlicker { 0%, 100% { opacity: 1; } 50% { opacity: 0.75; } }
        .exo-lantern { animation: exoFlicker 3.2s ease-in-out infinite; }
        @keyframes exoSmoke { 0% { transform: translate(0, 0); opacity: 0.5; } 100% { transform: translate(18px, -22px); opacity: 0; } }
        .exo-smoke { animation: exoSmoke 7s ease-out infinite; transform-box: fill-box; }
        @media (prefers-reduced-motion: reduce) {
          .exo-turbine, .exo-walker, .exo-lantern, .exo-smoke { animation: none; }
        }
      `}</style>
      <svg
        viewBox={variant === 'scene' ? `0 0 ${W} ${H}` : `0 200 ${W} 100`}
        preserveAspectRatio="xMidYMax slice"
        className="block w-full h-full"
        role="presentation"
      >
        <defs>
          <radialGradient id={`${id}-glow`}>
            <stop offset="0%" stopColor={accent} stopOpacity={p.lanternGlow} />
            <stop offset="100%" stopColor={accent} stopOpacity={0} />
          </radialGradient>
          <radialGradient id={`${id}-gh`}>
            <stop offset="0%" stopColor={p.greenhouse} stopOpacity={p.greenhouseGlow} />
            <stop offset="100%" stopColor={p.greenhouse} stopOpacity={0} />
          </radialGradient>
          <linearGradient id={`${id}-fade`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--background)" stopOpacity={0} />
            <stop offset="100%" stopColor="var(--background)" stopOpacity={1} />
          </linearGradient>
        </defs>

        {/* Far mountains and their forest (lowered in the slim strip) */}
        <g transform={variant === 'ridge' ? 'translate(0 82)' : undefined}>
          <path d={ridgePoly(farRidge)} fill={p.far} />
          <path d={scene.farTrees} fill={p.farTrees} />
        </g>

        {/* Mid hills */}
        <g transform={variant === 'ridge' ? 'translate(0 48)' : undefined}>
          <path d={ridgePoly(midRidge)} fill={p.mid} />
          <path d={scene.midTrees} fill={p.midTrees} />
        </g>

        {variant === 'ridge' && (
          <g>
            {/* A few cottages and a turbine on the near hill: the new settlement, seen from afar */}
            <line x1={1352} y1={midRidge(1352) + 48} x2={1352} y2={midRidge(1352) + 18} stroke={p.turbine} strokeWidth={1.6} />
            <g className="exo-turbine" style={{ transformOrigin: `1352px ${midRidge(1352) + 18}px` }}>
              {[0, 120, 240].map((a) => (
                <path
                  key={a}
                  d={`M1352,${f1(midRidge(1352) + 18)} l-1.2,-1.5 l1.2,-14 l1.2,12.5 Z`}
                  fill={p.turbine}
                  transform={`rotate(${a} 1352 ${f1(midRidge(1352) + 18)})`}
                />
              ))}
            </g>
            {[1190, 1222, 1262, 1300].map((hx, i) => {
              const y = midRidge(hx + 9) + 48 - 9
              return (
                <g key={hx}>
                  <rect x={hx} y={f1(y)} width={18} height={11} fill={p.house[i % 3]} />
                  <path d={`M${hx - 2},${f1(y)} L${hx + 9},${f1(y - 7)} L${hx + 20},${f1(y)} Z`} fill={p.roof} />
                  <rect x={hx + 4} y={f1(y + 3)} width={4} height={4} fill={mood === 'day' ? p.cityWindow : p.lit} />
                </g>
              )
            })}
          </g>
        )}

        {variant === 'scene' && (
          <>
            {/* The old city */}
            <g opacity={mood === 'day' ? 0.92 : 0.95}>
              {scene.towers.map((t, i) => (
                <g key={i}>
                  <rect x={t.x} y={f1(t.y)} width={t.w} height={f1(t.h)} fill={p.city[t.c]} />
                  {t.roofAntenna && (
                    <line x1={t.x + t.w / 2} y1={f1(t.y)} x2={t.x + t.w / 2} y2={f1(t.y - 14)} stroke={p.city[t.c]} strokeWidth={1.5} />
                  )}
                  {t.windows.map((wn, j) => (
                    <rect
                      key={j}
                      x={wn.x}
                      y={f1(wn.y)}
                      width={3}
                      height={4}
                      fill={litMask[i][j] < p.litShare ? p.lit : p.cityWindow}
                    />
                  ))}
                </g>
              ))}
              {/* Smokestack */}
              <path d="M536,254 L539,112 L547,112 L550,254 Z" fill={p.city[3]} />
              <rect x={537} y={124} width={12} height={3} fill={p.cityWindow} />
              <rect x={537} y={140} width={12} height={3} fill={p.cityWindow} />
              {mood !== 'day' && <circle cx={543} cy={109} r={1.6} fill="#ff5a4a" />}
              {[0, 1, 2].map((k) => (
                <circle
                  key={k}
                  className="exo-smoke"
                  cx={545 + k * 7}
                  cy={100 - k * 8}
                  r={6 + k * 3}
                  fill={p.smoke}
                  opacity={0.32 - k * 0.08}
                  style={{ animationDelay: `${k * 2.3}s` }}
                />
              ))}
            </g>

            {/* Settlement hill */}
            <path d={ridgePoly(hill)} fill={p.near} />

            {/* Fields */}
            <path d="M900,266 L1095,258 L1130,238 L975,236 Z" fill={p.field} />
            {scene.rows.map((d, i) => (
              <path key={i} d={d} stroke={p.fieldRow} strokeWidth={1.2} />
            ))}

            {/* Wind turbines on the far side of the hill */}
            {[
              [1262, 208, 46],
              [1352, 204, 52],
              [1530, 212, 44],
            ].map(([tx, ty, th], i) => (
              <g key={i}>
                <line x1={tx} y1={ty} x2={tx} y2={ty - th} stroke={p.turbine} strokeWidth={2} />
                <g className="exo-turbine" style={{ transformOrigin: `${tx}px ${ty - th}px`, animationDuration: `${8 + i * 1.7}s` }}>
                  {[0, 120, 240].map((a) => (
                    <path
                      key={a}
                      d={`M${tx},${ty - th} l-1.6,-2 l1.6,-${th * 0.46} l1.6,${th * 0.46 - 2} Z`}
                      fill={p.turbine}
                      transform={`rotate(${a} ${tx} ${ty - th})`}
                    />
                  ))}
                </g>
                <circle cx={tx} cy={ty - th} r={2.2} fill={p.turbine} />
              </g>
            ))}

            {/* Greenhouse */}
            <ellipse cx={1500} cy={204} rx={60} ry={32} fill={`url(#${id}-gh)`} />
            <path d="M1474,214 A26,20 0 0 1 1526,214 Z" fill={p.greenhouse} opacity={mood === 'day' ? 0.85 : 0.55} />
            {[1484, 1494, 1500, 1506, 1516].map((gx) => (
              <line key={gx} x1={gx} y1={214} x2={1500 + (gx - 1500) * 0.4} y2={195} stroke={p.house[0]} strokeWidth={0.6} opacity={0.6} />
            ))}

            {/* Houses */}
            {scene.houses.map((h, i) => (
              <g key={i}>
                <rect x={h.x} y={f1(h.y)} width={h.w} height={h.h + 6} fill={p.house[h.c]} />
                <path d={`M${h.x - 3},${f1(h.y)} L${h.x + h.w / 2},${f1(h.y - 11)} L${h.x + h.w + 3},${f1(h.y)} Z`} fill={p.roof} />
                {h.solar && (
                  <path
                    d={`M${f1(h.x + h.w / 2 + 2)},${f1(h.y - 9)} L${f1(h.x + h.w - 1)},${f1(h.y - 1.5)} L${f1(h.x + h.w - 7)},${f1(h.y - 1.5)} L${f1(h.x + h.w / 2 - 3)},${f1(h.y - 7)} Z`}
                    fill={p.solar}
                  />
                )}
                {h.windows.map((wn, j) => (
                  <rect key={j} x={wn.x} y={f1(wn.y)} width={6} height={6} fill={wn.lit && mood !== 'day' ? p.lit : p.cityWindow} />
                ))}
                <rect x={h.x + h.w / 2 - 3} y={f1(h.y + h.h - 4)} width={6} height={10} fill={p.roof} />
              </g>
            ))}

            {/* Ground in front of the city, and the river */}
            <path d="M0,300 L0,254 L600,254 C640,256 680,262 700,262 L700,300 Z" fill={p.ground} />
            <path
              d="M846,196 C836,206 812,214 800,226 C786,240 772,248 768,258 C762,270 742,278 734,288 C730,294 726,300 726,300 L774,300 C776,292 788,282 792,272 C798,260 812,248 822,236 C834,222 852,210 858,200 C860,196 852,194 846,196 Z"
              fill={p.river}
            />
            <path d="M826,214 C812,224 800,234 790,246" stroke={p.riverShine} strokeWidth={1.2} fill="none" opacity={0.7} />
            <path d="M760,280 C754,288 750,294 748,300" stroke={p.riverShine} strokeWidth={1} fill="none" opacity={0.5} />

            {/* The road */}
            <path d={roadD} stroke={p.pathEdge} strokeWidth={9} fill="none" strokeLinecap="round" />
            <path d={roadD} stroke={p.path} strokeWidth={6} fill="none" strokeLinecap="round" />

            {/* Bridge over the river */}
            <path d="M730,278 Q762,262 796,276" stroke={p.house[0]} strokeWidth={2} fill="none" opacity={0.85} />
            {[740, 752, 764, 776, 788].map((bx) => (
              <line key={bx} x1={bx} y1={275} x2={bx} y2={270} stroke={p.house[0]} strokeWidth={1} opacity={0.7} />
            ))}

            {/* Lanterns along the road */}
            {scene.lanterns.map(([lx, ly], i) => (
              <g key={i} className="exo-lantern" style={{ animationDelay: `${(i % 5) * 0.6}s` }}>
                <circle cx={f1(lx)} cy={f1(ly - 12)} r={14} fill={`url(#${id}-glow)`} />
                <line x1={f1(lx)} y1={f1(ly - 4)} x2={f1(lx)} y2={f1(ly - 11)} stroke={p.pathEdge} strokeWidth={1} />
                <circle cx={f1(lx)} cy={f1(ly - 12)} r={1.8} fill={mood === 'day' ? p.pathEdge : accent} />
              </g>
            ))}

            {/* Walkers on the road, heading for the settlement */}
            {[
              [884, 0],
              [903, 0.3],
              [950, 0.6],
            ].map(([wx, delay], i) => {
              const seg = ROAD[2]
              const t = (wx - seg[0][0]) / (seg[3][0] - seg[0][0])
              const [, wy] = bez(seg, t)
              return (
                <g key={i} className="exo-walker" style={{ animationDelay: `${delay}s` }}>
                  <circle cx={wx} cy={f1(wy - 13)} r={2} fill={p.walker} />
                  <path d={`M${wx - 2},${f1(wy - 10.5)} h4 l1,7 h-6 Z`} fill={p.walker} />
                  <line x1={wx - 1} y1={f1(wy - 3.5)} x2={wx - 2} y2={f1(wy - 0.5)} stroke={p.walker} strokeWidth={1.2} />
                  <line x1={wx + 1} y1={f1(wy - 3.5)} x2={wx + 2.5} y2={f1(wy - 0.5)} stroke={p.walker} strokeWidth={1.2} />
                  {i === 2 && (
                    <>
                      <circle cx={wx + 5} cy={f1(wy - 6)} r={8} fill={`url(#${id}-glow)`} />
                      <circle cx={wx + 5} cy={f1(wy - 6)} r={1.4} fill={mood === 'day' ? p.pathEdge : accent} />
                    </>
                  )}
                </g>
              )
            })}

            {/* Foreground trees */}
            {scene.fgTrees.map((t, i) =>
              t.kind === 'pine' ? (
                <path
                  key={i}
                  d={`M${t.x},${f1(t.y - 30 * t.s)} L${f1(t.x + 8 * t.s)},${f1(t.y - 4)} L${f1(t.x - 8 * t.s)},${f1(t.y - 4)} Z M${t.x - 1},${f1(t.y - 4)} h2 v5 h-2 Z`}
                  fill={p.treeDark}
                />
              ) : (
                <g key={i} fill={p.treeDark}>
                  <circle cx={t.x} cy={f1(t.y - 16 * t.s)} r={f1(9 * t.s)} />
                  <circle cx={f1(t.x - 6 * t.s)} cy={f1(t.y - 11 * t.s)} r={f1(6 * t.s)} />
                  <circle cx={f1(t.x + 6 * t.s)} cy={f1(t.y - 11 * t.s)} r={f1(6.5 * t.s)} />
                  <rect x={t.x - 1} y={f1(t.y - 6)} width={2} height={7} />
                </g>
              ),
            )}
          </>
        )}

        {/* Fade into the page below */}
        <rect x={0} y={262} width={W} height={38} fill={`url(#${id}-fade)`} />
      </svg>
    </div>
  )
}
