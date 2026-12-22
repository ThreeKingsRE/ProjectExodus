import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'
import ts from 'typescript'
import * as crypto from 'node:crypto'
const load = async path => { const m = await import(path); return m.default || m }
const notify = await load('../lib/projects/notify-email.ts')
const prefs = await load('../lib/projects/email-prefs.ts')
const summary = await load('../lib/projects/weekly-summary.ts')
const { summaryWindow, buildWeeklyEmail, MAX_LINES } = summary

const links = { settingsUrl: 'https://x.com/settings', stopUrl: 'https://x.com/stop?u=1&t=2' }
const initiative = (over = {}) => ({ name: 'Riverknoll Renewal', url: 'https://x.com/initiatives/r', sections: [{ heading: 'Decisions', action: 'Read the decisions', anchor: '#decisions', lines: [{ title: 'Keep the courtyard', detail: 'People asked for it' }] }], ...over })

test('the summary goes out on Monday, retries on Tuesday, and is quiet the rest of the week', () => {
  const monday = summaryWindow(new Date('2026-12-28T12:00:05Z'))
  assert.equal(monday.key, '2026-12-28')
  assert.equal(monday.from.toISOString(), '2026-12-21T12:00:00.000Z')
  assert.equal(monday.to.toISOString(), '2026-12-28T12:00:00.000Z')
  assert.equal(summaryWindow(new Date('2026-12-28T12:59:00Z')).key, '2026-12-28')
  assert.equal(summaryWindow(new Date('2026-12-29T12:59:00Z')).key, '2026-12-28', 'Tuesday is the same week, so nobody gets two')
  for (const day of ['2026-12-28T11:59:00Z', '2026-12-30T12:00:00Z', '2026-12-31T12:00:00Z', '2027-01-01T12:00:00Z', '2027-01-02T12:00:00Z', '2027-01-03T12:00:00Z']) assert.equal(summaryWindow(new Date(day)), null, day)
  // No gap and no overlap between one week and the next
  assert.equal(summaryWindow(new Date('2027-01-04T12:10:00Z')).from.getTime(), monday.to.getTime())
})

test('the email lists the news, links to it and says how to stop', () => {
  const mail = buildWeeklyEmail({ initiatives: [initiative()], ...links })
  assert.equal(mail.subject, 'Your week on Riverknoll Renewal')
  assert.ok(mail.text.includes('https://x.com/stop?u=1&t=2') && mail.html.includes('https://x.com/stop?u=1&amp;t=2'))
  for (const part of [mail.text, mail.html]) for (const want of ['Keep the courtyard', 'People asked for it', 'https://x.com/initiatives/r#decisions', 'https://x.com/settings']) assert.ok(part.includes(want), want)
  assert.equal(buildWeeklyEmail({ initiatives: [initiative(), initiative({ name: 'FoodShare' })], ...links }).subject, 'Your week: news from 2 initiatives')
})

test('a quiet week makes no email, and a quiet initiative is left out', () => {
  const quiet = initiative({ name: 'Quiet one', sections: [{ heading: 'Decisions', action: 'Read', anchor: '#d', lines: [] }] })
  assert.equal(buildWeeklyEmail({ initiatives: [], ...links }), null)
  assert.equal(buildWeeklyEmail({ initiatives: [quiet], ...links }), null)
  assert.ok(!buildWeeklyEmail({ initiatives: [quiet, initiative()], ...links }).html.includes('Quiet one'))
})

test('long lists are cut with a count, and user text cannot inject anything', () => {
  const lines = Array.from({ length: MAX_LINES + 3 }, (_, i) => ({ title: `Change ${i + 1}`, detail: 'x'.repeat(900) }))
  const mail = buildWeeklyEmail({ initiatives: [initiative({ name: 'Bad\r\nBcc: evil@x.com', sections: [{ heading: 'Changes', action: 'See what changed', anchor: '#c', lines }, { heading: 'Polls', action: 'Vote', anchor: '#p', lines: [{ title: '<script>alert(1)</script>' }] }] })], ...links })
  assert.ok(mail.text.includes('See what changed (3 more)') && !mail.text.includes(`Change ${MAX_LINES + 1}`))
  assert.ok(!mail.html.includes('x'.repeat(200)) && !mail.html.includes('<script>'))
  assert.ok(!/[\r\n]/.test(mail.subject))
})

// The real server file, with a stand-in database and mail service.
function server(db, { failFor = [] } = {}) {
  const outbox = []
  const saved = []
  const queries = {}
  const table = name => ({ findMany: async query => { queries[name] = query; return name === 'meetingReminder' ? saved.filter(r => r.meetingId === query.where.meetingId && r.lead === query.where.lead) : (db[name] ?? []) }, createMany: async ({ data }) => { saved.push(...data) } })
  const prisma = new Proxy({}, { get: (_, name) => table(name) })
  const exports = {}
  const source = readFileSync(new URL('../lib/projects/weekly-summary-server.ts', import.meta.url), 'utf8')
  vm.runInNewContext(ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText, {
    exports, Buffer, Date, Map, Set, Promise, encodeURIComponent, process: { env: { AUTH_SECRET: 'test-only' } },
    require: name => ({
      crypto, '@/lib/db': { prisma }, './notify-email': notify, './email-prefs': prefs, './weekly-summary': summary,
      '@/lib/email/send': { siteUrl: () => 'https://x.com', sendEmail: async mail => { if (failFor.includes(mail.to)) return { sent: false }; outbox.push(mail); return { sent: true } } },
    })[name],
  })
  return { ...exports, outbox, saved, queries, failFor }
}
const MONDAY = new Date('2026-12-28T12:00:00Z')
const TUESDAY = new Date('2026-12-29T12:00:00Z')
const member = (userId, over = {}) => ({ userId, projectId: 'p1', role: 'VIEWER', emailPrefs: { delivery: 'weekly' }, user: { email: `${userId}@x.com`, notificationPreferences: null }, project: { name: 'Riverknoll Renewal', slug: 'riverknoll-renewal' }, ...over })
const news = {
  projectChange: [{ projectId: 'p1', userId: 'boss', kind: 'DECISION', summary: 'Decided: keep the courtyard', reason: null }, { projectId: 'p1', userId: 'boss', kind: 'STORY', summary: 'Updated the rent section', reason: 'New numbers' }],
  projectPoll: [{ projectId: 'p1', createdById: 'boss', question: 'Which layout?', audience: 'FOLLOWERS' }, { projectId: 'p1', createdById: 'boss', question: 'Team only question', audience: 'TEAM' }],
  projectVolunteerNeed: [{ projectId: 'p1', createdById: 'boss', title: 'Someone to take photos', description: null }],
  projectTimelineItem: [{ projectId: 'p1', title: 'Town hall', startAt: new Date('2026-12-30T20:00:00Z'), allDay: false, location: 'Library' }],
}

test('one email per person with everything in it, and never twice for the same week', async () => {
  const s = server({ ...news, projectMember: [member('ana'), member('ana', { projectId: 'p2', project: { name: 'FoodShare', slug: 'foodshare' } }), member('ben')], projectChange: [...news.projectChange, { projectId: 'p2', userId: 'boss', kind: 'FILE', summary: 'Added the budget', reason: null }] })
  assert.deepEqual({ ...(await s.sendWeeklySummaries(MONDAY)) }, { people: 2, sent: 2 })
  assert.equal(s.outbox.length, 2)
  const ana = s.outbox.find(m => m.to === 'ana@x.com')
  for (const want of ['keep the courtyard', 'Updated the rent section', 'Which layout?', 'Someone to take photos', 'Town hall', 'Wed, Dec 30 at 3:00 PM ET', 'Library', 'FOODSHARE', 'Added the budget', 'https://x.com/initiatives/riverknoll-renewal#decisions']) assert.ok(ana.text.includes(want), want)
  assert.ok(!s.outbox.find(m => m.to === 'ben@x.com').text.includes('FOODSHARE'))
  assert.equal((await s.sendWeeklySummaries(TUESDAY)).sent, 0)
  assert.equal(s.outbox.length, 2)
})

test('it asks the database for public news only, and only for people who chose it', async () => {
  const s = server({ ...news, projectMember: [member('ana')] })
  await s.sendWeeklySummaries(MONDAY)
  assert.equal(s.queries.projectMember.where.emailMuted, false)
  assert.equal(s.queries.projectMember.where.emailPrefs.equals, 'weekly')
  assert.equal(s.queries.projectChange.where.isPublic, true)
  assert.equal(s.queries.projectTimelineItem.where.isPublic && s.queries.projectTimelineItem.where.isOpen, true)
  const idle = server({ ...news, projectMember: [member('ana')] })
  await idle.sendWeeklySummaries(new Date('2026-12-31T12:00:00Z'))
  assert.equal(Object.keys(idle.queries).length, 0, 'other days do not touch the database')
})

test('switches, roles and your own posts are respected', async () => {
  const s = server({ ...news, projectMember: [
    member('nopolls', { emailPrefs: { delivery: 'weekly', polls: false } }),
    member('teammate', { role: 'CONTRIBUTOR' }),
    member('boss', { role: 'OWNER' }),
    member('off', { user: { email: 'off@x.com', notificationPreferences: { email: false } } }),
    member('noaddress', { user: { email: null, notificationPreferences: null } }),
  ] })
  await s.sendWeeklySummaries(MONDAY)
  const to = name => s.outbox.find(m => m.to === `${name}@x.com`)
  assert.ok(!to('nopolls').text.includes('Which layout?') && to('nopolls').text.includes('courtyard'))
  assert.ok(to('teammate').text.includes('Team only question') && !to('nopolls').text.includes('Team only question'))
  assert.ok(to('boss').text.includes('Town hall') && !to('boss').text.includes('courtyard'), 'you are not told about your own changes')
  assert.equal(to('off'), undefined)
  assert.equal(s.outbox.length, 3)
})

test('a quiet week sends nothing, and a failed send is tried again on Tuesday', async () => {
  const quiet = server({ projectMember: [member('ana')] })
  assert.deepEqual({ ...(await quiet.sendWeeklySummaries(MONDAY)) }, { people: 1, sent: 0 })
  const s = server({ ...news, projectMember: [member('ana'), member('ben')] }, { failFor: ['ben@x.com'] })
  assert.equal((await s.sendWeeklySummaries(MONDAY)).sent, 1)
  s.failFor.length = 0
  assert.equal((await s.sendWeeklySummaries(TUESDAY)).sent, 1)
  assert.deepEqual(s.outbox.map(m => m.to), ['ana@x.com', 'ben@x.com'])
})

test('the stop link works only for the person it was made for, and opening it changes nothing', () => {
  const s = server({})
  assert.equal(s.validWeeklyStopToken('ana', s.weeklyStopToken('ana')), true)
  assert.equal(s.validWeeklyStopToken('ben', s.weeklyStopToken('ana')), false)
  assert.equal(s.validWeeklyStopToken('ana', ''), false)
  const route = readFileSync(new URL('../app/api/me/weekly-summary/stop/route.ts', import.meta.url), 'utf8')
  const [get, post] = [route.slice(route.indexOf('function GET'), route.indexOf('function POST')), route.slice(route.indexOf('function POST'))]
  assert.ok(!get.includes('prisma') && post.includes('updateMany') && post.indexOf('signed(request)') < post.indexOf('updateMany'))
})
