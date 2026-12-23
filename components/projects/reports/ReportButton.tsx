'use client'

import { useState } from 'react'
import { Flag } from 'lucide-react'
import { Hint } from '@/components/ui/Hint'
import { REPORT_DETAILS_MAX, REPORT_REASONS, type ReportTarget } from '@/lib/projects/reports'

/** A quiet "Report" link that opens a short form. Reports go to the site's moderators, not to the initiative team. */
export function ReportButton({ target, contentId, what }: { target: ReportTarget; contentId: string; what: string }) {
  const [open, setOpen] = useState(false)
  const [reason, setReason] = useState('')
  const [details, setDetails] = useState('')
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState<'sent' | 'again' | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function send(event: React.FormEvent) {
    event.preventDefault()
    setBusy(true); setError(null)
    const res = await fetch('/api/reports', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ target, contentId, reason, details }) })
    const data = await res.json().catch(() => ({}))
    if (res.ok && data.success) setDone(data.data?.alreadyReported ? 'again' : 'sent')
    else setError(res.status === 401 ? 'Sign in to send a report.' : data.error || 'Could not send your report.')
    setBusy(false)
  }

  if (done) return <span role="status" className="text-xs text-[var(--init-mut)]">{done === 'again' ? 'You already reported this. We’ll tell you what a moderator decides.' : 'Thanks. A moderator will look, and we’ll tell you what they decide.'}</span>
  return (
    <span className="inline-block">
      <Hint align="start" label="Report threats, illegal content, harassment, scams, copyright or spam. Not for disagreement.">
        <button type="button" aria-expanded={open} aria-label={`Report ${what}`} onClick={() => setOpen(o => !o)} className="inline-flex items-center gap-1 text-xs text-[var(--init-mut)] hover:text-[var(--init-ink)]">
          <Flag size={12} aria-hidden="true" />Report
        </button>
      </Hint>
      {open && (
        <form onSubmit={send} aria-label={`Report ${what}`} className="mt-2 w-full max-w-sm space-y-2 rounded-xl border border-[var(--init-line)] bg-[var(--init-bg)] p-3 text-sm">
          <p className="text-xs text-[var(--init-mut)]">Criticism and disagreement are welcome here and are not reasons to report. Reports are for conduct that breaks the Terms.</p>
          <label className="block text-xs font-semibold">Reason
            <select value={reason} onChange={e => setReason(e.target.value)} required className="mt-1 w-full rounded-lg border border-[var(--init-line)] bg-transparent px-2 py-1.5 text-sm font-normal">
              <option value="">Choose one…</option>
              {REPORT_REASONS.map(r => <option key={r.key} value={r.key}>{r.label}</option>)}
            </select>
          </label>
          <label className="block text-xs font-semibold">Details (optional)
            <textarea value={details} onChange={e => setDetails(e.target.value)} maxLength={REPORT_DETAILS_MAX} rows={2} className="mt-1 w-full rounded-lg border border-[var(--init-line)] bg-transparent px-2 py-1.5 text-sm font-normal" />
          </label>
          {error && <p role="alert" className="text-xs text-red-600">{error}</p>}
          <div className="flex gap-2">
            <button type="submit" disabled={busy || !reason} className="rounded-full bg-[var(--init-acc)] px-3 py-1 text-xs font-semibold text-[var(--init-on-acc)] disabled:opacity-50">Send report</button>
            <button type="button" onClick={() => setOpen(false)} className="text-xs underline underline-offset-4">Cancel</button>
          </div>
        </form>
      )}
    </span>
  )
}
