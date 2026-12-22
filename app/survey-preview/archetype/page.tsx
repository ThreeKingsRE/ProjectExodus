import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { surveyPreviewOpen } from '@/lib/survey-preview'
import ArchetypeSurvey from '@/app/my/archetype/ArchetypeSurvey'

export const metadata: Metadata = { title: 'Archetype survey preview', robots: { index: false } }

export default function ArchetypePreview() {
  if (!surveyPreviewOpen()) notFound()
  return <ArchetypeSurvey current={null} demo />
}
