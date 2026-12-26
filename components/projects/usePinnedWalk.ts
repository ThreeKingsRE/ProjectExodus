'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react'
import { flushSync } from 'react-dom'
import { rememberedPosition } from '@/lib/hooks/useScrollPosition'

/** Shared by the two scroll-through sequences on the Riverknoll page: the campus tour and the conversations. */

export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value))
export const smooth = (from: number, to: number, value: number) => {
  const t = clamp((value - from) / (to - from))
  return t * t * (3 - 2 * t)
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return reduced
}

/** How long the page has to be still before a finished sequence folds away. */
const STILL_MS = 160

const saved = {
  get: (key: string) => { try { return sessionStorage.getItem(key) === '1' } catch { return false } },
  set: (key: string, on: boolean) => { try { if (on) sessionStorage.setItem(key, '1'); else sessionStorage.removeItem(key) } catch { /* private mode: it just starts open */ } },
}

/** Chrome moves the page itself when content above it changes height; here the move is made by hand. */
let release = 0
const holdPage = () => {
  const root = document.documentElement
  root.style.overflowAnchor = 'none'
  window.clearTimeout(release)
  release = window.setTimeout(() => { root.style.overflowAnchor = '' }, 200)
}

/**
 * A pinned sequence is many screens tall while it plays. Once a reader is past it, it folds down to one
 * screen showing its last frame, so scrolling back up goes straight by it (Stef, Dec 22). The page is moved
 * by the same amount in the same frame, so nothing on screen shifts. Skip folds it early, in place.
 *
 * `folded` is null while the sequence plays, or its height in pixels once folded.
 */
export function usePinnedWalk(id: string, section: RefObject<HTMLElement | null>) {
  const key = `exo:walk:${id}`
  const foldedRef = useRef(false)
  const [folded, setFolded] = useState<number | null>(null)
  // Which edge of the section has to stay where it is on screen when the height changes.
  const keep = useRef<{ edge: 'top' | 'bottom'; at: number } | null>(null)
  // True while the page is scrolling itself to a scene, so that is not read as the reader leaving.
  const traveling = useRef(false)

  const fold = useCallback((edge: 'top' | 'bottom', at: number) => {
    if (foldedRef.current) return
    holdPage()
    keep.current = { edge, at }
    foldedRef.current = true
    saved.set(key, true)
    flushSync(() => setFolded(window.innerHeight))
  }, [key])

  /** Play again from full height. Scroll to a scene right after calling this. */
  const unfold = useCallback(() => {
    if (!foldedRef.current) return
    holdPage()
    traveling.current = true
    foldedRef.current = false
    saved.set(key, false)
    flushSync(() => setFolded(null))
  }, [key])

  // Coming back to the page (from a detail page, say): a finished sequence is still folded, so the browser's
  // remembered scroll position lands on the same text. Reloading from the top starts it over. Where this
  // sequence sits now does not tell: an unfolded one before it pushes it down, and the page may still be filling in.
  useLayoutEffect(() => {
    if (!saved.get(key) || foldedRef.current) return
    const visit = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
    const top = (section.current?.getBoundingClientRect().top ?? 0) + window.scrollY
    const reader = rememberedPosition() ?? window.scrollY
    if (visit?.type === 'reload' && reader < window.innerHeight && reader <= top) { saved.set(key, false); return }
    holdPage()
    foldedRef.current = true
    // eslint-disable-next-line react-hooks/set-state-in-effect -- has to happen before the first paint
    setFolded(window.innerHeight)
  }, [key, section])

  useLayoutEffect(() => {
    const node = section.current
    if (node && keep.current) {
      const { edge, at } = keep.current
      keep.current = null
      window.scrollTo({ top: Math.max(0, window.scrollY + node.getBoundingClientRect()[edge] - at), behavior: 'instant' as ScrollBehavior })
    }
    window.dispatchEvent(new Event('scroll'))
  }, [folded, section])

  // Fold once the reader is past the end and the page is still. If they turn back up before that, fold at once.
  useEffect(() => {
    if (folded !== null) return
    let timer = 0
    let touching = false
    let past = false
    let last = window.scrollY
    const rest = () => {
      if (touching) return
      traveling.current = false
      const box = section.current?.getBoundingClientRect()
      if (box && box.bottom < window.innerHeight - 1) fold('bottom', box.bottom)
    }
    const wait = () => { window.clearTimeout(timer); timer = window.setTimeout(rest, STILL_MS) }
    const onScroll = () => {
      const up = window.scrollY < last
      last = window.scrollY
      const box = section.current?.getBoundingClientRect()
      if (!box) return
      if (traveling.current) past = false
      else if (box.bottom < window.innerHeight - 1) past = true
      else if (past && up && box.top < 0) { fold('bottom', window.innerHeight); return }
      wait()
    }
    const onTouch = (event: TouchEvent) => { touching = event.touches.length > 0; if (!touching) wait() }
    wait()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('touchstart', onTouch, { passive: true })
    window.addEventListener('touchend', onTouch, { passive: true })
    window.addEventListener('touchcancel', onTouch, { passive: true })
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('touchstart', onTouch)
      window.removeEventListener('touchend', onTouch)
      window.removeEventListener('touchcancel', onTouch)
    }
  }, [fold, folded, section])

  // Turning the phone changes how tall one screen is.
  useEffect(() => {
    if (folded === null) return
    const width = window.innerWidth
    const resize = () => { if (window.innerWidth !== width) setFolded(window.innerHeight) }
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [folded])

  return { folded, foldedRef, fold, unfold, traveling }
}
