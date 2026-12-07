import { test, expect } from '@playwright/test'
import { watchPageErrors, waitForHydration, findDeadControls } from './fixtures/helpers'

/** The busiest pages on a phone, where the header and menus are different. */
const PHONE_PAGES = ['/', '/community/projects', '/exodology', '/learn', '/contact']

for (const path of PHONE_PAGES) {
  test(`${path} works on a phone`, async ({ page }) => {
    const errors = watchPageErrors(page)
    const response = await page.goto(path, { waitUntil: 'domcontentloaded' })
    expect(response?.status()).toBeLessThan(400)
    await waitForHydration(page)
    expect.soft(await findDeadControls(page), `buttons or links on ${path} that do nothing`).toEqual([])
    expect(errors, `uncaught script errors on ${path}`).toEqual([])
  })
}
