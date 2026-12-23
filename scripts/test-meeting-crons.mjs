import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import vm from 'node:vm'
import ts from 'typescript'
import crypto from 'node:crypto'

// Meetings has one scheduled job: the morning reminders. Calendars are no longer imported.
const calls = []
const env = {}
const server = {
  sendReminders: async () => { calls.push('reminders'); return { users: 2, sent: 3 } },
}
let initiativeFails = false
const initiativeServer = {
  sendInitiativeMeetingReminders: async () => {
    calls.push('initiative')
    if (initiativeFails) throw new Error('boom')
    return { meetings: 1, sent: 4 }
  },
}
let weeklyFails = false
const weeklyServer = {
  sendWeeklySummaries: async () => {
    calls.push('weekly')
    if (weeklyFails) throw new Error('boom')
    return { people: 2, sent: 2 }
  },
}
function load(path, extra = {}) {
  const exports = {}
  const source = readFileSync(new URL('../' + path, import.meta.url), 'utf8')
  const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText
  vm.runInNewContext(compiled, {
    exports, process: { env }, console: { error() {} },
    require: name => {
      if (name in extra) return extra[name]
      if (name === 'crypto') return crypto
      if (name === '@/lib/http/cron-auth') return cronAuth
      if (name === '@/lib/meetings/server') return server
      if (name === '@/lib/projects/meeting-reminders-server') return initiativeServer
      if (name === '@/lib/projects/weekly-summary-server') return weeklyServer
      if (name === 'next/server') return { NextResponse: { json: (data, options = {}) => ({ data, status: options.status ?? 200 }) } }
      throw new Error('Unexpected import: ' + name)
    },
  })
  return exports
}
const cronAuth = load('lib/http/cron-auth.ts')
const reminders = load('app/api/meetings/reminders/route.ts')
const request = auth => ({ headers: { get: () => auth } })
delete env.CRON_SECRET
assert.equal((await reminders.GET(request('Bearer undefined'))).status, 401)
env.CRON_SECRET = 'test-only-secret'
for (const auth of [null, '', 'Bearer wrong', 'Bearer test-only-secretX', 'test-only-secret']) assert.equal((await reminders.GET(request(auth))).status, 401)
assert.equal(calls.length, 0, 'Unauthorized requests must not send reminders')
const delivered = await reminders.GET(request('Bearer test-only-secret'))
assert.equal(delivered.status, 200)
assert.equal(delivered.data.reminders.sent, 3)
assert.equal(delivered.data.initiatives.sent, 4)
assert.equal(delivered.data.weekly.sent, 2)
assert.equal(calls.join(','), 'reminders,initiative,weekly')
// A problem with initiative reminders must not hide or undo the existing reminders.
initiativeFails = true
const withFailure = await reminders.GET(request('Bearer test-only-secret'))
assert.equal(withFailure.status, 200)
assert.equal(withFailure.data.reminders.sent, 3)
assert.equal(withFailure.data.initiatives, null)
assert.equal(withFailure.data.weekly.sent, 2, 'the weekly summary still goes out')
initiativeFails = false
weeklyFails = true
const weeklyDown = await reminders.GET(request('Bearer test-only-secret'))
assert.equal(weeklyDown.status, 200)
assert.equal(weeklyDown.data.initiatives.sent, 4)
assert.equal(weeklyDown.data.weekly, null)
assert.ok(!existsSync(new URL('../app/api/meetings/refresh/route.ts', import.meta.url)), 'the calendar import route is gone')
const { crons } = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'))
assert.deepEqual(crons, [
  { path: '/api/meetings/reminders', schedule: '0 12 * * *' },
  { path: '/api/admin/purge-deletions', schedule: '30 7 * * *' },
])
console.log('Meeting cron checks passed: reminders and the weekly summary need the cron secret, one failing does not hide the rest, and the only other scheduled job is the daily account-deletion purge.')
