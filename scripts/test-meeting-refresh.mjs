// Checks that a calendar import writes only what changed: new meetings are added, changed ones
// updated, vanished upcoming ones removed, member-added links kept, and an unchanged feed is
// skipped without touching any meeting row or rebuilding the place page.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import vm from 'node:vm'
import ts from 'typescript'

const DAY = 86400000
const now = Date.now()
let feed = []
const writes = []
const revalidated = []
const meetings = new Map() // id -> row
let nextId = 1
const source = { id: 's1', enabled: true, kind: 'ICS', ref: 'https://example.org/cal.ics', timezone: 'America/New_York', jurisdictionId: 'j1', lastFetchedAt: null, lastError: null, contentHash: null, jurisdiction: { id: 'j1', state: 'NY', key: 'k', slug: 'town-of-test' } }
const pick = (row, select) => Object.fromEntries(Object.keys(select).map((k) => [k, row[k]]))
const prisma = {
  meetingSource: {
    findUnique: async () => ({ ...source, jurisdiction: { ...source.jurisdiction } }),
    update: async ({ data }) => { Object.assign(source, data); return source },
  },
  meeting: {
    findMany: async ({ where, select }) => [...meetings.values()].filter((m) => m.sourceId === where.sourceId && where.externalId.in.includes(m.externalId)).map((m) => pick(m, select)),
    createMany: async ({ data }) => { for (const d of data) { const id = 'm' + nextId++; meetings.set(id, { id, ...d }) } writes.push(['create', data.length]); return { count: data.length } },
    update: ({ where, data }) => ({ run: () => { Object.assign(meetings.get(where.id), data); writes.push(['update', where.id, Object.keys(data).sort().join(',')]) } }),
    deleteMany: async ({ where }) => {
      let count = 0
      for (const [id, m] of meetings) if (m.sourceId === where.sourceId && +m.startsAt >= +where.startsAt.gte && +m.startsAt < +where.startsAt.lt && !where.externalId.notIn.includes(m.externalId)) { meetings.delete(id); count++ }
      if (count) writes.push(['delete', count])
      return { count }
    },
  },
  $transaction: async (ops) => { for (const op of ops) op.run() },
}
const stubs = {
  '@/lib/db': { prisma },
  './directory': { tzFor: () => 'America/New_York', placeLabel: () => '', placeSubtitle: () => '' },
  './legistar': { CLIENT_RE: /x/ },
  './safe-fetch': { safeGetText: async () => 'BEGIN:VCALENDAR', normalizeCalendarUrl: (u) => u },
  './legistar-html': {}, './known': { KNOWN_SOURCES: [] }, './rochester': { ROCHESTER_KEY: 'rochester' }, './guess': {}, './discover': {},
  '@/lib/calendar/ics': { parseIcs: () => ({ events: [] }), expandEvents: () => feed },
  'node:crypto': { createHash },
  './revalidate': { revalidatePlace: (slug) => revalidated.push(slug) },
}
const compiled = ts.transpileModule(readFileSync(new URL('../lib/meetings/server.ts', import.meta.url), 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText
const exports = {}
vm.runInNewContext(compiled, { exports, require: (n) => { if (!(n in stubs)) throw new Error('Unexpected import: ' + n); return stubs[n] }, Date, Map, Object, JSON, Math, Promise, Array, Error, String, URL, AbortSignal, encodeURIComponent, console })
const { refreshSource } = exports

const ev = (uid, offsetDays, title) => { const start = new Date(now + offsetDays * DAY).toISOString(); return { uid, start, end: null, allDay: false, title, location: 'Town Hall' } }
const run = async () => { writes.length = 0; revalidated.length = 0; return refreshSource('s1') }
const byTitle = () => [...meetings.values()].map((m) => m.title).sort()

// 1. First import adds every meeting and rebuilds the page
feed = [ev('a', -10, 'Board'), ev('b', 5, 'Planning'), ev('c', 12, 'Zoning'), ev('c', 12, 'Zoning')]
let r = await run()
assert.equal(r.error, null)
assert.deepEqual(writes, [['create', 3]], 'duplicate feed entries become one meeting')
assert.deepEqual(revalidated, ['town-of-test'])
assert.ok(source.contentHash && source.lastFetchedAt)

// 2. The same feed again: no meeting rows touched, page not rebuilt
r = await run()
assert.equal(r.changed, false)
assert.deepEqual(writes, [])
assert.deepEqual(revalidated, [])

// 3. A member adds the minutes link; the source has none, so a later import keeps it
const board = [...meetings.values()].find((m) => m.title === 'Board')
board.minutesUrl = 'https://example.org/minutes.pdf'

// 4. One renamed, one new, one removed upcoming
feed = [ev('a', -10, 'Board'), ev('b', 5, 'Planning Board'), ev('d', 20, 'Budget')]
r = await run()
assert.equal(r.changed, true)
assert.deepEqual(writes.map((w) => w[0]).sort(), ['create', 'delete', 'update'])
assert.equal(writes.find((w) => w[0] === 'update')[2], 'title', 'only the changed field is written')
assert.deepEqual(byTitle(), ['Board', 'Budget', 'Planning Board'])
assert.equal(board.minutesUrl, 'https://example.org/minutes.pdf', 'member-added links are kept')
assert.deepEqual(revalidated, ['town-of-test'])

// 5. Unchanged again: nothing written
r = await run()
assert.deepEqual(writes, [])
assert.deepEqual(revalidated, [])

console.log('Meeting refresh checks passed: first import, unchanged feeds skipped, changes written by field, removals, member links kept.')
