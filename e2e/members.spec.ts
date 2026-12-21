import { test, expect } from '@playwright/test'
import { E2E } from './fixtures/data'
import { seeded } from './fixtures/pages'
import { signIn, fillSignInForm, waitForHydration, watchPageErrors } from './fixtures/helpers'

/** Sign-in, initiatives, Exodology lessons and the forum, with the seeded test data. */
test.skip(!seeded, 'needs the local test server and its seeded data')

const LESSON = '/exodology/paths/foundations/lessons/f-m1-l1'

test.describe('signed out', () => {
  test('a public initiative shows its overview', async ({ page }) => {
    await page.goto(`/community/projects/${E2E.publicInitiative.slug}`)
    await expect(page.getByRole('heading', { name: E2E.publicInitiative.name }).first()).toBeVisible()
    await expect(page.getByText(E2E.publicInitiative.layoutConfig.publicStory)).toBeVisible()
  })

  test('a hidden initiative sends the visitor to sign in and shows nothing', async ({ page }) => {
    await page.goto(`/community/projects/${E2E.hiddenInitiative.slug}`)
    await expect(page).toHaveURL(/\/auth\/signin/)
    await expect(page.getByText(E2E.hiddenInitiative.name)).toHaveCount(0)
  })

  test('the public initiatives list loads', async ({ page }) => {
    const res = await page.goto('/community/projects')
    expect(res?.status()).toBeLessThan(400)
  })

  test('an Exodology lesson sends the visitor to sign in and back', async ({ page }) => {
    // Courses need an account: the visitor lands on sign in, which returns them to the lesson
    await page.goto(LESSON)
    await expect(page).toHaveURL(/\/auth\/signin\?callbackUrl=/)
    expect(decodeURIComponent(new URL(page.url()).searchParams.get('callbackUrl') ?? '')).toBe(LESSON)
  })

  test('member pages send the visitor to sign in', async ({ page }) => {
    for (const path of ['/dashboard', '/settings', '/community/forum']) {
      await page.goto(path)
      await expect(page, path).toHaveURL(/\/auth\/signin/)
    }
  })

  test('a wrong password is refused with a clear message', async ({ page }) => {
    await page.goto('/auth/signin')
    await waitForHydration(page)
    await fillSignInForm(page, E2E.member.email, 'wrong-password')
    await expect(page.getByText('Invalid email or password')).toBeVisible()
    await expect(page).toHaveURL(/\/auth\/signin/)
  })
})

test.describe('signed in', () => {
  test('a member can sign in and reach the dashboard', async ({ page }) => {
    const errors = watchPageErrors(page)
    await signIn(page, '/dashboard')
    // /dashboard forwards straight on to My Volition once the page loads, so either address means the member got in.
    await expect(page).toHaveURL(/\/(dashboard|my\/volition)(\/|$|\?)/)
    expect(errors).toEqual([])
  })

  test('a member can open an Exodology lesson', async ({ page }) => {
    await signIn(page, '/')
    await page.goto(LESSON)
    await expect(page.getByText('What is Exodology?').first()).toBeVisible()
    await expect(page.getByRole('heading', { name: /sign in to access this lesson/i })).toHaveCount(0)
  })

  test('a member can open their initiative workspace', async ({ page }) => {
    await signIn(page, '/')
    await page.goto(`/community/projects/${E2E.hiddenInitiative.slug}`)
    await expect(page).not.toHaveURL(/\/auth\/signin/)
    await expect(page.getByText(E2E.hiddenInitiative.name).first()).toBeVisible()
  })

  test('a member can read the forum', async ({ page }) => {
    await signIn(page, '/')
    await page.goto(`/community/forum/${E2E.forum.categorySlug}`)
    await expect(page.getByText(E2E.forum.postTitle).first()).toBeVisible()
  })
})
