import type { StoryBand, StoryEpisode, WorldEpisodes } from '@/lib/kids/story/types'
import { episodes as reS } from './renewable-energy/sprouts'
import { episodes as reT } from './renewable-energy/trailblazers'
import { episodes as fsS } from './food-sovereignty/sprouts'
import { episodes as fsT } from './food-sovereignty/trailblazers'
import { episodes as wsS } from './water-systems/sprouts'
import { episodes as wsT } from './water-systems/trailblazers'
import { episodes as zwS } from './zero-waste/sprouts'
import { episodes as zwT } from './zero-waste/trailblazers'
import { episodes as raS } from './regenerative-agriculture/sprouts'
import { episodes as raT } from './regenerative-agriculture/trailblazers'
import { episodes as gbS } from './green-building/sprouts'
import { episodes as gbT } from './green-building/trailblazers'

/**
 * Every Willow Bend story episode, by world and band (story bible: docs/kids-story-bible.md).
 * A module with no episode yet falls back to its original kids lesson.
 */
export const KIDS_STORIES: Record<string, Partial<Record<StoryBand, WorldEpisodes>>> = {
  'renewable-energy': { sprouts: reS, trailblazers: reT },
  'food-sovereignty': { sprouts: fsS, trailblazers: fsT },
  'water-systems': { sprouts: wsS, trailblazers: wsT },
  'zero-waste': { sprouts: zwS, trailblazers: zwT },
  'regenerative-agriculture': { sprouts: raS, trailblazers: raT },
  'green-building': { sprouts: gbS, trailblazers: gbT },
}

export function storyEpisode(topic: string, band: StoryBand, moduleSlug: string): StoryEpisode | null {
  return KIDS_STORIES[topic]?.[band]?.[moduleSlug] ?? null
}
