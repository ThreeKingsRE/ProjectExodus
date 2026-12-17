'use client'

import { useSyncExternalStore } from 'react'
import { useSkyTheme } from '@/components/theme/SkyThemeProvider'

const noopSubscribe = () => () => {}

/**
 * ProgressiveSkyline - An animated journey through civilization's evolution
 *
 * Visual narrative: Rural → Suburbs → Industrial City (with pollution) → Sustainable Green City → Back to Rural
 * The cycle repeats infinitely, showing that sustainability means returning to harmony with nature.
 *
 * The artwork (~15,000 shapes) lives in ./skyline/SkylineArt.tsx and is pre-rendered
 * to static files by `npm run skyline` (day, dusk and night variants). Shown as an
 * image it is downloaded once (~85 KB compressed), cached, and reused for both
 * copies of the loop, instead of being sent to every visitor as ~3 MB of HTML and
 * JavaScript. Its small animations (vehicles, smoke, chickens) run inside the image.
 */
export function ProgressiveSkyline({
  start = 2400,
  scale = 1,
}: {
  /** Where in the 5000 px loop the scroll begins. The homepage starts in the city (2400). */
  start?: number
  /** Draw the same art smaller, for slimmer page headers (1 = the homepage's 250 px). */
  scale?: number
} = {}) {
  const { currentPhase } = useSkyTheme()
  const variant = ['night', 'midnight'].includes(currentPhase)
    ? 'night'
    : ['dusk', 'evening'].includes(currentPhase)
      ? 'dusk'
      : 'day'
  // The server can't know the visitor's clock or theme, and React keeps the
  // server's img src during hydration, so pick the picture only on the client.
  const isClient = useSyncExternalStore(noopSubscribe, () => true, () => false)
  const src = isClient ? `/decorative/skyline-${variant}.svg` : undefined

  // The homepage's own values stay exactly as they were; other pages get their
  // own keyframes so a different start or size never changes the homepage loop.
  const isDefault = start === 2400 && scale === 1
  const key = isDefault ? '' : `-${Math.round(start)}-${Math.round(scale * 100)}`
  const from = -start * scale
  const to = -(start + 5000) * scale
  const width = 5000 * scale
  const height = 250 * scale
  // A later start or a smaller size shows more of the loop at once, so those get a
  // third copy of the (cached) image and the loop never runs out of picture.

  return (
    <div className="absolute bottom-0 left-0 right-0 pointer-events-none z-10 overflow-hidden" aria-hidden="true">
      <style>{`
        @keyframes skylineScroll${key} {
          0% { transform: translateX(${from}px); }
          100% { transform: translateX(${to}px); }
        }
        .skyline-container${key} {
          animation: skylineScroll${key} 420s linear infinite;
          will-change: transform;
        }
        @media (prefers-reduced-motion: reduce) {
          .skyline-container${key} { animation: none; transform: translateX(${from}px); }
        }
      `}</style>

      {/* Background atmosphere layer */}
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] via-transparent to-transparent opacity-100" />

      <div className={`skyline-container${key} flex`}>
        {/* Same image twice (three times off the homepage) for a seamless loop; the browser fetches it once */}
        {(isDefault ? [0, 1] : [0, 1, 2]).map((i) => (
          // eslint-disable-next-line @next/next/no-img-element -- static decorative SVG; next/image would rasterise it
          <img
            key={i}
            src={src}
            alt=""
            width={width}
            height={height}
            decoding="async"
            fetchPriority="low"
            className="flex-shrink-0"
            style={{ width, height, maxWidth: 'none' }}
          />
        ))}
      </div>
    </div>
  )
}
