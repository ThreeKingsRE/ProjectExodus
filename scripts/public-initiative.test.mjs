import test from 'node:test'
import assert from 'node:assert/strict'
const publicViewModule = await import('../lib/projects/public-view.ts')
const { projectPublication, publicProjectFields } = publicViewModule.default || publicViewModule
const participationModule = await import('../lib/projects/participation.ts')
const { participate } = participationModule.default || participationModule

const project = {
  id: 'project', slug: 'a-user-initiative', name: 'A user initiative', description: 'An overview',
  goal: 'A shared goal', status: 'PLANNING', coverImage: null, visibility: 'PUBLIC',
  layoutConfig: { allowPublicView: true, publicStory: 'A saved story', internalNotes: 'private', settings: { secret: 'private' } },
  creator: { id: 'creator', name: 'The account owner' }, _count: { members: 3 },
  members: [{ user: { email: 'private@example.com' } }], messages: ['private'],
}

test('public initiatives are open to everyone unless the owner hides them; private and draft never are', () => {
  for (const visibility of ['PRIVATE', 'DRAFT', 'UNLISTED']) {
    assert.deepEqual(projectPublication(visibility, false), { visibility: 'UNLISTED', publication: visibility, hideFromPublic: true })
    assert.equal(publicProjectFields({ ...project, visibility: 'UNLISTED' }), null)
  }
  // Open by default, with or without older settings
  assert.notEqual(publicProjectFields({ ...project, layoutConfig: {} }), null)
  assert.notEqual(publicProjectFields({ ...project, layoutConfig: null }), null)
  assert.notEqual(publicProjectFields({ ...project, layoutConfig: { allowPublicView: false } }), null)
  // The owner's opt-out
  assert.equal(publicProjectFields({ ...project, layoutConfig: { hideFromPublic: true } }), null)
  assert.notEqual(publicProjectFields({ ...project, layoutConfig: { hideFromPublic: 'true' } }), null, 'only a real true hides it')
  assert.equal(projectPublication('PUBLIC', true).hideFromPublic, true)
  assert.equal(projectPublication('PUBLIC', false).hideFromPublic, false)
  assert.equal(projectPublication('PUBLIC', undefined).hideFromPublic, false)
})

test('public output contains saved overview fields and no member or private configuration data', () => {
  const output = publicProjectFields(project)
  assert.equal(output.story, 'A saved story')
  assert.equal(output.organizer.name, 'The account owner')
  assert.equal(output.participants, 3)
  const serialized = JSON.stringify(output)
  assert.equal(serialized.includes('private'), false)
  for (const key of ['members', 'messages', 'layoutConfig', 'settings']) assert.equal(key in output, false)
})

function fakeDatabase({ visibility = 'PUBLIC', role = null, creatorId = 'owner', layoutConfig = {} } = {}) {
  let member = role ? { id: 'membership', role, projectId: 'project', userId: 'user' } : null
  let creates = 0
  const requests = []
  const tx = {
    project: { findUnique: async () => ({ id: 'project', visibility, creatorId, layoutConfig }) },
    projectMember: {
      findUnique: async () => member,
      upsert: async ({ create, update }) => { if (!member) { member = { id: 'membership', ...create }; creates++ } else member = { ...member, ...update }; return member },
      findUniqueOrThrow: async () => member,
    },
    projectJoinRequest: {
      findFirst: async ({ where }) => requests.find(r => (!where.status || r.status === where.status) && (!where.createdAt || r.createdAt >= where.createdAt.gte)) ?? null,
      create: async ({ data }) => { const r = { id: `r${requests.length}`, status: 'PENDING', createdAt: new Date(), ...data }; requests.push(r); return r },
    },
  }
  return { $transaction: fn => fn(tx), state: () => ({ member, creates, requests }) }
}

test('repeat follows create one membership; asking to collaborate files one request and grants nothing', async () => {
  const db = fakeDatabase()
  await participate(db, 'user', 'project', 'follow')
  await participate(db, 'user', 'project', 'follow')
  assert.equal(db.state().creates, 1)
  assert.equal(db.state().member.role, 'VIEWER')
  const first = await participate(db, 'user', 'project', 'collaborate', '  I can help with costing  ')
  await participate(db, 'user', 'project', 'collaborate')
  assert.equal(first.requested, true)
  assert.equal(db.state().member.role, 'VIEWER', 'only an owner can add collaborators')
  assert.equal(db.state().requests.length, 1, 'no duplicate pending requests')
  assert.equal(db.state().requests[0].message, 'I can help with costing')
  assert.equal(db.state().creates, 1)
})

test('managers hear about a request once a day per person, not each time someone cancels and asks again', async () => {
  const db = fakeDatabase()
  assert.equal((await participate(db, 'user', 'project', 'follow')).tellManagers, false)
  assert.equal((await participate(db, 'user', 'project', 'collaborate')).tellManagers, true)
  const [request] = db.state().requests
  assert.equal((await participate(db, 'user', 'project', 'collaborate')).tellManagers, false)
  request.status = 'CANCELLED'
  assert.equal((await participate(db, 'user', 'project', 'collaborate')).tellManagers, false)
  db.state().requests.forEach(r => { r.status = 'DECLINED'; r.createdAt = new Date(Date.now() - 25 * 3600000) })
  assert.equal((await participate(db, 'user', 'project', 'collaborate')).tellManagers, true)
})

test('following or asking never changes an existing role', async () => {
  const owner = fakeDatabase({ role: 'OWNER' })
  const result = await participate(owner, 'user', 'project', 'collaborate')
  await participate(owner, 'user', 'project', 'follow')
  assert.equal(owner.state().member.role, 'OWNER')
  assert.equal(result.requested, false)
  assert.equal(owner.state().requests.length, 0)
})

test('knowing an unlisted project ID does not let a new person join', async () => {
  const db = fakeDatabase({ visibility: 'UNLISTED' })
  await assert.rejects(participate(db, 'user', 'project', 'follow'), error => error.status === 403)
  assert.equal(db.state().creates, 0)
})

test('a public initiative its owner hid takes no new followers, but members keep their place', async () => {
  const hidden = { hideFromPublic: true }
  const stranger = fakeDatabase({ layoutConfig: hidden })
  await assert.rejects(participate(stranger, 'user', 'project', 'follow'), error => error.status === 403)
  assert.equal(stranger.state().creates, 0)
  const member = fakeDatabase({ layoutConfig: hidden, role: 'VIEWER' })
  await participate(member, 'user', 'project', 'follow')
  assert.equal(member.state().member.role, 'VIEWER')
})

test('a story timeline reads "- name | value" lines as rows under the part above them', async () => {
  const timelineModule = await import('../lib/projects/story-timeline.ts')
  const { parseTimeline } = timelineModule.default || timelineModule
  const [card] = parseTimeline(`:::timeline
Card: What RIT’s housing page says
Read: December 21, on RIT Housing’s Riverknoll page
Status: Published
What RIT charges: Per person, for the 2026–27 year.
- 1 bedroom apartment | $15,776
- 2 bedroom townhouse | $6,532 double, $7,164 single
Rates went up from the year before.
What the page does not say: How many beds Riverknoll has.
:::`)
  assert.deepEqual(card.dates, [{ label: 'Read', value: 'December 21, on RIT Housing’s Riverknoll page' }])
  assert.equal(card.parts.length, 2)
  assert.deepEqual(card.parts[0].rows, [{ name: '1 bedroom apartment', value: '$15,776' }, { name: '2 bedroom townhouse', value: '$6,532 double, $7,164 single' }])
  assert.equal(card.parts[0].text, 'Per person, for the 2026–27 year.\nRates went up from the year before.')
  assert.equal(card.parts[1].rows, undefined)
})

test('every picture in the Riverknoll tour is on the site, with the small backdrop behind it', async () => {
  const { existsSync } = await import('node:fs')
  const scenesModule = await import('../components/projects/riverknollTourScenes.ts')
  const { scenes } = scenesModule.default || scenesModule
  const pictures = scenes.map(scene => scene.src.split('/').pop().replace('.webp', ''))
  assert.equal(pictures.length, 20)
  assert.equal(new Set(pictures).size, pictures.length)
  for (const name of pictures) {
    assert.ok(existsSync(`public/images/riverknoll-renewal/${name}.webp`), name)
    assert.ok(existsSync(`public/images/riverknoll-renewal/bg/${name}.jpg`), `${name} backdrop`)
  }
  // FoodShare West has its own pictures in section 4 of the story, so the tour leaves it out.
  assert.ok(!pictures.some(name => name.startsWith('foodshare')))
  // Each opposite view comes right after the room it looks back at.
  pictures.forEach((name, i) => { if (name.includes('-opposite-')) assert.ok(pictures[i - 1].startsWith(name.split('-opposite-')[0]), name) })
})

test('the new Riverknoll page never shows for another initiative', async () => {
  const release = await import('../lib/projects/riverknoll-release.ts')
  const { showNewRiverknoll } = release.default || release
  const before = process.env.VERCEL_ENV
  for (const place of ['production', 'preview']) { process.env.VERCEL_ENV = place; assert.equal(showNewRiverknoll('riverknoll-renewal'), true, place) }
  assert.equal(showNewRiverknoll('a-user-initiative'), false)
  if (before === undefined) delete process.env.VERCEL_ENV; else process.env.VERCEL_ENV = before
})

test('the Riverknoll slideshow is the campus tour, in the same order', async () => {
  const { existsSync } = await import('node:fs')
  const rendersModule = await import('../components/projects/RiverknollConceptRenders.tsx')
  const coverModule = await import('../lib/projects/cover.ts')
  const { initiativeCoverImage } = coverModule.default || coverModule
  const { riverknollGallerySlides, riverknollGroupSlides } = rendersModule.default || rendersModule
  const scenesModule = await import('../components/projects/riverknollTourScenes.ts')
  const { scenes } = scenesModule.default || scenesModule
  const tour = scenes.map(scene => scene.src)
  const cover = initiativeCoverImage('riverknoll-renewal', 'data:image/webp;base64,UklGRhjDBwBXRUJQVlA4IAzDBwBQdxKdASqIBq0DPl0ij')
  assert.deepEqual(riverknollGallerySlides(cover).map(slide => slide.src), tour)
  // The six opposite views are marked as turns, so each swings around from its own room, as in the tour.
  const slides = riverknollGallerySlides(cover)
  assert.equal(slides.filter(slide => slide.turn).length, 6)
  slides.forEach((slide, i) => { assert.equal(Boolean(slide.turn), slide.src.includes('-opposite-')); if (slide.turn) assert.ok(slides[i - 1].src.startsWith(slide.src.split('-opposite-')[0])) })
  // An organizer's own cover, uploaded later, leads and the tour follows.
  assert.deepEqual(riverknollGallerySlides('/uploads/new-cover.webp').map(slide => slide.src), ['/uploads/new-cover.webp', ...tour])
  // Section 4's FoodShare pictures open as their own group: the entrance, the kitchen, then the view back.
  const foodshare = riverknollGroupSlides().map(slide => slide.src).filter(src => src.includes('foodshare'))
  assert.equal(foodshare.length, 3)
  assert.match(foodshare[2], /kitchen-opposite/)
  for (const src of foodshare) assert.ok(existsSync(`public${src}`), src)
})

test('the axons sit under "Latest version of the plan" on previews only, outside the tour and slideshow', async () => {
  const { existsSync } = await import('node:fs')
  const rendersModule = await import('../components/projects/RiverknollConceptRenders.tsx')
  const { placeRiverknollRenders, riverknollGallerySlides, riverknollGroupSlides } = rendersModule.default || rendersModule
  const release = await import('../lib/projects/riverknoll-release.ts')
  const { showRiverknollAxons } = release.default || release
  const before = process.env.VERCEL_ENV
  process.env.VERCEL_ENV = 'production'; assert.equal(showRiverknollAxons(), false)
  process.env.VERCEL_ENV = 'preview'; assert.equal(showRiverknollAxons(), true)
  if (before === undefined) delete process.env.VERCEL_ENV; else process.env.VERCEL_ENV = before
  const story = ['## Latest version of the plan', 'A few homes at a time.', '## What I hope it feels like to live here', 'A kitchen.']
  assert.equal(placeRiverknollRenders(story).some(stop => stop.id === 'axons'), false)
  assert.equal(placeRiverknollRenders(story, { axons: true }).find(stop => stop.id === 'axons').index, 2)
  assert.ok(!riverknollGallerySlides(null).some(slide => slide.src.includes('axon')))
  const axons = riverknollGroupSlides().filter(slide => slide.src.includes('axon'))
  assert.equal(axons.length, 2)
  for (const { src, ratio } of axons) { assert.ok(ratio > 1); assert.ok(existsSync(`public${src}`), src); assert.ok(existsSync(`public${src.replace('.webp', '-small.webp')}`), src) }
})
