'use client'

import { useCallback, useEffect, useState } from 'react'
import { History, Plus, Scale, Trash2, X } from 'lucide-react'
import { Hint } from '@/components/ui/Hint'
import { DECISION_LABEL, type DecisionStatus } from '@/lib/projects/changes'

interface Change { id: string; kind: string; summary: string; reason: string | null; before: string | null; after: string | null; isPublic: boolean; createdAt: string; by: string }
interface Decision { id: string; title: string; outcome: string; rationale: string | null; status: DecisionStatus; isPublic: boolean; decidedAt: string }

const line = 'border-[var(--init-line,var(--border))]'
const field = `w-full rounded-lg border ${line} bg-transparent px-3 py-2 text-sm`
const pill = 'inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-semibold'
const when = (iso: string) => new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })

async function call(url: string, method: string, body?: unknown) {
  const res = await fetch(url, { method, headers: body ? { 'Content-Type': 'application/json' } : undefined, body: body ? JSON.stringify(body) : undefined })
  const data = await res.json().catch(() => ({}))
  return { ok: res.ok && data.success !== false, data }
}

/** What the team decided and why. Managers add and share them; visitors see the shared ones. */
export function Decisions({ projectId, className = '' }: { projectId: string; className?: string }) {
  const [items, setItems] = useState<Decision[] | null>(null)
  const [canManage, setCanManage] = useState(false)
  const [adding, setAdding] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const load = useCallback(async () => {
    const d = await fetch(`/api/projects/${projectId}/decisions`).then(r => r.json()).catch(() => ({}))
    setItems(d.success ? d.data.decisions : []); setCanManage(!!d.data?.canManage)
  }, [projectId])
  useEffect(() => { load() }, [load])

  async function change(id: string, method: 'PATCH' | 'DELETE', body?: unknown, confirmText?: string) {
    if (confirmText && !window.confirm(confirmText)) return
    setError(null)
    const r = await call(`/api/projects/${projectId}/decisions/${id}`, method, body)
    if (!r.ok) setError(r.data.error || 'That did not work.')
    await load()
  }

  if (!items || (items.length === 0 && !canManage)) return null
  return (
    <section id="decisions" aria-label="Decisions" className={`scroll-mt-24 border-t ${line} pt-5 ${className}`}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2"><Scale size={22} aria-hidden="true" /> Decisions</h2>
        {canManage && <Hint label="Write down what was decided and why"><button type="button" onClick={() => setAdding(!adding)} className={`${pill} border ${line}`}><Plus size={14} aria-hidden="true" />Record a decision</button></Hint>}
      </div>
      {error && <p role="alert" className="mb-2 rounded-lg bg-red-500/10 px-3 py-2 text-sm">{error}</p>}
      {adding && <DecisionForm onCancel={() => setAdding(false)} onSave={async b => { const r = await call(`/api/projects/${projectId}/decisions`, 'POST', b); if (r.ok) { setAdding(false); await load() } return r.ok ? null : (r.data.error || 'Could not save.') }} />}
      {items.length === 0 && <p className="text-sm text-[var(--init-mut,var(--muted-foreground))]">No decisions recorded yet.</p>}
      <ul className="space-y-3">
        {items.map(d => (
          <li key={d.id} className={`rounded-2xl border ${line} bg-[var(--init-bg,var(--card))] p-4 shadow-sm`}>
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--init-mut,var(--muted-foreground))]">{DECISION_LABEL[d.status]} · {when(d.decidedAt)}{canManage && ` · ${d.isPublic ? 'public' : 'team only'}`}</p>
            <h3 className={`mt-1 text-base font-bold leading-snug ${d.status === 'REVERSED' ? 'line-through opacity-70' : ''}`}>{d.title}</h3>
            <p className="mt-1 whitespace-pre-wrap text-sm">{d.outcome}</p>
            {d.rationale && <p className="mt-2 whitespace-pre-wrap text-sm text-[var(--init-mut,var(--muted-foreground))]"><span className="font-semibold">Why: </span>{d.rationale}</p>}
            {canManage && (
              <div className="mt-2 flex flex-wrap gap-3 text-xs">
                <Hint align="start" label={d.isPublic ? 'Hide from visitors' : 'Show to visitors'}><button type="button" className="underline" onClick={() => change(d.id, 'PATCH', { isPublic: !d.isPublic })}>{d.isPublic ? 'Make team only' : 'Share publicly'}</button></Hint>
                {d.status !== 'REVERSED' && <Hint align="start" label="Mark this decision as undone. The log keeps the history."><button type="button" className="underline" onClick={() => change(d.id, 'PATCH', { status: 'REVERSED' }, 'Mark this decision as reversed?')}>Reverse</button></Hint>}
                {d.status === 'PROPOSED' && <button type="button" className="underline" onClick={() => change(d.id, 'PATCH', { status: 'DECIDED' })}>Mark decided</button>}
                <button type="button" aria-label={`Delete decision ${d.title}`} className="inline-flex items-center gap-1 text-red-600" onClick={() => change(d.id, 'DELETE', undefined, 'Delete this decision? The change log keeps a note that it was removed.')}><Trash2 size={12} aria-hidden="true" />Delete</button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}

function DecisionForm({ onSave, onCancel }: { onSave: (b: unknown) => Promise<string | null>; onCancel: () => void }) {
  const [title, setTitle] = useState('')
  const [outcome, setOutcome] = useState('')
  const [rationale, setRationale] = useState('')
  const [status, setStatus] = useState('DECIDED')
  const [isPublic, setIsPublic] = useState(false)
  const [err, setErr] = useState<string | null>(null)
  return (
    <form className={`mb-3 space-y-2 rounded-2xl border ${line} p-4`} aria-label="New decision" onSubmit={async e => { e.preventDefault(); setErr(await onSave({ title, outcome, rationale, status, isPublic })) }}>
      <input className={field} value={title} maxLength={160} onChange={e => setTitle(e.target.value)} placeholder="Decision title" aria-label="Decision title" />
      <textarea className={field} rows={3} value={outcome} onChange={e => setOutcome(e.target.value)} placeholder="What was decided" aria-label="What was decided" />
      <textarea className={field} rows={3} value={rationale} onChange={e => setRationale(e.target.value)} placeholder="Why (optional, but people trust a reason)" aria-label="Why" />
      <label className="flex items-center gap-2 text-sm">Status
        <select className={field + ' !w-auto'} value={status} onChange={e => setStatus(e.target.value)} aria-label="Decision status"><option value="DECIDED">Decided</option><option value="PROPOSED">Proposed</option></select>
      </label>
      <label className="flex items-start gap-2 text-sm"><input type="checkbox" className="mt-1" checked={isPublic} onChange={e => setIsPublic(e.target.checked)} /><span><strong>Share publicly</strong><span className="block text-xs text-[var(--init-mut,var(--muted-foreground))]">Visitors see it and it goes in the public change log. Followers are told.</span></span></label>
      {err && <p role="alert" className="text-sm text-red-600">{err}</p>}
      <div className="flex gap-2"><button type="submit" className={`${pill} bg-[var(--init-acc,var(--primary))] text-white`}>Save decision</button><button type="button" onClick={onCancel} className={`${pill} border ${line}`}><X size={14} aria-hidden="true" />Cancel</button></div>
    </form>
  )
}

/** Every change, who made it and why. Open an entry to see the text before and after. */
export function ChangeLog({ projectId, className = '' }: { projectId: string; className?: string }) {
  const [changes, setChanges] = useState<Change[] | null>(null)
  const [isTeam, setIsTeam] = useState(false)
  const [open, setOpen] = useState<string | null>(null)
  useEffect(() => {
    fetch(`/api/projects/${projectId}/changes`).then(r => r.json()).then(d => { setChanges(d.success ? d.data.changes : []); setIsTeam(!!d.data?.isTeam) }).catch(() => setChanges([]))
  }, [projectId])
  if (!changes || changes.length === 0) return null
  return (
    <section id="change-log" aria-label="Change log" className={`scroll-mt-24 border-t ${line} pt-5 ${className}`}>
      <h2 className="mb-1 flex items-center gap-2"><History size={22} aria-hidden="true" /> Change log</h2>
      <p className="mb-3 max-w-3xl text-sm text-[var(--init-mut,var(--muted-foreground))]">{isTeam ? 'Everything that changed, including team-only items.' : 'What changed in the open, who changed it and why.'} Open any entry to compare before and after.</p>
      <ul className={`divide-y ${line} rounded-2xl border ${line}`}>
        {changes.map(c => (
          <li key={c.id} className="p-3">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <p className="text-sm font-semibold">{c.summary}</p>
              <p className="text-xs text-[var(--init-mut,var(--muted-foreground))]">{c.by} · {when(c.createdAt)}{isTeam && !c.isPublic && ' · team only'}</p>
            </div>
            {c.reason && <p className="mt-1 text-sm text-[var(--init-mut,var(--muted-foreground))]"><span className="font-semibold">Why: </span>{c.reason}</p>}
            {(c.before || c.after) && (
              <>
                <Hint align="start" label="Compare the text before and after this change"><button type="button" aria-expanded={open === c.id} onClick={() => setOpen(open === c.id ? null : c.id)} className="mt-1 text-xs underline">{open === c.id ? 'Hide before and after' : 'Show before and after'}</button></Hint>
                {open === c.id && (
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    <div><p className="mb-1 text-xs font-semibold uppercase">Before</p><pre className={`max-h-64 overflow-auto whitespace-pre-wrap rounded-lg border ${line} p-2 text-xs`}>{c.before || '(nothing)'}</pre></div>
                    <div><p className="mb-1 text-xs font-semibold uppercase">After</p><pre className={`max-h-64 overflow-auto whitespace-pre-wrap rounded-lg border ${line} p-2 text-xs`}>{c.after || '(nothing)'}</pre></div>
                  </div>
                )}
              </>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
