import test from 'node:test'
import assert from 'node:assert/strict'
const a = await import('../lib/archetype-survey.ts')
const { ARCHETYPE_QUESTIONS, scoreArchetype } = a.default || a
const c = await import('../lib/commandments.ts')
const { COMMANDMENT_LIST } = c.default || c
const w = await import('../lib/career/work-survey.ts')
const { WORK_STATEMENTS, scoreWorkSurvey, savedWorkSurvey, validWorkAnswers } = w.default || w

test('archetype survey: ten questions, four answers, every commandment leads four answers', () => {
  assert.equal(ARCHETYPE_QUESTIONS.length, 10)
  const leads = {}
  for (const q of ARCHETYPE_QUESTIONS) {
    assert.equal(q.answers.length, 4)
    for (const ans of q.answers) {
      assert.notEqual(ans.lean, ans.touch)
      leads[ans.lean] = (leads[ans.lean] || 0) + 1
    }
  }
  for (const cm of COMMANDMENT_LIST) assert.equal(leads[cm.id], 4, cm.id)
})

test('archetype survey: every commandment can be the result', () => {
  for (const cm of COMMANDMENT_LIST) {
    // pick the answer that leans to this commandment where there is one, else the first
    const answers = ARCHETYPE_QUESTIONS.map((q) => Math.max(0, q.answers.findIndex((x) => x.lean === cm.id)))
    assert.equal(scoreArchetype(answers).archetype, cm.id, cm.id)
  }
})

test('archetype survey: ranking, shares and bad input', () => {
  const r = scoreArchetype(ARCHETYPE_QUESTIONS.map(() => 0))
  assert.equal(r.ranked.length, 10)
  assert.equal(r.ranked[0].share, 100)
  assert.ok(r.ranked.every((x, i) => i === 0 || x.points <= r.ranked[i - 1].points))
  assert.equal(r.ranked.reduce((s, x) => s + x.points, 0), 30)
  assert.equal(scoreArchetype([0, 1]), null)
  assert.equal(scoreArchetype(ARCHETYPE_QUESTIONS.map(() => 4)), null)
  assert.equal(scoreArchetype('nope'), null)
})

test('work survey: twelve statements, two per trait, rating and traits', () => {
  assert.equal(WORK_STATEMENTS.length, 12)
  const all5 = scoreWorkSurvey(WORK_STATEMENTS.map(() => 5))
  assert.equal(all5.rating, 5)
  assert.equal(all5.personality, 'The All-Rounder')
  assert.ok(all5.traits.every((t) => t.score === 100))
  const all1 = scoreWorkSurvey(WORK_STATEMENTS.map(() => 1))
  assert.equal(all1.rating, 1)
  assert.ok(all1.traits.every((t) => t.score === 0))
  // strong on honesty only
  const honest = scoreWorkSurvey(WORK_STATEMENTS.map((s) => (s.trait === 'honesty' ? 5 : 3)))
  assert.equal(honest.lead, 'honesty')
  assert.equal(honest.personality, 'The Straight Shooter')
  assert.equal(honest.traits[0].trait, 'honesty')
  assert.equal(honest.rating, 3.3)
})

test('work survey: validation and saved results', () => {
  assert.equal(validWorkAnswers(WORK_STATEMENTS.map(() => 0)), false)
  assert.equal(validWorkAnswers(WORK_STATEMENTS.map(() => 6)), false)
  assert.equal(validWorkAnswers([5, 5]), false)
  assert.equal(scoreWorkSurvey(null), null)
  assert.equal(savedWorkSurvey(null), null)
  const s = savedWorkSurvey({ answers: WORK_STATEMENTS.map(() => 4), takenAt: '2026-12-20T00:00:00.000Z' })
  assert.equal(s.rating, 4)
  assert.equal(s.takenAt, '2026-12-20T00:00:00.000Z')
})
