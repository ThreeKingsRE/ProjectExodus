'use client'

import { useCallback, useEffect, useState } from 'react'
import { Mail } from 'lucide-react'
import { Hint } from '@/components/ui/Hint'
import { EMAIL_TYPES, EMAIL_TYPE_INFO, SUMMARY_TYPES, type Delivery, type EmailPrefs, type EmailType } from '@/lib/projects/email-prefs'

export interface EmailEntry { projectId: string; name: string; slug: string; role: string; isManager: boolean; emailMuted: boolean; prefs: EmailPrefs; delivery: Delivery }
type Change = { emailMuted?: boolean; prefs?: Partial<EmailPrefs> & { delivery?: Delivery } }

const DELIVERY: { value: Delivery; label: string; hint: string }[] = [
  { value: 'each', label: 'As it happens', hint: 'An email for each update' },
  { value: 'weekly', label: 'Once a week', hint: 'One email on Monday morning with the whole week' },
]

function Switch({ on, label, onChange, disabled }: { on: boolean; label: string; onChange: (next: boolean) => void; disabled?: boolean }) {
  // Phones give every button a 44px tap area, so the switch is drawn inside the button to keep its shape.
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} disabled={disabled} onClick={() => onChange(!on)} className="inline-flex shrink-0 items-center justify-center rounded-full disabled:opacity-50">
      <span aria-hidden="true" className={`relative block h-6 w-11 rounded-full transition-colors ${on ? 'bg-[var(--init-acc,#16a34a)]' : 'bg-neutral-400'}`}>
        <span className={`absolute top-0.5 size-5 rounded-full bg-white transition-all ${on ? 'left-[22px]' : 'left-0.5'}`} />
      </span>
    </button>
  )
}

/** One initiative: an on/off for all its emails, then a switch for each kind. */
export function EmailChoices({ entry, onSave, showName = false }: { entry: EmailEntry; onSave: (change: Change) => Promise<boolean>; showName?: boolean }) {
  const [state, setState] = useState(entry)
  const [error, setError] = useState<string | null>(null)

  async function change(patch: Change) {
    const before = state
    const { delivery = state.delivery, ...switches } = patch.prefs ?? {}
    setState({ ...state, emailMuted: patch.emailMuted ?? state.emailMuted, delivery, prefs: { ...state.prefs, ...switches } })
    setError(null)
    if (!(await onSave(patch))) { setState(before); setError('Could not save that. Try again.') }
  }

  const all = !state.emailMuted
  const weekly = state.delivery === 'weekly'
  const kinds = EMAIL_TYPES.filter(t => (!EMAIL_TYPE_INFO[t].managersOnly || state.isManager) && (!EMAIL_TYPE_INFO[t].teamOnly || state.isManager || state.role !== 'VIEWER'))
  const groups = weekly
    ? [{ title: 'In your Monday email', kinds: kinds.filter(t => SUMMARY_TYPES.includes(t)) }, { title: 'Still sent right away', kinds: kinds.filter(t => !SUMMARY_TYPES.includes(t)) }]
    : [{ title: '', kinds }]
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
        <div className="mt-3 border-t border-[var(--border)] pt-3">
          <div role="radiogroup" aria-label={`How often to email about ${state.name}`} className="grid grid-cols-2 gap-1 rounded-lg border border-theme p-1">
            {DELIVERY.map(option => (
              <Hint key={option.value} label={option.hint} className="!flex w-full">
                <button type="button" role="radio" aria-checked={state.delivery === option.value} onClick={() => { if (state.delivery !== option.value) change({ prefs: { delivery: option.value } }) }}
                  className={`w-full rounded-md px-2 py-1.5 text-sm font-medium transition-colors ${state.delivery === option.value ? 'bg-[var(--init-acc,#16a34a)] text-[var(--init-on-acc,#fff)]' : 'text-theme-muted hover:bg-[var(--muted)]'}`}>{option.label}</button>
              </Hint>
            ))}
          </div>
          {weekly && <p className="mt-2 text-xs text-theme-muted">One email on Monday morning. A quiet week sends nothing.</p>}
          {groups.map(group => (
            <div key={group.title || 'all'} className="mt-3">
              {group.title && <p className="mb-1.5 text-xs font-semibold text-theme-muted">{group.title}</p>}
              <ul className="space-y-2">
                {group.kinds.map((t: EmailType) => (
                  <li key={t} className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-medium">{EMAIL_TYPE_INFO[t].label}</p>
                      <p className="text-xs text-theme-muted">{weekly && t === 'changes' ? 'When the public plan changes.' : EMAIL_TYPE_INFO[t].blurb}</p>
                    </div>
                    <Switch on={state.prefs[t]} label={`${EMAIL_TYPE_INFO[t].label} for ${state.name}`} onChange={next => change({ prefs: { [t]: next } })} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
      {error && <p role="alert" className="mt-2 text-xs text-red-600">{error}</p>}
    </div>
  )
}

async function save(projectId: string, change: Change) {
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
