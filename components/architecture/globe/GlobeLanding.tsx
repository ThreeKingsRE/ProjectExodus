'use client'

import { useState, useEffect, useCallback, useRef, useSyncExternalStore, useDeferredValue } from 'react'
import dynamic from 'next/dynamic'
import GlobeTimeline from './GlobeTimeline'
import MobileGlobeFallback from './MobileGlobeFallback'
import { PeriodDetailPanel } from './PeriodDetailPanel'
import { ConnectionInfoPanel } from './ConnectionInfoPanel'
import { RegionArchitecturePanel } from './RegionArchitecturePanel'
import { useTimeTheme } from '@/components/providers/TimeThemeProvider'
import './globe-glass.css'
import { ARCHITECTURAL_PERIODS, type PeriodDefinition } from '@/data/architecture/periods'

// Dynamic imports
const ArchitectureGlobe = dynamic(() => import('./ArchitectureGlobe'), {
  ssr: false,
  loading: () => <GlobeLoadingSkeleton />,
})

/**
 * Everyone gets the same 3D globe, phones included. The flat map is only a safety net for
 * devices that cannot do WebGL at all. null until mounted.
 */
function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}
const noopSubscribe = () => () => {}
/**
 * True on phones: narrow screens, plus phones turned sideways (wide but short, touch).
 * The 3D globe is the same; only how it is touched and laid out differs.
 */
const PHONE_QUERY = '(max-width: 767px), (pointer: coarse) and (max-height: 500px)'
/** Short screens (a phone turned sideways): the timeline drops its label rows to leave room for the globe */
const SHORT_QUERY = '(max-height: 500px)'
function useMedia(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => { const mq = window.matchMedia(query); mq.addEventListener('change', onChange); return () => mq.removeEventListener('change', onChange) },
    () => window.matchMedia(query).matches,
    () => false
  )
}
function usePhone(): boolean {
  return useMedia(PHONE_QUERY)
}
function useFlatMap(): boolean | null {
  return useSyncExternalStore(noopSubscribe, () => !hasWebGL(), () => null)
}

// =============================================================================
// CONSTANTS
// =============================================================================

const PRESENT_YEAR = 2025
const MIN_LOADING_MS = 2200

// =============================================================================
// LOADING SKELETON (shown while JS chunk loads)
// =============================================================================

function GlobeLoadingSkeleton() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="relative">
        <div
          className="w-64 h-64 md:w-80 md:h-80 rounded-full border-2 border-amber-500/30 animate-pulse"
          style={{
            background: 'radial-gradient(circle at 30% 30%, rgba(212,165,74,0.05) 0%, transparent 70%)',
          }}
        >
          <div className="absolute inset-0 rounded-full border border-amber-500/15" style={{ margin: '20%' }} />
          <div className="absolute inset-0 rounded-full border border-amber-500/15" style={{ margin: '40%' }} />
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-full">
            <div className="w-full h-full rounded-full border border-amber-500/15" style={{ transform: 'scaleX(0.3)' }} />
          </div>
        </div>
      </div>
    </div>
  )
}

// =============================================================================
// PAGE-LEVEL LOADING OVERLAY
// =============================================================================

function PageLoadingOverlay({ visible }: { visible: boolean }) {
  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black"
      style={{
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? 'auto' : 'none',
        transition: 'opacity 1s ease-out',
      }}
    >
      <h1
        className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight mb-5"
        style={{ color: 'rgba(212, 165, 74, 0.85)' }}
      >
        Architecture
      </h1>

      <div className="w-20 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent animate-pulse" />

      <p
        className="mt-5 text-[11px] font-medium tracking-[0.2em] uppercase animate-pulse"
        style={{ color: 'rgba(255, 255, 255, 0.3)' }}
      >
        Loading globe
      </p>
    </div>
  )
}

// =============================================================================
// MAIN COMPONENT
// =============================================================================

export default function GlobeLanding() {
  const [timelineYear, setTimelineYear] = useState(PRESENT_YEAR)
  const [isLoading, setIsLoading] = useState(true)
  const flatMap = useFlatMap()
  const phone = usePhone()
  const short = useMedia(SHORT_QUERY)
  const [showHints, setShowHints] = useState(true)
  const [selectedPeriod, setSelectedPeriod] = useState<PeriodDefinition | null>(null)
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null)
  const [showArcs, setShowArcs] = useState(true)
  const mountTimeRef = useRef(Date.now())
  // Height of the timeline overlay, so the globe centres itself in the space above it
  const timelineRef = useRef<HTMLDivElement>(null)
  const [timelineHeight, setTimelineHeight] = useState(0)
  useEffect(() => {
    const el = timelineRef.current
    if (!el) return
    const ro = new ResizeObserver(() => setTimelineHeight(Math.round(el.getBoundingClientRect().height)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // The site's floating Sage button sits bottom right, right over the end of the timeline (today).
  // While the globe screen is in view, lift it to just above the timeline; drop it back down once
  // the page content scrolls over the globe.
  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--ag-dock', `${timelineHeight}px`)
    const update = () => root.classList.toggle('ag-lift-sage', window.scrollY < window.innerHeight * 0.5)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      window.removeEventListener('scroll', update)
      root.classList.remove('ag-lift-sage')
      root.style.removeProperty('--ag-dock')
    }
  }, [timelineHeight])
  const globeReadyRef = useRef(false)

  const { isDay } = useTimeTheme()

  // Auto-dismiss hints after 5 seconds, or on first globe interaction
  useEffect(() => {
    const timer = setTimeout(() => setShowHints(false), 5000)
    return () => clearTimeout(timer)
  }, [])

  // Globe ready callback
  const handleGlobeReady = useCallback(() => {
    globeReadyRef.current = true
    const elapsed = Date.now() - mountTimeRef.current
    const remaining = Math.max(0, MIN_LOADING_MS - elapsed)
    setTimeout(() => setIsLoading(false), remaining)
  }, [])

  // The flat map is ready as soon as it renders
  useEffect(() => {
    if (flatMap) handleGlobeReady()
  }, [flatMap, handleGlobeReady])

  // Fallback timeout
  useEffect(() => {
    const fallback = setTimeout(() => {
      if (!globeReadyRef.current) setIsLoading(false)
    }, 3500)
    return () => clearTimeout(fallback)
  }, [])

  // The slider and its labels follow the finger right away; the globe redraws with the "deferred"
  // year, so a fast drag never queues up a backlog of globe updates. While the slider is moving the
  // arcs switch instantly; 250ms after it stops they go back to growing in gently.
  const globeYear = useDeferredValue(timelineYear)
  const [scrubbing, setScrubbing] = useState(false)
  const scrubTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => () => { if (scrubTimerRef.current) clearTimeout(scrubTimerRef.current) }, [])

  const handleTimelineChange = useCallback((year: number) => {
    setTimelineYear(year)
    setScrubbing(true)
    if (scrubTimerRef.current) clearTimeout(scrubTimerRef.current)
    scrubTimerRef.current = setTimeout(() => setScrubbing(false), 250)
    setShowHints(false)
    // Clear period selection when manually sliding
    if (selectedPeriod) setSelectedPeriod(null)
  }, [selectedPeriod])

  const handlePeriodSelect = useCallback((period: PeriodDefinition | null) => {
    setSelectedPeriod(prev => {
      // Toggle: clicking the same period deselects
      if (prev?.id === period?.id) return null
      return period
    })
    setShowHints(false)
  }, [])

  // Navigate to a period by ID (from detail panel influence links)
  const handleNavigateToPeriod = useCallback((periodId: string) => {
    const period = ARCHITECTURAL_PERIODS.find((p) => p.id === periodId)
    if (period) {
      setSelectedPeriod(period)
      setTimelineYear(period.startYear)
    }
  }, [])

  const handlePointClick = useCallback((point: { region: string; name: string; lat: number; lng: number }) => {
    // Toggle: clicking the same region closes the panel
    setSelectedRegion(prev => prev === point.region ? null : point.region)
  }, [])

  // Shared fade style generator for staggered reveal
  const fadeIn = (delay: number) => ({
    opacity: isLoading ? 0 : 1,
    transform: isLoading ? 'translateY(10px)' : 'translateY(0)',
    transition: `opacity 1.2s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 1.2s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
  })

  return (
    <>
      <PageLoadingOverlay visible={isLoading} />

      {/* Globe — FIXED. The black backdrop fills the whole screen, so no empty band shows above it once
          the site header scrolls away. */}
      <div className="fixed inset-0 bg-black pointer-events-none" style={{ zIndex: 11 }} aria-hidden="true" />
      {/* The stage starts below the header and is sized to the SMALL viewport height (svh). On iPhone Safari
          the address bar grows and shrinks while scrolling; 100vh/bottom:0 made the globe resize (and redraw)
          on every scroll and left extra dead scroll before the page content arrived. */}
      <div
        data-tone={isDay ? 'day' : 'night'}
        className="ag fixed left-0 right-0 top-[calc(4rem+env(safe-area-inset-top))] sm:top-[calc(5rem+env(safe-area-inset-top))] h-[calc(100svh-4rem-env(safe-area-inset-top))] sm:h-[calc(100svh-5rem-env(safe-area-inset-top))] overflow-hidden"
        style={{ zIndex: 11, touchAction: 'pan-y' }}
        aria-label="Interactive Architecture Globe"
        aria-roledescription="3D globe visualization"
      >
        {/* Globe */}
        <div
          // The 3D canvas fills the whole stage, edge to edge, so connection arcs are never cut off.
          // Only the flat-map stand-in (no 3D support) keeps padding.
          className={`absolute inset-0 ${flatMap ? 'px-[4vw] pt-16 md:px-[2vw] md:pt-14' : ''}`}
          style={flatMap ? { paddingBottom: timelineHeight + 16 } : undefined}
          onPointerDown={() => setShowHints(false)}
        >
          {flatMap === null ? null : flatMap ? (
            <MobileGlobeFallback
              currentYear={globeYear}
              selectedPeriod={selectedPeriod}
              onRegionClick={(region) => setSelectedRegion((prev) => (prev === region ? null : region))}
            />
          ) : (
            <ArchitectureGlobe
              currentYear={globeYear}
              scrubbing={scrubbing}
              isDayTheme={isDay}
              onReady={handleGlobeReady}
              selectedPeriod={selectedPeriod}
              onPointClick={handlePointClick}
              showArcs={showArcs}
              sphereOnly={phone}
              insetTop={phone ? (short ? 8 : 44) : 20}
              insetBottom={timelineHeight}
            />
          )}
        </div>

        {/* Drag hint — centered on globe, fades out */}
        {!isLoading && (
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
            style={{
              opacity: showHints ? 1 : 0,
              transition: 'opacity 1s ease-out',
            }}
          >
            <div className="ag-chip" style={{ letterSpacing: '0.08em', padding: '.45rem .9rem', color: 'var(--ag-text)' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(236,199,124,0.95)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 8l-4 4 4 4M17 8l4 4-4 4M3 12h18" />
              </svg>
              {phone ? 'Drag the globe to spin · swipe beside it to scroll' : 'Drag to spin · scroll on the globe to zoom'}
            </div>
          </div>
        )}

        {/* ── Top left: Title + period (or detail panel when selected) ── */}
        <div
          className={`absolute top-3 left-3 md:top-6 md:left-6 z-10 md:max-w-none! ${selectedPeriod ? 'right-3 md:right-auto' : 'max-w-[50vw]!'}`}
          style={fadeIn(0.1)}
        >
          {selectedPeriod ? (
            <PeriodDetailPanel
              period={selectedPeriod}
              onClose={() => setSelectedPeriod(null)}
              onNavigate={handleNavigateToPeriod}
            />
          ) : (
            <div className="pointer-events-none pt-1 md:pt-0">
              <h1
                className="text-[11px]! md:text-xs! leading-none! font-semibold uppercase tracking-[0.32em]!"
                style={{ color: 'var(--ag-text)' }}
              >
                Architecture
              </h1>
            </div>
          )}
        </div>

        {/* ── Top right: Stats / Connection Panel / Region Architecture Panel ── */}
        {selectedRegion && !showArcs ? (
          <RegionArchitecturePanel
            regionId={selectedRegion}
            currentYear={timelineYear}
            onClose={() => setSelectedRegion(null)}
          />
        ) : selectedRegion && showArcs ? (
          <ConnectionInfoPanel
            regionId={selectedRegion}
            currentYear={timelineYear}
            onClose={() => setSelectedRegion(null)}
          />
        ) : (
          <div
            className={`absolute top-3 right-3 md:top-6 md:right-6 z-10 text-right ${selectedPeriod ? 'hidden md:block' : ''}`}
            style={fadeIn(0.25)}
          >
            <div className="flex flex-col items-end gap-1.5">
              {/* View switch: connection arcs, or regions to tap */}
              <div className="ag-panel flex gap-0.5 p-0.5 rounded-full" style={{ borderRadius: 999 }} role="group" aria-label="Globe view">
                {[
                  { on: showArcs, label: 'Arcs', title: 'Show arcs of how building knowledge spread between regions', set: true },
                  { on: !showArcs, label: 'Regions', title: 'Hide the arcs and tap a region to see its buildings', set: false },
                ].map((o) => (
                  <button
                    key={o.label}
                    type="button"
                    onClick={() => { setShowArcs(o.set); setSelectedRegion(null) }}
                    aria-pressed={o.on}
                    title={o.title}
                    className="rounded-full px-2.5 md:px-3 text-[10px] md:text-[10.5px] font-semibold tracking-wide transition-colors"
                    style={{
                      minHeight: phone ? '1.75rem' : '1.5rem',
                      color: o.on ? '#17110a' : 'var(--ag-dim)',
                      background: o.on ? 'linear-gradient(160deg, #f1d391 0%, #d4a54a 100%)' : 'transparent',
                      boxShadow: o.on ? 'inset 0 1px 0 rgba(255,255,255,.55), 0 0 18px -6px #d4a54a' : 'none',
                    }}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
              {!showArcs && (
                <span className="pointer-events-none text-[10px] md:text-[11px] pr-2" style={{ color: 'var(--ag-dim)' }}>
                  Tap a region to explore it
                </span>
              )}
            </div>
          </div>
        )}

        {/* ── Timeline ── */}
        <div
          ref={timelineRef}
          className="absolute bottom-0 left-0 right-0 z-10 px-2 pb-[max(0.375rem,env(safe-area-inset-bottom))] md:px-5 md:pb-3"
          style={fadeIn(0.4)}
          role="group"
          aria-label="Timeline controls"
        >
          <GlobeTimeline
            currentYear={timelineYear}
            onChange={handleTimelineChange}
            selectedPeriod={selectedPeriod}
            onPeriodSelect={handlePeriodSelect}
            compact={phone && short}
          />
        </div>
      </div>

      {/* Spacer — pointer-events-none so it doesn't block the fixed globe underneath. Exactly one screen
          (small viewport height, minus the 68px/84px header), so the page content starts right at the
          bottom edge on every phone instead of after a stretch of dead scrolling. */}
      <div
        className="h-[calc(100svh-68px-env(safe-area-inset-top))] sm:h-[calc(100svh-84px-env(safe-area-inset-top))] pointer-events-none"
        aria-hidden="true"
      />
    </>
  )
}
