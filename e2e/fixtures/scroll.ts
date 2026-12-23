import { test, expect, type Page } from '@playwright/test'
import { E2E } from './data'
import { seeded } from './pages'
import { signIn, waitForHydration } from './helpers'

const y = (page: Page) => page.evaluate(() => Math.round(window.scrollY))

/** Opens a page and scrolls partway down, as a reader would have. */
async function readTo(page: Page, path: string, top: number) {
  await page.goto(path)
  await waitForHydration(page)
  await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), top)
  await expect.poll(() => y(page)).toBe(top)
  // Let the page record the position (it listens for the scroll event)
  await page.waitForTimeout(100)
}

/** The page is at `top`, and still there once everything has had time to settle. */
async function expectToStayAt(page: Page, top: number) {
  await expect.poll(async () => Math.abs((await y(page)) - top), { message: `scrolled to ${top}` }).toBeLessThanOrEqual(2)
  await page.waitForTimeout(800)
  expect(Math.abs((await y(page)) - top), `still at ${top}`).toBeLessThanOrEqual(2)
}

/** The section's top edge is near the top of the screen (sections leave room for the header). */
async function expectAtSection(page: Page, id: string) {
  const top = () => page.evaluate((id) => document.getElementById(id)?.getBoundingClientRect().top ?? NaN, id)
  await expect.poll(async () => Math.abs((await top()) - 50), { message: `#${id} at the top of the screen` }).toBeLessThanOrEqual(60)
  await page.waitForTimeout(800)
  expect(Math.abs((await top()) - 50), `#${id} still there`).toBeLessThanOrEqual(60)
}

/** Follows the logo's link from wherever the page is. A real click would first scroll up to reach it. */
const goHome = async (page: Page) => {
  await page.locator('header a[href="/"]').first().dispatchEvent('click')
  await page.waitForURL('/')
}

/** Where pages sit when they open (lib/hooks/useScrollPosition.ts). Run for a desktop and a phone screen. */
export function scrollTests() {
  for (const from of [50, 1500]) {
    test(`a link opens the next page at the top (from ${from}px down)`, async ({ page }) => {
      await readTo(page, '/terms', from)
      await goHome(page)
      await expectToStayAt(page, 0)
    })
  }

  test('Back and Forward return to the same spot after following links', async ({ page }) => {
    await readTo(page, '/terms', 1500)
    await goHome(page)
    await expectToStayAt(page, 0)
    // Past its loading state, so the content arriving doesn't move the page
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollHeight)).toBeGreaterThan(3000)
    await page.evaluate(() => window.scrollTo({ top: 700, behavior: 'instant' }))
    await page.waitForTimeout(100)
    await page.goBack()
    await page.waitForURL('/terms')
    await expectToStayAt(page, 1500)
    await page.goForward()
    await page.waitForURL('/')
    await expectToStayAt(page, 700)
  })

  test("a page's own back button returns to the same spot too", async ({ page }) => {
    await readTo(page, '/exodology/research', 300)
    await page.locator('main a[href="/exodology/research/papers"]').first().dispatchEvent('click')
    await page.waitForURL('/exodology/research/papers')
    await expectToStayAt(page, 0)
    await page.getByRole('link', { name: 'Back', exact: true }).dispatchEvent('click')
    await page.waitForURL('/exodology/research')
    await expectToStayAt(page, 300)
  })

  test('two visits to the same page each keep their own spot', async ({ page }) => {
    await readTo(page, '/terms', 1500)
    await goHome(page)
    await page.locator('footer a[href="/terms"]').first().dispatchEvent('click')
    await page.waitForURL('/terms')
    await expectToStayAt(page, 0)
    await page.evaluate(() => window.scrollTo({ top: 600, behavior: 'instant' }))
    await page.waitForTimeout(100)
    for (const [steps, top] of [[-2, 1500], [2, 600], [-2, 1500], [2, 600]]) {
      await page.evaluate((steps) => history.go(steps), steps)
      await expectToStayAt(page, top)
    }
  })

  test('Back returns to the same spot after a full page load, and so does reload', async ({ page }) => {
    await readTo(page, '/terms', 1500)
    await page.goto('/contact')
    await expectToStayAt(page, 0)
    await page.goBack()
    await expectToStayAt(page, 1500)
    await page.reload()
    await expectToStayAt(page, 1500)
  })

  // Otherwise the browser glides down from the top while it restores a page on Back or reload
  test.describe('smooth scrolling', () => {
    test('is on once the page is in place', async ({ page }) => {
      await page.goto('/terms')
      await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'smooth')
    })

    test.describe('as the page arrives', () => {
      test.use({ javaScriptEnabled: false })
      test('is still off', async ({ page }) => {
        await page.goto('/terms')
        await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto')
      })
    })
  })

  test('Back returns to the same spot after a careers tab, which scrolls up before it leaves', async ({ page }) => {
    await page.goto('/career/explore')
    await waitForHydration(page)
    // The test data has too few posts to scroll through
    await page.addStyleTag({ content: 'body { min-height: 3000px }' })
    await page.evaluate(() => window.scrollTo({ top: 900, behavior: 'instant' }))
    await page.waitForTimeout(100)
    await page.locator('a[href="/career"]:visible').first().dispatchEvent('click')
    await page.waitForURL('/career')
    await expectToStayAt(page, 0)
    await page.goBack()
    await page.waitForURL('/career/explore')
    await expectToStayAt(page, 900)
  })

  test('a #section address opens at that section', async ({ page }) => {
    await page.goto('/about#today')
    await expectAtSection(page, 'today')
  })

  test('a link to a #section on another page opens at that section', async ({ page }) => {
    await page.goto('/contact')
    await waitForHydration(page)
    await page.locator('footer a[href="/about#today"]').click()
    await page.waitForURL('/about#today')
    await expectAtSection(page, 'today')
  })

  test('a workspace link to a heading opens there without jitter, and Back returns to where the reader went', async ({ page }) => {
    test.skip(!seeded, 'needs the seeded test data')
    const heading = `/initiatives/${E2E.publicInitiative.slug}?tab=overview#decisions`
    await signIn(page, '/contact')
    await page.addInitScript(() => {
      const passed: number[] = []
      Object.assign(window, { passed })
      const look = () => {
        if (passed.at(-1) !== Math.round(window.scrollY)) passed.push(Math.round(window.scrollY))
        requestAnimationFrame(look)
      }
      look()
    })
    await page.goto(heading)
    await expect(page.locator('#decisions')).toBeInViewport()
    // The test initiative is short: room to scroll the heading to the top
    await page.addStyleTag({ content: 'body { min-height: 4000px }' })
    await page.waitForTimeout(2500)
    expect(Math.abs((await page.evaluate(() => document.getElementById('decisions')?.getBoundingClientRect().top ?? NaN)) - 50)).toBeLessThanOrEqual(60)
    // Down to the heading, with content above it arriving on the way: not back and forth between two places
    const turns = await page.evaluate(() => {
      const { passed } = window as unknown as { passed: number[] }
      return passed.filter((top, i) => i > 1 && Math.sign(top - passed[i - 1]) !== Math.sign(passed[i - 1] - passed[i - 2])).length
    })
    expect(turns, 'changes of direction').toBeLessThanOrEqual(3)
    await page.mouse.move(150, 300)
    await page.mouse.wheel(0, 700)
    await page.waitForTimeout(500)
    const spot = await y(page)
    await page.reload()
    await page.addStyleTag({ content: 'body { min-height: 4000px }' })
    await expectToStayAt(page, spot)
    await page.locator('header a[href="/"]').first().dispatchEvent('click')
    await page.waitForURL('/')
    await page.goBack()
    await page.waitForURL(heading)
    await expectToStayAt(page, spot)
  })

  test.describe('content that is only drawn after a fetch', () => {
    test.skip(!seeded, 'needs the seeded test data')
    const initiative = `/community/projects/${E2E.publicInitiative.slug}`
    const address = `${initiative}#meetings`

    test.beforeEach(async ({ page }) => {
      await page.route('**/api/projects/*/meetings', async (route) => {
        await new Promise((resolve) => setTimeout(resolve, 1500))
        const startAt = new Date(Date.now() + 86_400_000).toISOString()
        const meeting = { id: 'e2e', title: 'E2E meeting', description: null, location: null, joinUrl: null, provider: null, startAt, endAt: null, allDay: false, going: 0, calendar: { google: '#', outlook: '#', ics: '#' } }
        await route.fulfill({ json: { success: true, data: { meetings: [meeting] } } })
      })
    })

    test('does not move a page that Back returned to', async ({ page }) => {
      await page.goto(initiative)
      await expect(page.locator('#meetings')).toBeVisible()
      await page.evaluate(() => window.scrollTo({ top: 600, behavior: 'instant' }))
      await page.waitForTimeout(100)
      await page.goto('/contact')
      await page.goBack()
      await expect(page.locator('#meetings')).toBeAttached()
      await expectToStayAt(page, 600)
    })

    test('is scrolled to when the address names it', async ({ page }) => {
      await page.goto(address)
      await expect(page.locator('#meetings')).toBeVisible()
      await expect(page.locator('#meetings')).toBeInViewport()
      expect(await y(page)).toBeGreaterThan(100)
    })

    test('does not pull back a reader who has started scrolling', async ({ page }) => {
      await page.goto(address)
      await waitForHydration(page)
      await page.mouse.move(150, 300)
      await page.mouse.wheel(0, 60)
      await expect(page.locator('#meetings')).toBeAttached()
      await page.waitForTimeout(500)
      expect(await y(page)).toBeLessThanOrEqual(60)
    })
  })
}
