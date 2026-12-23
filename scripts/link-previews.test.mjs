import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { pageFolders, routeOf } from './link-previews/write-image-routes.mjs'
// Same pattern as the other tests: under tsx a .ts module can load as CommonJS
const keyModule = await import('../lib/link-previews/key.ts')
const { isScreenshotPath, normalisePath, previewKey, screenshotUrl } = keyModule.default || keyModule

test('every page has its own link-preview picture route', () => {
  const missing = [join(process.cwd(), 'app'), ...pageFolders()]
    .filter((dir) => existsSync(join(dir, 'page.tsx')) && !existsSync(join(dir, 'opengraph-image.tsx')))
  assert.deepEqual(missing, [], 'Run: node scripts/link-previews/write-image-routes.mjs')
})

test('route paths come from the folders', () => {
  assert.equal(routeOf(join(process.cwd(), 'app')).path, '/')
  assert.equal(routeOf(join(process.cwd(), 'app/community/projects/[slug]')).path, '/community/projects/${p.slug}')
})

test('paths and file names', () => {
  assert.equal(normalisePath('/community/'), '/community')
  assert.equal(normalisePath('community?x=1#top'), '/community')
  assert.equal(previewKey('/'), 'home')
  assert.equal(previewKey('/community/projects/riverknoll-renewal'), 'community__projects__riverknoll-renewal')
  assert.equal(previewKey('/Learn/Topics/Água Doce'), 'learn__topics___gua_doce')
  assert.match(screenshotUrl('/community'), /\/link-previews\/shots\/community\.jpg$/)
})

test('private pages are never screenshotted', () => {
  for (const p of ['/settings', '/messages/abc', '/auth/signin', '/career/someone', '/community/users/1', '/learn/topics/x/print', '/articles/write', '/kids/signin', '/kids/start', '/kids/me', '/kids/grown-ups/confirm', '/my/kids'])
    assert.equal(isScreenshotPath(p), false, p)
  for (const p of ['/', '/careers', '/community', '/community/projects/riverknoll-renewal', '/learn/modules/composting'])
    assert.equal(isScreenshotPath(p), true, p)
})

test('pictures that cannot have changed are kept, and everything else is taken again', async () => {
  const m = await import('../lib/link-previews/reuse.ts')
  const { keepDays, reusableShots } = m.default || m
  assert.equal(keepDays('/community/projects/riverknoll-renewal/preview/feasibility-v24.4'), 365)
  assert.equal(keepDays('/meetings/alabama'), 25)
  for (const path of ['/', '/meetings', '/meetings/browse', '/community/projects/riverknoll-renewal', '/articles/a', '/community/projects/x/details/tour']) assert.equal(keepDays(path), 0, path)
  const now = new Date('2026-12-28T05:17:00Z')
  const shot = (file, capturedAt) => ({ path: 'x', file, capturedAt })
  const kept = reusableShots({
    '/meetings/alabama': shot('shots/meetings__alabama.jpg', '2026-12-21T23:40:00Z'),
    '/meetings/alaska': shot('shots/meetings__alaska.jpg', '2026-12-01T05:20:00Z'),
    '/about': shot('shots/about.jpg', '2026-12-27T05:20:00Z'),
    '/meetings/escape': shot('shots/../../etc.jpg', '2026-12-27T05:20:00Z'),
    '/meetings/future': shot('shots/meetings__future.jpg', '2027-12-27T05:20:00Z'),
    '/meetings/odd': null,
    '/meetings/undated': shot('shots/meetings__undated.jpg', 'never'),
  }, now)
  assert.deepEqual(Object.keys(kept), ['/meetings/alabama'])
  for (const bad of [null, undefined, 'x', 5, []]) assert.deepEqual(reusableShots(bad, now), {})
})
