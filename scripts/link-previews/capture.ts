// Screenshots every public page of the live site for link previews.
// Run by .github/workflows/link-previews.yml on GitHub's machines (no Vercel allowance used
// beyond loading each page once). Opens each page signed out, in the day theme, at the
// standard 1200x630 link-preview size, and writes:
//   <out>/shots/<key>.jpg   one per page (key from lib/link-previews/key.ts)
//   <out>/manifest.json     which path each picture shows and when it was taken
// Usage: npx tsx scripts/link-previews/capture.ts [outDir]
//   SITE_URL     site to capture (default https://www.projxodus.com)
//   MAX_PAGES    stop after this many pages (default 600)
//   ONLY_PATHS   comma-separated paths to capture instead of crawling
import { chromium, type Page } from '@playwright/test'
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { isScreenshotPath, normalisePath, PREVIEW_SIZE, previewKey } from '../../lib/link-previews/key'

const SITE = (process.env.SITE_URL || 'https://www.projxodus.com').replace(/\/$/, '')
const OUT = process.argv[2] || 'link-previews-out'
const MAX_PAGES = Number(process.env.MAX_PAGES || 600)
const ONLY = (process.env.ONLY_PATHS || '').split(',').map((s) => s.trim()).filter(Boolean)

// Where the crawl starts; every same-site public link found on these pages is followed too.
const SEEDS = [
  '/', '/about', '/community', '/community/projects', '/community/discussions', '/fishbowl',
  '/learn', '/learn/guide', '/articles', '/meetings', '/meetings/browse', '/exodology', '/exodology/preview',
  '/architecture', '/events', '/explore', '/resources', '/careers', '/press', '/support', '/contact',
  '/faq', '/privacy', '/terms', '/cookies', '/accessibility', '/tools/carbon-calculator', '/tools/water-calculator',
]

// File downloads and other non-pages
const SKIP_EXT = /\.(pdf|png|jpe?g|gif|svg|webp|ico|xml|txt|json|zip|docx?|xlsx?|pptx?|csv|ics|mp4|mp3)$/i

function sameSitePath(href: string): string | null {
  try {
    const u = new URL(href, SITE)
    const site = new URL(SITE)
    const host = (h: string) => h.replace(/^www\./, '')
    if (host(u.hostname) !== host(site.hostname)) return null
    const p = normalisePath(u.pathname)
    if (SKIP_EXT.test(p) || p.startsWith('/_next') || !isScreenshotPath(p)) return null
    return p
  } catch {
    return null
  }
}

async function settle(page: Page) {
  await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {})
  await page.evaluate(() => document.fonts?.ready).catch(() => {})
  // Pictures below the fold don't matter; give the ones in view, animations and the sky a moment
  await page.waitForTimeout(2500)
  await page.evaluate(() => window.scrollTo(0, 0)).catch(() => {})
  // Sage's floating button sits over every page; leave it out of the picture
  await page
    .addStyleTag({ content: 'button[aria-label="Open Sage"]{visibility:hidden!important}' })
    .catch(() => {})
}

async function main() {
  mkdirSync(join(OUT, 'shots'), { recursive: true })
  const browser = await chromium.launch()
  const context = await browser.newContext({
    viewport: PREVIEW_SIZE,
    deviceScaleFactor: 1.5,
    timezoneId: 'America/New_York',
    locale: 'en-US',
    colorScheme: 'light',
    userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36 ProjectExodusLinkPreview/1.0',
  })
  // Day theme, as most visitors see it; nothing else is stored, so every page is seen signed out
  await context.addInitScript(() => {
    try { localStorage.setItem('project_exodus_theme_prefs', JSON.stringify({ mode: 'light' })) } catch {}
  })

  const queue: string[] = []
  const seen = new Set<string>()
  const add = (p: string | null) => { if (p && !seen.has(p)) { seen.add(p); queue.push(p) } }
  if (ONLY.length) ONLY.forEach((p) => add(normalisePath(p)))
  else {
    SEEDS.forEach(add)
    // Articles and other pages listed in the sitemap
    try {
      const xml = await (await fetch(`${SITE}/sitemap.xml`)).text()
      for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) add(sameSitePath(m[1]))
    } catch (e) {
      console.warn('sitemap not read:', (e as Error).message)
    }
  }

  const manifest: Record<string, { path: string; file: string; capturedAt: string }> = {}
  const keysTaken = new Set<string>()
  const page = await context.newPage()
  let attempts = 0

  while (queue.length && Object.keys(manifest).length < MAX_PAGES && attempts < MAX_PAGES * 2) {
    const path = queue.shift()!
    attempts++
    try {
      const res = await page.goto(`${SITE}${path}`, { waitUntil: 'load', timeout: 45_000 })
      const finalPath = normalisePath(new URL(page.url()).pathname)
      if (!res || res.status() >= 400 || finalPath !== path) {
        console.log(`skip ${path} (${res?.status() ?? 'no response'}${finalPath !== path ? ` -> ${finalPath}` : ''})`)
        continue
      }
      await settle(page)
      if (!ONLY.length) {
        const hrefs = await page.$$eval('a[href]', (as) => as.map((a) => (a as HTMLAnchorElement).href))
        hrefs.forEach((h) => add(sameSitePath(h)))
      }
      const key = previewKey(path)
      if (keysTaken.has(key)) { console.log(`skip ${path} (same file name as another page)`); continue }
      keysTaken.add(key)
      const file = `shots/${key}.jpg`
      await page.screenshot({ path: join(OUT, file), type: 'jpeg', quality: 82 })
      manifest[path] = { path, file, capturedAt: new Date().toISOString() }
      console.log(`ok   ${path}`)
    } catch (e) {
      console.log(`fail ${path}: ${(e as Error).message.split('\n')[0]}`)
    }
  }

  await browser.close()
  writeFileSync(join(OUT, 'manifest.json'), JSON.stringify({ site: SITE, pages: manifest }, null, 2))
  console.log(`Captured ${Object.keys(manifest).length} pages.`)
  if (!Object.keys(manifest).length) process.exit(1)
}

main().catch((e) => { console.error(e); process.exit(1) })
