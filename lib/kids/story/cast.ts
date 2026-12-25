import type { CastId, PlaceId, StoryBand } from './types'

/**
 * The friends of Willow Bend (made up; no real people). Each leads one world. They grow up with
 * the reader: about 8 in Sprouts, about 12 in Trailblazers, about 16 at high school level on the
 * main site. The pictures are placeholders until the artist draws them (the mascot too).
 */
export const CAST: Record<CastId, {
  name: string
  emoji: string // placeholder picture
  world: string | null // the world they lead (data/modules topic id), or null
  ages: Record<StoryBand | 'highSchool', number | null>
  is: Record<StoryBand | 'highSchool', string> // who they are at that age, one line
}> = {
  juni: {
    name: 'Juni', emoji: '🪁', world: 'renewable-energy', ages: { sprouts: 8, trailblazers: 12, highSchool: 16 },
    is: {
      sprouts: 'flies kites on Hilltop Park and wants to know where the wind goes',
      trailblazers: 'builds little solar gadgets and keeps an energy notebook',
      highSchool: 'leads the student team planning solar panels for the depot roof',
    },
  },
  rio: {
    name: 'Rio', emoji: '💧', world: 'water-systems', ages: { sprouts: 8, trailblazers: 12, highSchool: 16 },
    is: {
      sprouts: 'loves Willow Creek and notices every puddle, drip and frog',
      trailblazers: 'tests creek water with a science kit and maps where rain flows',
      highSchool: 'works with neighbors on rain gardens to keep the creek clean',
    },
  },
  mo: {
    name: 'Mo', emoji: '🪱', world: 'regenerative-agriculture', ages: { sprouts: 8, trailblazers: 12, highSchool: 16 },
    is: {
      sprouts: 'keeps a worm bin and thinks dirt is the best thing in the world',
      trailblazers: 'helps at Hartley Farm and studies how soil stays healthy',
      highSchool: 'runs soil tests for farms around Willow Bend',
    },
  },
  tess: {
    name: 'Tess', emoji: '🔧', world: 'zero-waste', ages: { sprouts: 8, trailblazers: 12, highSchool: 16 },
    is: {
      sprouts: 'fixes broken toys and saves everything that could be used again',
      trailblazers: 'runs a repair table at the Fix-It Shed on Saturdays',
      highSchool: 'starts a reuse shop with the town',
    },
  },
  kai: {
    name: 'Kai', emoji: '🏡', world: 'green-building', ages: { sprouts: 8, trailblazers: 12, highSchool: 16 },
    is: {
      sprouts: 'draws houses everywhere and builds forts out of boxes',
      trailblazers: 'measures how warm and bright rooms are and sketches better homes',
      highSchool: 'helps neighbors design a home that stays warm without much energy',
    },
  },
  ama: {
    name: 'Ama', emoji: '🥕', world: 'food-sovereignty', ages: { sprouts: 8, trailblazers: 12, highSchool: 16 },
    is: {
      sprouts: 'helps her grandmother Nana Esi in the community garden',
      trailblazers: 'saves seeds and sells vegetables at the Saturday market',
      highSchool: 'organizes the town garden network so every family can grow food',
    },
  },
  'nana-esi': {
    name: 'Nana Esi', emoji: '👵🏾', world: null, ages: { sprouts: null, trailblazers: null, highSchool: null },
    is: {
      sprouts: 'Ama\u2019s grandmother, who has gardened all her life and tells the best stories',
      trailblazers: 'Ama\u2019s grandmother, who teaches the friends what she learned growing up',
      highSchool: 'Ama\u2019s grandmother, who still keeps the oldest garden plot in town',
    },
  },
  sprout: {
    name: 'Sprout', emoji: '🌱', world: null, ages: { sprouts: null, trailblazers: null, highSchool: null },
    is: {
      sprouts: 'a little seedling friend who asks the questions kids are thinking',
      trailblazers: 'now a small sapling, still asking good questions',
      highSchool: 'a young tree on Hilltop Park that the friends planted years ago',
    },
  },
}

export const PLACES: Record<PlaceId, { name: string; emoji: string }> = {
  hilltop: { name: 'Hilltop Park', emoji: '⛰️' },
  creek: { name: 'Willow Creek', emoji: '🏞️' },
  garden: { name: 'the community garden', emoji: '🌻' },
  'fix-it-shed': { name: 'the Fix-It Shed', emoji: '🛠️' },
  'maple-street': { name: 'Maple Street', emoji: '🏘️' },
  depot: { name: 'the old train depot', emoji: '🚉' },
  school: { name: 'Willow Bend School', emoji: '🏫' },
  market: { name: 'the Saturday market', emoji: '🧺' },
  river: { name: 'the Big River', emoji: '🌊' },
  farm: { name: 'Hartley Farm', emoji: '🚜' },
  'town-hall': { name: 'the town hall', emoji: '🏛️' },
  home: { name: 'home', emoji: '🏠' },
}

/** The friend who leads each world */
export const WORLD_LEAD: Record<string, CastId> = {
  'renewable-energy': 'juni', 'water-systems': 'rio', 'regenerative-agriculture': 'mo',
  'zero-waste': 'tess', 'green-building': 'kai', 'food-sovereignty': 'ama',
}
