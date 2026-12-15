import React from 'react'
void React

/**
 * Depth for the suburbs (x 800–2000): a back street of houses with varied
 * roofs, mature street trees between them, a tree line on the far hill, and a
 * few neighbourhood landmarks (a church steeple, a water tower, a school with a
 * flagpole). Drawn behind the front row of houses. Sparse warm windows after
 * dark. Deterministic, so the pre-rendered files stay stable.
 */

const LIT = '#ffcc66'
const BASE = 202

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

const WALLS = ['#d6d1c5', '#c7d1d4', '#d3c4ae', '#c2cdbb', '#d9cdc0', '#bfc7cf']
const ROOFS = ['#6a7177', '#87584a', '#6b5a4b', '#56685c', '#5d6470', '#7a6a55']
const LEAVES = ['#5e8f5a', '#6c9a63', '#55845a', '#77a36b']

// Far hill (matches the existing farthest suburban hill) for the tree line.
const HILL: [number, number][] = [[800, 195], [870, 190], [950, 186], [1050, 178], [1150, 174], [1250, 168], [1350, 165], [1450, 162], [1550, 164], [1650, 162], [1750, 166], [1850, 172], [1950, 180], [2000, 188]]
function hillY(x: number) {
  for (let i = 0; i < HILL.length - 1; i++) {
    if (x >= HILL[i][0] && x <= HILL[i + 1][0]) {
      const t = (x - HILL[i][0]) / (HILL[i + 1][0] - HILL[i][0])
      return HILL[i][1] + t * (HILL[i + 1][1] - HILL[i][1])
    }
  }
  return 190
}

function Tree({ x, base, h, r }: { x: number; base: number; h: number; r: () => number }) {
  const c1 = LEAVES[Math.floor(r() * LEAVES.length)]
  const c2 = LEAVES[Math.floor(r() * LEAVES.length)]
  const w = h * 0.42
  return (
    <g>
      <rect x={x - 0.6} y={base - h * 0.45} width={1.2} height={h * 0.45} fill="#6b5844" />
      <circle cx={x - w * 0.35} cy={base - h * 0.55} r={w * 0.55} fill={c1} />
      <circle cx={x + w * 0.4} cy={base - h * 0.6} r={w * 0.5} fill={c2} />
      <circle cx={x} cy={base - h * 0.82} r={w * 0.6} fill={c1} />
      <circle cx={x - w * 0.15} cy={base - h * 0.88} r={w * 0.28} fill="#8ab57a" opacity="0.5" />
    </g>
  )
}

export function SuburbBackdrop({ isNightTime, iteration }: { isNightTime: boolean; iteration: number }) {
  const r = rng(41)
  void iteration

  // Tree line along the far hill.
  const farTrees: React.ReactElement[] = []
  for (let x = 830; x < 1990; x += 3.4) {
    if (Math.sin(x / 47) + 0.5 * Math.sin(x / 19) < -0.35) continue
    const y = hillY(x) + 1.5
    const s = 2.2 + r() * 2.6
    farTrees.push(<ellipse key={`ft-${x.toFixed(1)}`} cx={x.toFixed(1)} cy={(y - s * 0.6).toFixed(1)} rx={(s * 0.7).toFixed(1)} ry={s.toFixed(1)} fill={r() > 0.5 ? '#5d8762' : '#6a9469'} opacity="0.8" />)
  }

  // Back street of houses.
  const houses: React.ReactElement[] = []
  const trees: React.ReactElement[] = []
  let x = 812
  let n = 0
  while (x < 1985) {
    const skip = (x > 1222 && x < 1262) || (x > 1540 && x < 1575) || (x > 1855 && x < 1905)
    if (skip) { x += 8; continue }
    const w = 16 + Math.floor(r() * 10)
    const h = 16 + Math.floor(r() * 10)
    const wall = WALLS[n % WALLS.length]
    const roof = ROOFS[(n * 5 + 2) % ROOFS.length]
    const top = BASE - h
    const kind = n % 3
    const roofH = kind === 2 ? 3 : 6 + r() * 3
    houses.push(
      <g key={`bh-${n}`}>
        <rect x={x} y={top} width={w} height={h} fill={wall} />
        {kind === 2 ? (
          <rect x={x - 1} y={top - roofH} width={w + 2} height={roofH} fill={roof} />
        ) : kind === 1 ? (
          <path d={`M ${x - 1.5},${top} L ${x + w * 0.3},${top - roofH} L ${x + w * 0.7},${top - roofH} L ${x + w + 1.5},${top} Z`} fill={roof} />
        ) : (
          <path d={`M ${x - 1.5},${top} L ${x + w / 2},${top - roofH} L ${x + w + 1.5},${top} Z`} fill={roof} />
        )}
        {kind !== 2 && r() > 0.5 && <rect x={x + w * 0.72} y={top - roofH * 0.8} width={1.8} height={roofH * 0.6} fill="#8b6a5a" />}
        {/* Shaded side */}
        <rect x={x + w * 0.75} y={top} width={w * 0.25} height={h} fill="#3b4a55" opacity="0.1" />
        {[0, 1].map((row) => [0.22, 0.6].map((fx) => {
          const wy = top + 2.5 + row * 5.5
          if (wy + 3 > BASE - 1) return null
          const lit = isNightTime && r() > 0.62
          return <rect key={`${row}-${fx}`} x={x + w * fx} y={wy} width={2.6} height={2.8} fill={lit ? LIT : '#7d93a4'} />
        }))}
      </g>,
    )
    if (r() > 0.2) {
      trees.push(<Tree key={`st-${n}`} x={x + w + 3 + r() * 3} base={BASE + 4} h={26 + r() * 16} r={r} />)
    }
    x += w + 6 + Math.floor(r() * 8)
    n++
  }

  // Church with a steeple.
  const cx = 1236
  const church = (
    <g>
      <rect x={cx} y={BASE - 18} width={24} height={18} fill="#e3dfd6" />
      <path d={`M ${cx - 1.5},${BASE - 18} L ${cx + 12},${BASE - 27} L ${cx + 25.5},${BASE - 18} Z`} fill="#5d6470" />
      <rect x={cx + 18} y={BASE - 40} width={8} height={40} fill="#e8e4dc" />
      <rect x={cx + 19.5} y={BASE - 36} width={5} height={7} fill="#7d93a4" />
      <path d={`M ${cx + 17.5},${BASE - 40} L ${cx + 22},${BASE - 60} L ${cx + 26.5},${BASE - 40} Z`} fill="#5d6470" />
      <rect x={cx + 21.7} y={BASE - 65} width={0.6} height={6} fill="#8a8f96" />
      <rect x={cx + 20.2} y={BASE - 63} width={3.6} height={0.6} fill="#8a8f96" />
      {[0, 1, 2].map((k) => (
        <path key={k} d={`M ${cx + 3 + k * 6},${BASE - 6} L ${cx + 3 + k * 6},${BASE - 12} Q ${cx + 4.5 + k * 6},${BASE - 14} ${cx + 6 + k * 6},${BASE - 12} L ${cx + 6 + k * 6},${BASE - 6} Z`} fill={isNightTime ? LIT : '#8ea3b3'} opacity={isNightTime ? 0.85 : 1} />
      ))}
    </g>
  )

  // Water tower.
  const wx = 1557
  const tower = (
    <g>
      {[-7, -2.5, 2.5, 7].map((o) => (
        <rect key={o} x={wx + o - 0.5} y={BASE - 34} width={1} height={34} fill="#9aa5ac" />
      ))}
      <path d={`M ${wx - 7},${BASE - 22} L ${wx + 7},${BASE - 12} M ${wx + 7},${BASE - 22} L ${wx - 7},${BASE - 12}`} stroke="#9aa5ac" strokeWidth="0.5" />
      <rect x={wx - 10} y={BASE - 46} width={20} height={12} rx={4} fill="#c5d0d6" />
      <rect x={wx - 10} y={BASE - 41} width={20} height={1.4} fill="#7fa0b8" />
      <path d={`M ${wx - 10},${BASE - 44} Q ${wx},${BASE - 53} ${wx + 10},${BASE - 44} Z`} fill="#b3bfc6" />
      <rect x={wx + 6} y={BASE - 46} width={1.2} height={12} fill="#9fb0ba" />
    </g>
  )

  // School with a flagpole.
  const sx = 1860
  const school = (
    <g>
      <rect x={sx} y={BASE - 16} width={42} height={16} fill="#c99a82" />
      <rect x={sx - 1} y={BASE - 18} width={44} height={2.5} fill="#7a6a5a" />
      <rect x={sx + 16} y={BASE - 22} width={10} height={6} fill="#b98a72" />
      <circle cx={sx + 21} cy={BASE - 19} r={1.6} fill="#e8e4dc" />
      {[0, 1, 2, 3, 4, 5].map((k) => (
        <rect key={k} x={sx + 2.5 + k * 6.6} y={BASE - 12} width={4} height={4} fill={isNightTime && k % 3 === 1 ? LIT : '#8ea3b3'} />
      ))}
      <rect x={sx + 46} y={BASE - 34} width={0.6} height={34} fill="#9aa5ac" />
      <path d={`M ${sx + 46.6},${BASE - 34} L ${sx + 53},${BASE - 33} L ${sx + 46.6},${BASE - 30} Z`} fill="#3f6fa8" />
    </g>
  )

  return (
    <g>
      {farTrees}
      {church}
      {tower}
      {school}
      {houses}
      {trees}
    </g>
  )
}
