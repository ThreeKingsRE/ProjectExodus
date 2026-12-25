import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import { auth } from '@/auth'
import { prisma } from '@/lib/kids/db'
import { findKidsModule, KIDS_TOPIC_LOOK, isCoreTopic } from '@/lib/kids/content'
import { BANDS, bandFromLevel } from '@/lib/kids/site'
import { BackButton } from '@/components/navigation/BackButton'
import { PrintButton } from '@/components/kids/grownup/PrintButton'

export const metadata: Metadata = { title: 'Learning record · Projxodus Kids', robots: { index: false } }
export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ id: string }> }

const day = (d: Date) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

/**
 * One kid's learning record, for the grown-up's homeschool files: every lesson and quiz finished,
 * with dates, and the grown-up's own teaching notes. Only that kid's own grown-up can open it.
 * Homeschool record rules differ by state (https://hslda.org/legal); this is a log, not a transcript.
 */
export default async function KidRecord({ params }: Props) {
  const { id } = await params
  const session = await auth()
  if (!session?.user?.id) redirect(`/auth/signin?callbackUrl=/my/kids/record/${encodeURIComponent(id)}`)
  const kid = await prisma.kidAccount.findFirst({
    where: { id, family: { guardianId: session.user.id, status: 'ACTIVE' } },
    select: {
      nickname: true, gradeBand: true, createdAt: true,
      family: { select: { classroomName: true } },
      progress: { select: { topic: true, moduleSlug: true, lessonId: true, completedAt: true }, orderBy: { completedAt: 'asc' }, take: 2000 },
      notes: { select: { id: true, body: true, onDay: true }, orderBy: [{ onDay: 'asc' }, { createdAt: 'asc' }], take: 500 },
    },
  })
  if (!kid) notFound()

  // Group finished lessons by adventure, in the order they were started
  const groups = new Map<string, { topic: string; title: string; lessons: { title: string; on: Date }[]; quiz: Date | null }>()
  for (const p of kid.progress) {
    const key = `${p.topic}/${p.moduleSlug}`
    const m = findKidsModule(p.topic, p.moduleSlug)
    if (!groups.has(key)) groups.set(key, { topic: p.topic, title: m?.title || p.moduleSlug, lessons: [], quiz: null })
    const g = groups.get(key)!
    if (p.lessonId === 'quiz') g.quiz = p.completedAt
    else g.lessons.push({ title: m?.lessons.find(l => l.id === p.lessonId)?.title || 'Lesson', on: p.completedAt })
  }
  const band = BANDS[bandFromLevel(kid.gradeBand)]
  const days = new Set(kid.progress.map(p => p.completedAt.toISOString().slice(0, 10))).size

  return (
    <div className="kids-record container mx-auto max-w-3xl px-4 sm:px-6 py-8">
      <style>{`@media print { header, footer, nav, .kx-no-print { display: none !important } body, .kids-record, .kids-record * { background: #fff !important; color: #000 !important } }`}</style>
      <div className="kx-no-print flex flex-wrap items-center justify-between gap-3">
        <BackButton fallbackUrl="/my/kids" />
        <PrintButton label="Print this record" />
      </div>
      <h1 className="mt-6 text-3xl font-black text-[var(--foreground)]">Learning record: {kid.nickname}</h1>
      <p className="mt-1 font-semibold text-theme-muted">
        {kid.family.classroomName ? `${kid.family.classroomName} · ` : ''}Projxodus Kids, {band.name} (ages {band.ages}) · printed {day(new Date())}
      </p>
      <p className="mt-3 font-bold text-[var(--foreground)]">
        {kid.progress.filter(p => p.lessonId !== 'quiz').length} lesson pages and {kid.progress.filter(p => p.lessonId === 'quiz').length} quizzes finished, on {days} {days === 1 ? 'day' : 'days'}.
      </p>

      <section className="mt-8">
        <h2 className="text-2xl font-black text-[var(--foreground)]">Lessons finished</h2>
        {groups.size === 0 ? <p className="mt-2 font-semibold text-theme-muted">Nothing finished yet.</p> : (
          <ul className="mt-3 space-y-4">
            {[...groups.values()].map(g => (
              <li key={g.title} className="rounded-xl border-2 border-[var(--border)] p-4">
                <p className="font-black text-[var(--foreground)]">{isCoreTopic(g.topic) ? `${KIDS_TOPIC_LOOK[g.topic].name}: ` : ''}{g.title}</p>
                <ul className="mt-1 space-y-0.5 text-[var(--foreground)]">
                  {g.lessons.map((l, i) => <li key={i} className="font-semibold">{l.title} <span className="text-theme-muted">· {day(l.on)}</span></li>)}
                  {g.quiz && <li className="font-semibold">Quiz <span className="text-theme-muted">· {day(g.quiz)}</span></li>}
                </ul>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-black text-[var(--foreground)]">Teaching notes</h2>
        {kid.notes.length === 0 ? <p className="mt-2 font-semibold text-theme-muted">No notes yet. Add them on your Kids page.</p> : (
          <ul className="mt-3 space-y-3">
            {kid.notes.map(n => (
              <li key={n.id} className="border-l-4 border-[var(--border)] pl-3">
                <p className="text-sm font-black text-theme-muted">{day(n.onDay)}</p>
                <p className="whitespace-pre-line font-semibold text-[var(--foreground)]">{n.body}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <p className="mt-10 text-sm font-semibold text-theme-muted">
        Homeschool record rules are different in each state. This record lists lessons from Projxodus Kids only.
      </p>
    </div>
  )
}
