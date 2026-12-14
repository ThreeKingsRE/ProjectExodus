'use client'

import { useCallback, useEffect, useState } from 'react'
import { BarChart3, Check, HandHeart, Lock, Plus, Trash2, X } from 'lucide-react'
import { Hint } from '@/components/ui/Hint'

interface Poll { id: string; question: string; options: string[]; audience: string; closed: boolean; counts: number[]; total: number; myVote: number | null; canVote: boolean }
interface Need { id: string; title: string; description: string | null; spots: number | null; closed: boolean; signedUp: number; left: number | null; mine: boolean; people?: { userId: string; name: string; done: boolean }[] }

const card = 'rounded-2xl border border-[var(--init-line,var(--border))] bg-[var(--init-bg,var(--card))] p-4 shadow-sm'
const field = 'w-full rounded-lg border border-[var(--init-line,var(--border))] bg-transparent px-3 py-2 text-sm'
const pill = 'inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-semibold'

async function call(url: string, method: string, body?: unknown) {
  const res = await fetch(url, { method, headers: body ? { 'Content-Type': 'application/json' } : undefined, body: body ? JSON.stringify(body) : undefined })
  const data = await res.json().catch(() => ({}))
  return { ok: res.ok && data.success !== false, data, status: res.status }
}

/** Polls and the volunteer board. Everyone sees them; followers vote; signed-in people sign up; managers add and close. */
export function Involvement({ projectId, className = '' }: { projectId: string; className?: string }) {
  const [polls, setPolls] = useState<Poll[] | null>(null)
  const [needs, setNeeds] = useState<Need[] | null>(null)
  const [canManage, setCanManage] = useState(false)
  const [signedIn, setSignedIn] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState<string | null>(null)
  const [adding, setAdding] = useState<'poll' | 'need' | null>(null)

  const load = useCallback(async () => {
    const [p, n] = await Promise.all([fetch(`/api/projects/${projectId}/polls`).then(r => r.json()).catch(() => ({})), fetch(`/api/projects/${projectId}/volunteers`).then(r => r.json()).catch(() => ({}))])
    setPolls(p.success ? p.data.polls : []); setNeeds(n.success ? n.data.needs : []); setCanManage(!!(p.data?.canManage || n.data?.canManage))
    const me = await fetch(`/api/projects/${projectId}/standing`)
    setSignedIn(me.status !== 401)
  }, [projectId])
  useEffect(() => { load() }, [load])

  async function act(key: string, url: string, method: string, body?: unknown, confirmText?: string) {
    if (confirmText && !window.confirm(confirmText)) return
    setBusy(key); setError(null)
    const r = await call(url, method, body)
    if (!r.ok) setError(r.data.error || 'That did not work. Try again.')
    await load(); setBusy(null)
  }

  const nothing = (polls?.length ?? 0) === 0 && (needs?.length ?? 0) === 0
  if (!polls || !needs || (nothing && !canManage)) return null
  const base = `/api/projects/${projectId}`
  const signIn = `/auth/signin?callbackUrl=${encodeURIComponent(typeof window === 'undefined' ? '/' : window.location.pathname)}`

  return (
    <section id="get-involved" aria-label="Get involved" className={`scroll-mt-24 border-t border-[var(--init-line,var(--border))] pt-5 ${className}`}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2"><HandHeart size={22} aria-hidden="true" /> Get involved</h2>
        {canManage && (
          <div className="flex gap-2">
            <Hint align="start" label="Ask followers a question"><button type="button" onClick={() => setAdding(adding === 'poll' ? null : 'poll')} className={`${pill} border border-[var(--init-line,var(--border))]`}><Plus size={14} aria-hidden="true" />Add poll</button></Hint>
            <Hint label="List something you need help with"><button type="button" onClick={() => setAdding(adding === 'need' ? null : 'need')} className={`${pill} border border-[var(--init-line,var(--border))]`}><Plus size={14} aria-hidden="true" />Add help wanted</button></Hint>
          </div>
        )}
      </div>
      {error && <p role="alert" className="mb-2 rounded-lg bg-red-500/10 px-3 py-2 text-sm">{error}</p>}
      {adding === 'poll' && <PollForm onCancel={() => setAdding(null)} onSave={async body => { const r = await call(`${base}/polls`, 'POST', body); if (r.ok) { setAdding(null); await load() } return r.ok ? null : (r.data.error || 'Could not add the poll.') }} />}
      {adding === 'need' && <NeedForm onCancel={() => setAdding(null)} onSave={async body => { const r = await call(`${base}/volunteers`, 'POST', body); if (r.ok) { setAdding(null); await load() } return r.ok ? null : (r.data.error || 'Could not add it.') }} />}
      {nothing && <p className="text-sm text-[var(--init-mut,var(--muted-foreground))]">Nothing yet. Add a poll to ask followers something, or list what you need help with.</p>}

      <div className="grid gap-3 lg:grid-cols-2">
        {polls.map(p => (
          <article key={p.id} className={card} aria-label={`Poll: ${p.question}`}>
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--init-mut,var(--muted-foreground))]"><BarChart3 size={14} aria-hidden="true" />Poll · {p.audience === 'TEAM' ? 'team only' : 'followers vote'}{p.closed && ' · closed'}</p>
            <h3 className="mt-1 text-base font-bold leading-snug">{p.question}</h3>
            <ul className="mt-3 space-y-2">
              {p.options.map((o, i) => {
                const pct = p.total ? Math.round((p.counts[i] / p.total) * 100) : 0
                const content = (
                  <span className="relative block overflow-hidden rounded-lg border border-[var(--init-line,var(--border))] px-3 py-2 text-left text-sm">
                    <span aria-hidden="true" className="absolute inset-y-0 left-0 bg-[var(--init-pill,rgba(0,0,0,0.06))]" style={{ width: `${pct}%` }} />
                    <span className="relative flex items-center justify-between gap-2"><span className="flex items-center gap-1.5">{p.myVote === i && <Check size={14} aria-hidden="true" />}{o}</span><span className="text-xs">{p.counts[i]} · {pct}%</span></span>
                  </span>
                )
                return <li key={i}>{p.canVote ? <button type="button" disabled={busy === p.id} className="block w-full" aria-pressed={p.myVote === i} onClick={() => act(p.id, `${base}/polls/${p.id}/vote`, 'POST', { optionIndex: i })}>{content}</button> : content}</li>
              })}
            </ul>
            <p className="mt-2 text-xs text-[var(--init-mut,var(--muted-foreground))]">
              {p.total} {p.total === 1 ? 'vote' : 'votes'}
              {!p.canVote && !p.closed && (signedIn ? ' · follow this initiative to vote' : '')}
              {!signedIn && !p.closed && <> · <a className="underline" href={signIn}>sign in to vote</a></>}
            </p>
            {canManage && (
              <div className="mt-2 flex gap-2 text-xs">
                <Hint align="start" label={p.closed ? 'Let people vote again' : 'Stop taking votes. Results stay visible.'}><button type="button" className="underline" onClick={() => act(p.id, `${base}/polls/${p.id}`, 'PATCH', { closed: !p.closed })}>{p.closed ? 'Reopen' : 'Close poll'}</button></Hint>
                <Hint align="start" label="Delete this poll and its votes (asks first)"><button type="button" aria-label={`Delete poll ${p.question}`} className="inline-flex items-center gap-1 text-red-600" onClick={() => act(p.id, `${base}/polls/${p.id}`, 'DELETE', undefined, 'Delete this poll and all its votes?')}><Trash2 size={12} aria-hidden="true" />Delete</button></Hint>
              </div>
            )}
          </article>
        ))}

        {needs.map(n => (
          <article key={n.id} className={card} aria-label={`Help wanted: ${n.title}`}>
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--init-mut,var(--muted-foreground))]"><HandHeart size={14} aria-hidden="true" />Help wanted{n.closed && ' · closed'}</p>
            <h3 className="mt-1 text-base font-bold leading-snug">{n.title}</h3>
            {n.description && <p className="mt-1 whitespace-pre-wrap text-sm text-[var(--init-mut,var(--muted-foreground))]">{n.description}</p>}
            <p className="mt-2 text-xs text-[var(--init-mut,var(--muted-foreground))]">{n.signedUp} signed up{n.left !== null && ` · ${n.left} ${n.left === 1 ? 'spot' : 'spots'} left`}</p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              {!signedIn ? <a href={signIn} className={`${pill} bg-[var(--init-acc,var(--primary))] text-white`}>Sign in to volunteer</a>
                : n.mine ? <Hint label="Take yourself off this list"><button type="button" disabled={busy === n.id} className={`${pill} border border-[var(--init-acc,var(--primary))]`} onClick={() => act(n.id, `${base}/volunteers/${n.id}/signup`, 'DELETE')}><Check size={14} aria-hidden="true" />You’re in</button></Hint>
                : <Hint label="Offer to help with this"><button type="button" disabled={busy === n.id || n.closed || n.left === 0} className={`${pill} bg-[var(--init-acc,var(--primary))] text-white disabled:opacity-50`} onClick={() => act(n.id, `${base}/volunteers/${n.id}/signup`, 'POST')}>{n.left === 0 ? 'Full' : 'I’ll help'}</button></Hint>}
            </div>
            {canManage && n.people && (
              <div className="mt-3 border-t border-[var(--init-line,var(--border))] pt-2 text-sm">
                {n.people.length === 0 ? <p className="text-xs text-[var(--init-mut,var(--muted-foreground))]">No one yet.</p> : (
                  <ul className="space-y-1">
                    {n.people.map(person => (
                      <li key={person.userId} className="flex items-center justify-between gap-2">
                        <span className="truncate">{person.name}</span>
                        <Hint label={person.done ? 'Undo: this work is not finished' : 'Mark their work finished. It counts toward their standing.'}>
                          <button type="button" aria-label={`${person.done ? 'Undo done for' : 'Mark done for'} ${person.name}`} className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${person.done ? 'bg-green-500/15' : 'border border-[var(--init-line,var(--border))]'}`} onClick={() => act(n.id + person.userId, `${base}/volunteers/${n.id}/signup`, 'PATCH', { userId: person.userId, done: !person.done })}>{person.done ? 'Done ✓' : 'Mark done'}</button>
                        </Hint>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-2 flex gap-2 text-xs">
                  <button type="button" className="underline" onClick={() => act(n.id, `${base}/volunteers/${n.id}`, 'PATCH', { closed: !n.closed })}>{n.closed ? 'Reopen' : 'Close'}</button>
                  <button type="button" aria-label={`Delete ${n.title}`} className="inline-flex items-center gap-1 text-red-600" onClick={() => act(n.id, `${base}/volunteers/${n.id}`, 'DELETE', undefined, 'Delete this and its sign-ups?')}><Trash2 size={12} aria-hidden="true" />Delete</button>
                </div>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

function PollForm({ onSave, onCancel }: { onSave: (b: unknown) => Promise<string | null>; onCancel: () => void }) {
  const [question, setQuestion] = useState('')
  const [options, setOptions] = useState('')
  const [audience, setAudience] = useState('FOLLOWERS')
  const [err, setErr] = useState<string | null>(null)
  return (
    <form className={`${card} mb-3 space-y-2`} aria-label="New poll" onSubmit={async e => { e.preventDefault(); setErr(await onSave({ question, options: options.split('\n'), audience })) }}>
      <input className={field} value={question} maxLength={200} onChange={e => setQuestion(e.target.value)} placeholder="Your question" aria-label="Poll question" />
      <textarea className={field} rows={4} value={options} onChange={e => setOptions(e.target.value)} placeholder={'One answer per line (2 to 8)'} aria-label="Poll answers" />
      <label className="flex items-center gap-2 text-sm"><Lock size={14} aria-hidden="true" />Who can vote
        <select className={field + ' !w-auto'} value={audience} onChange={e => setAudience(e.target.value)} aria-label="Who can vote"><option value="FOLLOWERS">Followers and the team</option><option value="TEAM">Team only</option></select>
      </label>
      {err && <p role="alert" className="text-sm text-red-600">{err}</p>}
      <div className="flex gap-2"><button type="submit" className={`${pill} bg-[var(--init-acc,var(--primary))] text-white`}>Post poll</button><button type="button" onClick={onCancel} className={`${pill} border border-[var(--init-line,var(--border))]`}><X size={14} aria-hidden="true" />Cancel</button></div>
    </form>
  )
}

function NeedForm({ onSave, onCancel }: { onSave: (b: unknown) => Promise<string | null>; onCancel: () => void }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [spots, setSpots] = useState('')
  const [err, setErr] = useState<string | null>(null)
  return (
    <form className={`${card} mb-3 space-y-2`} aria-label="New help wanted" onSubmit={async e => { e.preventDefault(); setErr(await onSave({ title, description, spots })) }}>
      <input className={field} value={title} maxLength={120} onChange={e => setTitle(e.target.value)} placeholder="What do you need help with?" aria-label="Help wanted title" />
      <textarea className={field} rows={3} value={description} onChange={e => setDescription(e.target.value)} placeholder="Details (optional)" aria-label="Help wanted details" />
      <input className={field} value={spots} inputMode="numeric" onChange={e => setSpots(e.target.value)} placeholder="How many people? (leave empty for no limit)" aria-label="Number of spots" />
      {err && <p role="alert" className="text-sm text-red-600">{err}</p>}
      <div className="flex gap-2"><button type="submit" className={`${pill} bg-[var(--init-acc,var(--primary))] text-white`}>Add to board</button><button type="button" onClick={onCancel} className={`${pill} border border-[var(--init-line,var(--border))]`}><X size={14} aria-hidden="true" />Cancel</button></div>
    </form>
  )
}
