'use client'

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  formatYear,
  ALL_ARCS,
  ERA_TIERS,
  getEraTier,
  getArcsForYear,
  getPointsForYear,
  getCurrentPeriodForYear,
} from '@/data/architecture/globeConnections'
import { ARCHITECTURAL_PERIODS, type PeriodDefinition } from '@/data/architecture/periods'

interface GlobeTimelineProps {
  currentYear: number
  onChange: (year: number) => void
  selectedPeriod?: PeriodDefinition | null
  onPeriodSelect?: (period: PeriodDefinition | null) => void
  /** Short screens (phone turned sideways): one row of facts and no era labels */
  compact?: boolean
}

// =============================================================================
// Scale. Every era (Earth, Wood, Stone, Bronze, Copper, Gold, Steel) gets an equal share of the
// track, so the last 2,000 years (where most periods are) are as easy to scrub as the first 10,000.
// The slider itself runs 0..1000; years are worked out from the position.
// =============================================================================

const MIN_YEAR = ALL_ARCS.length > 0 ? Math.max(ERA_TIERS[0].minYear, ALL_ARCS[0].startYear) : ERA_TIERS[0].minYear
const MAX_YEAR = 2025
const STEPS = 1000

const TIERS = ERA_TIERS.map((t, i) => ({
  ...t,
  lo: i === 0 ? MIN_YEAR : t.minYear,
  hi: i === ERA_TIERS.length - 1 ? MAX_YEAR : t.maxYear,
  label: t.material.split('/')[0],
}))
const N = TIERS.length

function yearToPos(year: number): number {
  const y = Math.min(MAX_YEAR, Math.max(MIN_YEAR, year))
  for (let i = 0; i < N; i++) {
    const t = TIERS[i]
    if (y <= t.hi || i === N - 1) {
      const f = t.hi === t.lo ? 0 : (y - t.lo) / (t.hi - t.lo)
      return ((i + Math.min(1, Math.max(0, f))) / N) * STEPS
    }
  }
  return STEPS
}

function posToYear(pos: number): number {
  if (pos >= STEPS) return MAX_YEAR
  if (pos <= 0) return MIN_YEAR
  const x = (pos / STEPS) * N
  const i = Math.min(N - 1, Math.floor(x))
  const t = TIERS[i]
  const raw = t.lo + (x - i) * (t.hi - t.lo)
  // Coarser steps deep in prehistory, finer ones near today
  const step = t.hi - t.lo > 2000 ? 10 : 5
  return Math.min(MAX_YEAR, Math.round(raw / step) * step)
}

const SORTED_PERIODS = [...ARCHITECTURAL_PERIODS].sort((a, b) => a.startYear - b.startYear)

// =============================================================================
// Component
// =============================================================================

export default function GlobeTimeline({
  currentYear,
  onChange,
  selectedPeriod,
  onPeriodSelect,
  compact = false,
}: GlobeTimelineProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [trackWidth, setTrackWidth] = useState(0)
  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    const ro = new ResizeObserver(() => setTrackWidth(el.getBoundingClientRect().width))
    ro.observe(el)
    setTrackWidth(el.getBoundingClientRect().width)
    return () => ro.disconnect()
  }, [])

  // The handle stays exactly under the finger: keep the raw slider position while it still maps
  // to the current year, and only re-derive it when the year changes from elsewhere (a period
  // jump, a panel link). Rounding the year back to a position would make the handle twitch.
  const [rawPos, setRawPos] = useState(() => yearToPos(currentYear))
  const pos = posToYear(rawPos) === currentYear ? rawPos : yearToPos(currentYear)
  const pct = (pos / STEPS) * 100
  const activePeriod = useMemo(() => getCurrentPeriodForYear(currentYear), [currentYear])
  const shownPeriod = selectedPeriod || activePeriod
  const era = useMemo(() => getEraTier(currentYear), [currentYear])
  const arcCount = useMemo(() => getArcsForYear(currentYear).length, [currentYear])
  const regionCount = useMemo(() => getPointsForYear(currentYear).length, [currentYear])

  // Period stepping: jump to the previous / next period start. Several periods can start in the same
  // year, so the button is named after the period the timeline will actually show there.
  const prevPeriod = useMemo(() => {
    for (let i = SORTED_PERIODS.length - 1; i >= 0; i--) {
      if (SORTED_PERIODS[i].startYear < currentYear) return getCurrentPeriodForYear(SORTED_PERIODS[i].startYear) ?? SORTED_PERIODS[i]
    }
    return null
  }, [currentYear])
  const nextPeriod = useMemo(() => {
    const p = SORTED_PERIODS.find((x) => x.startYear > currentYear)
    return p ? (getCurrentPeriodForYear(p.startYear) ?? p) : null
  }, [currentYear])

  const handleInput = useCallback((e: React.FormEvent<HTMLInputElement>) => {
    const v = parseInt((e.target as HTMLInputElement).value, 10)
    setRawPos(v)
    onChange(posToYear(v))
  }, [onChange])

  const jump = useCallback((p: PeriodDefinition | null) => { if (p) onChange(p.startYear) }, [onChange])

  // Highlight of the selected period on the track
  const band = selectedPeriod
    ? { left: (yearToPos(selectedPeriod.startYear) / STEPS) * 100, right: (yearToPos(selectedPeriod.ongoing ? MAX_YEAR : selectedPeriod.endYear) / STEPS) * 100 }
    : null

  const facts = shownPeriod
    ? `${formatYear(shownPeriod.startYear)} to ${shownPeriod.ongoing ? 'present' : formatYear(shownPeriod.endYear)}`
    : ''

  return (
    <div className={`ag-panel w-full select-none ${compact ? 'px-2.5 pt-1 pb-1' : 'px-2.5 pt-1.5 pb-1 md:px-4 md:pt-2 md:pb-1.5'}`}>
      <style jsx>{`
        .tl-range {
          -webkit-appearance: none;
          appearance: none;
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          margin: 0;
          background: transparent;
          cursor: pointer;
          touch-action: pan-x;
          z-index: 2;
        }
        .tl-range:focus { outline: none; }
        .tl-range::-webkit-slider-runnable-track { height: 100%; background: transparent; }
        .tl-range::-moz-range-track { height: 100%; background: transparent; border: none; }
        .tl-range::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 16px;
          height: 16px;
          margin-top: calc((var(--h) - 16px) / 2);
          border-radius: 50%;
          background: radial-gradient(circle at 35% 30%, #fff7e6 0%, #efcd84 50%, #c4923a 100%);
          border: 1.5px solid rgba(255,255,255,0.9);
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.7), 0 0 0 4px rgba(212,165,74,0.18), 0 0 14px rgba(212,165,74,0.6);
          transition: box-shadow 0.15s ease, transform 0.15s ease;
        }
        .tl-range::-moz-range-thumb {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: radial-gradient(circle at 35% 30%, #fff7e6 0%, #efcd84 50%, #c4923a 100%);
          border: 1.5px solid rgba(255,255,255,0.9);
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.7), 0 0 0 4px rgba(212,165,74,0.18), 0 0 14px rgba(212,165,74,0.6);
        }
        .tl-range:active::-webkit-slider-thumb { transform: scale(1.15); box-shadow: inset 0 1px 0 rgba(255,255,255,0.7), 0 0 0 7px rgba(212,165,74,0.2), 0 0 18px rgba(212,165,74,0.8); }
        .tl-range:focus-visible::-webkit-slider-thumb { box-shadow: 0 0 0 4px rgba(255,255,255,0.35), 0 0 14px rgba(212,165,74,0.7); }
        .tl-wrap { --h: 20px; }
        @media (pointer: coarse) {
          .tl-wrap { --h: 28px; }
          .tl-range::-webkit-slider-thumb { width: 20px; height: 20px; margin-top: calc((var(--h) - 20px) / 2); }
          .tl-range::-moz-range-thumb { width: 20px; height: 20px; }
        }
        .tl-step {
          display: grid; place-items: center; flex-shrink: 0;
          width: 24px; height: 24px; border-radius: 999px;
          color: rgba(255,255,255,0.75);
          transition: background 0.12s, color 0.12s, transform 0.08s;
        }
        .tl-step:hover:not(:disabled) { background: rgba(255,255,255,0.08); color: #fff; }
        .tl-step:active:not(:disabled) { transform: scale(0.92); }
        .tl-step:disabled { opacity: 0.25; cursor: default; }
        @media (pointer: coarse) { .tl-step { width: 30px; height: 30px; } }
      `}</style>

      {/* ── Row 1: step back · period (tap for details) · step forward ........ year ── */}
      <div className="flex items-center gap-1">
        <button type="button" className="tl-step" onClick={() => jump(prevPeriod)} disabled={!prevPeriod}
          aria-label={prevPeriod ? `Back to ${prevPeriod.name}` : 'No earlier period'} title={prevPeriod ? prevPeriod.name : undefined}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
        </button>

        <button
          type="button"
          className="min-w-0 flex items-center gap-1.5 rounded-lg px-1.5 py-0.5 text-left transition-colors hover:bg-white/[0.06] active:bg-white/10 disabled:cursor-default"
          onClick={() => shownPeriod && onPeriodSelect?.(selectedPeriod?.id === shownPeriod.id ? null : shownPeriod)}
          disabled={!shownPeriod || !onPeriodSelect}
          aria-expanded={!!selectedPeriod}
          aria-label={shownPeriod ? `${selectedPeriod ? 'Hide' : 'Show'} details for ${shownPeriod.name}` : undefined}
        >
          <span className="min-w-0 truncate text-[12px] md:text-[13px] font-semibold tracking-tight" style={{ color: 'var(--ag-text)' }}>
            {shownPeriod ? shownPeriod.name : 'Slide through time'}
          </span>
          {shownPeriod && onPeriodSelect && (
            <svg className={`shrink-0 transition-transform duration-200 ${selectedPeriod ? 'rotate-180' : ''}`} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(236,199,124,0.9)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6" /></svg>
          )}
        </button>

        <button type="button" className="tl-step" onClick={() => jump(nextPeriod)} disabled={!nextPeriod}
          aria-label={nextPeriod ? `Forward to ${nextPeriod.name}` : 'No later period'} title={nextPeriod ? nextPeriod.name : undefined}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6" /></svg>
        </button>

        {/* Quiet facts, inline on wider screens only, so the bar stays one line tall */}
        {!compact && (
          <div className="hidden md:flex flex-1 min-w-0 items-center gap-x-2 pl-3 text-[11px] tabular-nums" style={{ color: 'var(--ag-dim)' }}>
            <span className="truncate">{facts}</span>
            <span aria-hidden="true" style={{ color: 'var(--ag-faint)' }}>·</span>
            <span className="shrink-0">{regionCount} regions</span>
            <span aria-hidden="true" style={{ color: 'var(--ag-faint)' }}>·</span>
            <span className="shrink-0">{arcCount.toLocaleString()} links</span>
          </div>
        )}
        <div className="flex-1 md:hidden" />

        <div className="pl-2 text-right shrink-0">
          <div className="text-[15px] md:text-base font-light tabular-nums leading-none tracking-tight" style={{ color: '#ecc77c' }}>
            {formatYear(currentYear)}
          </div>
        </div>
      </div>

      {/* ── Row 3: the track. Equal-width era segments, a glow up to the handle, the picked period
             shown as a bright band, and the native slider on top for touch, mouse and keys. ── */}
      <div ref={trackRef} className="tl-wrap relative mt-0.5" style={{ height: 'var(--h)' }}>
        <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[4px] rounded-full overflow-hidden ag-groove flex" aria-hidden="true">
          {TIERS.map((t) => (
            <div
              key={t.material}
              className="h-full"
              style={{
                width: `${100 / N}%`,
                background: t.material === era.material ? `${t.color}cc` : `${t.color}55`,
                borderRight: '1px solid rgba(0,0,0,0.45)',
                transition: 'background 0.2s ease',
              }}
            />
          ))}
        </div>
        {/* progress glow from the start to the handle */}
        <div
          className="absolute left-0 top-1/2 -translate-y-1/2 h-[4px] rounded-full pointer-events-none"
          style={{ width: `${pct}%`, background: 'linear-gradient(90deg, rgba(236,199,124,0) 0%, rgba(236,199,124,0.35) 100%)' }}
          aria-hidden="true"
        />
        {band && (
          <div
            className="absolute top-1/2 -translate-y-1/2 h-[8px] rounded-full pointer-events-none"
            style={{
              left: `${band.left}%`,
              width: `${Math.max(1.2, band.right - band.left)}%`,
              background: 'rgba(255,255,255,0.22)',
              boxShadow: '0 0 0 1px rgba(255,255,255,0.45), 0 0 12px rgba(236,199,124,0.5)',
            }}
            aria-hidden="true"
          />
        )}
        <input
          type="range"
          className="tl-range"
          min={0}
          max={STEPS}
          step={1}
          value={Math.round(pos)}
          onInput={handleInput}
          onChange={handleInput}
          onTouchStart={() => { try { navigator.vibrate?.(6) } catch { /* not supported */ } }}
          aria-label="Year"
          aria-valuetext={`${formatYear(currentYear)}${activePeriod ? `, ${activePeriod.name}` : ''}`}
        />
      </div>

      {/* ── Row 4: era names under their segments ── */}
      {!compact && (
        <div className="relative -mt-0.5 flex" aria-hidden="true">
          {TIERS.map((t) => (
            <div
              key={t.material}
              className="text-center text-[7.5px] md:text-[8.5px] font-semibold uppercase tracking-[0.12em] truncate"
              style={{
                width: `${100 / N}%`,
                color: t.material === era.material ? '#ecc77c' : 'var(--ag-faint)',
                transition: 'color 0.2s ease',
                visibility: trackWidth > 0 && trackWidth / N < 34 ? 'hidden' : 'visible',
              }}
            >
              {t.label}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
