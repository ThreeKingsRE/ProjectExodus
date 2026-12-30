'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { NotebookPen, X } from 'lucide-react'
import { PromptForm } from './PromptForm'
import { INTENTION_PROMPTS, REFLECTION_PROMPTS, type JournalEntryView } from '@/lib/journal/shared'

/**
 * "Write it in my journal": a small button on every chapter. Before reading, set an intention;
 * after, reflect. Both go to the learner's private journal, tagged with this chapter, so the
 * journal shows how much they have learned and grown.
 */
export function ReflectPanel({ refKey, skill }: { refKey: string; skill: { slug: string; name: string } | null }) {
  const { status } = useSession()
  const [open, setOpen] = useState(false)
  const [mine, setMine] = useState<JournalEntryView[] | null>(null)

  useEffect(() => {
    if (!open || status !== 'authenticated' || mine) return
    fetch(`/api/journal?ref=${encodeURIComponent(refKey)}`).then(r => r.json()).then(d => setMine(d.entries ?? [])).catch(() => setMine([]))
  }, [open, status, mine, refKey])

  const intention = mine?.find(e => e.kind === 'intention')
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog"
        className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-sm font-semibold text-[var(--foreground)] shadow-lg">
        <NotebookPen className="h-4 w-4" aria-hidden="true" /> Write it in my journal
      </button>
      {open && (
        <div role="dialog" aria-modal="true" aria-labelledby="reflect-title" className="fixed inset-0 z-[60] flex items-end justify-center bg-black/40 p-0 sm:items-center sm:p-4" onClick={() => setOpen(false)}>
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-[var(--card)] p-5 text-[var(--foreground)] shadow-xl sm:rounded-2xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between gap-2">
              <h2 id="reflect-title" className="text-lg font-bold">My journal for this chapter</h2>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close"><X className="h-5 w-5" /></button>
            </div>
            <p className="mt-1 text-xs text-theme-muted">Private to you. Nobody else can read it.</p>
            {status !== 'authenticated' ? (
              <p className="mt-4 text-sm"><Link href={`/auth/signin?callbackUrl=${encodeURIComponent(typeof window !== 'undefined' ? window.location.pathname + window.location.search : '/learn')}`} className="font-semibold underline underline-offset-4">Sign in</Link> to keep a private journal as you learn.</p>
            ) : (
              <div className="mt-4 space-y-5">
                {intention?.answers ? (
                  <div className="rounded-lg bg-[var(--muted)] p-3 text-sm"><p className="font-semibold">You set out to:</p><p className="whitespace-pre-wrap">{Object.values(intention.answers)[0]}</p></div>
                ) : (
                  <div><h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-theme-muted">Before you start</h3>
                    <PromptForm kind="intention" prompts={INTENTION_PROMPTS} refKey={refKey} compact submitLabel="Set my intention" onSaved={e => setMine(x => [e, ...(x ?? [])])} /></div>
                )}
                <div><h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-theme-muted">When you finish</h3>
                  <PromptForm kind="reflection" prompts={REFLECTION_PROMPTS} refKey={refKey} compact onSaved={e => setMine(x => [e, ...(x ?? [])])} /></div>
                <p className="text-sm"><Link href="/my/journal" className="font-semibold underline underline-offset-4">Open my journal</Link>{mine && mine.length > 0 ? ` · ${mine.length} ${mine.length === 1 ? 'entry' : 'entries'} for this chapter` : ''}</p>
              </div>
            )}
            {skill && (
              <p className="mt-5 border-t border-[var(--border)] pt-3 text-sm">
                Thinking tool for this chapter: <Link href={`/learn/modules/${skill.slug}?topic=life-skills`} className="font-semibold underline underline-offset-4">{skill.name}</Link>
              </p>
            )}
          </div>
        </div>
      )}
    </>
  )
}
