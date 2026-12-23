import test from 'node:test'
import assert from 'node:assert/strict'
const m = await import('../lib/projects/email-prefs.ts')
const { readDelivery, SUMMARY_TYPES, EMAIL_TYPES, readPrefs, parsePrefsUpdate, accountEmailOn, wantsEmail, emailTypeFor } = m.default || m

test('everything is on until someone switches it off', () => {
  assert.deepEqual(readPrefs(null), { meetings: true, reminders: true, polls: true, helpWanted: true, volunteers: true, decisions: true, changes: true, comments: true, replies: true })
  assert.deepEqual(readPrefs({ polls: false, junk: 1 }), { meetings: true, reminders: true, polls: false, helpWanted: true, volunteers: true, decisions: true, changes: true, comments: true, replies: true })
  assert.equal(readPrefs('nonsense').meetings, true)
})

test('updates keep only known switches and reject bad values', () => {
  assert.deepEqual(parsePrefsUpdate({ polls: false, evil: true }), { polls: false })
  assert.equal(parsePrefsUpdate({ polls: 'no' }), null)
  assert.equal(parsePrefsUpdate(null), null)
  assert.deepEqual(parsePrefsUpdate({}), {})
})

test('each kind of email maps to its own switch', () => {
  assert.equal(emailTypeFor('MEETING'), 'meetings')
  assert.equal(emailTypeFor('POLL'), 'polls')
  assert.equal(emailTypeFor('HELP_WANTED'), 'helpWanted')
  assert.equal(emailTypeFor('VOLUNTEER_SIGNUP'), 'volunteers')
  assert.equal(emailTypeFor('MEETING_REMINDER'), 'reminders')
  assert.equal(emailTypeFor('DECISION'), 'decisions')
  assert.equal(emailTypeFor('CHANGE'), 'changes')
  assert.equal(emailTypeFor('COMMENT'), 'comments')
  assert.equal(emailTypeFor('REPLY'), 'replies')
  assert.equal(emailTypeFor('JOIN_REQUEST'), 'volunteers')
  // the answer to a request to join comes with every switch off, unless the initiative or the account is muted
  const off = Object.fromEntries(EMAIL_TYPES.map(t => [t, false]))
  assert.equal(wantsEmail('JOIN_ANSWER', { emailMuted: false, emailPrefs: off }, null), true)
  assert.equal(wantsEmail('JOIN_ANSWER', { emailMuted: false, emailPrefs: { delivery: 'weekly' } }, null), true)
  assert.equal(wantsEmail('JOIN_ANSWER', { emailMuted: true, emailPrefs: null }, null), false)
  assert.equal(wantsEmail('JOIN_ANSWER', { emailMuted: false, emailPrefs: null }, { email: false }), false)
  // turning off plan updates keeps decision emails on
  assert.equal(wantsEmail('DECISION', { emailMuted: false, emailPrefs: { changes: false } }, null), true)
  assert.equal(wantsEmail('CHANGE', { emailMuted: false, emailPrefs: { changes: false } }, null), false)
  // switching off new-meeting emails does not switch off reminders for meetings already RSVPed to
  assert.equal(wantsEmail('MEETING_REMINDER', { emailMuted: false, emailPrefs: { meetings: false } }, null), true)
  assert.equal(wantsEmail('MEETING_REMINDER', { emailMuted: false, emailPrefs: { reminders: false } }, null), false)
})

test('the account-wide switch, the initiative mute and the kind switch all apply', () => {
  const member = { emailMuted: false, emailPrefs: null }
  assert.equal(wantsEmail('POLL', member, null), true)
  assert.equal(wantsEmail('POLL', member, { email: true }), true)
  assert.equal(wantsEmail('POLL', member, { email: false }), false)
  assert.equal(accountEmailOn({ newsletter: false }), true)
  assert.equal(wantsEmail('POLL', { ...member, emailMuted: true }, null), false)
  assert.equal(wantsEmail('POLL', { ...member, emailPrefs: { polls: false } }, null), false)
  assert.equal(wantsEmail('MEETING', { ...member, emailPrefs: { polls: false } }, null), true)
})

test('once a week: the news waits for Monday, personal and time-critical emails do not', () => {
  assert.equal(readDelivery(null), 'each')
  assert.equal(readDelivery({ delivery: 'hourly' }), 'each')
  const weekly = { emailMuted: false, emailPrefs: { delivery: 'weekly' } }
  for (const kind of ['MEETING', 'POLL', 'HELP_WANTED', 'DECISION', 'CHANGE']) assert.equal(wantsEmail(kind, weekly, null), false, kind)
  for (const kind of ['MEETING_REMINDER', 'VOLUNTEER_SIGNUP', 'COMMENT', 'REPLY']) assert.equal(wantsEmail(kind, weekly, null), true, kind)
  assert.ok(SUMMARY_TYPES.every(t => EMAIL_TYPES.includes(t)))
  // Nothing changes for anyone who has not chosen it
  for (const kind of ['MEETING', 'POLL', 'DECISION', 'CHANGE']) assert.equal(wantsEmail(kind, { emailMuted: false, emailPrefs: { polls: true } }, null), true, kind)
})

test('how often is saved beside the switches and must be a known choice', () => {
  assert.deepEqual(parsePrefsUpdate({ delivery: 'weekly' }), { delivery: 'weekly' })
  assert.deepEqual(parsePrefsUpdate({ delivery: 'each', polls: false }), { delivery: 'each', polls: false })
  assert.equal(parsePrefsUpdate({ delivery: 'daily' }), null)
  assert.equal('delivery' in readPrefs({ delivery: 'weekly' }), false)
})
