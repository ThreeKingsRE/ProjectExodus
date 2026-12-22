import type { Metadata } from 'next'
import { prisma } from '@/lib/db/prisma'
import { reviewKeyOk } from '@/lib/career/reviews'
import { surveyPreviewOpen } from '@/lib/survey-preview'
import { SAMPLE_POSTS } from '@/lib/career/sample-posts'
import type { CareerPhoto } from '@/lib/career/career'
import ReviewForm from './ReviewForm'
import '@/components/career/career-glass.css'

export const metadata: Metadata = { title: 'Leave a review', robots: { index: false, follow: false } }
export const dynamic = 'force-dynamic'

// What a customer sees after scanning a post's QR code: the job, then a short
// review form. No account and no email; a name is optional.
function Shell({ children }: { children: React.ReactNode }) {
  return <div className="cg cg-review"><div className="mx-auto max-w-md space-y-3 px-3 py-5 sm:py-10">{children}</div></div>
}

export default async function ReviewPage({ params, searchParams }: { params: Promise<{ postId: string }>; searchParams: Promise<{ k?: string }> }) {
  const { postId } = await params
  const { k } = await searchParams
  const bad = (
    <Shell><div className="cg-panel p-6 text-center">
      <h1 style={{ fontSize: '1.4rem', lineHeight: 1.25, margin: 0 }} className="font-black">This review link isn’t valid</h1>
      <p className="mt-1 text-sm text-[var(--muted-foreground)]">Ask for the QR code again.</p>
    </div></Shell>
  )
  if (!reviewKeyOk(postId, k)) return bad

  let job: { title: string | null; photo: string | null; by: string; href: string | null } | null = null
  const sample = surveyPreviewOpen() ? SAMPLE_POSTS.find((p) => p.id === postId) : undefined
  if (sample) {
    job = { title: sample.title ?? sample.story?.slice(0, 80) ?? null, photo: sample.photos[0]?.url ?? null, by: sample.author?.name ?? 'Member', href: sample.author?.handle ? `/career/${sample.author.handle}` : null }
  } else {
    const p = await prisma.careerPost.findUnique({
      where: { id: postId },
      select: { title: true, story: true, photos: true, user: { select: { name: true, careerProfile: { select: { handle: true } } } }, business: { select: { name: true, handle: true } } },
    })
    if (p) {
      const photos = (Array.isArray(p.photos) ? p.photos : []) as unknown as CareerPhoto[]
      const handle = p.business?.handle ?? p.user.careerProfile?.handle ?? null
      job = { title: p.title ?? p.story?.slice(0, 80) ?? null, photo: photos[0]?.url ?? null, by: p.business?.name ?? p.user.name ?? 'Member', href: handle ? `/career/${handle}` : null }
    }
  }
  if (!job) return bad

  return (
    <Shell>
      <section className="cg-panel overflow-hidden">
        {job.photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={job.photo} alt="" className="block aspect-[4/3] w-full object-cover" style={{ width: '100%', height: 'auto' }} />
        )}
        {job.title && <h1 style={{ fontSize: '1.3rem', lineHeight: 1.3, margin: 0 }} className="text-balance p-4 text-center font-bold">{job.title}</h1>}
      </section>
      <ReviewForm postId={postId} k={k!} by={job.by} href={job.href} />
    </Shell>
  )
}
