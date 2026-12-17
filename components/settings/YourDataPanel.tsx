'use client'

import { useEffect, useState } from 'react'
import { Download, Trash2, Undo2 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

type Status = { deletionStatus: string | null; deletionScheduledFor: string | null }

/** Self-service data rights: download a copy of your data, or ask for the account to be deleted. */
export function YourDataPanel() {
  const [status, setStatus] = useState<Status | null>(null)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [confirmText, setConfirmText] = useState('')

  async function load() {
    try {
      const res = await fetch('/api/privacy/status')
      const json = await res.json()
      if (json?.success) setStatus(json.data)
    } catch {
      /* leave blank */
    }
  }
  useEffect(() => { void load() }, [])

  async function download() {
    setBusy(true)
    setMessage('')
    try {
      const res = await fetch('/api/privacy/export')
      if (!res.ok) throw new Error('failed')
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'project-exodus-my-data.json'
      a.click()
      URL.revokeObjectURL(url)
      setMessage('Your data file was downloaded.')
    } catch {
      setMessage('Could not prepare your data right now. Try again in a minute.')
    } finally {
      setBusy(false)
    }
  }

  async function post(path: string, body?: object) {
    setBusy(true)
    setMessage('')
    try {
      const res = await fetch(path, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body ?? {}),
      })
      const json = await res.json()
      setMessage(json?.success ? json.message : json?.error || 'Something went wrong.')
      setConfirmText('')
      await load()
    } catch {
      setMessage('Something went wrong. Try again.')
    } finally {
      setBusy(false)
    }
  }

  const pending = status?.deletionStatus === 'REQUESTED'

  return (
    <Card className="border-4 border-theme-primary mt-6">
      <CardHeader>
        <CardTitle className="text-2xl font-black flex items-center gap-2">
          <Download className="w-6 h-6" />
          YOUR DATA
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="font-black mb-1">Download a copy</h3>
          <p className="text-sm font-medium text-theme-muted mb-3">
            Get a file with the personal information you gave us (profile, settings and more).
          </p>
          <Button type="button" onClick={download} disabled={busy} title="Download your data as a JSON file">
            <Download className="w-4 h-4 mr-2" /> DOWNLOAD MY DATA
          </Button>
        </div>

        <div className="border-t border-[var(--border)] pt-6">
          <h3 className="font-black mb-1">Delete my account</h3>
          {pending ? (
            <>
              <p className="text-sm font-medium text-theme-muted mb-3">
                Deletion is scheduled for{' '}
                {status?.deletionScheduledFor ? new Date(status.deletionScheduledFor).toLocaleDateString() : 'soon'}.
                Until then you can change your mind.
              </p>
              <Button type="button" onClick={() => post('/api/privacy/delete-cancel')} disabled={busy} title="Keep your account">
                <Undo2 className="w-4 h-4 mr-2" /> CANCEL DELETION
              </Button>
            </>
          ) : (
            <>
              <p className="text-sm font-medium text-theme-muted mb-3">
                Your account is removed after a 30-day grace period. Type DELETE to confirm.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  value={confirmText}
                  onChange={(e) => setConfirmText(e.target.value)}
                  placeholder="DELETE"
                  aria-label="Type DELETE to confirm"
                  className="px-3 py-2 rounded-lg border-2 border-[var(--border)] bg-[var(--background)] font-bold"
                />
                <Button
                  type="button"
                  variant="outline"
                  disabled={busy || confirmText !== 'DELETE'}
                  onClick={() => post('/api/privacy/delete', { confirm: 'DELETE' })}
                  title="Request deletion of your account"
                >
                  <Trash2 className="w-4 h-4 mr-2" /> DELETE MY ACCOUNT
                </Button>
              </div>
            </>
          )}
        </div>

        {message && <p role="status" className="text-sm font-bold text-theme-primary">{message}</p>}
      </CardContent>
    </Card>
  )
}
