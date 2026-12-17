'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { MessageCircle, Trash2 } from 'lucide-react'
import { Hint } from '@/components/ui/Hint'
import { COMMENT_MAX } from '@/lib/projects/section-comments'
import { ReportButton } from '@/components/projects/reports/ReportButton'

interface Comment { id: string; body: string; createdAt: string; author: string; canDelete: boolean; mine: boolean }
interface Counts { counts: Record<string, number>; canComment: boolean }

// One request for every section's count, shared by all the sections on the page.
const countRequests = new Map<string, Promise<Counts>>()
function loadCounts(projectId: string, fresh = false): Promise<Counts> {
  if (fresh || !countRequests.has(projectId)) {
    countRequests.set(projectId, fetch(`/api/projects/${projectId}/section-comments?counts=1`).then(r => r.json()).then(d => (d.success ? d.data : { counts: {}, canComment: false })).catch(() => ({ counts: {}, canComment: false })))
  }
  return countRequests.get(projectId)!
}

const when = (iso: string) => new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

/** Feedback on one section of the story. Closed by default; the count shows on the button. */
export function SectionComments({ projectId, sectionKey, title }: { projectId: string; sectionKey: string; title: string }) {
  const [count, setCount] = useState<number | null>(null)
  const [open, setOpen] = useState(false)
  const [comments, setComments] = useState<Comment[] | null>(null)
  const [canComment, setCanComment] = useState(false)
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const field = useRef<HTMLTextAreaElement>(null)

  useEffect(() => { loadCounts(projectId).then(d => { setCount(d.counts[sectionKey] ?? 0); setCanComment(d.canComment) }) }, [projectId, sectionKey])

  const load = useCallback(async () => {
    const d = await fetch(`/api/projects/${projectId}/section-comments?section=${encodeURIComponent(sectionKey)}`).then(r => r.json()).catch(() => ({}))
    if (d.success) { setComments(d.data.comments); setCanComment(d.data.canComment); setCount(d.data.comments.length) }
    else setComments([])
  }, [projectId, sectionKey])

  async function toggle() {
    const next = !open
    setOpen(next)
    if (next && comments === null) await load()
  }

  async function post(event: React.FormEvent) {
    event.preventDefault()
    setBusy(true); setError(null)
    const res = await fetch(`/api/projects/${projectId}/section-comments`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sectionKey, sectionTitle: title, body: text }) })
    const data = await res.json().catch(() => ({}))
    if (res.ok && data.success) { setText(''); await load(); loadCounts(projectId, true) } else setError(data.error || 'Could not post your comment.')
    setBusy(false)
  }

  async function remove(comment: Comment) {
    if (!window.confirm('Remove this comment?')) return
    const res = await fetch(`/api/projects/${projectId}/section-comments?id=${encodeURIComponent(comment.id)}`, { method: 'DELETE' })
    if (res.ok) { await load(); loadCounts(projectId, true) } else setError('Could not remove it.')
  }

  // Nothing to show for people who cannot see the initiative at all
  if (count === null) return null
  const label = count > 0 ? `${count} ${count === 1 ? 'comment' : 'comments'}` : canComment ? 'Comment on this section' : 'No comments yet'
  if (count === 0 && !canComment && !open) {
    return <p className="mt-3 text-xs text-[var(--init-mut)]"><Link href="/auth/signin" className="underline underline-offset-4">Sign in</Link> to comment on this section.</p>
  }
  return (
    <div className="mt-4">
      <Hint align="start" label={count > 0 ? 'Read and add comments on this section' : 'Give feedback on this section'}>
        <button type="button" aria-expanded={open} aria-label={`${label}: ${title}`} onClick={toggle} className="inline-flex items-center gap-2 rounded-full border border-[var(--init-line)] px-3.5 py-1.5 text-sm font-semibold text-[var(--init-ink)] hover:border-[var(--init-acc)]">
          <MessageCircle size={16} aria-hidden="true" /> {label}
        </button>
      </Hint>
      {open && (
        <div className="mt-3 max-w-2xl rounded-2xl border border-[var(--init-line)] bg-[var(--init-bg)] p-3 sm:p-4">
          {comments === null ? <p className="text-sm">Loading…</p> : comments.length === 0 ? <p className="text-sm text-[var(--init-mut)]">No comments yet. Be the first.</p> : (
            <ul className="divide-y divide-[var(--init-line)]">
              {comments.map(c => (
                <li key={c.id} className="py-2.5 first:pt-0">
                  <p className="text-xs text-[var(--init-mut)]"><span className="font-semibold text-[var(--init-ink)]">{c.author}</span> · {when(c.createdAt)}</p>
                  <p className="mt-0.5 whitespace-pre-wrap break-words text-sm">{c.body}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-3">
                    {c.canDelete && <button type="button" aria-label={`Remove comment by ${c.author}`} onClick={() => remove(c)} className="inline-flex items-center gap-1 text-xs text-red-600"><Trash2 size={12} aria-hidden="true" />Remove</button>}
                    {canComment && !c.mine && <ReportButton target="initiative_comment" contentId={c.id} what={`comment by ${c.author}`} />}
                  </div>
                </li>
              ))}
            </ul>
          )}
          {canComment ? (
            <form onSubmit={post} className="mt-3 space-y-2" aria-label={`Comment on ${title}`}>
              <textarea ref={field} value={text} onChange={e => setText(e.target.value)} rows={3} maxLength={COMMENT_MAX} placeholder="What do you think? Be specific and kind." aria-label={`Your comment on ${title}`} className="w-full rounded-lg border border-[var(--init-line)] bg-transparent px-3 py-2 text-sm" />
              {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-[var(--init-mut)]">Everyone who can see this initiative can read it.</span>
                <button type="submit" disabled={busy || !text.trim()} className="rounded-full bg-[var(--init-acc)] px-4 py-1.5 text-sm font-semibold text-[var(--init-on-acc)] disabled:opacity-50">Post</button>
              </div>
            </form>
          ) : (
            <p className="mt-3 text-sm"><Link href="/auth/signin" className="font-semibold underline underline-offset-4">Sign in</Link> to join the conversation.</p>
          )}
        </div>
      )}
    </div>
  )
}
