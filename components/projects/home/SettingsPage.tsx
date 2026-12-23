'use client'

import { InitiativeEmailPanel } from '@/components/projects/people/EmailChoices'
import type { Go } from '@/lib/projects/home'
import { GoLink } from './HomeCards'

const button = 'no-min-size inline-flex min-h-10 items-center rounded-lg border border-[var(--init-line)] bg-[var(--init-bg)] px-4 text-sm font-semibold !text-[var(--init-ink)] hover:border-[var(--init-mut)]'
const block = 'grid gap-3 border-t border-[var(--init-line)] py-6 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-8'

/** Everyone sets their own emails here; the owner also finds the details form, roles and delete. */
export function SettingsPage({ projectId, isCreator, onEdit, onDelete, onGo }: { projectId: string; isCreator: boolean; onEdit: () => void; onDelete: () => void; onGo: (go: Go) => void }) {
  return <div className="mx-auto !max-w-4xl">
    <h2 className="mb-4">Settings</h2>
    <section className={block}>
      <div><h3>Your emails</h3><p className="mt-1 text-[13px] leading-5 text-[var(--init-mut)]">What this initiative may email you about. Only you see this.</p></div>
      <div className="[&>*:first-child]:!mt-0"><InitiativeEmailPanel projectId={projectId} /></div>
    </section>
    {isCreator && <>
      <section className={block}>
        <div><h3>Details</h3><p className="mt-1 text-[13px] leading-5 text-[var(--init-mut)]">Name, story, links and whether visitors can read the page.</p></div>
        <div><button type="button" onClick={onEdit} className={button}>Edit details</button></div>
      </section>
      <section className={block}>
        <div><h3>People and roles</h3><p className="mt-1 text-[13px] leading-5 text-[var(--init-mut)]">Invite people, answer requests and choose who can edit.</p></div>
        <div><GoLink go={{ page: 'members' }} onGo={onGo} className={button}>Open People</GoLink></div>
      </section>
      <section className={block}>
        <div><h3>Delete</h3><p className="mt-1 text-[13px] leading-5 text-[var(--init-mut)]">Removes the initiative and everything in it for good. You’ll be asked to confirm.</p></div>
        <div><button type="button" onClick={onDelete} className={`${button} !text-red-600`}>Delete this initiative</button></div>
      </section>
    </>}
  </div>
}
