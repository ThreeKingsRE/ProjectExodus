import test from 'node:test'
import assert from 'node:assert/strict'
process.env.JOURNAL_SECRET = 'test-journal-secret'
const c = await import('../lib/journal/crypto.ts')
const s = await import('../lib/journal/shared.ts')
const k = await import('../lib/journal/skill-link.ts')

test('journal text is sealed and opens again; a changed key or damaged text does not open', () => {
  const sealed = c.sealJournal('{"What did I learn?":"Soil is alive"}')
  assert.ok(sealed.startsWith('v1:') && !sealed.includes('Soil'))
  assert.equal(c.openJournal(sealed), '{"What did I learn?":"Soil is alive"}')
  assert.notEqual(c.sealJournal('same'), c.sealJournal('same'), 'a new random IV each time')
  assert.equal(c.openJournal(sealed.slice(0, -4) + 'AAAA'), null)
  process.env.JOURNAL_SECRET = 'another-secret'
  assert.equal(c.openJournal(sealed), null)
  process.env.JOURNAL_SECRET = 'test-journal-secret'
})

test('answers are trimmed, empty ones dropped, and long entries refused', () => {
  assert.deepEqual(s.cleanAnswers({ ' Q1 ': '  hello \r\n\n\n\nthere ', Q2: '   ', Q3: 4 }), { Q1: 'hello\n\nthere' })
  assert.equal(s.cleanAnswers({ Q: '   ' }), null)
  assert.equal(s.cleanAnswers('text'), null)
  assert.equal(s.cleanAnswers({ Q: 'x'.repeat(s.MAX_ENTRY + 1) }), null)
})

test('chapter refs and the 15-day check-in', () => {
  assert.equal(s.cleanRef('zero-waste/composting-fundamentals'), 'zero-waste/composting-fundamentals')
  assert.equal(s.cleanRef('../etc/passwd'), null)
  const last = new Date('2026-12-01T12:00:00Z')
  assert.equal(s.nextCheckin(last).toISOString(), '2026-12-16T12:00:00.000Z')
  const now = new Date('2026-12-27T00:00:00Z')
  assert.equal(s.nextCheckin(null, now), now)
})

test('every course points to a Life Skills chapter, except the Life Skills book itself', () => {
  assert.equal(k.lifeSkillFor('zero-waste', 'POLICY')?.slug, 'decision-making')
  assert.equal(k.lifeSkillFor('food-sovereignty', 'COOPERATIVES')?.slug, 'financial-literacy')
  assert.equal(k.lifeSkillFor('water-systems', undefined)?.slug, 'metacognition')
  assert.equal(k.lifeSkillFor('life-skills', 'THINKING'), null)
})
