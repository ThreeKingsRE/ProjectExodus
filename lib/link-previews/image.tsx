import { ImageResponse } from 'next/og'
import { isScreenshotPath, normalisePath, PREVIEW_SIZE, screenshotUrl } from './key'

// How long a preview stays cached on Vercel's edge before it is fetched again. The screenshot job
// runs three times a month, so a day is often enough. Old copies keep being served while a new one loads.
const CACHE_SECONDS = 24 * 60 * 60

/** The page's real screenshot, or null when the job hasn't captured it (yet) */
async function fetchScreenshot(path: string): Promise<ArrayBuffer | null> {
  if (!isScreenshotPath(path)) return null
  try {
    const res = await fetch(screenshotUrl(path), {
      next: { revalidate: CACHE_SECONDS },
      signal: AbortSignal.timeout(5000),
    })
    if (!res.ok) return null
    const type = res.headers.get('content-type') || ''
    // raw.githubusercontent answers images as image/jpeg; anything else (an HTML error page) is not a screenshot
    if (type && !type.startsWith('image/') && !type.startsWith('application/octet-stream')) return null
    const body = await res.arrayBuffer()
    return body.byteLength > 1000 ? body : null
  } catch {
    return null
  }
}

export type CardText = { kicker?: string; title?: string; subtitle?: string }

/** Drawn card in the site's colours, for pages without a screenshot */
export function drawnCard({ kicker = 'PROJECT EXODUS', title = 'Sustainable living, made practical.', subtitle = 'Learning · Initiatives · Community' }: CardText = {}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '58px 66px',
          background: '#173b2d',
          color: '#f6f4e9',
          borderBottom: '16px solid #b9d38b',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 24, letterSpacing: 5, color: '#c7dfa6' }}>{kicker.slice(0, 60)}</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 72, lineHeight: 1.08, fontWeight: 700 }}>{title.slice(0, 90)}</div>
          {subtitle ? (
            <div style={{ display: 'flex', fontSize: 28, lineHeight: 1.4, marginTop: 26, color: '#d9e4ce' }}>{subtitle.slice(0, 180)}</div>
          ) : null}
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', fontSize: 22, color: '#c7dfa6' }}>projxodus.com</div>
      </div>
    ),
    PREVIEW_SIZE,
  )
}

/**
 * The link-preview picture for one page: its screenshot when there is one, otherwise the
 * drawn card (the `fallback` callback lets a page draw its own, e.g. an initiative's name).
 */
export async function linkPreview(path: string, fallback?: () => Response | Promise<Response>): Promise<Response> {
  const shot = await fetchScreenshot(normalisePath(path))
  if (shot) {
    return new Response(shot, {
      headers: {
        'Content-Type': 'image/jpeg',
        'Cache-Control': `public, max-age=3600, s-maxage=${CACHE_SECONDS}, stale-while-revalidate=86400`,
      },
    })
  }
  return fallback ? fallback() : drawnCard()
}
