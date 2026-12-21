import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { surveyPreviewOpen } from '@/lib/survey-preview'
import WorkSurvey from '@/app/my/career/work-survey/WorkSurvey'

export const metadata: Metadata = { title: 'Work survey preview', robots: { index: false } }

export default function WorkPreview() {
  if (!surveyPreviewOpen()) notFound()
  return <WorkSurvey current={null} handle={null} demo />
}
