import { test, expect, type APIRequestContext } from '@playwright/test'
import { CRAWL_SEEDS } from './fixtures/pages'

/**
 * Crawls the site the way a signed-out visitor (or a search engine) would and
 * fails on any internal link, image, script or stylesheet that does not load.
 * Uses plain HTTP requests, no browser, so it is fast.
 */

const MAX_PAGES = Number(process.env.E2E_CRAWL_MAX_PAGES || 400)
// Directory-style sections with thousands of generated pages (e.g. one per town).
// A few of each are enough to prove the template works.
const MAX_PER_SECTION = 8
const SECTIONS_WITH_MANY_PAGES = ['/meetings/', '/learn/topics/', '/products/', '/articles/', '/community/users/']
const SKIP = [/^\/api\//, /^\/auth\/signout/, /^\/_next\/image/, /^\/cdn-cgi\//]
const NOT_HTML = /\.(pdf|ics|zip|xlsx?|csv|docx?|pptx?|png|jpe?g|gif|webp|avif|svg|ico|mp4|webm|txt|xml|json|js|css|woff2?)$/i

type Source = { from: string; kind: string }

function attrValues(html: string, tag: string, attr: string): string[] {
  const out: string[] = []
  const re = new RegExp(`<${tag}\\b[^>]*?\\s${attr}="([^"]*)"`, 'gi')
  for (const m of html.matchAll(re)) out.push(m[1].replace(/&amp;/g, '&'))
  return out
}

function stylesheetHrefs(html: string): string[] {
  const out: string[] = []
  for (const m of html.matchAll(/<link\b[^>]*>/gi)) {
    if (!/rel="stylesheet"/i.test(m[0])) continue
    const href = m[0].match(/\shref="([^"]*)"/i)
    if (href) out.push(href[1].replace(/&amp;/g, '&'))
  }
  return out
}

function sectionOf(path: string) {
  return SECTIONS_WITH_MANY_PAGES.find((s) => path.startsWith(s) && path.length > s.length)
}

async function status(request: APIRequestContext, url: string) {
  // GET, not HEAD: some routes only answer GET.
  const res = await request.get(url, { maxRedirects: 10, failOnStatusCode: false, timeout: 30_000 })
  return { res, code: res.status() }
}

test('every internal link, image, script and stylesheet loads for a signed-out visitor', async ({ request, baseURL }) => {
  test.setTimeout(10 * 60_000)
  const origin = new URL(baseURL!).origin
  const queue: string[] = [...CRAWL_SEEDS]
  const seen = new Map<string, Source>(CRAWL_SEEDS.map((p) => [p, { from: '(start)', kind: 'page' }]))
  const assets = new Map<string, Source>()
  const perSection = new Map<string, number>()
  const broken: string[] = []
  const deadHrefs: string[] = []
  let crawled = 0

  const enqueue = (raw: string, from: string, kind: string) => {
    let url: URL
    try {
      url = new URL(raw, origin + from)
    } catch {
      broken.push(`${kind} "${raw}" on ${from}: not a valid URL`)
      return
    }
    if (url.origin !== origin) return
    const path = url.pathname + url.search
    if (SKIP.some((re) => re.test(url.pathname))) return
    if (kind !== 'link' || NOT_HTML.test(url.pathname)) {
      if (!assets.has(path)) assets.set(path, { from, kind })
      return
    }
    if (seen.has(path)) return
    const section = sectionOf(url.pathname)
    if (section) {
      const n = perSection.get(section) ?? 0
      if (n >= MAX_PER_SECTION) return
      perSection.set(section, n + 1)
    }
    seen.set(path, { from, kind })
    queue.push(path)
  }

  while (queue.length && crawled < MAX_PAGES) {
    const path = queue.shift()!
    if (process.env.E2E_CRAWL_LOG) console.log(`-> ${path}`)
    const started = Date.now()
    const { res, code } = await status(request, path)
    crawled++
    if (process.env.E2E_CRAWL_LOG) console.log(`${code} ${Date.now() - started}ms ${path}`)
    if (code >= 400) {
      const src = seen.get(path)!
      broken.push(`${code} ${path} (linked from ${src.from})`)
      continue
    }
    const type = res.headers()['content-type'] || ''
    if (!type.includes('text/html')) continue
    const finalPath = new URL(res.url()).pathname
    const html = await res.text()

    for (const href of attrValues(html, 'a', 'href')) {
      const h = href.trim()
      if (h === '' || /^javascript:/i.test(h)) {
        deadHrefs.push(`link with href="${h}" on ${finalPath}`)
        continue
      }
      if (/^(mailto:|tel:|sms:|#)/i.test(h)) continue
      enqueue(h, finalPath, 'link')
    }
    for (const src of attrValues(html, 'img', 'src')) if (!src.startsWith('data:')) enqueue(src, finalPath, 'image')
    for (const src of attrValues(html, 'script', 'src')) enqueue(src, finalPath, 'script')
    for (const href of stylesheetHrefs(html)) enqueue(href, finalPath, 'stylesheet')
  }

  for (const [path, src] of assets) {
    const { code } = await status(request, path)
    if (code >= 400) broken.push(`${code} ${src.kind} ${path} (on ${src.from})`)
  }

  test.info().annotations.push({ type: 'crawl', description: `${crawled} pages and ${assets.size} files checked` })
  console.log(`Link crawl: ${crawled} pages and ${assets.size} files checked`)
  expect(crawled, 'the crawl should reach a meaningful part of the site').toBeGreaterThan(CRAWL_SEEDS.length)
  expect(deadHrefs, 'links that go nowhere').toEqual([])
  expect(broken, 'broken internal links and files').toEqual([])
})

test('a missing page returns 404, not an error or a blank 200', async ({ request }) => {
  const res = await request.get('/this-page-does-not-exist-e2e', { failOnStatusCode: false })
  expect(res.status()).toBe(404)
})

test('robots.txt and sitemap.xml are served', async ({ request }) => {
  const robots = await request.get('/robots.txt')
  expect(robots.ok()).toBeTruthy()
  expect(await robots.text()).toMatch(/User-agent/i)
  const sitemap = await request.get('/sitemap.xml')
  expect(sitemap.ok()).toBeTruthy()
  expect(await sitemap.text()).toContain('<urlset')
})
