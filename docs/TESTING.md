# Testing and CI

Every pull request and every push to the live branch runs `.github/workflows/ci.yml`
on GitHub's machines. Nothing in it calls projxodus.com or uses Vercel's allowance.

## What runs

| Job | What it checks |
| --- | --- |
| **Checks (types, lint, unit tests)** | Generated files are up to date, `tsc` type check, ESLint (`npm run lint:ci`), and `npm test` (all unit tests in `scripts/*.test.mjs` and `scripts/test-*.mjs`). |
| **Build and browser tests** | Starts a throwaway Postgres, creates the schema, seeds test data (`e2e/seed.ts`), runs the production build, starts it, and runs the Playwright tests in `e2e/`. |
| **Dependency audit (report only)** | `npm audit` on production dependencies, shown in the job summary. Does not block merges. |

The browser tests (`e2e/`):

- `links.spec.ts`: crawls the site as a signed-out visitor and fails on any internal link, image, script or stylesheet that does not load, on links that go nowhere (`href=""`, `javascript:`), on a missing page that isn't a 404, and checks robots.txt and the sitemap.
- `pages.spec.ts`: opens every key page in Chrome; fails on script errors, on buttons or links that do nothing when pressed, and on broken links drawn by scripts (menus). `pages.mobile.spec.ts` does the same on a phone-sized screen.
- `contact.spec.ts`: the contact form end to end. No email is ever sent: the browser tests stub the API, and the API tests run with no email provider configured.
- `members.spec.ts`: sign-in (and a wrong password), public vs hidden initiatives, Exodology lessons locked for visitors and open for members, member-only pages, the forum.

## Running locally

```bash
npm test                      # unit tests
npx playwright install chromium
# Needs a local Postgres you can throw away:
export DATABASE_URL=postgresql://postgres@localhost:5432/exodus_test AUTH_SECRET=dev AUTH_TRUST_HOST=true CONTACT_EMAIL=test@example.com
npx prisma db push && npm run e2e:seed && npx next build
npm run test:e2e
```

`e2e/seed.ts` refuses to run unless `DATABASE_URL` points at a local database.

To test an already running site instead (for example a Vercel preview), set
`E2E_BASE_URL`. Tests that need the seeded data skip themselves. Protected
previews also need `VERCEL_AUTOMATION_BYPASS_SECRET`.

## Adding a page

Add public pages to `PUBLIC_PAGES` in `e2e/fixtures/pages.ts` so they get the
page, button and link checks.

<!-- CI trigger check, safe to ignore -->
