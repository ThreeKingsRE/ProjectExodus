'use client'

// Counts one view of a page by sending a small POST from the browser after the
// page has loaded. Keeping the count out of the page's own data request lets
// that request be cached, and crawlers that don't run scripts don't inflate it.

import { useEffect } from 'react'

export function CountView({ url }: { url: string }) {
  useEffect(() => {
    try {
      if (navigator.sendBeacon?.(url)) return
    } catch {
      /* fall back to fetch */
    }
    fetch(url, { method: 'POST', keepalive: true }).catch(() => {})
  }, [url])
  return null
}
