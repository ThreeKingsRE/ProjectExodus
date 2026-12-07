import { test, expect } from '@playwright/test'
import { seeded } from './fixtures/pages'
import { waitForHydration } from './fixtures/helpers'

/**
 * The contact form. No email is ever sent: the browser tests stub the API,
 * and the API tests run where no email provider is configured.
 */

async function fillForm(page: import('@playwright/test').Page) {
  await page.goto('/contact')
  await waitForHydration(page)
  await page.getByPlaceholder('John Doe').fill('Test Visitor')
  await page.getByPlaceholder('john@example.com').fill('visitor@example.com')
  await page.getByPlaceholder('How can we help you?').fill('Automated test')
  await page.getByPlaceholder(/Tell us more/).fill('This message comes from the automated tests and is never sent.')
}

test('a visitor can send a message and sees a confirmation', async ({ page }) => {
  let sent: Record<string, string> | null = null
  await page.route('**/api/contact', async (route) => {
    sent = route.request().postDataJSON()
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ success: true }) })
  })
  await fillForm(page)
  await page.getByRole('button', { name: /send message/i }).click()
  await expect(page.getByText('Message sent')).toBeVisible()
  expect(sent).toMatchObject({ name: 'Test Visitor', email: 'visitor@example.com', subject: 'Automated test', website: '' })
})

test('a visitor sees the reason when the message cannot be sent', async ({ page }) => {
  await page.route('**/api/contact', (route) =>
    route.fulfill({ status: 503, contentType: 'application/json', body: JSON.stringify({ success: false, error: 'Messages can’t be sent right now. Please try again later.' }) })
  )
  await fillForm(page)
  await page.getByRole('button', { name: /send message/i }).click()
  // The form's own alert, not Next.js's hidden route announcer (also role="alert").
  await expect(page.locator('form [role="alert"]')).toContainText('can’t be sent right now')
})

test.describe('contact API', () => {
  // Only against the local test server, which has no email provider configured.
  test.skip(!seeded, 'needs the local test server')

  let n = 0
  const post = (request: import('@playwright/test').APIRequestContext, data: Record<string, string>) =>
    // A different address per call keeps the form's rate limit (5 an hour) out of the way.
    request.post('/api/contact', { data, headers: { 'x-forwarded-for': `203.0.113.${++n + Math.floor(Math.random() * 200)}` }, failOnStatusCode: false })

  const valid = { name: 'Test Visitor', email: 'visitor@example.com', subject: 'Automated test', message: 'Never sent.' }

  test('rejects a message with a missing field or a bad email address', async ({ request }) => {
    const missing = await post(request, { ...valid, message: '' })
    expect(missing.status()).toBe(400)
    const badEmail = await post(request, { ...valid, email: 'not-an-email' })
    expect(badEmail.status()).toBe(400)
    expect((await badEmail.json()).error).toMatch(/valid email/i)
  })

  test('quietly accepts and drops spam that fills the hidden field', async ({ request }) => {
    const res = await post(request, { ...valid, website: 'http://spam.example' })
    expect(res.status()).toBe(200)
    expect((await res.json()).success).toBe(true)
  })

  test('a valid message reaches the email step and reports honestly when email is not set up', async ({ request }) => {
    const res = await post(request, valid)
    expect(res.status()).toBe(503)
    expect((await res.json()).success).toBe(false)
  })
})
