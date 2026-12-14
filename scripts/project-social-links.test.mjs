import test from 'node:test'
import assert from 'node:assert/strict'
const sl = await import('../lib/projects/social-links.ts')
const { normalizeSocialLink, normalizeSocialLinks, readSocialLinks } = sl.default || sl

test('a pasted link is cleaned to https and must match the platform', () => {
  assert.equal(normalizeSocialLink('facebook', 'facebook.com/riverknollrenewal'), 'https://facebook.com/riverknollrenewal')
  assert.equal(normalizeSocialLink('x', 'https://twitter.com/riverknoll'), 'https://twitter.com/riverknoll')
  assert.equal(normalizeSocialLink('youtube', 'https://www.youtube.com/@riverknoll'), 'https://www.youtube.com/@riverknoll')
  assert.equal(normalizeSocialLink('website', 'riverknollrenewal.org'), 'https://riverknollrenewal.org/')
  assert.equal(normalizeSocialLink('instagram', '  '), '')
})

test('wrong platform, other schemes and tricks are refused', () => {
  for (const [p, v] of [['facebook', 'instagram.com/x'], ['facebook', 'https://facebook.com.evil.com/x'], ['instagram', 'javascript:alert(1)'],
    ['x', 'http://x.com/a'], ['website', 'https://user:pass@example.org'], ['website', 'https://localhost'], ['linkedin', 42], ['tiktok', 'a'.repeat(400)]]) {
    assert.equal(normalizeSocialLink(p, v), null, `${p} ${String(v).slice(0, 30)}`)
  }
})

test('a set of links keeps good ones, drops empty ones, and reports the first bad one', () => {
  const ok = normalizeSocialLinks({ facebook: 'facebook.com/a', instagram: '', x: 'x.com/b', other: 'https://example.org' })
  assert.deepEqual(ok, { ok: true, links: { facebook: 'https://facebook.com/a', x: 'https://x.com/b' } })
  const bad = normalizeSocialLinks({ facebook: 'instagram.com/a' })
  assert.equal(bad.ok, false)
  assert.match(bad.error, /Facebook/)
  assert.equal(normalizeSocialLinks([]).ok, false)
})

test('saved links that no longer validate are dropped when read', () => {
  assert.deepEqual(readSocialLinks({ socialLinks: { facebook: 'https://facebook.com/a', x: 'https://evil.com/x' } }), { facebook: 'https://facebook.com/a' })
  assert.deepEqual(readSocialLinks(null), {})
})
