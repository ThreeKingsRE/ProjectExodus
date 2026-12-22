// Made-up posts that show the feed's design on test links, where the live
// database has no public work yet. Never shown on the live site.

import type { WorkPost } from '@/components/career/WorkCard'

const img = (name: string) => ({ url: `/images/riverknoll-renewal/${name}.webp`, label: null, takenAt: null })
const person = (id: string, name: string) => ({ id, name, image: null, handle: null })
const base = { role: null, startedOn: null, endedOn: null, place: null, materials: null, visibility: 'PUBLIC', seals: [], pinned: false, people: [] }

export const SAMPLE_POSTS: WorkPost[] = [
  {
    ...base, id: 'sample-1', author: person('s1', 'Sample Carpentry Co.'), title: 'Kitchen and living room, start to finish',
    story: 'Open plan kitchen with the counters run long so two people can cook at once. #carpentry #cabinets',
    trades: ['carpentry', 'cabinets'], role: 'Lead carpenter', place: 'Rochester, NY', createdAt: '2026-12-20T15:00:00.000Z',
    photos: [img('townhouse-kitchen-living-furnished-tour-small'), img('townhouse-kitchen-living-unfurnished-tour')],
    seals: [{ who: 'Sample client', what: 'Homeowner', comment: 'Finished early and left the place cleaner than they found it.', date: '2026-12-19T00:00:00.000Z' }],
  },
  {
    ...base, id: 'sample-2', author: person('s2', 'Sample Worker'), title: null,
    story: 'Step-free shower with a fold-down seat and grab bars at the right height. Small details make a bathroom work for everyone. #accessibility #tile',
    trades: ['accessibility', 'tile'], role: 'Tile setter', createdAt: '2026-12-19T18:00:00.000Z',
    photos: [img('accessible-bathroom-large-shower-tour-detail-20261214')],
  },
  {
    ...base, id: 'sample-3', author: person('s3', 'Sample Builders'), title: 'Wrapped the framing on the courtyard row today',
    story: 'Crew of six, two days, zero injuries. #framing', trades: ['framing'], createdAt: '2026-12-18T20:00:00.000Z', photos: [],
    people: [person('s2', 'Sample Worker')],
  },
  {
    ...base, id: 'sample-4', author: person('s4', 'Sample Landscape'), title: 'Courtyard patio cover',
    story: 'Timber cover over the shared patio so neighbours can sit out in the rain. #landscaping #timber',
    trades: ['landscaping', 'timber'], place: 'Henrietta, NY', createdAt: '2026-12-17T14:00:00.000Z',
    photos: [img('courtyard-patio-cover'), img('courtyard-patio-cover-detail')],
  },
]
