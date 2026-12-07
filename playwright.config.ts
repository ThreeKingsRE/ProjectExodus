import { defineConfig, devices } from '@playwright/test'

/**
 * End-to-end tests.
 *
 * By default they build nothing and start `next start` on port 3100 against the
 * production build in .next/ (CI builds it first, with a throwaway Postgres).
 * Set E2E_BASE_URL to test an already running site instead, e.g. a Vercel
 * preview; tests that need the seeded test data skip themselves there.
 */
const PORT = Number(process.env.E2E_PORT || 3100)
const externalBaseURL = process.env.E2E_BASE_URL?.replace(/\/$/, '')
const baseURL = externalBaseURL || `http://localhost:${PORT}`
const bypass = process.env.VERCEL_AUTOMATION_BYPASS_SECRET

export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.spec.ts',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  timeout: 45_000,
  expect: { timeout: 10_000 },
  reporter: process.env.CI
    ? [['github'], ['list'], ['html', { open: 'never', outputFolder: 'playwright-report' }]]
    : [['list']],
  use: {
    baseURL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    // Lets the tests through Vercel's deployment protection when a preview is tested.
    extraHTTPHeaders: bypass ? { 'x-vercel-protection-bypass': bypass, 'x-vercel-set-bypass-cookie': 'true' } : undefined,
  },
  projects: [
    { name: 'site', testIgnore: '**/*.mobile.spec.ts', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', testMatch: '**/*.mobile.spec.ts', use: { ...devices['Pixel 7'] } },
  ],
  webServer: externalBaseURL
    ? undefined
    : {
        command: `npx next start -p ${PORT}`,
        url: `${baseURL}/robots.txt`,
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
        stdout: 'ignore',
        stderr: 'pipe',
      },
})
