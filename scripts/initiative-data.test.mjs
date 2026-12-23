import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
const source = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')

test('the calendar secret and other people’s email choices never leave the server with an initiative', async () => {
  const text = source('lib/projects/workspace-project.ts').replace("import { prisma } from '@/lib/db'", 'const prisma: any = {}')
    .replace("import { initiativeCoverImage } from './cover'", source('lib/projects/cover.ts').replaceAll('export ', ''))
  const ts = (await import('typescript')).default
  const compiled = ts.transpileModule(text, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText
  const { withoutSecrets, forList, forWorkspace, memberFields, visibleTo } = await import(`data:text/javascript,${encodeURIComponent(compiled)}`)
  const project = { id: 'p', calendarFeedToken: 'secret-1', layoutConfig: { tagline: 'Hi', calendarFeedToken: 'secret-2' } }
  assert.doesNotMatch(JSON.stringify(withoutSecrets(project)), /secret|calendarFeedToken/)
  assert.equal(withoutSecrets(project).layoutConfig.tagline, 'Hi')
  assert.equal(project.layoutConfig.calendarFeedToken, 'secret-2', 'the original is not touched')
  for (const odd of [null, undefined, 'x', []]) assert.deepEqual(withoutSecrets({ id: 'p', layoutConfig: odd }).layoutConfig, odd)
  const listed = forList({ id: 'p', calendarFeedToken: 'secret-1', layoutConfig: { tagline: 'Hi', publicStory: 'x'.repeat(40000), calendarFeedToken: 'secret-2' } })
  assert.deepEqual(listed, { id: 'p' }, 'lists carry no secret and no layout config (no list reads it)')
  const workspace = forWorkspace({ id: 'p', calendarFeedToken: 'secret-1', layoutConfig: { tagline: 'Hi', publicStory: 'Story', drafts: { x: 1 }, settings: { a: 1 }, calendarFeedToken: 'secret-2' } })
  assert.deepEqual(workspace, { id: 'p', layoutConfig: { tagline: 'Hi', publicStory: 'Story' } }, 'the workspace view carries only the layout keys its page reads')
  for (const odd of [null, undefined, 'x', []]) assert.deepEqual(forWorkspace({ id: 'p', layoutConfig: odd }).layoutConfig, {})
  for (const field of ['emailPrefs', 'emailMuted', 'layoutPreferences', 'permissions']) assert.ok(!(field in memberFields), field)
  assert.ok(!('email' in memberFields.user.select))
  assert.deepEqual(visibleTo('me').OR[0], { visibility: 'PUBLIC' })
})

test('the picture kept as text in the database is swapped for its file before it reaches a browser', async () => {
  const m = await import('../lib/projects/cover.ts')
  const { initiativeCoverImage, coverThumb } = m.default || m
  const saved = 'data:image/webp;base64,UklGRhjDBwBXRUJQVlA4IAzDBwBQdxKdASqIBq0DPl0ij' + 'A'.repeat(500)
  const shown = initiativeCoverImage('riverknoll-renewal', saved)
  assert.match(shown, /^\/images\/riverknoll-renewal\/.+\.webp$/)
  assert.equal(initiativeCoverImage('someone-else', saved), saved)
  assert.equal(initiativeCoverImage('riverknoll-renewal', '/uploads/new.webp'), '/uploads/new.webp', 'a later upload wins')
  for (const picture of [shown, coverThumb(shown)]) assert.ok(existsSync(new URL(`../public${picture}`, import.meta.url)), picture)
  assert.equal(coverThumb('https://res.cloudinary.com/x/image/upload/v1/a.jpg'), 'https://res.cloudinary.com/x/image/upload/w_240,h_240,c_fill,q_auto,f_auto/v1/a.jpg')
  assert.equal(coverThumb('https://example.com/a.jpg'), 'https://example.com/a.jpg')
  assert.equal(coverThumb(null), null)
})

test('every route that reads an initiative checks who is asking', () => {
  for (const route of ['route.ts', 'members/route.ts', 'members/[memberId]/badges/route.ts', 'prerequisites/route.ts']) {
    const text = source(`app/api/projects/[projectId]/${route}`)
    const get = text.slice(text.indexOf('export async function GET'))
    assert.match(get.slice(0, get.indexOf('prisma.') + 1), /requireVisible\(|involvementContext\(/, `${route} asks before it reads the database`)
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
    'app/api/projects/join/route.ts': 2, 'app/api/projects/route.ts': 1,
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
