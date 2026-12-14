'use client'

import { useCallback, useEffect, useState } from 'react'
import { Mail } from 'lucide-react'
import { EMAIL_TYPES, EMAIL_TYPE_INFO, type EmailPrefs, type EmailType } from '@/lib/projects/email-prefs'

export interface EmailEntry { projectId: string; name: string; slug: string; role: string; isManager: boolean; emailMuted: boolean; prefs: EmailPrefs }

function Switch({ on, label, onChange, disabled }: { on: boolean; label: string; onChange: (next: boolean) => void; disabled?: boolean }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} disabled={disabled} onClick={() => onChange(!on)} className={`relative h-6 w-11 shrink-0 rounded-full transition-colors disabled:opacity-50 ${on ? 'bg-green-600' : 'bg-neutral-400'}`}>
      <span aria-hidden="true" className={`absolute top-0.5 size-5 rounded-full bg-white transition-all ${on ? 'left-[22px]' : 'left-0.5'}`} />
    </button>
  )
}

/** One initiative: an on/off for all its emails, then a switch for each kind. */
export function EmailChoices({ entry, onSave, showName = false }: { entry: EmailEntry; onSave: (change: { emailMuted?: boolean; prefs?: Partial<EmailPrefs> }) => Promise<boolean>; showName?: boolean }) {
  const [state, setState] = useState(entry)
  const [error, setError] = useState<string | null>(null)

  async function change(patch: { emailMuted?: boolean; prefs?: Partial<EmailPrefs> }) {
    const before = state
    setState({ ...state, ...(patch.emailMuted !== undefined ? { emailMuted: patch.emailMuted } : {}), prefs: { ...state.prefs, ...patch.prefs } })
    setError(null)
    if (!(await onSave(patch))) { setState(before); setError('Could not save that. Try again.') }
  }

  const all = !state.emailMuted
  const kinds = EMAIL_TYPES.filter(t => !EMAIL_TYPE_INFO[t].managersOnly || state.isManager)
  return (
    <div className="rounded-xl border border-theme p-3">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-sm font-semibold"><Mail className="size-4 shrink-0" aria-hidden="true" /> {showName ? state.name : 'Email me about this initiative'}</p>
          <p className="mt-0.5 text-xs text-theme-muted">{all ? 'Choose which emails you get.' : 'You are not getting emails from this initiative.'}</p>
        </div>
        <Switch on={all} label={`Email me about ${state.name}`} onChange={next => change({ emailMuted: !next })} />
      </div>
      {all && (
        <ul className="mt-3 space-y-2 border-t border-[var(--border)] pt-3">
          {kinds.map((t: EmailType) => (
            <li key={t} className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-medium">{EMAIL_TYPE_INFO[t].label}</p>
                <p className="text-xs text-theme-muted">{EMAIL_TYPE_INFO[t].blurb}</p>
              </div>
              <Switch on={state.prefs[t]} label={`${EMAIL_TYPE_INFO[t].label} for ${state.name}`} onChange={next => change({ prefs: { [t]: next } })} />
            </li>
          ))}
        </ul>
      )}
      {error && <p role="alert" className="mt-2 text-xs text-red-600">{error}</p>}
    </div>
  )
}

async function save(projectId: string, change: { emailMuted?: boolean; prefs?: Partial<EmailPrefs> }) {
  const res = await fetch('/api/me/initiative-emails', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ projectId, ...change }) })
  return res.ok
}

/** The choices for one initiative, for the team view. */
export function InitiativeEmailPanel({ projectId }: { projectId: string }) {
  const [entry, setEntry] = useState<EmailEntry | null>(null)
  useEffect(() => {
    fetch(`/api/me/initiative-emails?projectId=${encodeURIComponent(projectId)}`).then(r => r.json()).then(d => setEntry(d.success ? d.data.initiatives[0] ?? null : null)).catch(() => setEntry(null))
  }, [projectId])
  if (!entry) return null
  return <div className="mt-4"><EmailChoices entry={entry} onSave={change => save(projectId, change)} /></div>
}

/** Every initiative at once, for Settings. */
export function AllInitiativeEmails() {
  const [items, setItems] = useState<EmailEntry[] | null>(null)
  const load = useCallback(() => { fetch('/api/me/initiative-emails').then(r => r.json()).then(d => setItems(d.success ? d.data.initiatives : [])).catch(() => setItems([])) }, [])
  useEffect(() => { load() }, [load])
  if (!items) return <p className="text-sm text-theme-muted">Loading…</p>
  if (items.length === 0) return <p className="text-sm text-theme-muted">You do not follow any initiatives yet. Follow one and its email choices show up here.</p>
  return <div className="space-y-3">{items.map(entry => <EmailChoices key={entry.projectId} entry={entry} showName onSave={change => save(entry.projectId, change)} />)}</div>
}
