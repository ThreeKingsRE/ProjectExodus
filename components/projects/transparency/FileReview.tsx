'use client'

import { useCallback, useEffect, useState } from 'react'
import { CheckCircle2, MessageSquareWarning, MessageSquare } from 'lucide-react'
import { Hint } from '@/components/ui/Hint'

interface Summary { needed: number; approvals: number; ready: boolean; blocked: string | null; me: string; reviews: { userId: string; name: string; verdict: string; comment: string | null }[] }
const WORD: Record<string, string> = { APPROVE: 'approved', CHANGES: 'asked for changes', COMMENT: 'commented' }

/** Teammates approve a file, ask for changes, or comment before it goes Public. */
export function FileReview({ projectId, fileId }: { projectId: string; fileId: string }) {
  const [s, setS] = useState<Summary | null>(null)
  const [note, setNote] = useState('')
  const [err, setErr] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const load = useCallback(async () => {
    const r = await fetch(`/api/projects/${projectId}/files/${fileId}/reviews`)
    const d = await r.json().catch(() => ({}))
    if (d.success) setS(d.data)
  }, [projectId, fileId])
  useEffect(() => { load() }, [load])
  if (!s) return null
  async function send(verdict: string) {
    setBusy(true); setErr(null)
    const r = await fetch(`/api/projects/${projectId}/files/${fileId}/reviews`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ verdict, comment: note }) })
    const d = await r.json().catch(() => ({}))
    if (d.success) { setS(d.data); setNote('') } else setErr(d.error || 'Could not save your review.')
    setBusy(false)
  }
  const mine = s.reviews.find(r => r.userId === s.me)
  return (
    <div className="mt-2 rounded-xl border border-[var(--border)] p-3 text-sm" aria-label="Reviews">
      <p className="font-bold">Review{s.needed > 0 && <span className="ml-2 font-normal text-theme-muted">{s.approvals} of {s.needed} approvals needed before it goes Public{s.ready && ' ✓'}</span>}</p>
      {s.reviews.length > 0 && (
        <ul className="mt-1 space-y-1">
          {s.reviews.map(r => <li key={r.userId} className="text-xs"><strong>{r.name}</strong> {WORD[r.verdict]}{r.comment && <>: {r.comment}</>}</li>)}
        </ul>
      )}
      <textarea value={note} onChange={e => setNote(e.target.value)} rows={2} maxLength={1000} placeholder="Add a note (needed to ask for changes or comment)" aria-label="Review note" className="mt-2 w-full rounded-lg border-2 border-[var(--border)] bg-[var(--background)] px-3 py-2 text-xs" />
      {err && <p role="alert" className="mt-1 text-xs text-red-600">{err}</p>}
      <div className="mt-2 flex flex-wrap gap-2">
        <Hint label="You have looked at it and it is ready to go public"><button type="button" disabled={busy} onClick={() => send('APPROVE')} className="inline-flex items-center gap-1 rounded-full bg-green-600 px-3 py-1 text-xs font-bold text-white"><CheckCircle2 size={14} aria-hidden="true" />Approve{mine?.verdict === 'APPROVE' && ' ✓'}</button></Hint>
        <Hint label="Block it from going public until it is fixed"><button type="button" disabled={busy} onClick={() => send('CHANGES')} className="inline-flex items-center gap-1 rounded-full border border-red-500/50 px-3 py-1 text-xs font-bold"><MessageSquareWarning size={14} aria-hidden="true" />Request changes</button></Hint>
        <Hint label="Leave a note without approving or blocking"><button type="button" disabled={busy} onClick={() => send('COMMENT')} className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] px-3 py-1 text-xs font-bold"><MessageSquare size={14} aria-hidden="true" />Comment</button></Hint>
      </div>
    </div>
  )
}
