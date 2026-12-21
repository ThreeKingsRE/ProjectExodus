import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, ClipboardCheck, Sparkles } from 'lucide-react'
import { surveyPreviewOpen } from '@/lib/survey-preview'
import { DemoNote } from '@/app/my/archetype/ArchetypeSurvey'
import '@/components/career/career-glass.css'

export const metadata: Metadata = { title: 'Survey preview', robots: { index: false } }

export default function SurveyPreview() {
  if (!surveyPreviewOpen()) notFound()
  return (
    <main className="cg px-4 pb-16 pt-6 sm:px-6">
      <div className="mx-auto max-w-xl space-y-4">
        <DemoNote />
        <h1 className="text-center text-2xl font-black">Two surveys to look through</h1>
        <Link href="/survey-preview/archetype" prefetch={false} className="cg-panel flex items-center gap-3 p-4">
          <span className="cg-orb h-12 w-12"><Sparkles className="h-5 w-5" aria-hidden /></span>
          <span className="min-w-0 flex-1"><strong className="block">Projxodus archetype survey</strong><span className="text-xs text-[var(--muted-foreground)]">10 questions. Lands you on one of the 10 commandments, which colours your Digital ID, Volition and career profile.</span></span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
        </Link>
        <Link href="/survey-preview/work" prefetch={false} className="cg-panel flex items-center gap-3 p-4">
          <span className="cg-orb h-12 w-12" style={{ '--c': '#3b82f6' } as React.CSSProperties}><ClipboardCheck className="h-5 w-5" aria-hidden /></span>
          <span className="min-w-0 flex-1"><strong className="block">Work survey for career profiles</strong><span className="text-xs text-[var(--muted-foreground)]">12 statements. Gives a career personality, a rating out of 5 and six trait scores, marked self-reported.</span></span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
        </Link>
      </div>
    </main>
  )
}
