'use client'

/**
 * A course module's workspace: the Digital Scroll's notebook, discussion and
 * practice, in the course page's own design.
 *
 *   Notebook    one note for the module, kept on this device; the eye shares it
 *               with learners in the same module and age group
 *   Discussion  posts and shared notes from learners in this module
 *   Practice    Match, Cards, Scramble and Fill In on the module's key terms,
 *               then the module quiz (the one that counts toward the certificate)
 */

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { Award, ChevronRight, MessageSquare, NotebookPen, Puzzle } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import { storageScopeFor } from '@/lib/learning/scrollStorage'
import { useScrollNotes, type AgeBand } from '@/components/learning/DigitalScroll/useScrollNotes'
import { AgeBandPrompt, NoteVisibilityToggle, PeersPanel } from '@/components/learning/DigitalScroll/ScrollSharing'
import { ScrollGameSelector } from '@/components/learning/DigitalScroll/ScrollGames'
import { EXODOLOGY_LEVEL, exodologyTopicId, moduleNoteKey } from '@/lib/exodology/workspaceIds'

type Tab = 'notebook' | 'discussion' | 'practice'

interface Term { id: string; term: string; definition: string }

export default function ModuleWorkspace({
  pathId,
  moduleId,
  moduleTitle,
  quizHref,
  initialTab,
}: {
  pathId: string
  moduleId: string
  moduleTitle: string
  /** The module quiz, when the module has one */
  quizHref?: string
  /** The tab to open on, when a link asked for one */
  initialTab?: Tab
}) {
  const { data: session, status } = useSession()
  const isSignedIn = Boolean(session?.user?.id)
  const scope = status === 'loading' ? null : storageScopeFor(session?.user?.id)
  const topicId = exodologyTopicId(pathId)
  const noteKey = moduleNoteKey(moduleId)

  const [tab, setTab] = useState<Tab>(initialTab ?? 'notebook')
  const [notice, setNotice] = useState<string | null>(null)
  const [ageBandPrompt, setAgeBandPrompt] = useState<{ retry?: () => void } | null>(null)
  const [ageBandError, setAgeBandError] = useState<string | null>(null)
  const [peersRefresh, setPeersRefresh] = useState(0)

  const notes = useScrollNotes({ topicId, scope, isSignedIn, level: EXODOLOGY_LEVEL })
  const visibility = notes.visibilityOf(noteKey)

  const toggleShare = () => {
    const next = visibility === 'PEERS' ? 'PRIVATE' : 'PEERS'
    const result = notes.setVisibility(noteKey, next, moduleId)
    if (result === 'NEED_SIGN_IN') setNotice('Sign in to share your notes with other learners.')
    else if (result === 'NEED_AGE_BAND') setAgeBandPrompt({ retry: () => notes.setVisibility(noteKey, 'PEERS', moduleId) })
    else setNotice(null)
  }

  const chooseAgeBand = async (band: AgeBand) => {
    const result = await notes.updateSettings({ ageBand: band })
    if (!result.ok) { setAgeBandError(result.error); return }
    setAgeBandError(null)
    ageBandPrompt?.retry?.()
    setAgeBandPrompt(null)
    setPeersRefresh((n) => n + 1)
  }

  const tabs: { key: Tab; label: string; Icon: typeof NotebookPen }[] = [
    { key: 'notebook', label: 'Notebook', Icon: NotebookPen },
    { key: 'discussion', label: 'Discussion', Icon: MessageSquare },
    { key: 'practice', label: 'Practice', Icon: Puzzle },
  ]

  return (
    <div className="mt-4 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card)]">
      <div className="flex gap-1 border-b border-[var(--border)] bg-[var(--muted)]/40 p-1" role="tablist" aria-label={`${moduleTitle} workspace`}>
        {tabs.map(({ key, label, Icon }) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={tab === key}
            onClick={() => setTab(key)}
            className={cn(
              'flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-xs font-semibold transition-colors sm:text-sm',
              tab === key ? 'bg-[var(--card)] text-[var(--foreground)] shadow-sm' : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
            )}
          >
            <Icon className="h-4 w-4" /> {label}
          </button>
        ))}
      </div>

      <div className="p-4" role="tabpanel">
        {tab === 'notebook' && (
          <div>
            <div className="mb-2 flex items-center justify-between gap-2">
              <label htmlFor={`notebook-${moduleId}`} className="text-sm font-semibold text-[var(--foreground)]">
                Your notes for this module
              </label>
              <span className="flex items-center gap-1.5 text-[11px] text-[var(--muted-foreground)]">
                {visibility === 'PEERS' ? 'Shared with this module' : 'Private'}
                <NoteVisibilityToggle visibility={visibility} onToggle={toggleShare} />
              </span>
            </div>
            <textarea
              id={`notebook-${moduleId}`}
              value={notes.notes[noteKey] ?? ''}
              onChange={(e) => notes.saveNote(noteKey, e.target.value, moduleId)}
              rows={7}
              placeholder="What stood out, what you'd ask, how it connects to your own life…"
              className="w-full resize-y rounded-lg border border-[var(--border)] bg-transparent p-3 text-sm leading-relaxed text-[var(--foreground)] focus:outline-none focus:ring-1 focus:ring-[var(--primary)]"
            />
            <p className="mt-1 text-[11px] text-[var(--muted-foreground)]">
              Saved on this device as you type. Tap the eye to share it with learners in this module and your age group.
            </p>
            {notice && <p className="mt-1 text-xs text-[var(--muted-foreground)]">{notice}</p>}
            {notes.syncError && <p className="mt-1 text-xs text-red-600">{notes.syncError}</p>}
          </div>
        )}

        {tab === 'discussion' && (
          <div className="max-h-[32rem] overflow-hidden rounded-lg border border-[var(--border)]">
            <PeersPanel
              topicId={topicId}
              moduleKey={moduleId}
              level={EXODOLOGY_LEVEL}
              chapterTitle={moduleTitle}
              onNeedAgeBand={() => setAgeBandPrompt({})}
              refreshKey={peersRefresh}
              oneLevel
              showForumLink={false}
            />
          </div>
        )}

        {tab === 'practice' && <Practice pathId={pathId} moduleId={moduleId} quizHref={quizHref} isSignedIn={isSignedIn} />}
      </div>

      {ageBandPrompt && (
        <AgeBandPrompt onChoose={chooseAgeBand} onClose={() => { setAgeBandPrompt(null); setAgeBandError(null) }} error={ageBandError} />
      )}
    </div>
  )
}

type PracticeState = { status: 'loading' } | { status: 'ready'; terms: Term[] } | { status: 'error' } | { status: 'signed-out' }

function Practice({ pathId, moduleId, quizHref, isSignedIn }: { pathId: string; moduleId: string; quizHref?: string; isSignedIn: boolean }) {
  const [state, setState] = useState<PracticeState>({ status: 'loading' })
  const [best, setBest] = useState<number | null>(null)

  useEffect(() => {
    if (!isSignedIn) { setState({ status: 'signed-out' }); return }
    let cancelled = false
    setState({ status: 'loading' })
    fetch(`/api/exodology/practice?${new URLSearchParams({ path: pathId, module: moduleId })}`)
      .then((res) => res.json())
      .then((json) => { if (!cancelled) setState(json?.success ? { status: 'ready', terms: json.data } : { status: 'error' }) })
      .catch(() => { if (!cancelled) setState({ status: 'error' }) })
    return () => { cancelled = true }
  }, [pathId, moduleId, isSignedIn])

  if (state.status === 'signed-out') {
    return (
      <p className="py-6 text-center text-sm text-[var(--muted-foreground)]">
        <Link href="/auth/signin" className="font-medium text-[var(--primary)] underline">Sign in</Link> to practice this module&apos;s key terms.
      </p>
    )
  }
  if (state.status === 'loading') return <p className="py-6 text-center text-sm text-[var(--muted-foreground)]">Loading…</p>
  if (state.status === 'error') return <p className="py-6 text-center text-sm text-[var(--muted-foreground)]">Couldn&apos;t load practice. Try again later.</p>

  return (
    <div>
      {state.terms.length >= 4 ? (
        <>
          <p className="mb-2 text-sm text-[var(--muted-foreground)]">
            Warm up on this module&apos;s {state.terms.length} key terms. Pick an activity.
          </p>
          <div className="h-[26rem] overflow-y-auto rounded-lg border border-[var(--border)] bg-[var(--background)]/40">
            <ScrollGameSelector
              items={state.terms}
              level={'UNDERGRADUATE'}
              onComplete={(score, game) => { if (game !== 'flashcards') setBest((b) => Math.max(b ?? 0, score)) }}
            />
          </div>
          {best !== null && (
            <p className="mt-2 text-xs text-[var(--muted-foreground)]">
              Best practice score: {best}%. {best >= 50 ? 'You\u2019re ready for the quiz.' : 'Try another round before the quiz.'}
            </p>
          )}
        </>
      ) : (
        <p className="text-sm text-[var(--muted-foreground)]">This module doesn&apos;t have enough key terms for practice yet.</p>
      )}

      {quizHref && (
        <Link
          href={quizHref}
          className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-[var(--primary)]/30 bg-[var(--primary)]/10 p-3 transition-colors hover:border-[var(--primary)]/60"
        >
          <span className="flex items-center gap-2 text-sm font-semibold text-[var(--foreground)]">
            <Award className="h-4 w-4 text-[var(--primary)]" /> Take the module quiz
          </span>
          <span className="flex items-center gap-1 text-xs text-[var(--muted-foreground)]">
            Counts toward your certificate <ChevronRight className="h-4 w-4 text-[var(--primary)]" />
          </span>
        </Link>
      )}
    </div>
  )
}
