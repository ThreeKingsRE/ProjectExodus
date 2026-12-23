// Made-up example posts that show the feed's design on test links, where the
// live database has no public work yet. Never shown on the live site.
// The photos are from real lawn, weeding and planter jobs, shared for this:
// number plates, business names, phone and street numbers, windows and people's
// shadows are blurred or cropped out, and the files carry no location data.

import type { WorkPost } from '@/components/career/WorkCard'

const img = (name: string, label: 'before' | 'after' | null = null) => ({ url: `/images/career-samples/${name}.webp`, label, takenAt: null })
const person = (id: string, name: string, handle: string) => ({ id, name, image: null, handle })
const base = { role: null, startedOn: null, endedOn: null, place: null, materials: null, visibility: 'PUBLIC', seals: [], pinned: false, people: [] }
const crew = person('s1', 'Sample Grounds Crew', 'sample-grounds-crew')
const worker = person('s2', 'Sample Worker', 'sample-worker')
const builder = person('s3', 'Sample Hardscapes', 'sample-hardscapes')

export const SAMPLE_POSTS: WorkPost[] = [
  {
    ...base, id: 'sample-weeding', author: crew, title: 'Weeded and mulched the beds at an apartment complex',
    story: 'Pulled every weed out of the beds along the buildings, edged them and topped them with fresh black mulch. Swipe through four spots, each before followed by its after. #weeding #mulch #landscaping',
    trades: ['weeding', 'mulch', 'landscaping'], role: 'Grounds tech', createdAt: '2026-12-21T16:00:00.000Z',
    // matched pairs: each before is followed by the after of the same spot
    photos: [
      img('entry-before', 'before'), img('entry-after', 'after'),
      img('beds-before', 'before'), img('beds-after', 'after'),
      img('wall-before', 'before'), img('wall-after', 'after'),
      img('corner-before', 'before'), img('corner-after', 'after'),
    ],
    seals: [{ who: 'Sample client', what: 'Property manager', comment: 'Tenants noticed the same day. Beds look brand new.', date: '2026-12-20T00:00:00.000Z' }],
  },
  {
    ...base, id: 'sample-planter', author: builder, title: 'Stone block planter, from base to finished',
    story: 'Dug it out, laid a gravel base, set and levelled the first course, then stacked the blocks and finished the bed with red rock. #hardscape #planter #masonry',
    trades: ['hardscape', 'planter', 'masonry'], role: 'Helped build', createdAt: '2026-12-21T12:00:00.000Z',
    photos: [img('planter-build'), img('planter-done')],
    people: [worker],
  },
  {
    ...base, id: 'sample-lawn', author: crew, title: 'Fresh stripes on a big estate lawn',
    story: 'Cut the whole front lawn and laid the stripes to follow the curve of the drive. #lawncare #mowing',
    trades: ['lawncare', 'mowing'], role: 'Mower operator', createdAt: '2026-12-20T15:00:00.000Z',
    photos: [img('lawn-2'), img('lawn-1'), img('lawn-4'), img('lawn-3')],
  },
  {
    ...base, id: 'sample-tip', author: worker, title: null,
    story: 'Spray day tip: go out on a dry, calm morning so the weed killer stays where you aim it and off the plants you want. #weedcontrol',
    trades: ['weedcontrol'], createdAt: '2026-12-19T20:00:00.000Z', photos: [],
  },
  {
    ...base, id: 'sample-tree-bed', author: worker, title: 'Tree bed by the road, and the side of the building',
    story: 'Cleared the weeds around the brick planter and the shrubs, then re-mulched the whole circle. Same along the side of the building. #weeding #mulch',
    trades: ['weeding', 'mulch'], createdAt: '2026-12-19T15:00:00.000Z',
    photos: [img('tree-bed-before', 'before'), img('tree-bed-after', 'after'), img('side-before', 'before'), img('side-after', 'after')],
  },
  {
    ...base, id: 'sample-spray', author: crew, title: 'Weed killer on the gravel beds and walkway',
    story: 'Pulled the big ones by hand, then sprayed the gravel beds, the walkway seams and the curb by the lot so they stay clear. #weedcontrol #landscaping',
    trades: ['weedcontrol', 'landscaping'], role: 'Grounds tech', place: 'Commercial building', createdAt: '2026-12-18T18:00:00.000Z',
    photos: [img('gravel-before-1', 'before'), img('gravel-after-1', 'after'), img('walkway-before', 'before'), img('walkway-after', 'after'), img('gravel-after-2'), img('curb-after')],
  },
  {
    ...base, id: 'sample-dock', author: worker, title: 'Loading dock corner',
    story: 'The corners nobody looks at count too. Weeds out from the dock, the posts and the curb. #weeding',
    trades: ['weeding'], createdAt: '2026-12-18T12:00:00.000Z',
    photos: [img('dock-corner'), img('dock-curb')],
  },
]

/** Test links only: a made-up portfolio page for a sample poster, so tapping a
 *  sample name or the arrow on a sample post opens a page instead of "not found". */
export function samplePortfolio(handle: string) {
  const h = handle.toLowerCase()
  const who = [crew, worker, builder].find((p) => p.handle === h)
  if (!who) return null
  const work = SAMPLE_POSTS.filter((p) => p.author?.handle === h)
  const tagged = SAMPLE_POSTS.filter((p) => p.people.some((x) => x.handle === h))
  return {
    isOwner: false,
    person: who,
    profile: {
      handle: h, headline: work.find((w) => w.role)?.role ?? 'Landscaping', trades: [...new Set(work.flatMap((w) => w.trades))].slice(0, 6),
      serviceArea: null, about: 'A made-up sample page for the test link. The live site shows real people.',
      links: [], kind: 'worker' as const, archetype: null, work: null,
    },
    related: [],
    work,
    tagged,
    counts: { posts: work.length, tagged: tagged.length, vouched: work.filter((x) => x.seals.length > 0).length },
  }
}

/** Test links only: sample posts with this tag */
export const sampleTag = (tag: string) => SAMPLE_POSTS.filter((p) => p.trades.includes(tag))
