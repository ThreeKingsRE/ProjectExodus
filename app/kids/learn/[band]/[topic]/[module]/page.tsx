import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { findKidsModule, isCoreTopic, KIDS_TOPIC_LOOK, kidsLessons, kidsQuiz } from '@/lib/kids/content'
import { BANDS, isBandSlug } from '@/lib/kids/site'
import { LessonPlayer } from '@/components/kids/LessonPlayer'

type Props = { params: Promise<{ band: string; topic: string; module: string }> }

// Lesson pages are built the first time someone opens them, then served from the cache
// (an empty list here keeps them cached instead of rendering on every visit).
export function generateStaticParams() {
  return []
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic, module } = await params
  return { title: findKidsModule(topic, module)?.title ?? 'Adventure' }
}

export default async function KidsModulePage({ params }: Props) {
  const { band, topic, module } = await params
  if (!isBandSlug(band) || !isCoreTopic(topic)) notFound()
  const m = findKidsModule(topic, module)
  if (!m) notFound()
  const level = BANDS[band].level
  const lessons = kidsLessons(m, level)
  if (!lessons.length) notFound()
  const look = KIDS_TOPIC_LOOK[topic]
  return (
    <div className={`kids-tone-${look.tone}`}>
      <LessonPlayer
        band={band}
        topic={topic}
        topicName={look.name}
        topicEmoji={look.emoji}
        moduleSlug={m.slug}
        title={m.title}
        description={m.description?.[level] || ''}
        lessons={lessons}
        quiz={kidsQuiz(m, level)}
      />
    </div>
  )
}
