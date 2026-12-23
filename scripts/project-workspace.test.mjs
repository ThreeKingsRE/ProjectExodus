import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const load = async path => { const m = await import(path); return m.default && Object.keys(m.default).length ? m.default : m }
const nav = await load('../lib/projects/workspace-nav.ts')
const layout = await load('../lib/projects/home-layout.ts')
const home = await load('../lib/projects/home.ts')
const release = await load('../lib/projects/workspace-release.ts')
const source = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
const ids = places => places.map(p => p.id)

test('the new workspace stays off on the live site until it is switched on', () => {
  const before = { v: process.env.VERCEL_ENV, n: process.env.NODE_ENV }
  try {
    process.env.NODE_ENV = 'production'
    process.env.VERCEL_ENV = 'production'
    const live = /const LIVE: boolean = true/.test(source('lib/projects/workspace-release.ts'))
    assert.equal(release.showNewWorkspace(), live)
    process.env.VERCEL_ENV = 'preview'
    assert.equal(release.showNewWorkspace(), true)
  } finally {
    for (const [key, value] of [['VERCEL_ENV', before.v], ['NODE_ENV', before.n]]) value === undefined ? delete process.env[key] : (process.env[key] = value)
  }
})

test('each role gets its own tabs, and every page sits under exactly one', () => {
  const tabs = role => nav.areasFor(role).map(a => a.id)
  assert.deepEqual(tabs('team'), ['home', 'files', 'calendar', 'discuss', 'people', 'learn', 'about'])
  assert.deepEqual(tabs('follower'), ['home', 'files', 'discuss', 'people', 'about'])
  assert.deepEqual(tabs('visitor'), ['discuss', 'people', 'about'])
  const all = nav.areasFor('team').flatMap(a => a.pages.map(p => p.id))
  assert.equal(new Set(all).size, all.length)
  for (const page of nav.WORKSPACE_PAGES) assert.equal(page === 'settings' ? nav.areaOf(page) : !!nav.areaOf(page), page === 'settings' ? null : true, page)
  for (const page of ['workspace', 'documents', 'research', 'timeline', 'learning']) assert.equal(nav.canOpen(page, 'follower'), false, page)
  for (const page of ['home', 'shared', 'discussions', 'settings']) assert.equal(nav.canOpen(page, 'visitor'), false, page)
})

test('old links and email links keep opening the right page', () => {
  for (const tab of ['overview', 'updates', 'shared', 'workspace', 'timeline', 'surveys', 'learning', 'research', 'discussions', 'members', 'documents', 'settings']) assert.equal(nav.firstPage(tab, 'team'), tab)
  assert.equal(nav.firstPage('mindmaps', 'team'), 'workspace')
  for (const odd of [null, undefined, '', 'nonsense', '__proto__']) {
    assert.equal(nav.firstPage(odd, 'team'), 'home')
    assert.equal(nav.firstPage(odd, 'visitor'), 'overview')
  }
  for (const hash of ['#decisions', '#change-log', '#meetings', '#get-involved', '#comments-what-it-costs']) assert.equal(nav.isAboutAnchor(hash), true, hash)
  for (const hash of ['', '#', '#top', '#comments-', '#comments-<b>']) assert.equal(nav.isAboutAnchor(hash), false, hash)
})

test('moving a card swaps two cards, leaves the sizes in place and never changes the original', () => {
  const start = layout.startingLayout('team')
  const copy = structuredClone(start)
  const swapped = layout.swapCards(start, 'todo', 'files')
  assert.equal(swapped[0].id, 'files')
  assert.equal(swapped[4].id, 'todo')
  assert.deepEqual(swapped.map(p => p.wide), start.map(p => p.wide), 'the shape of the page stays')
  assert.deepEqual([...ids(swapped)].sort(), [...ids(start)].sort(), 'no card is lost or doubled')
  assert.deepEqual(layout.swapCards(swapped, 'todo', 'files'), start, 'doing it again undoes it')
  assert.deepEqual(layout.nudgeCard(start, 'todo', -1), start, 'the first card has nowhere earlier to go')
  assert.deepEqual(layout.nudgeCard(start, 'decisions', 1), start)
  assert.equal(layout.nudgeCard(start, 'todo', 1)[1].id, 'todo')
  assert.deepEqual(start, copy)
})

test('cards can be resized, removed and put back', () => {
  const start = layout.startingLayout('team')
  assert.equal(layout.resizeCard(start, 'files').find(p => p.id === 'files').wide, true)
  const without = layout.removeCard(start, 'files')
  assert.equal(without.length, start.length - 1)
  assert.ok(layout.missingCards(without, 'team').includes('files'))
  assert.equal(layout.addCard(without, 'files').at(-1).id, 'files')
  assert.deepEqual(layout.addCard(start, 'files'), start, 'adding a card twice does nothing')
  assert.ok(!layout.missingCards([], 'follower').some(id => layout.CARD_INFO[id].teamOnly), 'followers are not offered team cards')
})

test('a saved layout is read safely and picked in the right order', () => {
  for (const bad of [null, undefined, 'x', 5, {}]) assert.equal(layout.parseLayout(bad), null)
  assert.deepEqual(layout.parseLayout([{ id: 'files', wide: 'yes' }, { id: 'nope' }, { id: 'files', wide: true }, null, { id: 'todo', wide: true, extra: 1 }]), [{ id: 'files', wide: false }, { id: 'todo', wide: true }])
  const mine = [{ id: 'todo', wide: false }], everyone = [{ id: 'files', wide: true }, { id: 'progress', wide: false }]
  assert.deepEqual(layout.chooseLayout({ mine, everyone, role: 'team' }), mine)
  assert.deepEqual(layout.chooseLayout({ mine: null, everyone, role: 'team' }), everyone)
  assert.deepEqual(layout.chooseLayout({ mine: null, everyone: null, role: 'team' }), layout.startingLayout('team'))
  assert.ok(!ids(layout.chooseLayout({ mine: [{ id: 'progress', wide: false }, { id: 'todo', wide: false }], everyone: null, role: 'follower' })).includes('progress'), 'someone who leaves the team loses team cards')
})

test('what is late, and what comes first', () => {
  const now = new Date('2026-12-22T15:00:00Z')
  assert.equal(home.isLate(new Date('2026-12-22T14:00:00Z'), false, now), true)
  assert.equal(home.isLate(new Date('2026-12-22T16:00:00Z'), false, now), false)
  assert.equal(home.isLate(new Date('2026-12-22T00:00:00Z'), true, now), false, 'due today is not late')
  assert.equal(home.isLate(new Date('2026-12-20T00:00:00Z'), true, now), true)
  assert.equal(home.isLate(null, true, now), false)
  assert.equal(home.percent(0, 0), 0)
  assert.equal(home.percent(1, 3), 33)
})

test('a message only says Edited after a real edit', () => {
  const createdAt = '2026-12-22T10:00:00.000Z'
  assert.equal(home.wasEdited({ createdAt, updatedAt: '2026-12-22T10:00:00.040Z' }), false)
  assert.equal(home.wasEdited({ createdAt, updatedAt: '2026-12-22T10:05:00.000Z' }), true)
  assert.equal(home.wasEdited({ createdAt }), false)
  const now = new Date('2026-12-22T18:00:00')
  assert.doesNotMatch(home.messageTime('2026-12-22T10:00:00', now), /Dec/)
  assert.match(home.messageTime('2026-12-20T10:00:00', now), /Dec 20/)
  assert.match(home.messageTime('2025-12-20T10:00:00', now), /2025/)
})

test('the calendar secret and other people’s email choices never leave the server with an initiative', async () => {
  const text = source('lib/projects/workspace-project.ts').replace("import { prisma } from '@/lib/db'", 'const prisma: any = {}')
  const ts = (await import('typescript')).default
  const compiled = ts.transpileModule(text, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText
  const { withoutSecrets, forList, memberFields, visibleTo } = await import(`data:text/javascript,${encodeURIComponent(compiled)}`)
  const project = { id: 'p', calendarFeedToken: 'secret-1', layoutConfig: { tagline: 'Hi', calendarFeedToken: 'secret-2' } }
  assert.doesNotMatch(JSON.stringify(withoutSecrets(project)), /secret|calendarFeedToken/)
  assert.equal(withoutSecrets(project).layoutConfig.tagline, 'Hi')
  assert.equal(project.layoutConfig.calendarFeedToken, 'secret-2', 'the original is not touched')
  for (const odd of [null, undefined, 'x', []]) assert.deepEqual(withoutSecrets({ id: 'p', layoutConfig: odd }).layoutConfig, odd)
  const listed = forList({ id: 'p', calendarFeedToken: 'secret-1', layoutConfig: { tagline: 'Hi', publicStory: 'x'.repeat(40000), calendarFeedToken: 'secret-2' } })
  assert.deepEqual(listed, { id: 'p', layoutConfig: { tagline: 'Hi' } }, 'lists carry no secret and no full story')
  for (const odd of [null, undefined, 'x', []]) assert.deepEqual(forList({ id: 'p', layoutConfig: odd }).layoutConfig, odd)
  for (const field of ['emailPrefs', 'emailMuted', 'layoutPreferences', 'permissions']) assert.ok(!(field in memberFields), field)
  assert.ok(!('email' in memberFields.user.select))
  assert.deepEqual(visibleTo('me').OR[0], { visibility: 'PUBLIC' })
})

test('every route that reads an initiative checks who is asking', () => {
  for (const route of ['route.ts', 'members/route.ts', 'members/[memberId]/badges/route.ts', 'prerequisites/route.ts']) {
    const text = source(`app/api/projects/[projectId]/${route}`)
    const get = text.slice(text.indexOf('export async function GET'))
    assert.match(get.slice(0, get.indexOf('prisma.') + 1), /requireVisible\(/, `${route} asks before it reads the database`)
  }
})

test('event lists never carry the join link, and names are for signed-in members', () => {
  const list = source('app/api/events/route.ts')
  const get = list.slice(list.indexOf('export async function GET'), list.indexOf('export async function POST'))
  assert.match(get, /omit: \{ meetingLink: true \}/)
  assert.match(get, /\.\.\.\(viewerId \? \{ attendees:/)
  assert.match(source('app/api/events/[eventId]/route.ts'), /meetingLink: going \? event\.meetingLink : null/)
  // Seller submissions waiting for review can't be asked for by name
  assert.doesNotMatch(source('app/api/user-products/route.ts'), /searchParams\.get\('status'\)/)
})

test('public pages are kept for hours, so every change to one clears the kept copy', () => {
  const clears = {
    'app/api/projects/[projectId]/files/route.ts': 1, 'app/api/projects/[projectId]/files/[fileId]/route.ts': 2,
    'app/api/projects/[projectId]/updates/route.ts': 1, 'app/api/projects/[projectId]/updates/[postId]/route.ts': 2,
    'app/api/projects/[projectId]/live-tables/route.ts': 1, 'app/api/projects/[projectId]/members/route.ts': 2,
    'app/api/projects/[projectId]/join-requests/[requestId]/route.ts': 1, 'app/api/projects/[projectId]/invites/[inviteId]/route.ts': 1,
    'app/api/projects/[projectId]/waivers/[waiverId]/route.ts': 1, 'app/api/projects/join/route.ts': 2, 'app/api/projects/route.ts': 1,
    'app/api/social/post/route.ts': 2, 'app/api/social/post/[id]/route.ts': 2, 'app/api/social/like/route.ts': 2, 'app/api/social/comment/route.ts': 1,
    'lib/projects/live-tables-server.ts': 1,
  }
  for (const [file, count] of Object.entries(clears)) assert.equal(source(file).match(/await public(Page|Post)Changed\(/g)?.length, count, file)
  assert.equal(source('app/api/projects/[projectId]/route.ts').match(/revalidateTag\(publicSummaryTag/g).length, 2, 'saving and deleting')
  // A failed read must never be kept as the page
  const reader = source('lib/projects/get-public-project.ts')
  assert.doesNotMatch(reader.slice(0, reader.indexOf('return {')), /\.catch\(/)
  for (const page of ['app/community/page.tsx', 'app/community/users/page.tsx', 'app/community/leaderboard/page.tsx', 'components/community/PublicInitiativesGrid.tsx']) assert.match(source(page), /await keepLastGoodPage\(/, page)
})

test('bots are asked to stay out of file previews at the current address too', () => {
  const robots = source('app/robots.ts')
  assert.match(robots, /'\/community\/projects\/\*\/preview\/', '\/initiatives\/\*\/preview\/'/)
})

test('no address reads its request body twice (the second read always fails)', async () => {
  const { readdirSync } = await import('node:fs')
  const routes = readdirSync('app/api', { recursive: true }).map(String).filter((f) => f.endsWith('route.ts'))
  assert.ok(routes.length > 150)
  for (const file of routes) for (const handler of source(`app/api/${file}`).split(/(?=export (?:async function|const) (?:GET|POST|PUT|PATCH|DELETE)\b)/).slice(1)) {
    const first = handler.search(/\b(?:request|req)\.(?:json|text|formData|arrayBuffer|blob)\(\)/)
    assert.ok(first < 0 || !/\b(?:request|req)\.clone\(\)/.test(handler.slice(first)), `${file} copies the request after reading it`)
  }
})
