'use client'

import { useState } from 'react'
import { QrCode, Star, X } from 'lucide-react'
import { averageStars, type ReviewView } from '@/lib/career/review-shared'
import { CgLayer } from './CgLayer'
import { copyByHand, copyText, isShareCancel } from '@/lib/clipboard'

const day = (iso: string) => new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

function Stars({ n }: { n: number }) {
  return (
    <span className="inline-flex" aria-label={`${n} of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => <Star key={i} className={`h-3.5 w-3.5 ${i <= n ? 'fill-[var(--primary)] text-[var(--primary)]' : 'text-[var(--muted-foreground)]'}`} aria-hidden />)}
    </span>
  )
}

/** Customer reviews under a post. The owner can remove one. */
export function ReviewList({ postId, reviews, owner = false, onChange }: { postId: string; reviews: ReviewView[]; owner?: boolean; onChange?: () => void }) {
  const [all, setAll] = useState(false)
  const [gone, setGone] = useState<string[]>([])
  const list = reviews.filter((r) => !gone.includes(r.id))
  if (list.length === 0) return null
  const avg = averageStars(list)
  const shown = all ? list : list.slice(0, 2)
  const remove = async (id: string) => {
    if (!confirm('Remove this review from your post?')) return
    const r = await fetch(`/api/career/posts/${encodeURIComponent(postId)}/reviews/${encodeURIComponent(id)}`, { method: 'DELETE' })
    if (r.ok) { setGone((g) => [...g, id]); onChange?.() }
  }
  return (
    <section className="space-y-2 border-t border-[var(--cg-ln)] pt-2" aria-label="Reviews">
      <p className="flex items-center gap-1.5 text-sm font-bold">
        {avg && <><Star className="h-4 w-4 fill-[var(--primary)] text-[var(--primary)]" aria-hidden /> {avg} ·</>}
        {' '}{list.length} {list.length === 1 ? 'review' : 'reviews'}
      </p>
      <ul className="space-y-2">
        {shown.map((r) => (
          <li key={r.id} className="rounded-lg border border-[var(--cg-ln)] p-2.5 text-sm">
            <div className="flex items-center gap-2">
              <span className="font-bold">{r.name || 'Anonymous'}</span>
              <Stars n={r.rating} />
              <span className="ml-auto text-xs text-[var(--muted-foreground)]">{day(r.createdAt)}</span>
              {owner && <button type="button" onClick={() => remove(r.id)} aria-label="Remove review" className="no-min-size grid h-7 w-7 place-items-center rounded-md hover:bg-[color-mix(in_srgb,var(--foreground)_10%,transparent)]"><X className="h-4 w-4" aria-hidden /></button>}
            </div>
            {r.body && <p className="mt-1 whitespace-pre-line leading-relaxed">{r.body}</p>}
          </li>
        ))}
      </ul>
      {list.length > 2 && <button type="button" onClick={() => setAll(!all)} className="text-sm font-bold text-[var(--muted-foreground)]">{all ? 'Show fewer' : `Show all ${list.length}`}</button>}
    </section>
  )
}

/** Big QR code a customer scans on the job to review this post */
export function ReviewQrButton({ postId, title, className = 'cg-btn cg-btn-sm' }: { postId: string; title?: string | null; className?: string }) {
  const [open, setOpen] = useState(false)
  const [url, setUrl] = useState<string | null>(null)
  const [sent, setSent] = useState(false)
  const show = async () => {
    setOpen(true); setSent(false)
    if (url) return
    const r = await fetch(`/api/career/review-qr/${encodeURIComponent(postId)}?as=link`).then((x) => x.json()).catch(() => null)
    if (r?.success) setUrl(r.data.url)
  }
  // for a customer who isn't there: the phone's share sheet (text, email), or copy
  const send = async () => {
    if (!url) return
    if (navigator.share) {
      try { await navigator.share({ title: 'Leave a review', url }); return } catch (error) { if (isShareCancel(error)) return }
    }
    if (await copyText(url)) setSent(true)
    else copyByHand(url)
  }
  return (
    <>
      <button type="button" onClick={show} className={className}><QrCode className="h-4 w-4" aria-hidden /> Review QR</button>
      {open && (
        <CgLayer>
          <div role="dialog" aria-modal="true" aria-label="Review QR code" className="cg-scrim fixed inset-0 grid place-items-center p-4" onClick={() => setOpen(false)}>
            <div className="w-full max-w-md rounded-xl bg-white p-5 text-center text-black" onClick={(e) => e.stopPropagation()}>
              <p className="text-xl font-black">Scan to review</p>
              {title && <p className="mt-0.5 text-sm text-neutral-600">{title}</p>}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/api/career/review-qr/${encodeURIComponent(postId)}`} alt="QR code to review this post" className="mx-auto -my-4 w-full" />
              <p className="text-sm text-neutral-600">No account needed. Stars, a few words and a name if they want.</p>
              <button type="button" onClick={() => setOpen(false)} className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-black text-base font-bold text-white">Done</button>
              {url && <button type="button" onClick={send} className="mt-2 inline-flex min-h-12 w-full items-center justify-center rounded-lg border border-neutral-300 text-base font-bold">{sent ? 'Link copied' : 'Send the link instead'}</button>}
              {url && <a href={url} className="mt-2 inline-block text-xs text-neutral-500 underline">Open the review page</a>}
            </div>
          </div>
        </CgLayer>
      )}
    </>
  )
}
