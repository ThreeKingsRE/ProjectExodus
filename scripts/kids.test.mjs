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

const gb = await import('../lib/kids/guide-build.ts')
const { guideFromHtml } = gb.default || gb
const { cleanTeacherNote } = v.default || v

test('teaching guides come from the lesson itself', () => {
  const html = `<div class="lesson-content"><h2>Sunny's Trip</h2><p>A <strong>solar panel</strong> catches light.</p>
    <blockquote class="scavenger-quote"><p>"The sun gives us free energy."</p><cite>— Key point</cite></blockquote>
    <h3>How It Works</h3><p>Light hits the cells.</p>
    <div class="image-placeholder" data-caption="Sunny landing on a roof">[Image]</div>
    <div class="fun-fact"><h4>Fun Fact!</h4><p>The sun is huge.</p></div>
    <h3>Be a Solar Detective!</h3><p>Go find:</p><ul><li>A roof with panels</li><li>A solar calculator</li></ul></div>`
  const g = guideFromHtml('l1', 'Sunshine', 15, html)
  assert.deepEqual(g.parts, ["Sunny's Trip", 'How It Works', 'Be a Solar Detective!'])
  assert.deepEqual(g.bigIdeas, ['The sun gives us free energy.'])
  assert.deepEqual(g.words, ['solar panel'])
  assert.deepEqual(g.drawIt, ['Sunny landing on a roof'])
  assert.deepEqual(g.wonder, ['The sun is huge.'])
  assert.equal(g.activities[0].title, 'Be a Solar Detective!')
  assert.ok(g.activities[0].steps.includes('A solar calculator'))
  assert.ok(g.ask.some(q => q.includes('How It Works')))
  assert.ok(!g.ask.some(q => q.includes('Detective')), 'activity sections are not asked as recall questions')
})

test('teaching notes: trimmed, capped, never empty', () => {
  assert.equal(cleanTeacherNote('  loved   it \n\n\n\nmore  '), 'loved it\n\nmore')
  assert.equal(cleanTeacherNote('   '), null)
  assert.equal(cleanTeacherNote(42), null)
  assert.equal(cleanTeacherNote('x'.repeat(1200)).length, 1000)
})

test('Willow Bend stories: every kids lesson has a calm, sourced, right-level story', async () => {
  const { spawnSync } = await import('node:child_process')
  const r = spawnSync('npx', ['tsx', 'scripts/kids-stories-check.ts', '--strict'], { encoding: 'utf8' })
  assert.equal(r.status, 0, r.stdout + r.stderr)
})

test('story chapters render as lessons, guides and picture books', async () => {
  const { KIDS_STORIES } = await import('../data/kids-stories/index.ts')
  const r = await import('../lib/kids/story/render.ts')
  const e = KIDS_STORIES['renewable-energy'].sprouts['solar-power-basics']
  assert.ok(e)
  const html = r.storyHtml(e)
  assert.ok(html.includes('kids-story-page') && html.includes('The big idea'))
  assert.ok(!html.includes('<script'))
  assert.equal(r.storyQuiz(e).length, e.quiz.length)
  const book = r.storyBook(e, 'sprouts', 'renewable-energy')
  assert.equal(book.pages.length, e.pages.length)
  assert.equal(book.shelf, 'sprouts')
  const g = r.storyGuide(e, 'l1', 20)
  assert.deepEqual(g.bigIdeas, [e.bigIdea])
  assert.equal(g.ask[0], e.tellBack)
})
