'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Loader2, Star } from 'lucide-react'
import { REVIEW_MAX, REVIEW_NAME_MAX } from '@/lib/career/review-shared'

const SAY = ['', 'Poor', 'Not great', 'Okay', 'Good', 'Excellent']

// Like rating a ride: tap the stars, add a few words if you like, send.
// Big targets and big text, because the person scanning may be any age.
export default function ReviewForm({ postId, k, by, href }: { postId: string; k: string; by: string; href: string | null }) {
  const [rating, setRating] = useState(0)
  const [body, setBody] = useState('')
  const [name, setName] = useState('')
  const [website, setWebsite] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState<null | { saved: boolean }>(null)

  const send = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!rating) return
    setBusy(true); setError(null)
    try {
      const r = await fetch(`/api/career/review/${encodeURIComponent(postId)}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ k, rating, body, name, website }),
      })
      const j = await r.json().catch(() => ({}))
      if (!r.ok || !j.success) setError(j.error || 'That didn’t go through. Please try again.')
      else { setDone({ saved: j.data?.saved !== false }); window.scrollTo({ top: 0, behavior: 'instant' }) }
    } catch {
      setError('No connection. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  if (done) {
    return (
      <section className="cg-panel space-y-3 p-6 text-center">
        <p className="flex justify-center gap-1" aria-hidden>{[1, 2, 3, 4, 5].map((n) => <Star key={n} className={`h-8 w-8 ${n <= rating ? 'fill-[var(--primary)] text-[var(--primary)]' : 'text-[var(--muted-foreground)]'}`} />)}</p>
        <h2 style={{ fontSize: '1.7rem', margin: 0 }} className="font-black">Thank you!</h2>
        <p className="text-lg text-[var(--muted-foreground)]">{done.saved ? `Your review is on ${by}’s post.` : 'Test link: this sample post doesn’t keep reviews.'}</p>
        {href && <Link href={href} className="cg-btn mt-2 w-full !min-h-14 !text-lg">See their work</Link>}
      </section>
    )
  }

  return (
    <form onSubmit={send} className="cg-panel space-y-5 p-5 text-center">
      <fieldset>
        <legend className="mx-auto text-2xl font-black">How did {by} do?</legend>
        <div className="mt-4 flex justify-center gap-1.5" role="radiogroup" aria-label="Stars">
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={`${n} star${n > 1 ? 's' : ''}`}
              onClick={() => setRating(n)} className="no-min-size grid h-16 w-16 place-items-center rounded-lg">
              <Star strokeWidth={1.75} className={`h-14 w-14 transition-colors ${n <= rating ? 'fill-[var(--primary)] text-[var(--primary)]' : 'text-[var(--muted-foreground)]'}`} aria-hidden />
            </button>
          ))}
        </div>
        <p className="mt-2 min-h-7 text-xl font-bold" aria-live="polite">{rating ? SAY[rating] : 'Tap a star'}</p>
      </fieldset>

      {rating > 0 && (
        <>
          <textarea value={body} onChange={(e) => setBody(e.target.value)} maxLength={REVIEW_MAX} rows={4} aria-label="Comment"
            placeholder="Add a comment (optional)" className="cg-input !text-lg" />
          <input value={name} onChange={(e) => setName(e.target.value)} maxLength={REVIEW_NAME_MAX} autoComplete="name" aria-label="Your name"
            placeholder="Your name (optional)" className="cg-input !min-h-14 !text-center !text-lg" />
        </>
      )}
      {/* left empty by people; bots fill it in */}
      <input value={website} onChange={(e) => setWebsite(e.target.value)} name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      {error && <p role="alert" className="text-lg font-semibold text-red-500">{error}</p>}
      <button type="submit" disabled={busy || !rating} className="cg-btn cg-go w-full !min-h-16 !text-xl">
        {busy ? <Loader2 className="h-6 w-6 animate-spin" aria-hidden /> : null} Submit
      </button>
      <p className="text-sm text-[var(--muted-foreground)]">No account needed. Leave the name blank to stay anonymous.</p>
    </form>
  )
}
