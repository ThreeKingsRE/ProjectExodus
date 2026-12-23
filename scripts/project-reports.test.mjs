import test from 'node:test'
import assert from 'node:assert/strict'
const m = await import('../lib/projects/reports.ts')
const { REPORT_REASONS, parseReportInput, priorityFor, buildReportReason, reportOutcome, reportedThing, reporterNotice, reporterEmail, reportTitle, moderatorNotice } = m.default ?? m

test('no report reason is about disagreement or criticism', () => {
  for (const r of REPORT_REASONS) assert.doesNotMatch(r.label, /disagree|offensive|unpopular|criticis|opinion/i)
})

test('parses a valid report and rejects bad ones', () => {
  const ok = parseReportInput({ target: 'initiative_comment', contentId: 'abc', reason: 'SPAM', details: '  buy   now ' })
  assert.deepEqual(ok, { ok: true, data: { target: 'initiative_comment', contentId: 'abc', reason: 'SPAM', details: 'buy now' } })
  assert.equal(parseReportInput({ target: 'user', contentId: 'a', reason: 'SPAM' }).ok, false)
  assert.equal(parseReportInput({ target: 'initiative', contentId: 'a', reason: 'I disagree' }).ok, false)
  assert.equal(parseReportInput({ target: 'initiative', contentId: '', reason: 'SPAM' }).ok, false)
  assert.equal(parseReportInput({ target: 'initiative', contentId: 'a', reason: 'SPAM', details: 'x'.repeat(1001) }).ok, false)
  assert.equal(parseReportInput(null).ok, false)
})

test('threats are the most urgent, spam the least', () => {
  assert.equal(priorityFor('THREATS'), 'CRITICAL')
  assert.equal(priorityFor('SPAM'), 'LOW')
})

test('stored reason carries the label, reporter note, quote and place', () => {
  const t = buildReportReason({ reason: 'HARASSMENT', details: 'doxxing', excerpt: 'some text', path: '/community/projects/x' })
  assert.match(t, /^\[HARASSMENT\]/)
  assert.match(t, /Reporter says: doxxing/)
  assert.match(t, /Reported text: "some text"/)
  assert.match(t, /Where: \/community\/projects\/x/)
})

test('what came of a report depends on what happened, not on who decided', () => {
  assert.equal(reportOutcome({ decision: 'RESOLVED', removed: true, stillThere: true }), 'REMOVED')
  assert.equal(reportOutcome({ decision: 'RESOLVED', removed: false, stillThere: true }), 'ACTED')
  assert.equal(reportOutcome({ decision: 'DISMISSED', removed: false, stillThere: true }), 'STAYS')
  assert.equal(reportOutcome({ decision: 'RESOLVED', removed: false, stillThere: false }), 'GONE')
  assert.equal(reportOutcome({ decision: 'DISMISSED', removed: false, stillThere: false }), 'GONE')
})

test('the reporter hears the outcome in fixed words, and the name stays out when they cannot see it', () => {
  assert.equal(reportedThing('initiative_comment', 'Garden  Club'), 'the comment on Garden Club')
  assert.equal(reportedThing('initiative_comment', null), 'the comment')
  assert.equal(reportedThing('initiative', null), 'the initiative')
  const all = ['REMOVED', 'ACTED', 'STAYS', 'GONE'].map(o => reporterNotice(o, 'the comment'))
  assert.equal(new Set(all.map(n => n.title)).size, 4)
  assert.match(all[2].message, /stays up/)
  assert.match(all[3].message, /^The comment was already gone/)
  for (const n of all) assert.doesNotMatch(n.message, /undefined|null/)
})

test('the email escapes the initiative name and says how to turn emails off', () => {
  const email = reporterEmail(reporterNotice('STAYS', reportedThing('initiative', '<b>Hi</b> & co')), 'https://example.org')
  assert.doesNotMatch(email.html, /<b>Hi/)
  assert.match(email.html, /&lt;b&gt;Hi&lt;\/b&gt; &amp; co/)
  assert.match(email.html, /https:\/\/example\.org\/settings/)
  assert.match(email.text, /turn off emails/)
})

test('moderators see what was reported, and threats are marked urgent', () => {
  assert.equal(reportTitle('initiative_comment', 'Garden'), 'Comment on Garden')
  assert.equal(reportTitle('initiative'), 'Initiative')
  assert.equal(reportTitle('product'), 'Product report')
  assert.match(moderatorNotice('THREATS', 'the comment on Garden').title, /^Urgent report/)
  assert.match(moderatorNotice('SPAM', 'the comment on Garden').title, /^New report/)
})
