'use client'

/**
 * Keeps track of the pages visited on this site in the current tab, so that back buttons can go back to
 * the previous page (Stef, Dec 22: "any back buttons need to go back to the previous page") and so that
 * the layout knows whether a page change came from the browser's Back or Forward button.
 *
 * `document.referrer` alone is not enough: it does not change on client-side page changes, so after the
 * first click inside the site it still names the page the visitor arrived from.
 *
 * The list lives in sessionStorage, which belongs to this tab only and survives a reload.
 */

const KEY = 'px:in-app-history'
const MAX = 50

let lastPopAt = 0
let listening = false

function read(): string[] {
  try {
    const raw = window.sessionStorage.getItem(KEY)
    const list = raw ? JSON.parse(raw) : []
    return Array.isArray(list) ? list.filter((item): item is string => typeof item === 'string') : []
  } catch {
    return []
  }
}

function write(list: string[]) {
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(list.slice(-MAX)))
  } catch {
    /* storage full or blocked: back buttons then use their fallback */
  }
}

function sameSiteReferrerPath(): string | null {
  try {
    if (!document.referrer) return null
    const url = new URL(document.referrer)
    return url.origin === window.location.origin ? url.pathname : null
  } catch {
    return null
  }
}

function navigationType(): string {
  try {
    const entry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
    return entry?.type ?? 'navigate'
  } catch {
    return 'navigate'
  }
}

/** Start listening for the browser's Back and Forward buttons. Safe to call more than once. */
export function listenForHistoryPops() {
  if (listening || typeof window === 'undefined') return
  listening = true
  window.addEventListener('popstate', () => { lastPopAt = Date.now() })
}

/** True when the page change now being handled came from the browser's Back or Forward button. */
export function consumeHistoryPop(): boolean {
  const wasPop = Date.now() - lastPopAt < 1500
  lastPopAt = 0
  return wasPop
}

/**
 * Record a page. `initial` is the first page drawn after the site loaded in this tab; `fromPop` says
 * whether the browser's Back or Forward button led here.
 */
export function recordPage(pathname: string, { initial, fromPop }: { initial: boolean; fromPop: boolean }) {
  let list = read()
  if (initial) {
    const type = navigationType()
    if (type === 'reload' || type === 'back_forward') {
      // Same tab, same list: only make sure this page is the last one.
      if (list[list.length - 1] !== pathname) {
        const at = list.lastIndexOf(pathname)
        list = at >= 0 ? list.slice(0, at + 1) : [...list, pathname]
      }
    } else {
      // A fresh visit. A previous page counts only when the visitor followed a link on this site.
      const from = sameSiteReferrerPath()
      list = from && from !== pathname && window.history.length > 1 ? [from, pathname] : [pathname]
    }
    write(list)
    return
  }
  if (list[list.length - 1] === pathname) return
  if (fromPop && list[list.length - 2] === pathname) {
    list.pop()
  } else {
    list.push(pathname)
  }
  write(list)
}

/** True when the visitor has an earlier page on this site to go back to in this tab. */
export function hasPreviousPage(): boolean {
  if (typeof window === 'undefined') return false
  if (read().length > 1) return true
  return !!sameSiteReferrerPath() && window.history.length > 1 && navigationType() === 'navigate'
}
