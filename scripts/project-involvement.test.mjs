import test from 'node:test'
import assert from 'node:assert/strict'
const m = await import('../lib/projects/involvement.ts')
const { contributionLevel, pointsToNext, parsePollInput, canVote, tally, parseVolunteerInput, spotsLeft, BUILDER_POINTS, STAKEHOLDER_POINTS } = m.default || m

const acc = (role, isCreator = false, userId = 'u') => ({ userId, role, isCreator })

test('levels: viewer, follower, builder, stakeholder', () => {
  assert.equal(contributionLevel({ access: acc(null), points: 0, confirmedDonor: false }), 'VIEWER')
  assert.equal(contributionLevel({ access: acc('VIEWER'), points: 0, confirmedDonor: false }), 'FOLLOWER')
  assert.equal(contributionLevel({ access: acc('VIEWER'), points: BUILDER_POINTS, confirmedDonor: false }), 'BUILDER')
  assert.equal(contributionLevel({ access: acc('VIEWER'), points: BUILDER_POINTS - 1, confirmedDonor: false }), 'FOLLOWER')
  assert.equal(contributionLevel({ access: acc('CONTRIBUTOR'), points: 0, confirmedDonor: false }), 'BUILDER')
  assert.equal(contributionLevel({ access: acc('VIEWER'), points: STAKEHOLDER_POINTS, confirmedDonor: false }), 'STAKEHOLDER')
})

test('a confirmed donor is a Stakeholder at once, even a brand-new follower', () => {
  assert.equal(contributionLevel({ access: acc('VIEWER'), points: 0, confirmedDonor: true }), 'STAKEHOLDER')
  assert.equal(contributionLevel({ access: acc(null), points: 0, confirmedDonor: true }), 'STAKEHOLDER')
})

test('owners and managers are Stakeholders', () => {
  assert.equal(contributionLevel({ access: acc('OWNER', true), points: 0, confirmedDonor: false }), 'STAKEHOLDER')
  assert.equal(contributionLevel({ access: acc('ADMIN'), points: 0, confirmedDonor: false }), 'STAKEHOLDER')
})

test('points to next level', () => {
  assert.deepEqual(pointsToNext('FOLLOWER', 2), { level: 'BUILDER', needed: BUILDER_POINTS - 2 })
  assert.deepEqual(pointsToNext('BUILDER', 10), { level: 'STAKEHOLDER', needed: STAKEHOLDER_POINTS - 10 })
  assert.equal(pointsToNext('STAKEHOLDER', 99), null)
})

test('poll input needs 2 to 8 different answers', () => {
  assert.equal(parsePollInput({ question: 'Pick', options: ['A', 'B'] }).ok, true)
  assert.equal(parsePollInput({ question: 'Pick', options: ['A'] }).ok, false)
  assert.equal(parsePollInput({ question: 'Pick', options: ['A', 'a'] }).ok, false)
  assert.equal(parsePollInput({ question: 'Pick', options: ['A', ' ', 'B'] }).data.options.length, 2)
  assert.equal(parsePollInput({ question: '', options: ['A', 'B'] }).ok, false)
  assert.equal(parsePollInput({ question: 'Q', options: Array.from({ length: 9 }, (_, i) => `o${i}`) }).ok, false)
  assert.equal(parsePollInput({ question: 'Q', options: ['A', 'B'], audience: 'EVERYONE' }).ok, false)
})

test('voting is for followers; team polls for the team; closed polls for no one', () => {
  const poll = { audience: 'FOLLOWERS', closed: false }
  assert.equal(canVote(poll, acc('VIEWER')), true)
  assert.equal(canVote(poll, acc(null)), false)
  assert.equal(canVote(poll, { userId: null, role: null, isCreator: false }), false)
  assert.equal(canVote({ audience: 'TEAM', closed: false }, acc('VIEWER')), false)
  assert.equal(canVote({ audience: 'TEAM', closed: false }, acc('CONTRIBUTOR')), true)
  assert.equal(canVote({ ...poll, closed: true }, acc('CONTRIBUTOR')), false)
})

test('tally ignores out-of-range votes', () => {
  assert.deepEqual(tally(3, [{ optionIndex: 0 }, { optionIndex: 2 }, { optionIndex: 2 }, { optionIndex: 9 }, { optionIndex: -1 }]), [1, 0, 2])
})

test('volunteer input and spots', () => {
  assert.equal(parseVolunteerInput({ title: 'Flyers', spots: '5' }).data.spots, 5)
  assert.equal(parseVolunteerInput({ title: 'Flyers' }).data.spots, null)
  assert.equal(parseVolunteerInput({ title: 'Flyers', spots: 0 }).ok, false)
  assert.equal(parseVolunteerInput({ title: 'Flyers', spots: 'abc' }).ok, false)
  assert.equal(parseVolunteerInput({ title: ' ' }).ok, false)
  assert.equal(spotsLeft({ spots: 5 }, 2), 3)
  assert.equal(spotsLeft({ spots: 2 }, 5), 0)
  assert.equal(spotsLeft({ spots: null }, 5), null)
})
