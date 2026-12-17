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
  for (const p of ['/settings', '/messages/abc', '/auth/signin', '/career/someone', '/community/users/1', '/learn/topics/x/print', '/articles/write'])
    assert.equal(isScreenshotPath(p), false, p)
  for (const p of ['/', '/careers', '/community', '/community/projects/riverknoll-renewal', '/learn/modules/composting'])
    assert.equal(isScreenshotPath(p), true, p)
})
