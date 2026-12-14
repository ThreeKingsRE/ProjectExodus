import test from 'node:test'
import assert from 'node:assert/strict'
const m = await import('../lib/projects/changes.ts')
const { parseDecisionInput, describeFileChange, needsReason, cleanReason, publishGate, parseApprovalsNeeded, parseReview } = m.default || m
const st = await import('../data/initiative-starters.ts')
const { INITIATIVE_STARTERS } = st.default || st

const file = { title: 'Budget', viewUrl: 'https://x.com/a', editUrl: null, viewAccess: 'TEAM', editAccess: 'OWNERS' }

test('decisions need a title and an outcome', () => {
  assert.equal(parseDecisionInput({ title: 'Use solar', outcome: 'Yes' }).ok, true)
  assert.equal(parseDecisionInput({ title: '', outcome: 'Yes' }).ok, false)
  assert.equal(parseDecisionInput({ title: 'T', outcome: '' }).ok, false)
  assert.equal(parseDecisionInput({ title: 'T', outcome: 'O', status: 'MAYBE' }).ok, false)
  assert.equal(parseDecisionInput({ isPublic: true }, true).data.isPublic, true)
})

test('file changes are described in words, with before and after', () => {
  assert.equal(describeFileChange(file, file), null)
  const c = describeFileChange(file, { ...file, viewAccess: 'PUBLIC', viewUrl: 'https://x.com/b' })
  assert.ok(c.summary.includes('from Team to Public'))
  assert.ok(c.summary.includes('replaced the file it opens'))
  assert.ok(c.before.includes('https://x.com/a') && c.after.includes('https://x.com/b'))
})

test('a reason is needed to publish or to change a public file', () => {
  assert.equal(needsReason(null, { viewAccess: 'PUBLIC', viewUrl: 'u' }), true)
  assert.equal(needsReason(null, { viewAccess: 'TEAM', viewUrl: 'u' }), false)
  assert.equal(needsReason({ viewAccess: 'TEAM', viewUrl: 'u' }, { viewAccess: 'PUBLIC', viewUrl: 'u' }), true)
  assert.equal(needsReason({ viewAccess: 'PUBLIC', viewUrl: 'u' }, { viewAccess: 'PUBLIC', viewUrl: 'v' }), true)
  assert.equal(needsReason({ viewAccess: 'PUBLIC', viewUrl: 'u' }, { viewAccess: 'PUBLIC', viewUrl: 'u' }), false)
  assert.equal(needsReason({ viewAccess: 'PUBLIC', viewUrl: 'u' }, { viewAccess: 'TEAM', viewUrl: 'u' }), false)
  assert.equal(cleanReason('  '), null)
  assert.equal(cleanReason(' fixed the total '), 'fixed the total')
})

test('publish gate: approvals from eligible teammates, and open change requests block', () => {
  const eligible = id => id !== 'author'
  assert.equal(publishGate(0, [], eligible).ok, true)
  assert.equal(publishGate(2, [{ userId: 'a', verdict: 'APPROVE' }], eligible).ok, false)
  assert.equal(publishGate(2, [{ userId: 'a', verdict: 'APPROVE' }, { userId: 'b', verdict: 'APPROVE' }], eligible).ok, true)
  // the author's own approval does not count
  assert.equal(publishGate(1, [{ userId: 'author', verdict: 'APPROVE' }], eligible).ok, false)
  // a request for changes blocks even with enough approvals
  const blocked = publishGate(1, [{ userId: 'a', verdict: 'APPROVE' }, { userId: 'b', verdict: 'CHANGES' }], eligible)
  assert.equal(blocked.ok, false)
  assert.ok(blocked.reason.includes('changes'))
  // comments neither approve nor block
  assert.equal(publishGate(1, [{ userId: 'a', verdict: 'APPROVE' }, { userId: 'b', verdict: 'COMMENT' }], eligible).ok, true)
})

test('approvals setting and review input', () => {
  assert.equal(parseApprovalsNeeded(undefined), null)
  assert.equal(parseApprovalsNeeded('2'), 2)
  assert.ok(Number.isNaN(parseApprovalsNeeded(11)))
  assert.ok(Number.isNaN(parseApprovalsNeeded(-1)))
  assert.equal(parseReview({ verdict: 'APPROVE' }).ok, true)
  assert.equal(parseReview({ verdict: 'CHANGES' }).ok, false)
  assert.equal(parseReview({ verdict: 'CHANGES', comment: 'Fix the total' }).ok, true)
  assert.equal(parseReview({ verdict: 'LGTM' }).ok, false)
})

test('every starter has chapters, valid polls and needs', () => {
  for (const [id, s] of Object.entries(INITIATIVE_STARTERS)) {
    assert.ok(s.story.split('\n\n').filter(p => p.startsWith('## ')).length >= 3, `${id} story headings`)
    for (const p of s.polls) assert.ok(p.options.length >= 2 && p.options.length <= 8, `${id} poll`)
    for (const n of s.needs) assert.ok(n.title.length > 0 && n.title.length <= 120, `${id} need`)
  }
  assert.deepEqual(Object.keys(INITIATIVE_STARTERS).sort(), ['initiative-campaign', 'initiative-community-project', 'initiative-nonprofit', 'initiative-startup'])
})
