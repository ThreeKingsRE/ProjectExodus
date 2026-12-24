/**
 * The Projxodus Kids Story Library: picture books made with authors and illustrators, free for
 * any child with internet on a phone or a computer. See docs/kids-library-plan.md.
 *
 * A book is plain data (data/kids-library), so books are served as cached static pages with no
 * database reads. Every page keeps its words as real text (never baked into the picture), so
 * screen readers, "Read to me", bigger text and translation all work.
 */

/** A built-in illustrated scene (used by sample books until real artwork arrives). */
export interface SceneArt {
  kind: 'scene'
  /** Background mood */
  sky: 'dawn' | 'day' | 'dusk' | 'night' | 'rain' | 'garden' | 'sea' | 'snow'
  /** Big picture in the middle, then smaller friends around it */
  hero: string
  friends?: string[]
}

/** A scanned or digital painting, stored in public/kids-library/<book>/ as WebP. */
export interface ImageArt {
  kind: 'image'
  src: string
  width: number
  height: number
}

export type BookArt = SceneArt | ImageArt

export interface BookPage {
  /** The words on the page. They are also the transcript of any recorded reading. */
  text: string
  /** What the picture shows, for screen readers and for "pictures off" (data saver) */
  alt: string
  art?: BookArt
  /**
   * Optional recorded reading of this page by its author or a volunteer (later). Deaf and hard of
   * hearing kids always have the same words on screen; with timings, the reader lights up each
   * word as it is spoken, like the device voice does.
   */
  audio?: { src: string; wordStartsMs?: number[] }
}

export interface BookCredit {
  role: 'Written by' | 'Illustrated by' | 'Translated by' | 'Read aloud by' | 'Edited by'
  /** As the creator wants to be credited (a pen name is fine) */
  name: string
}

export interface KidsBook {
  slug: string
  title: string
  summary: string
  /** Reading ages, e.g. "4 to 8" */
  ages: string
  /** Which shelf it sits on */
  shelf: 'little' | 'sprouts' | 'trailblazers'
  language: string // BCP 47, e.g. "en", "es"
  topics: string[]
  credits: BookCredit[]
  /** How the book may be shared (decided per book with its creators) */
  license: { name: string; url?: string }
  cover: BookArt
  pages: BookPage[]
  /** Sample books show how the library works until creators' books arrive */
  sample?: boolean
  /** Shown in the "Talk about it" box at the end, for grown-ups and kids reading together */
  talkAboutIt?: string[]
}

export const SHELVES = {
  little: { name: 'Little Listeners', ages: '3 to 6', emoji: '🐣' },
  sprouts: { name: 'Sprouts', ages: '6 to 10', emoji: '🌱' },
  trailblazers: { name: 'Trailblazers', ages: '11 to 13', emoji: '🧭' },
} as const
export type ShelfSlug = keyof typeof SHELVES
