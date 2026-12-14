import test from 'node:test'
import assert from 'node:assert/strict'
const mm = await import('../lib/projects/meetings.ts')
const { normalizeJoinUrl, joinProvider, calendarLinks, meetingIcs, canRsvp, isUpcoming } = mm.default || mm
const tm = await import('../lib/projects/timeline.ts')
const { parseTimelineInput } = tm.default || tm

test('join links: https only, no credentials, bare hosts get https', () => {
  assert.equal(normalizeJoinUrl('https://zoom.us/j/123').url, 'https://zoom.us/j/123')
  assert.equal(normalizeJoinUrl('meet.google.com/abc-defg-hij').url, 'https://meet.google.com/abc-defg-hij')
  assert.equal(normalizeJoinUrl('').url, null)
  assert.equal(normalizeJoinUrl(null).url, null)
  assert.equal(normalizeJoinUrl('http://zoom.us/j/1').ok, false)
  assert.equal(normalizeJoinUrl('javascript:alert(1)').ok, false)
  assert.equal(normalizeJoinUrl('https://user:pw@zoom.us/j/1').ok, false)
  assert.equal(normalizeJoinUrl('notalink').ok, false)
})

test('provider names for the common meeting tools', () => {
  assert.equal(joinProvider('https://us02web.zoom.us/j/1'), 'Zoom')
  assert.equal(joinProvider('https://meet.google.com/abc'), 'Google Meet')
  assert.equal(joinProvider('https://teams.microsoft.com/l/meetup-join/x'), 'Microsoft Teams')
  assert.equal(joinProvider('https://discord.gg/abc'), 'Discord')
  assert.equal(joinProvider('https://myteam.slack.com/huddle/x'), 'Slack')
  assert.equal(joinProvider('https://example.org/room'), 'Meeting link')
  assert.equal(joinProvider(null), null)
})

const meeting = { id: 'm1', title: 'Town hall', description: 'Bring questions', location: null, joinUrl: 'https://zoom.us/j/1', startAt: new Date('2026-12-20T18:00:00Z'), endAt: new Date('2026-12-20T19:00:00Z'), allDay: false }

test('calendar links and file carry the title, time and join link', () => {
  const l = calendarLinks(meeting, '/x.ics')
  assert.ok(l.google.includes('Town%20hall') && l.google.includes('20261220T180000Z%2F') === false && l.google.includes('20261220T180000Z/20261220T190000Z'))
  assert.ok(l.outlook.includes('Town%20hall'))
  assert.equal(l.ics, '/x.ics')
  const ics = meetingIcs('Riverknoll', meeting, 'https://www.projxodus.com/community/projects/riverknoll-renewal')
  assert.ok(ics.includes('SUMMARY:Town hall'))
  assert.ok(ics.includes('DTSTART:20261220T180000Z'))
  assert.ok(ics.includes('zoom.us/j/1'))
})

test('RSVP: open meetings for anyone signed in; closed ones for the team only; only events', () => {
  assert.equal(canRsvp({ kind: 'EVENT', isOpen: true }, { isTeam: false }), true)
  assert.equal(canRsvp({ kind: 'EVENT', isOpen: false }, { isTeam: false }), false)
  assert.equal(canRsvp({ kind: 'EVENT', isOpen: false }, { isTeam: true }), true)
  assert.equal(canRsvp({ kind: 'TASK', isOpen: true }, { isTeam: true }), false)
})

test('upcoming: a meeting still counts until it ends', () => {
  const now = new Date('2026-12-20T18:30:00Z')
  assert.equal(isUpcoming(meeting, now), true)
  assert.equal(isUpcoming(meeting, new Date('2026-12-20T19:30:00Z')), false)
})

test('timeline input accepts a join link and the open flag, but only on events', () => {
  const ok = parseTimelineInput({ kind: 'EVENT', title: 'Call', startAt: '2026-12-20', joinUrl: 'zoom.us/j/9', isOpen: true }, false)
  assert.equal(ok.ok, true)
  assert.equal(ok.data.joinUrl, 'https://zoom.us/j/9')
  assert.equal(ok.data.isOpen, true)
  assert.equal(parseTimelineInput({ kind: 'TASK', title: 'Do', isOpen: true }, false).ok, false)
  assert.equal(parseTimelineInput({ kind: 'EVENT', title: 'Call', startAt: '2026-12-20', joinUrl: 'http://x.com' }, false).ok, false)
})
