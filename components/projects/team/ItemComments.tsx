'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { CornerDownRight, MessageSquare, Trash2 } from 'lucide-react'
import { Hint } from '@/components/ui/Hint'
import type { CommentTarget } from '@/lib/projects/item-comments'
import { isReturning } from '@/lib/hooks/useScrollPosition'

interface ItemComment {
  id: string
  body: string
  createdAt: string
  parentId: string | null
  user: { id: string; name: string | null; image: string | null }
  canDelete: boolean
}

/**
 * Comment thread for one initiative file or timeline item. Collapsed to a
 * "N comments" toggle; opens to the thread and a reply box. Whoever can see
 * the item can comment on it (the server enforces this).
 */
export function ItemComments({ projectId, type, id, count = 0, defaultOpen = false, focus = false }: {
  projectId: string
  type: CommentTarget
  id: string
  /** Known count for the collapsed label */
  count?: number
  defaultOpen?: boolean
  /** Arrived from a notice about this thread: open it and bring it into view */
  focus?: boolean
}) {
  const startOpen = defaultOpen || focus
  const [open, setOpen] = useState(startOpen)
  const box = useRef<HTMLDivElement>(null)
  const [comments, setComments] = useState<ItemComment[] | null>(null)
  const [canComment, setCanComment] = useState(false)
  const [draft, setDraft] = useState('')
  const [replyTo, setReplyTo] = useState<string | null>(null)
  const [reply, setReply] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  // Once the thread is loaded its length is the count; before that, the known count
  const total = comments ? comments.length : count

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/projects/${projectId}/comments?${new URLSearchParams({ type, id })}`)
      const json = await res.json()
      if (!json.success) throw new Error(json.error)
      setComments(json.data)
      setCanComment(!!json.canComment)
    } catch {
      setComments([])
      setError('Couldn’t load comments.')
    }
  }, [projectId, type, id])

  // Threads opened by default (e.g. inside an item's dialog) load on mount
  useEffect(() => {
    if (startOpen) void load().then(() => { if (focus && !isReturning()) box.current?.scrollIntoView({ block: 'center' }) })
  }, [startOpen, focus, load])
  const toggle = () => {
    if (!open && comments === null) void load()
    setOpen((o) => !o)
  }

  const post = async (parentId: string | null = null) => {
    const body = (parentId ? reply : draft).trim()
    if (!body || busy) return
    setBusy(true)
    setError(null)
    const res = await fetch(`/api/projects/${projectId}/comments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, id, body, ...(parentId ? { parentId } : {}) }),
    }).catch(() => null)
    const json = await res?.json().catch(() => null)
    setBusy(false)
    if (json?.success) {
      if (parentId) { setReply(''); setReplyTo(null) } else setDraft('')
      setComments((c) => [...(c ?? []), json.data])
    } else setError(json?.error ?? 'Could not post. Try again.')
  }

  const remove = async (commentId: string) => {
    const under = (comments ?? []).filter((c) => c.parentId === commentId).length
    if (!window.confirm(under ? `Delete this comment and the ${under === 1 ? 'reply' : `${under} replies`} under it?` : 'Delete this comment?')) return
    const res = await fetch(`/api/projects/${projectId}/comments?commentId=${encodeURIComponent(commentId)}`, { method: 'DELETE' }).catch(() => null)
    if (res?.ok) {
      setComments((c) => (c ?? []).filter((x) => x.id !== commentId && x.parentId !== commentId))
    } else setError('Could not delete it. Try again.')
  }

  const line = (c: ItemComment) => (
    <>
      <div className="flex items-center gap-2 text-xs">
        <span className="font-bold">{c.user.name ?? 'Member'}</span>
        <span className="text-theme-muted">{new Date(c.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric' })}</span>
        {c.canDelete && (
          <button type="button" onClick={() => remove(c.id)} aria-label={c.parentId ? 'Delete reply' : 'Delete comment'} className="-my-3 ml-auto p-0.5 text-theme-muted opacity-60 hover:text-red-600 hover:opacity-100">
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
      <p className="whitespace-pre-wrap break-words leading-relaxed">{c.body}</p>
    </>
  )

  return (
    <div ref={box} className="text-sm">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-theme-muted hover:text-theme-primary"
      >
        <MessageSquare className="h-3.5 w-3.5" />
        {total === 0 ? 'Comment' : `${total} ${total === 1 ? 'comment' : 'comments'}`}
      </button>

      {open && (
        <div className="mt-2 space-y-2 border-l-2 border-[var(--border)] pl-3">
          {comments === null ? (
            <p className="text-xs text-theme-muted">Loading…</p>
          ) : comments.length === 0 ? (
            <p className="text-xs text-theme-muted">No comments yet.</p>
          ) : (
            <ul className="space-y-2">
              {comments.filter((c) => !c.parentId).map((c) => (
                <li key={c.id}>
                  {line(c)}
                  {comments.filter((r) => r.parentId === c.id).map((r) => (
                    <div key={r.id} className="mt-2 border-l-2 border-[var(--border)] pl-3">{line(r)}</div>
                  ))}
                  {canComment && replyTo !== c.id && (
                    <Hint align="start" label="Answer this comment">
                      <button type="button" aria-label={`Reply to ${c.user.name ?? 'Member'}`} onClick={() => { setReplyTo(c.id); setReply(''); setError(null) }} className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-theme-muted hover:text-theme-primary">
                        <CornerDownRight className="h-3 w-3" aria-hidden="true" />Reply
                      </button>
                    </Hint>
                  )}
                  {replyTo === c.id && (
                    <div className="mt-2 border-l-2 border-[var(--border)] pl-3">
                      <textarea
                        value={reply}
                        onChange={(e) => setReply(e.target.value.slice(0, 2000))}
                        onKeyDown={(e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) void post(c.id) }}
                        rows={2}
                        autoFocus
                        aria-label={`Your reply to ${c.user.name ?? 'Member'}`}
                        placeholder={`Reply to ${c.user.name ?? 'Member'}`}
                        className="w-full rounded-lg border-2 border-[var(--border)] bg-[var(--background)] p-2 text-sm focus:border-theme-primary focus:outline-none"
                      />
                      <div className="mt-1 flex items-center gap-3">
                        <button type="button" onClick={() => post(c.id)} disabled={!reply.trim() || busy} className="rounded-md bg-[var(--primary)] px-3 py-1 text-xs font-bold text-[var(--primary-foreground)] disabled:opacity-40">{busy ? 'Posting…' : 'Reply'}</button>
                        <button type="button" onClick={() => setReplyTo(null)} className="text-xs text-theme-muted underline">Cancel</button>
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}

          {canComment && (
            <div>
              <label className="sr-only" htmlFor={`comment-${type}-${id}`}>Write a comment</label>
              <textarea
                id={`comment-${type}-${id}`}
                value={draft}
                onChange={(e) => setDraft(e.target.value.slice(0, 2000))}
                onKeyDown={(e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) void post() }}
                rows={2}
                placeholder="Add a comment…"
                className="w-full rounded-lg border-2 border-[var(--border)] bg-[var(--background)] p-2 text-sm focus:border-theme-primary focus:outline-none"
              />
              <div className="mt-1 flex items-center justify-between">
                <span className="text-[11px] text-theme-muted">{draft.length}/2000</span>
                <button
                  type="button"
                  onClick={() => post()}
                  disabled={!draft.trim() || busy}
                  className="rounded-md bg-[var(--primary)] px-3 py-1 text-xs font-bold text-[var(--primary-foreground)] disabled:opacity-40"
                >
                  {busy ? 'Posting…' : 'Post'}
                </button>
              </div>
            </div>
          )}
          {error && <p className="text-xs text-red-600" role="status">{error}</p>}
        </div>
      )}
    </div>
  )
}

/** Comment counts for many items at once (only items the viewer can see). */
export async function fetchCommentCounts(projectId: string, type: CommentTarget, ids: string[]): Promise<Record<string, number>> {
  if (!ids.length) return {}
  const res = await fetch(`/api/projects/${projectId}/comments?${new URLSearchParams({ type, ids: ids.join(',') })}`).catch(() => null)
  const json = await res?.json().catch(() => null)
  return json?.success ? json.data : {}
}
