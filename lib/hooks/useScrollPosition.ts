'use client'

import { useLayoutEffect, useRef } from 'react'

/**
 * Where the page sits when it opens:
 * - a link to another page opens at the top;
 * - Back, Forward and reload return to where the reader was;
 * - a #section address opens at that section.
 *
 * Next's router and the browser do most of this, but not all of it here:
 * - Next leaves the scroll alone when the new page's top edge is already on
 *   screen, and measures against the loading skeleton, so links could open
 *   slightly or halfway down.
 * - On Back, many pages first draw a short loading state. The browser scrolls
 *   as far as that allows and never tries again when the real content arrives.
 *   The same goes for a #section that is only drawn after a fetch.
 *
 * So the position of each history entry is remembered here, and put back each
 * time the page changes height while it fills in. The reader always wins: any
 * scroll, touch, click or key press lets go at once.
 */

const STORE = 'scroll-positions'
const MAX_ENTRIES = 100
/** How long to keep the page in place for content that arrives late. */
const HOLD_MS = 10_000
/** After this long without a change in height, a scroll can only be the reader's. */
const STEADY_MS = 1000

declare global {
  interface Window {
    /** Set by a script in app/layout.tsx when the reader scrolls before React has started. */
    __readerMoved?: boolean
  }
}

/** One key per history entry where the browser has the Navigation API, otherwise one per address. */
function entryKey() {
  const { navigation } = window as { navigation?: { currentEntry?: { key?: string } | null } }
  return navigation?.currentEntry?.key ?? window.location.pathname + window.location.search
}

function readPositions(): Map<string, number> {
  try {
    return new Map(JSON.parse(sessionStorage.getItem(STORE) ?? '[]'))
  } catch {
    return new Map()
  }
}

let loaded: Map<string, number> | null = null
/** Shared, so it is up to date for `rememberedPosition` too. */
const allPositions = () => (loaded ??= readPositions())

/**
 * Where the reader was on this history entry. Unlike `window.scrollY`, this is right while the
 * page is still filling in: until then the browser can only scroll as far as the page is tall.
 */
export function rememberedPosition() {
  return allPositions().get(entryKey())
}

/** The entry being left by a control that scrolls it first, and when to stop waiting for the next page. */
let leaving: { key: string; until: number } | null = null

/**
 * Call before moving the page yourself on the way to another one, such as jumping to the
 * top to show placeholders. Otherwise Back would return to there, not to where the reader was.
 */
export function keepPositionWhileLeaving() {
  leaving = { key: entryKey(), until: performance.now() + HOLD_MS }
}

/** The entry the reader came Back to, went Forward to or reloaded, if their spot on it is known. */
let returnedTo: string | null = null
/** Set while a position is being held. Does not save: the address may already be another entry's. */
let letGo: (() => void) | null = null

/**
 * True when the reader is being put back where they were. Code that scrolls to a heading
 * named in the address should leave the page alone then.
 */
export function isReturning() {
  return returnedTo !== null && returnedTo === entryKey()
}

/** Call before keeping the page in place yourself, so the two do not pull against each other. */
export function releasePosition() {
  letGo?.()
}

/** Moves to the section named in the address, if it is on the page yet. */
function moveToSection() {
  // The part after the last #: Next can repeat it (/page#a#a) when a page first opened
  // at a section is linked to again
  let id = window.location.hash.split('#').pop() ?? ''
  try {
    id = decodeURIComponent(id)
  } catch {
    // A stray % in the address: look for it as written
  }
  document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' })
}

function startScrollKeeper() {
  const positions = allPositions()
  /** The page on screen; null until the first one is shown. */
  let shown: string | null = null
  /** A Back or Forward whose page is not on screen yet. */
  let returning: { path: string; top: number | undefined } | null = null

  const save = () => {
    // While returning or holding, the scroll position is not the reader's. Sage's
    // phone chat pins the page behind it, which reads as 0.
    if (returning || letGo || document.body.style.position === 'fixed') return
    const key = entryKey()
    if (leaving?.key === key && performance.now() < leaving.until) return
    positions.delete(key) // re-adding moves it to the end, so the oldest are dropped first
    positions.set(key, Math.round(window.scrollY))
  }

  const store = () => {
    try {
      sessionStorage.setItem(STORE, JSON.stringify([...positions].slice(-MAX_ENTRIES)))
    } catch {
      // Private mode or full storage: the browser's own restoring still applies
    }
  }

  const hold = (move: () => void) => {
    letGo?.()
    const root = document.documentElement
    const entry = entryKey()
    const started = performance.now()
    let resized = started
    let height = root.scrollHeight
    let top = 0
    let frame = 0

    const cancel = () => {
      cancelAnimationFrame(frame)
      root.style.overflowAnchor = ''
      window.removeEventListener('wheel', onWheel, true)
      for (const type of ['touchstart', 'pointerdown', 'keydown']) window.removeEventListener(type, stop, true)
      letGo = null
    }
    const stop = () => {
      cancel()
      save()
    }
    // A sideways swipe is how trackpads go Back, and its last events arrive on this page
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) stop()
    }
    const step = () => {
      // Moved on to another entry without a click or key press, such as a tab opened by a script
      if (entryKey() !== entry) return cancel()
      const now = performance.now()
      if (root.scrollHeight !== height) {
        height = root.scrollHeight
        resized = now
      }
      if (now - resized < STEADY_MS) {
        move()
        top = window.scrollY
      } else if (Math.abs(window.scrollY - top) > 1) {
        // Scrolled in a way that sends no events here, such as a screen reader
        return stop()
      }
      if (now - started < HOLD_MS) frame = requestAnimationFrame(step)
      else stop()
    }

    letGo = cancel
    // Otherwise content arriving above bounces the page down for a frame
    root.style.overflowAnchor = 'none'
    window.addEventListener('wheel', onWheel, { capture: true, passive: true })
    for (const type of ['touchstart', 'pointerdown', 'keydown']) window.addEventListener(type, stop, { capture: true, passive: true })
    step()
  }

  const onPopState = (event: PopStateEvent) => {
    // Clicking a #section link also fires popstate, with no state; the browser handles that one
    if (!event.state) return
    const top = positions.get(entryKey())
    returnedTo = top === undefined ? null : entryKey()
    const path = window.location.pathname
    returning = path === shown ? null : { path, top }
    if (!returning && top !== undefined) hold(() => window.scrollTo({ top, behavior: 'instant' }))
  }

  const onHide = () => {
    if (document.visibilityState === 'hidden') store()
  }

  window.addEventListener('scroll', save, { passive: true })
  window.addEventListener('popstate', onPopState)
  window.addEventListener('pagehide', store)
  document.addEventListener('visibilitychange', onHide)

  return {
    pageShown(path: string) {
      if (path === shown) return
      const first = shown === null
      shown = path
      leaving = null
      letGo?.()

      let back: boolean
      let top: number | undefined
      if (first) {
        const type = (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined)?.type
        back = type === 'reload' || type === 'back_forward'
        top = back ? positions.get(entryKey()) : undefined
        returnedTo = top === undefined ? null : entryKey()
      } else {
        back = returning?.path === path
        top = back ? returning?.top : undefined
        returning = null
      }

      const readerMoved = first && window.__readerMoved
      if (!first && !back) {
        returnedTo = null
        window.scrollTo({ top: 0, behavior: 'instant' })
      }
      if (readerMoved) save()
      else if (top !== undefined) hold(() => window.scrollTo({ top, behavior: 'instant' }))
      else if (window.location.hash) hold(moveToSection)
      else save()

      // Only now, or the browser glides down from the top while restoring a page (see globals.css)
      document.documentElement.dataset.pagePlaced = ''
    },
    stop() {
      letGo?.()
      window.removeEventListener('scroll', save)
      window.removeEventListener('popstate', onPopState)
      window.removeEventListener('pagehide', store)
      document.removeEventListener('visibilitychange', onHide)
    },
  }
}

/** Call once, from the layout that stays mounted between pages. */
export function useScrollPosition(pathname: string | null) {
  const keeper = useRef<ReturnType<typeof startScrollKeeper> | null>(null)

  // Layout effects, so the page is in place before it is painted
  useLayoutEffect(() => {
    keeper.current = startScrollKeeper()
    return () => keeper.current?.stop()
  }, [])

  useLayoutEffect(() => {
    if (pathname) keeper.current?.pageShown(pathname)
  }, [pathname])
}
