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

/** Kid-facing names and colors for each book, so the shelf reads like a playground map. */
export const KIDS_TOPIC_LOOK: Record<CoreTopic, { name: string; emoji: string; tagline: string; tone: 'moss' | 'ocean' | 'terra' }> = {
  'renewable-energy': { name: 'Sun & Wind Power', emoji: '☀️', tagline: 'Catch sunshine and wind to light up homes', tone: 'moss' },
  'water-systems': { name: 'Water Wonders', emoji: '💧', tagline: 'Where water comes from and how we keep it clean', tone: 'ocean' },
  'regenerative-agriculture': { name: 'Healthy Soil', emoji: '🪱', tagline: 'Worms, roots and farms that heal the land', tone: 'terra' },
  'zero-waste': { name: 'Zero Waste Heroes', emoji: '♻️', tagline: 'Turn trash into treasure', tone: 'moss' },
  'green-building': { name: 'Green Buildings', emoji: '🏡', tagline: 'Homes that stay warm, cool and kind to Earth', tone: 'ocean' },
  'food-sovereignty': { name: 'Grow Your Food', emoji: '🥕', tagline: 'Gardens, seeds and food for everyone', tone: 'terra' },
}

export function isCoreTopic(v: string): v is CoreTopic {
  return TOPICS.some(t => t.id === v)
}

export interface KidsModuleCard {
  slug: string
  title: string
  description: string
  minutes: number
  lessons: number
  classroom: string
}

function hasLevel(m: Module, level: KidLevel) {
  return m.lessons.some(l => (l.content?.[level] || '').trim().length > 0)
}

export function kidsTopics() {
  return TOPICS.map(t => ({
    id: t.id,
    ...KIDS_TOPIC_LOOK[t.id],
    modules: t.modules.filter(m => hasLevel(m, 'ELEMENTARY') || hasLevel(m, 'MIDDLE_SCHOOL')).length,
  }))
}

export function kidsModuleCards(topicId: CoreTopic, level: KidLevel): KidsModuleCard[] {
  const topic = getTopic(topicId)
  if (!topic) return []
  return topic.modules
    .filter(m => hasLevel(m, level))
    .map(m => ({
      slug: m.slug,
      title: m.title,
      description: m.description?.[level] || '',
      minutes: m.duration?.[level] || 0,
      lessons: m.lessons.filter(l => (l.content?.[level] || '').trim()).length,
      classroom: m.classroom || 'fundamentals',
    }))
}

/** The Story Library's "world" in the grown-ups' planner: books go on a plan like lessons do. */
export const LIBRARY_TOPIC = 'library'

/** Is this something a grown-up can put on a plan: a kids lesson module, or a Story Library book? */
export function isPlannable(topic: string, slug: string): boolean {
  return topic === LIBRARY_TOPIC ? !!getKidsBook(slug) : !!findKidsModule(topic, slug)
}

/** Every module's title, for the grown-ups' planner (no lesson text), then the Story Library. */
export function kidsCatalog() {
  const worlds = TOPICS.map(t => ({
    topic: t.id,
    name: KIDS_TOPIC_LOOK[t.id].name,
    emoji: KIDS_TOPIC_LOOK[t.id].emoji,
    modules: t.modules
      .filter(m => hasLevel(m, 'ELEMENTARY') || hasLevel(m, 'MIDDLE_SCHOOL'))
      .map(m => ({ slug: m.slug, title: m.title, lessonIds: m.lessons.map(l => l.id) })),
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

export function kidsLessons(m: Module, level: KidLevel): KidsLesson[] {
  return m.lessons
    .filter(l => (l.content?.[level] || '').trim())
    .sort((a, b) => a.order - b.order)
    .map(l => ({ id: l.id, title: l.title, minutes: l.duration, html: kidsSafeHtml(l.content[level]) }))
}

export function kidsQuiz(m: Module, level: KidLevel): KidsQuizQuestion[] {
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

/** A grown-up's teaching guide for one module, built from the lessons' own text (lib/kids/guide-build). */
export function kidsGuide(m: Module, level: KidLevel) {
  const lessons = m.lessons
    .filter(l => (l.content?.[level] || '').trim())
    .sort((a, b) => a.order - b.order)
    .map(l => guideFromHtml(l.id, l.title, l.duration, l.content[level]))
  return {
    title: m.title,
    description: m.description?.[level] || '',
    minutes: m.duration?.[level] || lessons.reduce((n, l) => n + (l.minutes || 0), 0),
    lessons,
    quiz: kidsQuiz(m, level),
  }
}
