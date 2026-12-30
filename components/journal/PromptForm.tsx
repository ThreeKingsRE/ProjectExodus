'use client'

import { useState } from 'react'
import type { JournalAnswers, JournalEntryView, JournalKind } from '@/lib/journal/shared'

/** A small form: one text box per prompt, saved as one private journal entry. */
export function PromptForm({ kind, prompts, refKey, submitLabel = 'Save to my journal', initial, onSaved, compact }: {
  kind: JournalKind
  prompts: string[]
  refKey?: string | null
  submitLabel?: string
  initial?: JournalAnswers | null
  onSaved?: (e: JournalEntryView) => void
  compact?: boolean
}) {
  const [values, setValues] = useState<string[]>(prompts.map(p => initial?.[p] ?? ''))
  const [state, setState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle')
  const [msg, setMsg] = useState('')

  async function save(e: React.FormEvent) {
    e.preventDefault()
    const answers: JournalAnswers = {}
    prompts.forEach((p, i) => { if (values[i].trim()) answers[p] = values[i] })
    if (!Object.keys(answers).length) { setState('error'); setMsg('Write an answer first.'); return }
    setState('saving')
    const r = await fetch('/api/journal', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ kind, answers, ref: refKey ?? null }) }).catch(() => null)
    const d = await r?.json().catch(() => null)
    if (!r?.ok || !d?.entry) { setState('error'); setMsg(d?.error || 'That didn\u2019t save. Try again.'); return }
    setState('saved'); setMsg('Saved to your journal.')
    if (kind !== 'plan') setValues(prompts.map(() => ''))
    onSaved?.(d.entry)
  }

  return (
    <form onSubmit={save} className="space-y-3">
      {prompts.map((p, i) => (
        <label key={p} className="block">
          <span className="block text-sm font-semibold text-[var(--foreground)]">{p}</span>
          <textarea value={values[i]} onChange={e => { const v = [...values]; v[i] = e.target.value; setValues(v); setState('idle') }}
            rows={compact ? 2 : 3} maxLength={4000}
            className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] p-2 text-sm text-[var(--foreground)]" />
        </label>
      ))}
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={state === 'saving'} className="rounded-lg bg-[var(--foreground)] px-4 py-2 text-sm font-semibold text-[var(--background)] disabled:opacity-60">
          {state === 'saving' ? 'Saving…' : submitLabel}
        </button>
        {msg && <span role="status" className={`text-sm ${state === 'error' ? 'text-red-600' : 'text-theme-muted'}`}>{msg}</span>}
      </div>
    </form>
  )
}
