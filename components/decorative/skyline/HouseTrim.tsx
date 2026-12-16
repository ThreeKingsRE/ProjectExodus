import React from 'react'
void React

/**
 * Small facade pieces shared by the suburban houses and the farm buildings:
 * lap siding, corner boards, window casings, roof shingle courses, a door with
 * panels and a porch light, and a tidy planting bed. Each one is a few plain
 * shapes, so the pre-rendered skyline stays light, and all are crisp (full
 * opacity on solid parts) so the houses read sharper at small sizes.
 */

const TRIM = '#f4f1ea'
const LINE = '#3d352c'
const LIT = '#ffd36b'

/** Horizontal lap siding lines across a wall. */
export function Siding({ x, y, w, h, step = 1.8, opacity = 0.13 }: { x: number; y: number; w: number; h: number; step?: number; opacity?: number }) {
  const lines: string[] = []
  for (let yy = y + step; yy < y + h - 0.5; yy += step) lines.push(`M ${x},${yy.toFixed(2)} H ${x + w}`)
  return <path d={lines.join(' ')} stroke={LINE} strokeWidth="0.25" opacity={opacity} fill="none" />
}

/** Vertical board-and-batten lines (barns, sheds). */
export function Battens({ x, y, w, h, step = 2.2, opacity = 0.22, color = LINE }: { x: number; y: number; w: number; h: number; step?: number; opacity?: number; color?: string }) {
  const lines: string[] = []
  for (let xx = x + step; xx < x + w - 0.5; xx += step) lines.push(`M ${xx.toFixed(2)},${y} V ${y + h}`)
  return <path d={lines.join(' ')} stroke={color} strokeWidth="0.3" opacity={opacity} fill="none" />
}

/** White corner boards on both wall edges and a frieze board under the eave. */
export function CornerBoards({ x, y, w, h, color = TRIM }: { x: number; y: number; w: number; h: number; color?: string }) {
  return (
    <g>
      <rect x={x} y={y} width="1" height={h} fill={color} />
      <rect x={x + w - 1} y={y} width="1" height={h} fill={color} />
      <rect x={x} y={y} width={w} height="0.9" fill={color} />
    </g>
  )
}

/**
 * Window casing: frame, header with a small cap, and a sill. Drawn over an existing window.
 * Shutters (shutterW wide) sit flush against the outside of the casing, never under it.
 */
export function WindowTrim({ x, y, w, h, color = TRIM, shutters, shutterW = 1.6 }: { x: number; y: number; w: number; h: number; color?: string; shutters?: string; shutterW?: number }) {
  const ext = 1
  const sillExt = 1.2
  return (
    <g>
      {shutters && (
        <>
          <rect x={x - 0.7 - shutterW} y={y} width={shutterW} height={h} fill={shutters} />
          <rect x={x + w + 0.7} y={y} width={shutterW} height={h} fill={shutters} />
        </>
      )}
      <rect x={x - 0.35} y={y - 0.35} width={w + 0.7} height={h + 0.7} fill="none" stroke={color} strokeWidth="0.7" />
      <rect x={x - ext} y={y - 1.5} width={w + ext * 2} height="1" fill={color} />
      <rect x={x - sillExt} y={y + h + 0.2} width={w + sillExt * 2} height="0.9" fill={color} />
      <rect x={x - sillExt} y={y + h + 1.1} width={w + sillExt * 2} height="0.3" fill={LINE} opacity="0.25" />
    </g>
  )
}

/** Shingle courses inside a roof outline (pass the same path the roof is drawn with). */
export function Shingles({ id, d, top, bottom, left, right, step = 1.6, opacity = 0.18 }: { id: string; d: string; top: number; bottom: number; left: number; right: number; step?: number; opacity?: number }) {
  const lines: string[] = []
  for (let yy = top + step; yy < bottom; yy += step) lines.push(`M ${left},${yy.toFixed(2)} H ${right}`)
  return (
    <g>
      <clipPath id={id}>
        <path d={d} />
      </clipPath>
      <path d={lines.join(' ')} stroke="#1f1a16" strokeWidth="0.3" opacity={opacity} fill="none" clipPath={`url(#${id})`} />
    </g>
  )
}

/** White fascia along a roof's lower edges (two sloped eaves meeting at the apex). */
export function Fascia({ x1, y1, ax, ay, x2, y2, color = TRIM }: { x1: number; y1: number; ax: number; ay: number; x2: number; y2: number; color?: string }) {
  return <path d={`M ${x1},${y1} L ${ax},${ay} L ${x2},${y2}`} stroke={color} strokeWidth="0.8" fill="none" strokeLinejoin="round" />
}

/** Door panels, a transom, a porch light beside the door and a small house number. */
export function DoorDetail({ x, y, w, h, isNightTime, lightSide = 'right', number = true }: { x: number; y: number; w: number; h: number; isNightTime: boolean; lightSide?: 'left' | 'right'; number?: boolean }) {
  const px = lightSide === 'right' ? x + w + 1.4 : x - 2.4
  return (
    <g>
      <rect x={x - 0.6} y={y - 0.6} width={w + 1.2} height={h + 0.6} fill="none" stroke={TRIM} strokeWidth="0.9" />
      <rect x={x + w * 0.18} y={y + h * 0.12} width={w * 0.64} height={h * 0.3} fill="none" stroke="#000" strokeWidth="0.3" opacity="0.28" />
      <rect x={x + w * 0.18} y={y + h * 0.52} width={w * 0.64} height={h * 0.34} fill="none" stroke="#000" strokeWidth="0.3" opacity="0.28" />
      <rect x={px} y={y + 1.5} width="1" height="1.6" rx="0.3" fill={isNightTime ? LIT : '#3a3530'} />
      {isNightTime && <circle cx={px + 0.5} cy={y + 2.3} r="2.6" fill={LIT} opacity="0.22" />}
      {number && <rect x={lightSide === 'right' ? x - 2.9 : x + w + 1.2} y={y + 2} width="1.7" height="1.1" fill={TRIM} stroke={LINE} strokeWidth="0.15" />}
    </g>
  )
}

/** A neat foundation planting bed: mulch edge, clipped shrubs and a few flowers. */
export function PlantingBed({ x, w, y, seed = 0, flowers = true }: { x: number; w: number; y: number; seed?: number; flowers?: boolean }) {
  const shrubs: React.ReactElement[] = []
  const n = Math.max(1, Math.floor(w / 4.2))
  const gap = w / n
  for (let k = 0; k < n; k++) {
    const cx = x + gap * (k + 0.5)
    const r = 1.5 + ((k * 7 + seed) % 3) * 0.25
    shrubs.push(<circle key={`s${k}`} cx={cx} cy={y - r * 0.55} r={r} fill={k % 2 === 0 ? '#4d7b48' : '#5a8a50'} />)
    shrubs.push(<circle key={`h${k}`} cx={cx - r * 0.3} cy={y - r * 0.85} r={r * 0.45} fill="#6c9c5f" />)
    if (flowers && k % 2 === 1) {
      const c = ['#f2c6d0', '#f4dd8a', '#ffffff'][(k + seed) % 3]
      shrubs.push(<circle key={`f${k}`} cx={cx + r * 0.4} cy={y - r * 0.9} r="0.45" fill={c} />)
      shrubs.push(<circle key={`g${k}`} cx={cx - r * 0.5} cy={y - r * 0.4} r="0.4" fill={c} />)
    }
  }
  return (
    <g>
      <rect x={x} y={y - 0.8} width={w} height="1.6" rx="0.6" fill="#6b4f3a" />
      {shrubs}
    </g>
  )
}

/**
 * Shingle courses on a gable roof, each line running parallel to the eave and
 * stopping just inside the two rake edges, so nothing pokes past the roof.
 */
export function RoofCourses({ eaveL, eaveR, eaveY, ax, ay, n = 4, color = '#1f1a16', opacity = 0.35, inset = 0.9 }: { eaveL: number; eaveR: number; eaveY: number; ax: number; ay: number; n?: number; color?: string; opacity?: number; inset?: number }) {
  const lines: string[] = []
  for (let k = 1; k <= n; k++) {
    const t = k / (n + 1)
    const y = eaveY - t * (eaveY - ay)
    const l = eaveL + t * (ax - eaveL) + inset
    const r = eaveR - t * (eaveR - ax) - inset
    if (r - l > 1.5) lines.push(`M ${l.toFixed(2)},${y.toFixed(2)} H ${r.toFixed(2)}`)
  }
  return <path d={lines.join(' ')} stroke={color} strokeWidth="0.3" opacity={opacity} fill="none" />
}

type Box = [number, number, number, number]

/**
 * Classic red-barn trim: white corner boards and fascia, a white-framed door with
 * an X brace, white window frames, a hayloft door in the gable and a gooseneck
 * lamp over the door (lit at night).
 */
export function BarnTrim({ body, apex, eaveL, eaveR, door, windows, isNightTime }: { body: Box; apex: [number, number]; eaveL: number; eaveR: number; door: Box; windows: Box[]; isNightTime: boolean }) {
  const [bx, by, bw, bh] = body
  const [dx, dy, dw, dh] = door
  const [ax, ay] = apex
  const loftH = Math.min(7, (by - ay) * 0.42)
  const loftW = loftH * 0.8
  const loftY = by - 1.2 - loftH
  return (
    <g>
      {/* boards stop at the door and window openings */}
      <clipPath id={`barn-boards-${bx}`}>
        <path clipRule="evenodd" d={`M ${bx},${by} h ${bw} v ${bh} h ${-bw} Z ${[door, ...windows].map(([x, y, w, h]) => `M ${x - 0.4},${y - 0.4} h ${w + 0.8} v ${h + 0.8} h ${-(w + 0.8)} Z`).join(' ')}`} />
      </clipPath>
      <g clipPath={`url(#barn-boards-${bx})`}>
        <Battens x={bx} y={by} w={bw} h={bh} step={1.6} opacity={0.18} color="#5a1f1f" />
      </g>
      <rect x={bx} y={by} width="1.4" height={bh} fill={TRIM} />
      <rect x={bx + bw - 1.4} y={by} width="1.4" height={bh} fill={TRIM} />
      <rect x={bx} y={by} width={bw} height="1" fill={TRIM} />
      <path d={`M ${eaveL},${by} L ${ax},${ay} L ${eaveR},${by}`} stroke={TRIM} strokeWidth="0.9" fill="none" strokeLinejoin="round" />
      {/* hayloft door */}
      <rect x={ax - loftW / 2} y={loftY} width={loftW} height={loftH} fill="#8f2c2c" stroke={TRIM} strokeWidth="0.6" />
      <path d={`M ${ax - loftW / 2},${loftY} L ${ax + loftW / 2},${loftY + loftH} M ${ax + loftW / 2},${loftY} L ${ax - loftW / 2},${loftY + loftH}`} stroke={TRIM} strokeWidth="0.45" />
      {/* main door frame and X brace */}
      <rect x={dx} y={dy} width={dw} height={dh} fill="none" stroke={TRIM} strokeWidth="0.9" />
      <path d={`M ${dx},${dy} L ${dx + dw},${dy + dh} M ${dx + dw},${dy} L ${dx},${dy + dh}`} stroke={TRIM} strokeWidth="0.6" opacity="0.9" />
      {windows.map(([wx, wy, ww, wh], k) => (
        <rect key={k} x={wx} y={wy} width={ww} height={wh} fill="none" stroke={TRIM} strokeWidth="0.7" />
      ))}
      {/* barn lamp over the door: wall bracket and a wide shade */}
      <rect x={dx + dw / 2 - 0.15} y={dy - 4.6} width="0.3" height="1.6" fill="#2f2f2f" />
      <path d={`M ${dx + dw / 2 - 1.4},${dy - 2.1} L ${dx + dw / 2 + 1.4},${dy - 2.1} L ${dx + dw / 2 + 0.6},${dy - 3.1} L ${dx + dw / 2 - 0.6},${dy - 3.1} Z`} fill="#2f2f2f" />
      {isNightTime && <ellipse cx={dx + dw / 2} cy={dy + 0.5} rx={dw * 0.55} ry="2.6" fill={LIT} opacity="0.25" />}
    </g>
  )
}
