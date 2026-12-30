/**
 * The Willow Bend stories: one made-up group of friends who grow up with the reader (story bible:
 * docs/kids-story-bible.md). Each lesson module has one story episode per kids band.
 * Pure types and data, safe on server and client.
 */

export type CastId = 'juni' | 'rio' | 'mo' | 'tess' | 'kai' | 'ama' | 'nana-esi' | 'sprout'
export type PlaceId = 'hilltop' | 'creek' | 'garden' | 'fix-it-shed' | 'maple-street' | 'depot' | 'school' | 'market' | 'river' | 'farm' | 'town-hall' | 'home'
export type StoryBand = 'sprouts' | 'trailblazers'

/** One page of an episode: a few sentences, and the picture that goes with it (drawn later). */
export interface StoryPage {
  text: string
  /** What the picture shows. Until the artist draws it, kids see it as a "Draw it" idea. */
  picture?: string
}

/** A fact the episode teaches, with the page where we checked it. */
export interface StoryFact {
  claim: string
  source: string // https URL
}

export interface StoryEpisode {
  /** The lesson module this episode tells (data/modules slug) */
  module: string
  title: string
  /** Who leads this episode, and who else is in it */
  lead: CastId
  with: CastId[]
  place: PlaceId
  pages: StoryPage[]
  /** The one idea to remember, in the band's words */
  bigIdea: string
  words: { word: string; meaning: string }[]
  /** The "tell it back" question at the end */
  tellBack: string
  /** Something to do away from the screen */
  tryIt: { title: string; steps: string[] }
  facts: StoryFact[]
  /** Questions about this episode (3 to 5), used in place of the module's older quiz */
  quiz: { question: string; options: string[]; correctIndex: number; explanation: string }[]
  /** A line that points back to an earlier story, for readers who grow up with the friends */
  /** The thinking superpower this chapter weaves in (lib/kids/story/skills.ts) */
  skill?: import('./skills').SkillId
  callback?: string
}

/** One world's episodes for one band, keyed by module slug */
export type WorldEpisodes = Record<string, StoryEpisode>
