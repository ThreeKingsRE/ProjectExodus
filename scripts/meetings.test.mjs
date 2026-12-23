import test from 'node:test'
import assert from 'node:assert/strict'
const d = await import('../lib/meetings/directory.ts'), h = await import('../lib/meetings/holidays.ts')
const { buildDirectory, splitGovName, placeLabel, placeSubtitle, parseSearch, tzFor, slugify } = d.default || d
const { usHolidays, holidaysBetween } = h.default || h
const rc = await import('../lib/meetings/recurrence.ts')
const { expandRepeat, localParts } = rc.default || rc

// Real lines from the Census reference files
const FILES = {
  states: 'STATE|STATEFP|STATENS|STATE_NAME\nNY|36|01779796|New York\nPA|42|01779798|Pennsylvania\nTX|48|01779801|Texas\n',
  counties: 'STATE|STATEFP|COUNTYFP|COUNTYNS|COUNTYNAME|CLASSFP|FUNCSTAT\nNY|36|055|00974156|Monroe County|H1|A\nPA|42|101|01209187|Philadelphia County|H6|C\n',
  places: 'STATE|STATEFP|COUNTYFP|COUNTYNAME|PLACEFP|PLACENS|PLACENAME|TYPE|CLASSFP|FUNCSTAT\nNY|36|055|Monroe County|22865|02391654|East Rochester village|INCORPORATED PLACE|C1|A\nNY|36|055|Monroe County|63000|00979426|Rochester city|INCORPORATED PLACE|C5|A\nNY|36|055|Monroe County|08257|02389242|Brighton CDP|CENSUS DESIGNATED PLACE|U1|S\nNY|36|051|Livingston County|63000|00979426|Rochester city|INCORPORATED PLACE|C5|A\n',
  cousubs: 'STATE|STATEFP|COUNTYFP|COUNTYNAME|COUSUBFP|COUSUBNS|COUSUBNAME|CLASSFP|FUNCSTAT\nNY|36|055|Monroe County|08246|00978753|Brighton town|T1|A\nNY|36|055|Monroe County|63000|00979426|Rochester city|C5|F\nPA|42|101|Philadelphia County|60000|01209177|Philadelphia township|T1|A\nNY|36|055|Monroe County|90171|00161593|Brighton CCD|Z5|S\n',
}

test('directory: governments only, towns included, no statistical places, unique slugs', () => {
  const dir = buildDirectory(FILES)
  const by = (k) => dir.find((r) => r.key === k)
  assert.ok(by('us') && by('st:36') && by('co:36055'))
  assert.equal(by('co:42101'), undefined, 'inactive county (FUNCSTAT C) skipped')
  assert.ok(by('pl:3663000'), 'Rochester city')
  assert.equal(dir.filter((r) => r.key === 'pl:3663000').length, 1, 'a place listed under two counties appears once')
  assert.ok(!dir.some((r) => /CDP/.test(r.fullName)), 'CDPs are not governments')
  assert.ok(by('cs:3605508246'), 'Brighton town (a county subdivision) is in')
  assert.equal(by('cs:3605563000'), undefined, 'fictitious Rochester subdivision skipped')
  assert.equal(new Set(dir.map((r) => r.slug)).size, dir.length)
  assert.equal(by('cs:3605508246').slug, 'ny-monroe-brighton-town')
})

test('labels and search', () => {
  assert.deepEqual(splitGovName('Brighton town'), { name: 'Brighton', govType: 'town' })
  assert.deepEqual(splitGovName('Nashville-Davidson metropolitan government (balance)'), { name: 'Nashville-Davidson', govType: 'metropolitan government' })
  const dir = buildDirectory(FILES), b = dir.find((r) => r.key === 'cs:3605508246')
  assert.equal(placeLabel(b), 'Town of Brighton')
  assert.equal(placeSubtitle(b), 'Monroe County, New York')
  assert.equal(placeLabel(dir.find((r) => r.key === 'co:36055')), 'Monroe County')
  const states = [{ abbr: 'NY', name: 'New York' }, { abbr: 'PA', name: 'Pennsylvania' }, { abbr: 'TX', name: 'Texas' }]
  assert.deepEqual(parseSearch('brighton ny', states), { text: 'brighton', state: 'NY' })
  assert.deepEqual(parseSearch('Monroe County, New York', states), { text: 'Monroe County', state: 'NY' })
  assert.deepEqual(parseSearch('texas', states), { text: '', state: 'TX' })
  assert.deepEqual(parseSearch('brighton', states), { text: 'brighton', state: null })
  assert.equal(tzFor('CA'), 'America/Los_Angeles'); assert.equal(tzFor(null), 'America/New_York'); assert.equal(slugify('Doña Ana County'), 'dona-ana-county')
})

test('federal holidays: rules, weekend observance, election day', () => {
  const y26 = Object.fromEntries(usHolidays(2026).map((x) => [x.name, x.date]))
  assert.equal(y26['Martin Luther King Jr. Day'], '2026-01-19')
  assert.equal(y26['Memorial Day'], '2026-05-25')
  assert.equal(y26['Labor Day'], '2026-09-07')
  assert.equal(y26['Thanksgiving Day'], '2026-11-26')
  assert.equal(y26['Election Day'], '2026-11-03')
  assert.equal(y26['Independence Day (observed)'], '2026-07-03', 'July 4 2026 is a Saturday')
  assert.equal(y26['Christmas Day'], '2026-12-25')
  assert.ok(usHolidays(2029).some((x) => x.name === 'Inauguration Day'))
  assert.ok(!usHolidays(2027).some((x) => x.name === 'Inauguration Day'))
  assert.equal(holidaysBetween('2026-11-20', '2026-12-31').map((x) => x.name).join('|'), 'Thanksgiving Day|Christmas Day')
})

test('repeating meetings keep their local time through daylight saving', () => {
  const tz = 'America/New_York'
  const first = new Date('2026-12-09T23:00:00Z') // Wed Dec 9, 6:00 PM EST
  const weekly = expandRepeat(first, tz, 'WEEKLY', 4)
  assert.deepEqual(weekly.map((d) => d.toISOString()), ['2026-12-09T23:00:00.000Z', '2026-12-16T23:00:00.000Z', '2026-12-23T23:00:00.000Z', '2026-12-30T23:00:00.000Z'])
  const monthly = expandRepeat(first, tz, 'MONTHLY_NTH', 6) // 2nd Wednesday
  assert.deepEqual(monthly.map((d) => localParts(d, tz)).map((p) => `${p.y}-${p.m0 + 1}-${p.d} ${p.h}:${String(p.mi).padStart(2, '0')}`), ['2026-12-9 18:00', '2027-1-13 18:00', '2027-2-10 18:00', '2027-3-10 18:00', '2027-4-14 18:00', '2027-5-12 18:00'])
  assert.equal(monthly[4].toISOString(), '2027-04-14T22:00:00.000Z', 'April is daylight time: 6 PM = 22:00Z')
  assert.equal(expandRepeat(first, tz, 'BIWEEKLY', 3)[2].toISOString(), '2027-01-06T23:00:00.000Z')
  assert.equal(expandRepeat(first, tz, 'WEEKLY', 999).length, 24)
})

test('Meetings never reads other websites: no scheduled import, no calendar fetchers', async () => {
  const { readFileSync, readdirSync } = await import('node:fs')
  const root = new URL('../', import.meta.url)
  // Only the morning reminders run on a schedule for Meetings; meetings come from members.
  // (The other cron, the daily account-deletion purge, has nothing to do with Meetings.)
  const crons = JSON.parse(readFileSync(new URL('vercel.json', root), 'utf8')).crons ?? []
  assert.deepEqual(crons.map((c) => c.path).filter((p) => p.startsWith('/api/meetings/')), ['/api/meetings/reminders'])
  assert.deepEqual(crons.map((c) => c.path).sort(), ['/api/admin/purge-deletions', '/api/meetings/reminders'])
  // The importers and their helpers are gone
  const libFiles = readdirSync(new URL('lib/meetings/', root))
  for (const gone of ['legistar.ts', 'legistar-html.ts', 'rochester.ts', 'safe-fetch.ts', 'discover.ts', 'guess.ts', 'known.ts']) assert.ok(!libFiles.includes(gone), gone)
  const apiDirs = readdirSync(new URL('app/api/meetings/', root))
  for (const gone of ['refresh', 'sources', 'find']) assert.ok(!apiDirs.includes(gone), gone)
  // No server code for Meetings calls fetch(), except the screenshot reader, which only sends
  // an image a member uploaded to Google Gemini to fill in their draft
  const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(new URL(e.name + '/', dir)) : [new URL(e.name, dir)])
  const server = [...walk(new URL('lib/meetings/', root)), ...walk(new URL('app/api/meetings/', root)), ...walk(new URL('app/meetings/', root))]
  for (const f of server) {
    if (f.pathname.endsWith('/app/api/meetings/screenshot/route.ts')) continue
    assert.ok(!/\bfetch\(/.test(readFileSync(f, 'utf8')), `${f.pathname} must not fetch other websites`)
  }
})
