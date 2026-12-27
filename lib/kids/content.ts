/**
 * Kids' learning content: the Elementary ("Sprouts") and Middle School ("Trailblazers") editions
 * of the same Projxodus books the main site uses (data/modules). Server-only: lesson HTML is read
 * here and sent page by page, so the browser never gets the whole library.
 */
import 'server-only'
import { TOPICS, getTopic, type CoreTopic, type Module } from '@/data/modules'
import type { KidLevel } from './site'
import { kidsSafeHtml } from './sanitize'
import { guideFromHtml } from './guide-build'
import { KIDS_BOOKS, getKidsBook } from '@/data/kids-library'
import { storyEpisode } from '@/data/kids-stories'
import { storyGuide, storyHtml, storyQuiz } from './story/render'
import type { StoryBand } from './story/types'

/**
 * The six worlds kids explore. The main site's Life Skills book isn't one of them: on the kids site
 * those skills live inside the Willow Bend stories as "thinking superpowers" (lib/kids/story/skills.ts).
 */
export type KidsWorld = Exclude<CoreTopic, 'life-skills'>

/** Kid-facing names and colors for each book, so the shelf reads like a playground map. */
export const KIDS_TOPIC_LOOK: Record<KidsWorld, { name: string; emoji: string; tagline: string; tone: 'moss' | 'ocean' | 'terra' }> = {
  'renewable-energy': { name: 'Sun & Wind Power', emoji: '☀️', tagline: 'Catch sunshine and wind to light up homes', tone: 'moss' },
  'water-systems': { name: 'Water Wonders', emoji: '💧', tagline: 'Where water comes from and how we keep it clean', tone: 'ocean' },
  'regenerative-agriculture': { name: 'Healthy Soil', emoji: '🪱', tagline: 'Worms, roots and farms that heal the land', tone: 'terra' },
  'zero-waste': { name: 'Zero Waste Heroes', emoji: '♻️', tagline: 'Turn trash into treasure', tone: 'moss' },
  'green-building': { name: 'Green Buildings', emoji: '🏡', tagline: 'Homes that stay warm, cool and kind to Earth', tone: 'ocean' },
  'food-sovereignty': { name: 'Grow Your Food', emoji: '🥕', tagline: 'Gardens, seeds and food for everyone', tone: 'terra' },
}

/** Is this one of the kids' worlds? (The Life Skills book is main-site only.) */
export function isCoreTopic(v: string): v is KidsWorld {
  return v in KIDS_TOPIC_LOOK
}

const KIDS_TOPICS = TOPICS.filter(t => isCoreTopic(t.id))

export interface KidsModuleCard {
  slug: string
  title: string
  description: string
  minutes: number
  lessons: number
  classroom: string
  /** The lesson's own name, when the card shows a story chapter's title */
  topicTitle: string
  /** Told as a Willow Bend story chapter */
  story: boolean
}

function hasLevel(m: Module, level: KidLevel) {
  return m.lessons.some(l => (l.content?.[level] || '').trim().length > 0)
}

export function kidsTopics() {
  return KIDS_TOPICS.map(t => ({
    id: t.id as KidsWorld,
    ...KIDS_TOPIC_LOOK[t.id as KidsWorld],
    modules: t.modules.filter(m => hasLevel(m, 'ELEMENTARY') || hasLevel(m, 'MIDDLE_SCHOOL')).length,
  }))
}

const bandOf = (level: KidLevel): StoryBand => (level === 'ELEMENTARY' ? 'sprouts' : 'trailblazers')

export function kidsModuleCards(topicId: CoreTopic, level: KidLevel): KidsModuleCard[] {
  const topic = getTopic(topicId)
  if (!topic) return []
  return topic.modules
    .filter(m => hasLevel(m, level))
    .map(m => {
      const story = storyEpisode(topicId, bandOf(level), m.slug)
      return {
        slug: m.slug,
        title: story?.title ?? m.title,
        topicTitle: m.title,
        description: m.description?.[level] || '',
        minutes: m.duration?.[level] || 0,
        lessons: story ? 1 : m.lessons.filter(l => (l.content?.[level] || '').trim()).length,
        classroom: m.classroom || 'fundamentals',
        story: !!story,
      }
    })
}

/** The Story Library's "world" in the parents' planner: books go on a plan like lessons do. */
export const LIBRARY_TOPIC = 'library'

/** Is this something a parent can put on a plan: a kids lesson module, or a Story Library book? */
export function isPlannable(topic: string, slug: string): boolean {
  return topic === LIBRARY_TOPIC ? !!getKidsBook(slug) : !!findKidsModule(topic, slug)
}

/** Every module's title, for the parents' planner (no lesson text), then the Story Library. */
export function kidsCatalog() {
  const worlds = KIDS_TOPICS.map(t => t as typeof t & { id: KidsWorld }).map(t => ({
    topic: t.id,
    name: KIDS_TOPIC_LOOK[t.id].name,
    emoji: KIDS_TOPIC_LOOK[t.id].emoji,
    modules: t.modules
      .filter(m => hasLevel(m, 'ELEMENTARY') || hasLevel(m, 'MIDDLE_SCHOOL'))
      .map(m => ({ slug: m.slug, title: m.title, lessonIds: kidsLessonIds(t.id, m) })),
  }))
  const library = { topic: LIBRARY_TOPIC, name: 'Story Library', emoji: '📚', modules: KIDS_BOOKS.map(b => ({ slug: b.slug, title: b.title, lessonIds: [] as string[] })) }
  return [...worlds, library]
}

export function findKidsModule(topicId: string, moduleSlug: string): Module | null {
  if (!isCoreTopic(topicId)) return null
  return getTopic(topicId)?.modules.find(m => m.slug === moduleSlug) ?? null
}

export interface KidsLesson { id: string; title: string; minutes: number; html: string }
export interface KidsQuizQuestion { id: string; question: string; options: string[]; correctIndex: number; explanation: string }

/** The Willow Bend story for this module and level, if there is one (data/kids-stories) */
export function kidsStory(topic: string, m: Module, level: KidLevel) {
  return storyEpisode(topic, bandOf(level), m.slug)
}

/**
 * The lesson ids a kid earns stars for. A module told as a Willow Bend story is one chapter, so it
 * counts as its first lesson (the story covers every lesson of the module).
 */
export function kidsLessonIds(topic: string, m: Module): string[] {
  const told = storyEpisode(topic, 'sprouts', m.slug) || storyEpisode(topic, 'trailblazers', m.slug)
  const ids = [...m.lessons].sort((a, b) => a.order - b.order).map(l => l.id)
  return told ? ids.slice(0, 1) : ids
}

export function kidsLessons(m: Module, level: KidLevel, topic?: string): KidsLesson[] {
  const story = topic ? kidsStory(topic, m, level) : null
  if (story) {
    const first = [...m.lessons].sort((a, b) => a.order - b.order)[0]
    return [{ id: first.id, title: story.title, minutes: m.lessons.reduce((n, l) => n + (l.duration || 0), 0) || first.duration, html: storyHtml(story) }]
  }
  return m.lessons
    .filter(l => (l.content?.[level] || '').trim())
    .sort((a, b) => a.order - b.order)
    .map(l => ({ id: l.id, title: l.title, minutes: l.duration, html: kidsSafeHtml(l.content[level]) }))
}

export function kidsQuiz(m: Module, level: KidLevel, topic?: string): KidsQuizQuestion[] {
  const story = topic ? kidsStory(topic, m, level) : null
  if (story) return storyQuiz(story)
  return (m.quiz?.questions || [])
    .filter(q => q.question?.[level] && Array.isArray(q.options?.[level]) && q.options[level].length > 1)
    .slice(0, 5)
    .map(q => ({
      id: q.id,
      question: q.question[level],
      options: q.options[level],
      correctIndex: q.correctIndex,
      explanation: q.explanation?.[level] || '',
    }))
}

/** Is this a real lesson (or "quiz") of this module? Progress is saved only for real ones. */
export function isKidsLesson(topic: string, moduleSlug: string, lessonId: string): boolean {
  const m = findKidsModule(topic, moduleSlug)
  if (!m) return false
  return lessonId === 'quiz' || m.lessons.some(l => l.id === lessonId)
}

/** A parent's teaching guide for one module, built from the lessons' own text (lib/kids/guide-build). */
export function kidsGuide(m: Module, level: KidLevel, topic?: string) {
  const story = topic ? kidsStory(topic, m, level) : null
  const sorted = [...m.lessons].sort((a, b) => a.order - b.order)
  const lessons = story
    ? [storyGuide(story, sorted[0].id, m.duration?.[level] || sorted.reduce((n, l) => n + (l.duration || 0), 0))]
    : sorted
      .filter(l => (l.content?.[level] || '').trim())
      .map(l => guideFromHtml(l.id, l.title, l.duration, l.content[level]))
  return {
    title: m.title,
    description: m.description?.[level] || '',
    minutes: m.duration?.[level] || lessons.reduce((n, l) => n + (l.minutes || 0), 0),
    lessons,
    quiz: kidsQuiz(m, level, topic),
    story,
  }
}
