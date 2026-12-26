import { releasePosition } from '@/lib/hooks/useScrollPosition'

let stop: (() => void) | undefined

/**
 * Bring a heading into view, and keep it there while the sections above it finish loading and push it
 * down. Gives up as soon as the reader scrolls for themselves.
 */
export function scrollToAnchor(id: string) {
  stop?.()
  releasePosition()
  const until = Date.now() + 5000
  let settled = 0
  const timer = setInterval(() => {
    const el = document.getElementById(id)
    if (el) {
      const top = el.getBoundingClientRect().top - 24
      if (Math.abs(top) > 4) { window.scrollTo({ top: window.scrollY + top }); settled = 0 } else settled++
    }
    if (settled > 12 || Date.now() > until) stop?.()
  }, 120)
  const events = ['wheel', 'touchstart', 'keydown', 'mousedown'] as const
  const cancel = () => stop?.()
  for (const name of events) window.addEventListener(name, cancel, { passive: true })
  stop = () => { clearInterval(timer); for (const name of events) window.removeEventListener(name, cancel); stop = undefined }
}
