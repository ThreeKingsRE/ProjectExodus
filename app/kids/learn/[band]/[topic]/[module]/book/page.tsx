import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { findKidsModule, isCoreTopic, kidsStory } from '@/lib/kids/content'
import { BANDS, isBandSlug } from '@/lib/kids/site'
import { storyBook } from '@/lib/kids/story/render'
import { BookReader } from '@/components/kids/library/BookReader'

type Props = { params: Promise<{ band: string; topic: string; module: string }> }

// Built the first time someone opens one, then served from the cache
export function generateStaticParams() {
  return []
}

async function load(params: Props['params']) {
  const { band, topic, module } = await params
  if (!isBandSlug(band) || !isCoreTopic(topic)) return null
  const m = findKidsModule(topic, module)
  const story = m ? kidsStory(topic, m, BANDS[band].level) : null
  return story ? { book: storyBook(story, band, topic), back: `/kids/learn/${band}/${topic}/${module}` } : null
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const b = (await load(params))?.book
  return { title: b?.title ?? 'Story', description: b?.summary }
}

/** A Willow Bend story chapter as a picture book (same reader as the Story Library). */
export default async function StoryBookPage({ params }: Props) {
  const b = await load(params)
  if (!b) notFound()
  return <BookReader book={b.book} done={{ href: b.back, label: 'Play the word game and quiz' }} />
}
