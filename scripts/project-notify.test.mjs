import test from 'node:test'
import assert from 'node:assert/strict'
const m = await import('../lib/projects/notify-email.ts')
const { buildNotifyEmail, inAudience, escapeHtml, cleanLine, formatMeetingTime } = m.default || m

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
