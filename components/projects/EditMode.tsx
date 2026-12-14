'use client'

import { createContext, useContext } from 'react'
import { Eye, Pencil } from 'lucide-react'
import { Hint } from '@/components/ui/Hint'

/** When off, owners see the page as a reader would: no pencils, no add buttons. Defaults to on. */
export const EditModeContext = createContext(true)
export const useEditMode = () => useContext(EditModeContext)

export function EditModeSwitch({ on, onChange, slug }: { on: boolean; onChange: (next: boolean) => void; slug: string }) {
  return (
    <>
      <Hint label={on ? 'Edit mode is on: pencils and add buttons show. Click to hide them.' : 'Edit mode is off: the page reads like a visitor sees it. Click to edit again.'}>
        <button type="button" role="switch" aria-checked={on} aria-label="Edit mode" onClick={() => onChange(!on)}
          className="inline-flex h-7 items-center gap-2 rounded-full border border-[var(--init-line)] bg-[var(--init-bg)] px-2.5 text-[11px] font-bold sm:h-9 sm:px-3 sm:text-sm">
          <Pencil className="h-4 w-4" aria-hidden="true" />
          <span>Edit mode</span>
          <span aria-hidden="true" className={`relative h-4 w-7 rounded-full transition-colors ${on ? 'bg-[var(--init-acc)]' : 'bg-black/25'}`}>
            <span className={`absolute top-0.5 h-3 w-3 rounded-full bg-white transition-all ${on ? 'left-3.5' : 'left-0.5'}`} />
          </span>
          <span className="sr-only">{on ? 'On' : 'Off'}</span>
        </button>
      </Hint>
      <Hint label="See the page exactly as a signed-out visitor sees it">
        <a href={`/community/projects/${encodeURIComponent(slug)}?preview=public`} aria-label="Preview as public"
          className="inline-flex h-7 items-center gap-1.5 rounded-md border border-input bg-background px-2.5 text-[11px] font-bold hover:bg-accent sm:h-9 sm:px-3 sm:text-sm">
          <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />PREVIEW AS PUBLIC
        </a>
      </Hint>
    </>
  )
}
