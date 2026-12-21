import test from 'node:test'
import assert from 'node:assert/strict'
const a = await import('../lib/archetype-survey.ts')
const { ARCHETYPE_QUESTIONS, scoreArchetype } = a.default || a
const c = await import('../lib/commandments.ts')
const { COMMANDMENT_LIST } = c.default || c
const w = await import('../lib/career/work-survey.ts')
const { WORK_STATEMENTS, scoreWorkSurvey, savedWorkSurvey, validWorkAnswers, integrityLevel } = w.default || w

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

test('exodology: one answer of each quality per question and per commandment', () => {
  const byLean = {}
  for (const q of ARCHETYPE_QUESTIONS) {
    assert.deepEqual(q.answers.map((x) => x.quality).sort(), [0, 1, 2, 3], q.q)
    assert.ok(q.lesson && q.lesson.length > 40, q.q)
    for (const ans of q.answers) (byLean[ans.lean] ||= []).push(ans.quality)
  }
  for (const cm of COMMANDMENT_LIST) assert.deepEqual(byLean[cm.id].sort(), [0, 1, 2, 3], cm.id)
  const best = ARCHETYPE_QUESTIONS.map((q) => q.answers.findIndex((x) => x.quality === 3))
  const worst = ARCHETYPE_QUESTIONS.map((q) => q.answers.findIndex((x) => x.quality === 0))
  assert.equal(scoreArchetype(best).exodology.rating, 100)
  assert.equal(scoreArchetype(best).exodology.level, 'Exodologist')
  assert.equal(scoreArchetype(worst).exodology.rating, 0)
  assert.equal(scoreArchetype(worst).exodology.level, 'Getting started')
  const mid = ARCHETYPE_QUESTIONS.map((q) => q.answers.findIndex((x) => x.quality === 2))
  assert.equal(scoreArchetype(mid).exodology.rating, 67)
  assert.equal(scoreArchetype(mid).exodology.level, 'Good neighbor')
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

test('work survey: eighteen statements, three per trait with one reversed', () => {
  assert.equal(WORK_STATEMENTS.length, 18)
  const per = {}, rev = {}
  for (const st of WORK_STATEMENTS) { per[st.trait] = (per[st.trait] || 0) + 1; if (st.reverse) rev[st.trait] = (rev[st.trait] || 0) + 1 }
  for (const t of Object.keys(per)) { assert.equal(per[t], 3, t); assert.equal(rev[t], 1, t) }
  // best possible answers: Always on normal statements, Rarely on reversed ones
  const best = scoreWorkSurvey(WORK_STATEMENTS.map((s) => (s.reverse ? 1 : 5)))
  assert.equal(best.rating, 5)
  assert.equal(best.personality, 'The All-Rounder')
  assert.ok(best.traits.every((t) => t.score === 100 && t.rating === 5 && t.level === 'Rock solid'))
  assert.equal(best.level, 'Rock solid')
  const worst = scoreWorkSurvey(WORK_STATEMENTS.map((s) => (s.reverse ? 5 : 1)))
  assert.equal(worst.rating, 1)
  assert.ok(worst.traits.every((t) => t.score === 0))
  // answering Always to everything: reversed ones pull each trait down
  const yes = scoreWorkSurvey(WORK_STATEMENTS.map(() => 5))
  assert.equal(yes.rating, 3.7)
  assert.ok(yes.traits.every((t) => t.score === 67 && t.rating === 3.7 && t.level === 'Mixed'))
  // strong on honesty only
  const honest = scoreWorkSurvey(WORK_STATEMENTS.map((s) => (s.trait === 'honesty' ? (s.reverse ? 1 : 5) : 3)))
  assert.equal(honest.lead, 'honesty')
  assert.equal(honest.personality, 'The Straight Shooter')
  assert.equal(honest.traits[0].trait, 'honesty')
})

test('work survey: validation and saved results', () => {
  assert.equal(validWorkAnswers(WORK_STATEMENTS.map(() => 0)), false)
  assert.equal(validWorkAnswers(WORK_STATEMENTS.map(() => 6)), false)
  assert.equal(validWorkAnswers([5, 5]), false)
  assert.equal(scoreWorkSurvey(null), null)
  assert.equal(savedWorkSurvey(null), null)
  const s = savedWorkSurvey({ answers: WORK_STATEMENTS.map((x) => (x.reverse ? 2 : 4)), takenAt: '2026-12-20T00:00:00.000Z' })
  assert.equal(s.rating, 4)
  assert.equal(s.takenAt, '2026-12-20T00:00:00.000Z')
})

test('every archetype has a full profile', async () => {
  const pr = await import('../lib/archetype-profiles.ts')
  const { ARCHETYPE_PROFILES } = pr.default || pr
  for (const cm of COMMANDMENT_LIST) {
    const p = ARCHETYPE_PROFILES[cm.id]
    assert.ok(p, cm.id)
    assert.equal(p.strengths.length, 3); assert.equal(p.growth.length, 2)
    assert.notEqual(p.pairsWith, cm.id)
    assert.ok(p.motto && p.atWork && p.withOthers && p.onProjxodus)
  }
  for (const q of ARCHETYPE_QUESTIONS) assert.ok(q.topic, q.q)
})

test('integrity levels', () => {
  assert.equal(integrityLevel(5), 'Rock solid'); assert.equal(integrityLevel(4.5), 'Rock solid')
  assert.equal(integrityLevel(4.4), 'Strong'); assert.equal(integrityLevel(3.8), 'Strong')
  assert.equal(integrityLevel(3.7), 'Mixed'); assert.equal(integrityLevel(3), 'Mixed')
  assert.equal(integrityLevel(2.9), 'Needs work')
})
