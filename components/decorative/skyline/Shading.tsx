import React from 'react'
void React

/**
 * Shared light and shade for the skyline. The sun sits to the upper left, so
 * walls darken toward their right edge, eaves throw a thin shadow onto the wall
 * below them, round silos catch light on the left, and every building and tree
 * casts a soft shadow onto the grass, falling to the right.
 */

const SHADOW = '#22382a'

export function ShadeDefs({ iteration }: { iteration: number }) {
  const id = (n: string) => `shade-${n}-${iteration}`
  return (
    <defs>
      <linearGradient id={id('side')} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={SHADOW} stopOpacity="0" />
        <stop offset="0.5" stopColor={SHADOW} stopOpacity="0" />
        <stop offset="1" stopColor={SHADOW} stopOpacity="0.32" />
      </linearGradient>
      <linearGradient id={id('eave')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={SHADOW} stopOpacity="0.38" />
        <stop offset="1" stopColor={SHADOW} stopOpacity="0" />
      </linearGradient>
      <linearGradient id={id('cyl')} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#ffffff" stopOpacity="0.2" />
        <stop offset="0.3" stopColor="#ffffff" stopOpacity="0" />
        <stop offset="0.6" stopColor={SHADOW} stopOpacity="0" />
        <stop offset="1" stopColor={SHADOW} stopOpacity="0.32" />
      </linearGradient>
      <radialGradient id={id('cast')} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor={SHADOW} stopOpacity="0.42" />
        <stop offset="0.7" stopColor={SHADOW} stopOpacity="0.22" />
        <stop offset="1" stopColor={SHADOW} stopOpacity="0" />
      </radialGradient>
    </defs>
  )
}

const url = (n: string, iteration: number) => `url(#shade-${n}-${iteration})`

/** Wall shading: darker toward the right edge, with a soft eave shadow along the top. */
export function FormShade({ x, y, w, h, iteration, eave = true }: { x: number; y: number; w: number; h: number; iteration: number; eave?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={url('side', iteration)} />
      {eave && <rect x={x} y={y} width={w} height={Math.min(2.6, h * 0.2)} fill={url('eave', iteration)} />}
    </g>
  )
}

/** Round shading for a silo or a water tank. */
export function CylShade({ x, y, w, h, iteration }: { x: number; y: number; w: number; h: number; iteration: number }) {
  return <rect x={x} y={y} width={w} height={h} fill={url('cyl', iteration)} />
}

/** Soft shadow on the ground, falling to the right of whatever stands at x..x+w. */
export function CastShadow({ x, w, base, iteration, depth = 2.2, reach = 0.25 }: { x: number; w: number; base: number; iteration: number; depth?: number; reach?: number }) {
  const rx = w * (0.5 + reach) + 2
  return <ellipse cx={x + w / 2 + w * reach} cy={base + depth * 0.35} rx={rx} ry={depth} fill={url('cast', iteration)} />
}
