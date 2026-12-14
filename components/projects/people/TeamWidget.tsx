'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { Mail, Maximize2, Settings, Users, X } from 'lucide-react'
import { Hint } from '@/components/ui/Hint'
import { PeoplePanel } from '@/components/projects/people/PeoplePanel'
import { ROLE_INFO, roleLabel, sortByRole } from '@/lib/projects/roles'
import type { MemberRole } from '@/lib/projects/files'

interface Member { id: string; userId: string; role: string; user?: { name: string | null; image?: string | null } }
interface Viewer { userId: string | null; isCreator: boolean; role: MemberRole | null }

const initials = (name: string) => name.split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0]?.toUpperCase()).join('') || '?'

function Person({ member, creatorId }: { member: Member; creatorId: string }) {
  const name = member.user?.name || 'Anonymous'
  return (
    <li className="flex items-center gap-3 py-2">
      {member.user?.image
        // eslint-disable-next-line @next/next/no-img-element
        ? <img src={member.user.image} alt="" className="size-9 shrink-0 rounded-full object-cover" />
        : <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-full bg-theme-primary/15 text-xs font-bold">{initials(name)}</span>}
      <span className="min-w-0 flex-1 truncate text-sm font-semibold">{name}{member.userId === creatorId && <span className="ml-1 text-xs font-normal text-theme-muted">(creator)</span>}</span>
      <Hint label={ROLE_INFO[member.role as MemberRole]?.summary ?? ''}><span className="shrink-0 rounded-full border border-theme px-2.5 py-0.5 text-xs font-semibold">{roleLabel(member.role)}</span></Hint>
    </li>
  )
}

/** Each member's own switch for the emails about meetings, polls and help wanted. */
function EmailSwitch({ projectId }: { projectId: string }) {
  const [muted, setMuted] = useState<boolean | null>(null)
  const [error, setError] = useState<string | null>(null)
  useEffect(() => {
    fetch(`/api/projects/${projectId}/email-preference`).then(r => r.json()).then(d => setMuted(d.success ? d.data.emailMuted : null)).catch(() => setMuted(null))
  }, [projectId])
  if (muted === null) return null
  async function flip() {
    const next = !muted
    setMuted(next); setError(null)
    const res = await fetch(`/api/projects/${projectId}/email-preference`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ emailMuted: next }) })
    if (!res.ok) { setMuted(!next); setError('Could not save that. Try again.') }
  }
  return (
    <div className="mt-4 flex items-start justify-between gap-3 rounded-xl border border-theme p-3">
      <div className="min-w-0">
        <p className="flex items-center gap-2 text-sm font-semibold"><Mail className="size-4" aria-hidden="true" /> Email me about this initiative</p>
        <p className="mt-0.5 text-xs text-theme-muted">New public meetings, polls and help wanted. Managers also hear when someone offers to help.</p>
        {error && <p role="alert" className="mt-1 text-xs text-red-600">{error}</p>}
      </div>
      <button type="button" role="switch" aria-checked={!muted} aria-label="Email me about this initiative" onClick={flip} className={`relative mt-0.5 h-6 w-11 shrink-0 rounded-full transition-colors ${muted ? 'bg-neutral-400' : 'bg-green-600'}`}>
        <span aria-hidden="true" className={`absolute top-0.5 size-5 rounded-full bg-white transition-all ${muted ? 'left-0.5' : 'left-[22px]'}`} />
      </button>
    </div>
  )
}

/**
 * The team at a glance: everyone and their role in a plain list. "Enlarge" opens a bigger
 * view with what each role can do and, for owners and managers, role editing.
 */
export function TeamWidget({ projectId, members, creatorId, viewer, canEdit, onOpenSettings }: {
  projectId: string
  members: Member[]
  creatorId: string
  viewer: Viewer
  canEdit: boolean
  onOpenSettings?: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const people = sortByRole(members)
  const preview = people.slice(0, 6)
  return (
    <section aria-label="Team" className="rounded-2xl border-2 border-theme-primary bg-theme-surface p-4">
      <div className="flex items-center justify-between gap-2">
        <h2 style={{ fontSize: '0.875rem', lineHeight: '1.25rem' }} className="flex items-center gap-2 text-sm font-black tracking-wide"><Users className="size-4" aria-hidden="true" /> TEAM · {people.length}</h2>
        <Hint label="Open a bigger view with roles and settings"><button type="button" aria-haspopup="dialog" aria-label="Enlarge the team view" onClick={() => dialog.current?.showModal()} className="inline-flex size-8 items-center justify-center rounded-full hover:bg-theme-primary/10"><Maximize2 className="size-4" aria-hidden="true" /></button></Hint>
      </div>
      <ul className="mt-1 divide-y divide-[var(--border)]">{preview.map(m => <Person key={m.id} member={m} creatorId={creatorId} />)}</ul>
      {people.length > preview.length && <button type="button" onClick={() => dialog.current?.showModal()} className="mt-2 text-xs font-semibold underline">Show all {people.length} people</button>}
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}
        className="m-auto max-h-[92dvh] w-[96vw] max-w-3xl overflow-y-auto rounded-2xl border border-theme bg-[var(--background)] p-4 text-[var(--foreground)] shadow-2xl backdrop:bg-black/70 sm:p-6"
      >
        <div className="flex items-center justify-between gap-3">
          <h2 id={titleId} className="flex items-center gap-2 text-lg font-bold"><Users className="size-5" aria-hidden="true" /> Team ({people.length})</h2>
          <button type="button" aria-label="Close team view" onClick={() => dialog.current?.close()} className="inline-flex size-10 items-center justify-center rounded-full hover:bg-theme-primary/10"><X className="size-5" aria-hidden="true" /></button>
        </div>
        {canEdit ? (
          <div className="mt-3"><PeoplePanel projectId={projectId} viewer={viewer} /></div>
        ) : (
          <>
            <dl className="mt-3 grid gap-x-6 gap-y-1 text-xs text-theme-muted sm:grid-cols-2">
              {(['OWNER', 'ADMIN', 'CONTRIBUTOR', 'VIEWER'] as MemberRole[]).map(r => <div key={r}><dt className="inline font-semibold text-theme-primary-text">{ROLE_INFO[r].label}: </dt><dd className="inline">{ROLE_INFO[r].summary}</dd></div>)}
            </dl>
            <ul className="mt-3 divide-y divide-[var(--border)]">{people.map(m => <Person key={m.id} member={m} creatorId={creatorId} />)}</ul>
          </>
        )}
        {viewer.userId && <EmailSwitch projectId={projectId} />}
        {onOpenSettings && (
          <button type="button" onClick={() => { dialog.current?.close(); onOpenSettings() }} className="mt-4 inline-flex items-center gap-2 rounded-full border border-theme px-4 py-2 text-sm font-semibold"><Settings className="size-4" aria-hidden="true" /> Notification and project settings</button>
        )}
      </dialog>
    </section>
  )
}
