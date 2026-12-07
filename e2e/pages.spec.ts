import { test, expect } from '@playwright/test'
import { PUBLIC_PAGES, SEEDED_PAGES } from './fixtures/pages'
import { watchPageErrors, waitForHydration, findDeadControls } from './fixtures/helpers'

/**
 * Every key page, as a signed-out visitor in a real browser: it loads, shows
 * content, throws no script errors, has no buttons or links that do nothing,
 * and every internal link on it (including ones drawn by scripts, like menus)
 * leads to a page that loads.
 */

// Link results shared by the tests in one worker, so each link is checked once.
const linkStatus = new Map<string, number>()
const SKIP_LINK = /^\/(api|auth\/signout|_next)\//

for (const path of [...PUBLIC_PAGES, ...SEEDED_PAGES]) {
  test(`${path} loads with no script errors, dead buttons or broken links`, async ({ page, baseURL }) => {
    const errors = watchPageErrors(page)
    const response = await page.goto(path, { waitUntil: 'domcontentloaded' })
    expect(response?.status(), 'HTTP status').toBeLessThan(400)
    await expect(page.locator('body')).not.toBeEmpty()
    await expect(page).toHaveTitle(/\S/)
    await waitForHydration(page)

    const dead = await findDeadControls(page)
    expect.soft(dead, `buttons or links on ${path} that do nothing`).toEqual([])

    const origin = new URL(baseURL!).origin
    const hrefs = await page.$$eval('a[href]', (as) => as.map((a) => (a as HTMLAnchorElement).href))
    const internal = [...new Set(hrefs.filter((h) => h.startsWith(origin)).map((h) => new URL(h).pathname + new URL(h).search))]
      .filter((p) => !SKIP_LINK.test(p))
    const broken: string[] = []
    for (const link of internal) {
      if (!linkStatus.has(link)) {
        const res = await page.request.get(link, { failOnStatusCode: false, maxRedirects: 10, timeout: 30_000 })
        linkStatus.set(link, res.status())
      }
      const code = linkStatus.get(link)!
      if (code >= 400) broken.push(`${code} ${link}`)
    }
    expect.soft(broken, `broken links on ${path}`).toEqual([])
    expect(errors, `uncaught script errors on ${path}`).toEqual([])
  })
}
