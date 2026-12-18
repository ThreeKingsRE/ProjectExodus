import test from 'node:test'
import assert from 'node:assert/strict'
const m = await import('../lib/projects/reports.ts')
const { REPORT_REASONS, parseReportInput, priorityFor, buildReportReason } = m.default ?? m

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
