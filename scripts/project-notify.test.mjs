import test from 'node:test'
import assert from 'node:assert/strict'
const m = await import('../lib/projects/notify-email.ts')
const { pickRecipients, buildNotifyEmail, inAudience, escapeHtml, cleanLine, formatMeetingTime } = m.default || m

const base = { kind: 'POLL', projectName: 'Riverknoll Renewal', title: 'Which layout?', link: 'https://x.com/p#get-involved', unsubscribeUrl: 'https://x.com/u?t=1' }

test('email names the initiative, the thing and the way to stop', () => {
  const e = buildNotifyEmail(base)
  assert.ok(e.subject.includes('Riverknoll Renewal'))
  for (const part of [e.text, e.html]) {
    assert.ok(part.includes('Which layout?'))
    assert.ok(part.includes('https://x.com/p#get-involved'))
    assert.ok(part.includes('https://x.com/u?t=1'))
  }
})

test('user text cannot inject markup or extra email headers', () => {
  const e = buildNotifyEmail({ ...base, title: '<script>alert(1)</script>', projectName: 'Bad\r\nBcc: evil@x.com', detail: '<b>hi</b>' })
  assert.ok(!e.html.includes('<script>') && !e.html.includes('<b>hi'))
  assert.ok(!/[\r\n]/.test(e.subject))
  assert.equal(escapeHtml('a&b"c'), 'a&amp;b&quot;c')
  assert.equal(cleanLine('a\n\nb   c'), 'a b c')
})

test('audiences: followers and team, team only, managers only', () => {
  assert.equal(inAudience('followers_and_team', 'VIEWER'), true)
  assert.equal(inAudience('team', 'VIEWER'), false)
  assert.equal(inAudience('team', 'CONTRIBUTOR'), true)
  assert.equal(inAudience('managers', 'CONTRIBUTOR'), false)
  assert.equal(inAudience('managers', 'ADMIN'), true)
  assert.equal(inAudience('managers', 'OWNER'), true)
})

test('reminder email carries the time and the join link', () => {
  const e = buildNotifyEmail({ ...base, kind: 'MEETING_REMINDER', title: 'Town hall', detail: 'Wed, Dec 17 at 3:00 PM ET', joinUrl: 'https://zoom.us/j/1' })
  assert.ok(e.subject.includes('coming up'))
  for (const part of [e.text, e.html]) assert.ok(part.includes('https://zoom.us/j/1') && part.includes('3:00 PM ET'))
})

test('meeting times read in Eastern time, dates only for all-day items', () => {
  // 20:00 UTC in December is 3:00 PM Eastern
  assert.equal(formatMeetingTime(new Date('2026-12-17T20:00:00Z'), false), 'Thu, Dec 17 at 3:00 PM ET')
  assert.equal(formatMeetingTime(new Date('2026-12-17T00:00:00Z'), true), 'Thu, Dec 17')
})

test('decision and plan update emails read clearly', () => {
  const base = { projectName: 'Riverknoll', link: 'https://x/y', unsubscribeUrl: 'https://x/u' }
  const d = buildNotifyEmail({ ...base, kind: 'DECISION', title: 'Decided: Use native plants', detail: 'Lower water use.' })
  assert.match(d.subject, /A decision was made/)
  assert.match(d.text, /Read the decision: https:\/\/x\/y/)
  const c = buildNotifyEmail({ ...base, kind: 'CHANGE', title: 'Updated the budget section' })
  assert.match(c.subject, /The plan was updated/)
  assert.match(c.html, /See what changed/)
  assert.match(c.text, /Stop these emails/)
})

test('comment and reply emails say who and what', () => {
  const base = { projectName: 'Riverknoll', link: 'https://x/y', unsubscribeUrl: 'https://x/u' }
  const c = buildNotifyEmail({ ...base, kind: 'COMMENT', title: 'Ann commented on "Budget"', detail: 'Where does the money come from?' })
  assert.match(c.subject, /New feedback on your plan/)
  assert.match(c.text, /Read the comment: https:\/\/x\/y/)
  const r = buildNotifyEmail({ ...base, kind: 'REPLY', title: 'Ben replied on "Budget"', detail: 'Grants.' })
  assert.match(r.subject, /New reply in your conversation/)
  assert.match(r.html, /Read the reply/)
})

test('who hears about a comment: managers, plus the teammates whose file or date it is', () => {
  const m = (userId, role) => ({ userId, role })
  const all = [m('owner', 'OWNER'), m('admin', 'ADMIN'), m('uploader', 'CONTRIBUTOR'), m('teammate', 'CONTRIBUTOR'), m('left', 'VIEWER'), m('fan', 'VIEWER')]
  const ids = rows => rows.map(r => r.userId)
  assert.deepEqual(ids(pickRecipients(all, { audience: 'managers', also: ['uploader', 'left', 'stranger'] })), ['owner', 'admin', 'uploader'])
  assert.deepEqual(ids(pickRecipients(all, { audience: 'managers' })), ['owner', 'admin'])
  // Replies go to the people in the conversation; on a team-only item, never to someone who has left the team
  assert.deepEqual(ids(pickRecipients(all, { audience: 'followers_and_team', only: ['fan', 'owner'] })), ['owner', 'fan'])
  assert.deepEqual(ids(pickRecipients(all, { audience: 'team', only: ['left', 'owner'] })), ['owner'])
})
