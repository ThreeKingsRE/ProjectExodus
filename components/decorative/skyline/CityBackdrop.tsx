import React from 'react'
void React

/**
 * Two rows of distant towers behind the green city (x 2000–3800), so the city
 * reads as a real skyline with depth instead of one flat row of buildings.
 * Far row: pale, tall, a few landmark towers (vertical forest, solar crown,
 * twin towers with a sky bridge, a spire) and a tower crane. Mid row: a little
 * nearer and darker, mostly seen between and above the street buildings.
 * Hazy toward the ground, sparse warm windows after dark, red lights on the
 * tallest roofs. Deterministic, so the pre-rendered files stay stable.
 */

const GROUND = 209
const X0 = 2030
const X1 = 3790

// Lit window colour: warm enough that the night shading in build-skyline keeps it lit.
const LIT = '#ffcc66'
// Aviation lights: build-skyline keeps this exact colour unshaded.
const BEACON = '#ff3a2f'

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

// Downtown envelope: tallest in the middle, stepping down toward the suburbs
// and the farms so the backdrop never ends in a hard wall.
function envelope(x: number) {
  const u = (x - X0) / (X1 - X0)
  const edge = Math.min(1, u / 0.12, (1 - u) / 0.12)
  const s = Math.max(0, edge)
  const core = 0.72 + 0.28 * Math.exp(-(((u - 0.5) / 0.28) ** 2))
  return s * s * (3 - 2 * s) * core
}

type Tower = { x: number; w: number; h: number; top: number; tone: string }

function makeRow(seed: number, minW: number, maxW: number, minH: number, maxH: number, gapMin: number, gapMax: number, tones: string[]): Tower[] {
  const r = rng(seed)
  const out: Tower[] = []
  let x = X0 + r() * 10
  while (x < X1) {
    const w = minW + r() * (maxW - minW)
    const env = envelope(x + w / 2)
    const h = (minH + r() * (maxH - minH)) * env
    if (h > 14) out.push({ x, w, h, top: Math.floor(r() * 5), tone: tones[Math.floor(r() * tones.length)] })
    x += w + gapMin + r() * (gapMax - gapMin)
  }
  return out
}

// Lit-window tile: a sparse, irregular set of lit cells.
function litCells(seed: number, cols: number, rows: number, cw: number, ch: number, ww: number, wh: number, share: number) {
  const r = rng(seed)
  const cells: React.ReactElement[] = []
  for (let row = 0; row < rows; row++)
    for (let col = 0; col < cols; col++)
      if (r() < share)
        cells.push(<rect key={`${row}-${col}`} x={col * cw + (cw - ww) / 2} y={row * ch + 1} width={ww} height={wh} fill={LIT} />)
  return cells
}

function Roof({ t, accent }: { t: Tower; accent: string }) {
  const y = GROUND - t.h
  const cx = t.x + t.w / 2
  switch (t.top) {
    case 1: // stepped setback
      return <rect x={t.x + t.w * 0.18} y={y - 7} width={t.w * 0.64} height={7.5} fill={t.tone} />
    case 2: // slanted roof
      return <path d={`M ${t.x},${y + 0.5} L ${t.x + t.w},${y + 0.5} L ${t.x + t.w},${y - 9} Z`} fill={t.tone} />
    case 3: // mast
      return (
        <g>
          <rect x={cx - 3} y={y - 4} width={6} height={4.5} fill={accent} />
          <rect x={cx - 0.4} y={y - 16} width={0.8} height={12} fill={accent} />
        </g>
      )
    case 4: // rooftop garden
      return (
        <g>
          <rect x={t.x} y={y - 1.5} width={t.w} height={2} fill="#6f9a6a" />
          {Array.from({ length: Math.max(1, Math.floor(t.w / 6)) }).map((_, k) => (
            <circle key={k} cx={t.x + 3 + k * 6} cy={y - 2} r={1.8} fill="#7fa878" />
          ))}
        </g>
      )
    default:
      return <rect x={t.x - 0.5} y={y - 1} width={t.w + 1} height={1.5} fill={accent} />
  }
}

export function CityBackdrop({ isNightTime, iteration = 0 }: { isNightTime: boolean; iteration?: number }) {
  const id = (n: string) => `cb-${n}-${iteration}`
  const far = makeRow(11, 20, 42, 95, 150, 3, 16, ['#cdd8e0', '#c6d2db', '#d3dce3', '#c2cfd9'])
  const mid = makeRow(23, 26, 52, 70, 118, 2, 12, ['#b6c5d0', '#bccad3', '#aebfcb', '#c1ccd3'])

  // Landmarks in the far row (drawn on top of the generated towers there).
  const forest = { x: 2585, w: 30, h: 172 }
  const solar = { x: 3205, w: 36, h: 160 }
  const twinA = { x: 2930, w: 22, h: 150 }
  const twinB = { x: 2962, w: 22, h: 138 }
  const spire = { x: 3418, w: 26, h: 156 }

  return (
    <g>
      <defs>
        <pattern id={id('farWin')} width="5" height="6" patternUnits="userSpaceOnUse">
          <rect x="1.2" y="1" width="2.6" height="3.2" fill="#b3c1cc" />
        </pattern>
        <pattern id={id('midWin')} width="6" height="7" patternUnits="userSpaceOnUse">
          <rect x="1.3" y="1.2" width="3.4" height="3.8" fill="#97a9b6" />
        </pattern>
        <pattern id={id('farLit')} width="45" height="48" patternUnits="userSpaceOnUse">
          {litCells(5, 9, 8, 5, 6, 2.6, 3.2, 0.2)}
        </pattern>
        <pattern id={id('midLit')} width="54" height="56" patternUnits="userSpaceOnUse">
          {litCells(9, 9, 8, 6, 7, 3.4, 3.8, 0.26)}
        </pattern>
        <pattern id={id('solarGlass')} width="6" height="5" patternUnits="userSpaceOnUse">
          <rect width="6" height="5" fill="#7f9db6" />
          <rect x="0" y="0" width="6" height="0.6" fill="#a9c1d4" />
          <rect x="0" y="0" width="0.6" height="5" fill="#a9c1d4" />
        </pattern>
        <linearGradient id={id('haze')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e6edf2" stopOpacity="0" />
          <stop offset="70%" stopColor="#e6edf2" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#e6edf2" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id={id('hazeX')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="8%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="92%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <mask id={id('hazeMask')} maskUnits="userSpaceOnUse" x={X0 - 30} y={GROUND - 120} width={X1 - X0 + 60} height={120}>
          <rect x={X0 - 30} y={GROUND - 120} width={X1 - X0 + 60} height={120} fill={`url(#${id('hazeX')})`} />
        </mask>
      </defs>

      {/* ---- Far row ---- */}
      <g>
        {far.map((t, i) => (
          <g key={`far-${i}`}>
            <Roof t={t} accent="#b9c6d0" />
            <rect x={t.x} y={GROUND - t.h} width={t.w} height={t.h} fill={t.tone} />
            <rect x={t.x + 2} y={GROUND - t.h + 4} width={t.w - 4} height={t.h - 4} fill={`url(#${id('farWin')})`} />
            {isNightTime && <rect x={t.x + 2} y={GROUND - t.h + 4} width={t.w - 4} height={t.h - 4} fill={`url(#${id('farLit')})`} />}
            {/* shaded side */}
            <rect x={t.x + t.w * 0.7} y={GROUND - t.h} width={t.w * 0.3} height={t.h} fill="#8796a3" opacity="0.18" />
          </g>
        ))}

        {/* Vertical forest tower: planted terraces on every few floors */}
        <g>
          <rect x={forest.x} y={GROUND - forest.h} width={forest.w} height={forest.h} fill="#d0d9df" />
          <rect x={forest.x + 2} y={GROUND - forest.h + 4} width={forest.w - 4} height={forest.h - 4} fill={`url(#${id('farWin')})`} />
          {isNightTime && <rect x={forest.x + 2} y={GROUND - forest.h + 4} width={forest.w - 4} height={forest.h - 4} fill={`url(#${id('farLit')})`} />}
          {Array.from({ length: Math.floor(forest.h / 9) }).map((_, k) => {
            const y = GROUND - forest.h + 6 + k * 9
            const r = rng(100 + k)
            return (
              <g key={`vf-${k}`}>
                <rect x={forest.x - 1.5} y={y} width={forest.w + 3} height={1.2} fill="#a9b6bf" />
                {Array.from({ length: 7 }).map((__, j) => (
                  <circle key={j} cx={forest.x - 1 + j * (forest.w + 2) / 6} cy={y - 0.6} r={1.2 + r() * 1.3} fill={r() > 0.5 ? '#7ea57a' : '#8fb487'} />
                ))}
              </g>
            )
          })}
          <rect x={forest.x + forest.w * 0.7} y={GROUND - forest.h} width={forest.w * 0.3} height={forest.h} fill="#8796a3" opacity="0.15" />
        </g>

        {/* Twin towers joined by a planted sky bridge */}
        {[twinA, twinB].map((t, k) => (
          <g key={`twin-${k}`}>
            <rect x={t.x} y={GROUND - t.h} width={t.w} height={t.h} fill="#c9d4dc" />
            <rect x={t.x + 2} y={GROUND - t.h + 4} width={t.w - 4} height={t.h - 4} fill={`url(#${id('farWin')})`} />
            {isNightTime && <rect x={t.x + 2} y={GROUND - t.h + 4} width={t.w - 4} height={t.h - 4} fill={`url(#${id('farLit')})`} />}
            <rect x={t.x + t.w * 0.7} y={GROUND - t.h} width={t.w * 0.3} height={t.h} fill="#8796a3" opacity="0.16" />
            <rect x={t.x + 2} y={GROUND - t.h - 3} width={t.w - 4} height={3.5} fill="#bcc8d1" />
          </g>
        ))}
        <rect x={twinA.x + twinA.w} y={GROUND - 112} width={twinB.x - twinA.x - twinA.w} height={6} fill="#b4c3ce" />
        {Array.from({ length: 4 }).map((_, k) => (
          <circle key={`bridge-${k}`} cx={twinA.x + twinA.w + 2 + k * 3} cy={GROUND - 112.5} r={1.4} fill="#7ea57a" />
        ))}

        {/* Solar crown tower: glass facade, slanted roof lined with panels */}
        <g>
          <path d={`M ${solar.x},${GROUND - solar.h + 10} L ${solar.x + solar.w},${GROUND - solar.h - 6} L ${solar.x + solar.w},${GROUND} L ${solar.x},${GROUND} Z`} fill={`url(#${id('solarGlass')})`} />
          {isNightTime && (
            <path d={`M ${solar.x},${GROUND - solar.h + 10} L ${solar.x + solar.w},${GROUND - solar.h - 6} L ${solar.x + solar.w},${GROUND} L ${solar.x},${GROUND} Z`} fill={`url(#${id('farLit')})`} />
          )}
          <path d={`M ${solar.x - 1},${GROUND - solar.h + 10} L ${solar.x + solar.w + 1},${GROUND - solar.h - 6.5} L ${solar.x + solar.w + 1},${GROUND - solar.h - 4} L ${solar.x - 1},${GROUND - solar.h + 12.5} Z`} fill="#3f5f86" />
          <rect x={solar.x + solar.w * 0.7} y={GROUND - solar.h} width={solar.w * 0.3} height={solar.h} fill="#5f7286" opacity="0.15" />
          {/* vertical fins */}
          {Array.from({ length: 5 }).map((_, k) => (
            <rect key={`fin-${k}`} x={solar.x + 3 + k * 7.5} y={GROUND - solar.h + 12 - k * 3.2} width={0.8} height={solar.h - 12 + k * 3.2} fill="#9fb4c6" opacity="0.8" />
          ))}
        </g>

        {/* Spire tower */}
        <g>
          <rect x={spire.x} y={GROUND - spire.h} width={spire.w} height={spire.h} fill="#c8d3db" />
          <rect x={spire.x + 2} y={GROUND - spire.h + 4} width={spire.w - 4} height={spire.h - 4} fill={`url(#${id('farWin')})`} />
          {isNightTime && <rect x={spire.x + 2} y={GROUND - spire.h + 4} width={spire.w - 4} height={spire.h - 4} fill={`url(#${id('farLit')})`} />}
          <rect x={spire.x + 4} y={GROUND - spire.h - 8} width={spire.w - 8} height={8.5} fill="#c0ccd5" />
          <rect x={spire.x + 8} y={GROUND - spire.h - 15} width={spire.w - 16} height={7.5} fill="#b8c5cf" />
          <path d={`M ${spire.x + spire.w / 2 - 1.2},${GROUND - spire.h - 15} L ${spire.x + spire.w / 2},${GROUND - spire.h - 40} L ${spire.x + spire.w / 2 + 1.2},${GROUND - spire.h - 15} Z`} fill="#aebcc7" />
          <rect x={spire.x + spire.w * 0.7} y={GROUND - spire.h} width={spire.w * 0.3} height={spire.h} fill="#8796a3" opacity="0.16" />
        </g>

        {/* Tower crane over a timber build */}
        <g stroke="#a7b4be" strokeWidth="0.7" fill="none">
          <path d={`M 2790,${GROUND} L 2790,${GROUND - 150} M 2794,${GROUND} L 2794,${GROUND - 150}`} />
          {Array.from({ length: 18 }).map((_, k) => (
            <path key={`crane-${k}`} d={`M 2790,${GROUND - k * 8.3} L 2794,${GROUND - (k + 1) * 8.3}`} />
          ))}
          <path d={`M 2760,${GROUND - 150} L 2842,${GROUND - 150} M 2770,${GROUND - 154} L 2842,${GROUND - 150} M 2792,${GROUND - 162} L 2760,${GROUND - 150} M 2792,${GROUND - 162} L 2842,${GROUND - 150} M 2792,${GROUND - 150} L 2792,${GROUND - 162}`} />
          <path d={`M 2826,${GROUND - 150} L 2826,${GROUND - 128}`} strokeWidth="0.4" />
        </g>
        <rect x="2762" y={GROUND - 153} width="7" height="4" fill="#a7b4be" />
        <rect x="2823.5" y={GROUND - 128} width="5" height="3" fill="#b89a6e" />

        {/* Aviation lights on the tallest roofs */}
        {isNightTime && (
          <g>
            <circle cx={spire.x + spire.w / 2} cy={GROUND - spire.h - 40} r="1.3" fill={BEACON} />
            <circle cx={forest.x + forest.w / 2} cy={GROUND - forest.h - 2} r="1.1" fill={BEACON} />
            <circle cx={solar.x + solar.w} cy={GROUND - solar.h - 7} r="1.1" fill={BEACON} />
            <circle cx="2792" cy={GROUND - 163} r="1" fill={BEACON} />
          </g>
        )}
      </g>

      {/* Haze between the rows */}
      <rect x={X0 - 30} y={GROUND - 120} width={X1 - X0 + 60} height={120} fill={`url(#${id('haze')})`} mask={`url(#${id('hazeMask')})`} />

      {/* ---- Mid row ---- */}
      <g>
        {mid.map((t, i) => (
          <g key={`mid-${i}`}>
            <Roof t={t} accent="#a3b3bf" />
            <rect x={t.x} y={GROUND - t.h} width={t.w} height={t.h} fill={t.tone} />
            <rect x={t.x + 2.5} y={GROUND - t.h + 4} width={t.w - 5} height={t.h - 4} fill={`url(#${id('midWin')})`} />
            {isNightTime && <rect x={t.x + 2.5} y={GROUND - t.h + 4} width={t.w - 5} height={t.h - 4} fill={`url(#${id('midLit')})`} />}
            <rect x={t.x + t.w * 0.7} y={GROUND - t.h} width={t.w * 0.3} height={t.h} fill="#6f8191" opacity="0.2" />
          </g>
        ))}
      </g>
    </g>
  )
}
