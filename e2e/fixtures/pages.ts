import { E2E } from './data'

/** True when the tests run against the local CI server that has the seeded test data. */
export const seeded = !process.env.E2E_BASE_URL

/** Pages a signed-out visitor can open. Each must load, render and have no dead links or buttons. */
export const PUBLIC_PAGES = [
  '/',
  '/about',
  '/contact',
  '/careers',
  '/faq',
  '/support',
  '/press',
  '/privacy',
  '/terms',
  '/cookies',
  '/accessibility',
  '/explore',
  '/community',
  '/community/projects',
  '/community/discussions',
  '/fishbowl',
  '/exodology',
  '/learn',
  '/learn/guide',
  '/articles',
  '/products',
  '/meetings',
  '/auth/signin',
  '/auth/signup',
]

/** Pages that exist only with the seeded test data. */
export const SEEDED_PAGES = seeded ? [`/community/projects/${E2E.publicInitiative.slug}`] : []

/** Where the link crawl starts. */
export const CRAWL_SEEDS = [...PUBLIC_PAGES, ...SEEDED_PAGES]
