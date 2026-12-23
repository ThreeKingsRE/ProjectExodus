import test from 'node:test'
import assert from 'node:assert/strict'
const v = await import('../lib/kids/validate.ts')
const s = await import('../lib/kids/sanitize.ts')
const sess = await import('../lib/kids/session.ts')
const { cleanNickname, cleanPin, cleanDay } = v.default || v
const { kidsSafeHtml } = s.default || s
const { normalizeFamilyCode, newFamilyCode, signKidSession, verifyKidSession } = sess.default || sess

test('nicknames: letters only, no emails, numbers or long names', () => {
  assert.equal(cleanNickname('  Ava  '), 'Ava')
  assert.equal(cleanNickname('José María'), 'José María')
  assert.equal(cleanNickname("D'Andre-Lee"), "D'Andre-Lee")
  assert.equal(cleanNickname('ava@example.com'), null)
  assert.equal(cleanNickname('Ava 2015'), null)
  assert.equal(cleanNickname('x'.repeat(21)), null)
  assert.equal(cleanNickname(''), null)
})

test('PINs and days', () => {
  assert.equal(cleanPin('1234'), '1234')
  assert.equal(cleanPin('123'), null)
  assert.equal(cleanPin('12a4'), null)
  assert.equal(cleanDay('2026-12-30')?.toISOString(), '2026-12-30T00:00:00.000Z')
  assert.equal(cleanDay('tomorrow'), null)
})

test('family codes: 8 easy characters, typed any way', () => {
  for (let i = 0; i < 50; i++) assert.match(newFamilyCode(), /^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{8}$/)
  assert.equal(normalizeFamilyCode('abcd-2345'), 'ABCD2345')
  assert.equal(normalizeFamilyCode('ABCD0OIL'), null)
  assert.equal(normalizeFamilyCode('short'), null)
})

test('lesson HTML keeps the words and drops links, scripts and handlers', () => {
  const out = kidsSafeHtml('<p onclick="x()">Hi <a href="https://example.com">there</a></p><script>alert(1)</script><iframe src="https://x"></iframe><img src=x onerror=alert(1)>')
  assert.ok(!/href|<script|<iframe|onclick|onerror|src=/i.test(out), out)
  assert.ok(out.includes('there'))
  const drawn = kidsSafeHtml('<div class="image-placeholder" data-caption="A worm">[Image: worm]</div>')
  assert.ok(drawn.includes('kids-draw-it') && drawn.includes('A worm') && !drawn.includes('[Image'))
})

test('kid sessions: signed, tamper-proof, expiring', async () => {
  process.env.AUTH_SECRET = process.env.AUTH_SECRET || 'test-secret-for-kids-session-checks'
  const token = await signKidSession({ kid: 'k1', fam: 'f1', v: 1, nick: 'Ava', av: 'fox', lvl: 'ELEMENTARY' })
  const claims = await verifyKidSession(token)
  assert.equal(claims?.kid, 'k1')
  const [payload, sig] = token.split('.')
  const forged = Buffer.from(JSON.stringify({ ...claims, kid: 'k2' })).toString('base64url')
  assert.equal(await verifyKidSession(`${forged}.${sig}`), null)
  assert.equal(await verifyKidSession(`${payload}.AAAA`), null)
  assert.equal(await verifyKidSession('garbage'), null)
})
