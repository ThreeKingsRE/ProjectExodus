import type { CastId } from './types'

/**
 * The friends of Willow Bend at about 16, for the main site's High School edition. Readers who
 * started on the kids site at 6 or 12 meet the same friends again. Calm, true to the books: each
 * opener picks up where the Trailblazers book ended. Made-up people and places only.
 */
export const HIGH_SCHOOL_OPENERS: Record<string, { lead: CastId; text: string }> = {
  'renewable-energy': {
    lead: 'juni',
    text: 'Remember Juni from Willow Bend? She flew kites on Hilltop Park at 8 and helped the town vote for solar on the old depot at 12. Now 16, she leads the student team planning the depot roof and the next steps for the whole town. This book is the science and the choices behind that work.',
  },
  'water-systems': {
    lead: 'rio',
    text: 'Remember Rio from Willow Bend? He found frogs in Willow Creek at 8 and tested its water at 12. Now 16, he works with neighbors on rain gardens and keeps the creek records the town relies on. This book goes deeper into how water is caught, cleaned, shared and protected.',
  },
  'regenerative-agriculture': {
    lead: 'mo',
    text: 'Remember Mo from Willow Bend? He kept a worm bin at 8 and spent a whole year bringing a tired field at Hartley Farm back to life at 12. Now 16, he runs soil tests for farms around town. This book explains the soil science and farm decisions behind that work.',
  },
  'zero-waste': {
    lead: 'tess',
    text: 'Remember Tess from Willow Bend? She fixed broken toys at 8 and helped her school cut its cafeteria waste at 12. Now 16, she is starting a reuse shop with the town. This book looks at how products are designed, used, repaired and kept out of the landfill.',
  },
  'green-building': {
    lead: 'kai',
    text: 'Remember Kai from Willow Bend? He built box forts at 8 and helped a neighbor on Maple Street make a drafty house warm and bright at 12. Now 16, neighbors ask him for help designing homes that stay comfortable with little energy. This book is how buildings like that are planned and built.',
  },
  'food-sovereignty': {
    lead: 'ama',
    text: 'Remember Ama from Willow Bend? She gardened with her grandmother Nana Esi at 8 and helped start a seed library at 12. Now 16, she organizes the town garden network so every family who wants to can grow food. This book looks at how communities grow, share and decide about their food.',
  },
}
