// Which link-preview pictures the screenshot job may keep instead of opening the page again.
// Opening a page costs a visit on the live site, so pages that rarely or never change are
// photographed less often than the rest. Pure rules, shared by the job and the tests.

export interface Shot { path: string; file: string; capturedAt: string }

const DAY = 24 * 60 * 60 * 1000

/** How many days a page's picture stays good. 0 = take a new one on every run. */
export function keepDays(path: string): number {
  // A published file version never changes; a new version gets its own address
  if (/^\/community\/projects\/[^/]+\/preview\/[^/]+$/.test(path)) return 365
  // About 320 place pages with the same layout. The job runs on the 1st, 15th and 28th, so 25 days means once a month
  if (/^\/meetings\/[^/]+$/.test(path) && path !== '/meetings/browse') return 25
  return 0
}

/** The pictures from the last run that are still good, by page. Anything unreadable is simply taken again. */
export function reusableShots(pages: unknown, now = new Date()): Record<string, Shot> {
  const kept: Record<string, Shot> = {}
  if (!pages || typeof pages !== 'object') return kept
  for (const [path, value] of Object.entries(pages as Record<string, Partial<Shot> | null>)) {
    if (!value || typeof value.file !== 'string' || typeof value.capturedAt !== 'string') continue
    // Only a plain picture file inside shots/, so a damaged list can't point anywhere else
    if (!/^shots\/[a-z0-9._-]+\.jpg$/.test(value.file) || value.file.includes('..')) continue
    const age = now.getTime() - new Date(value.capturedAt).getTime()
    if (age >= 0 && age < keepDays(path) * DAY) kept[path] = { path, file: value.file, capturedAt: value.capturedAt }
  }
  return kept
}
