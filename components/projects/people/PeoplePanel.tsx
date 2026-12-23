'use client'

import Link from 'next/link'
import { useCallback, useEffect, useState } from 'react'
import { HandCoins, Loader2, Trash2, Users } from 'lucide-react'
import { Hint } from '@/components/ui/Hint'
import { ROLE_INFO, assignableRoles, canChangePerson, roleLabel, sortByRole } from '@/lib/projects/roles'
import type { MemberRole } from '@/lib/projects/files'

interface Person { id: string; userId: string; role: string; user?: { name: string | null } }

/** Owners and managers: who is on the initiative, what each person can do, and quick role changes. */
export function PeoplePanel({ projectId, creatorId, viewer }: { projectId: string; creatorId?: string; viewer: { userId: string | null; isCreator: boolean; role: MemberRole | null } }) {
  const [people, setPeople] = useState<Person[] | null>(null)
  const [busy, setBusy] = useState<string | null>(null)
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null)

  const load = useCallback(async () => {
    const res = await fetch(`/api/projects/${projectId}/members`)
    const data = await res.json().catch(() => ({}))
    setPeople(data.success ? data.data.members : [])
  }, [projectId])
  useEffect(() => { load() }, [load])

  async function changeRole(person: Person, role: string) {
    setBusy(person.id); setMessage(null)
    const res = await fetch(`/api/projects/${projectId}/members`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ memberId: person.id, role }) })
    const data = await res.json().catch(() => ({}))
    setMessage(res.ok && data.success ? { ok: true, text: `${person.user?.name || 'This person'} is now ${roleLabel(role)}.` } : { ok: false, text: data.error || 'Could not change the role.' })
    await load(); setBusy(null)
  }

  async function remove(person: Person) {
    const name = person.user?.name || 'this person'
    if (!window.confirm(`Remove ${name} from this initiative? They lose access to everything that is not public.`)) return
    setBusy(person.id); setMessage(null)
    const res = await fetch(`/api/projects/${projectId}/members?id=${encodeURIComponent(person.id)}`, { method: 'DELETE' })
    const data = await res.json().catch(() => ({}))
    setMessage(res.ok && data.success !== false ? { ok: true, text: `${name} was removed.` } : { ok: false, text: data.error || 'Could not remove this person.' })
    await load(); setBusy(null)
  }

  async function confirmDonor(person: Person) {
    const name = person.user?.name || 'this person'
    if (!window.confirm(`Confirm that ${name} donated? They become a Stakeholder. Money moves on your own page, so only confirm what you have seen arrive.`)) return
    setBusy(person.id); setMessage(null)
    const res = await fetch(`/api/projects/${projectId}/donors`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ userId: person.userId }) })
    const data = await res.json().catch(() => ({}))
    setMessage(res.ok && data.success ? { ok: true, text: `${name} is now a Stakeholder.` } : { ok: false, text: data.error || 'Could not confirm.' })
    setBusy(null)
  }

  const roles = assignableRoles(viewer)
  return (
    <section aria-label="People and roles" className="rounded-2xl border border-theme bg-theme-surface p-4 shadow-sm sm:p-6">
      <h2 className="flex items-center gap-2 text-lg font-bold sm:text-xl"><Users className="h-5 w-5" aria-hidden="true" /> People and roles</h2>
      <p className="mt-1 text-sm text-theme-muted">Pick a role for each person. Need an exception for one file? Open that file and choose who gets its edit link.</p>
      <dl className="mt-3 grid gap-x-6 gap-y-1 text-xs text-theme-muted sm:grid-cols-2">
        {(['OWNER', 'ADMIN', 'CONTRIBUTOR', 'VIEWER'] as MemberRole[]).map(r => <div key={r}><dt className="inline font-semibold text-theme-primary-text">{ROLE_INFO[r].label}: </dt><dd className="inline">{ROLE_INFO[r].summary}</dd></div>)}
      </dl>
      {message && <p role="status" className={`mt-3 rounded-lg px-3 py-2 text-sm ${message.ok ? 'bg-green-500/10' : 'bg-red-500/10'}`}>{message.text}</p>}
      {!people ? <div className="flex justify-center py-8"><Loader2 className="h-6 w-6 animate-spin" aria-label="Loading people" /></div> : (
        <ul className="mt-4 divide-y divide-theme">
          {sortByRole(people).map(person => {
            const editable = canChangePerson(viewer, person)
            return (
              <li key={person.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                <Link href={`/profile/${person.userId}`} title="Open their profile" className="no-min-size min-w-0 truncate text-sm font-semibold !text-[var(--init-ink,var(--foreground))] hover:underline">{person.user?.name || 'Anonymous'}</Link>
                {editable ? (
                  <span className="flex items-center gap-2">
                    <Hint label="Confirm this person donated. They become a Stakeholder (asks first)." side="bottom">
                      <button type="button" aria-label={`Confirm donor ${person.user?.name || 'this person'}`} disabled={busy === person.id} onClick={() => confirmDonor(person)} className="rounded-lg p-1.5 text-theme-muted hover:bg-black/5"><HandCoins className="h-4 w-4" aria-hidden="true" /></button>
                    </Hint>
                    <Hint label="Change what this person can do" side="bottom">
                      <select aria-label={`Role for ${person.user?.name || 'this person'}`} value={person.role} disabled={busy === person.id} onChange={e => changeRole(person, e.target.value)} className="rounded-lg border border-theme bg-theme-surface px-2 py-1 text-sm">
                        {[...new Set<string>([person.role, ...roles])].map(r => <option key={r} value={r} disabled={!roles.includes(r as MemberRole)}>{roleLabel(r)}</option>)}
                      </select>
                    </Hint>
                    <Hint label="Remove this person (asks you first)" side="bottom">
                      <button type="button" aria-label={`Remove ${person.user?.name || 'this person'}`} disabled={busy === person.id} onClick={() => remove(person)} className="rounded-lg p-1.5 text-theme-muted hover:bg-red-500/10 hover:text-red-600"><Trash2 className="h-4 w-4" aria-hidden="true" /></button>
                    </Hint>
                  </span>
                ) : <span className="rounded-full bg-theme-muted/10 px-2.5 py-0.5 text-xs font-semibold">{person.userId === creatorId ? 'Owner' : roleLabel(person.role)}</span>}
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
