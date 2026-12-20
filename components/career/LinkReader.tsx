'use client'

// Paste every link at once (socials, website, reviews). We sort them by platform,
// read the website for a name, description, logo and the socials it lists, and
// hand any suggestion back so the form can fill its empty fields.

import { useState } from 'react'
import { Loader2, Sparkles, X } from 'lucide-react'
import { linkName, platformLabel, type CareerLink } from '@/lib/career/links'

export interface LinkSuggestion { name: string | null; about: string | null; logo: string | null; area: string | null }

const input = 'w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm outline-none focus:border-[var(--primary)]'

export function LinkReader({ links, onChange, onSuggestion }: {
  links: CareerLink[]
  onChange: (links: CareerLink[]) => void
  onSuggestion?: (s: LinkSuggestion) => void
}) {
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const [note, setNote] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const read = async () => {
    if (!text.trim()) return
    setBusy(true); setError(null); setNote(null)
    try {
      const res = await fetch('/api/career/links/read', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ links: [...links.map((l) => l.url), ...text.split(/[\s,]+/).filter(Boolean)] }),
      })
      const j = await res.json()
      if (!j.success) throw new Error(j.error)
      const d = j.data as { links: CareerLink[]; added: number; skipped: number; unreadable: string[]; suggestion: LinkSuggestion | null }
      onChange(d.links)
      setText('')
      const parts: string[] = []
      if (d.suggestion) parts.push('We read your website and filled in what was empty below. Check it over.')
      if (d.added) parts.push(`Your website also listed ${d.added} more ${d.added === 1 ? 'page' : 'pages'}, so we added ${d.added === 1 ? 'it' : 'them'}.`)
      if (d.unreadable.length) parts.push(`We couldn’t open ${d.unreadable.map((u) => u.replace(/^https:\/\//, '')).join(', ')}, but the link is saved.`)
      if (d.skipped) parts.push(`${d.skipped} ${d.skipped === 1 ? 'item wasn’t' : 'items weren’t'} added (not a full link, a repeat, or over the limit).`)
      setNote(parts.join(' ') || 'Links added.')
      if (d.suggestion && onSuggestion) onSuggestion(d.suggestion)
    } catch (e) {
      setError(e instanceof Error && e.message ? e.message : 'Couldn’t read those links.')
    }
    setBusy(false)
  }

  return (
    <div className="space-y-2">
      {links.length > 0 && (
        <ul className="flex flex-wrap gap-1.5">
          {links.map((l) => (
            <li key={l.url} className="inline-flex min-h-8 max-w-full items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--background)] py-0.5 pl-2.5 pr-1 text-xs">
              <span className="font-semibold">{platformLabel(l.platform)}</span>
              <span className="truncate text-[var(--muted-foreground)]">{linkName(l)}</span>
              <button type="button" onClick={() => onChange(links.filter((x) => x.url !== l.url))} aria-label={`Remove ${platformLabel(l.platform)} link`} className="rounded-full p-1 hover:bg-[var(--muted)]"><X className="h-3 w-3" /></button>
            </li>
          ))}
        </ul>
      )}
      <textarea value={text} onChange={(e) => setText(e.target.value)} rows={3} aria-label="Paste your links"
        placeholder={'Paste your links, one per line:\ninstagram.com/yourname\nyourwebsite.com'} className={input} />
      <button type="button" onClick={read} disabled={busy || !text.trim()}
        className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[var(--primary)] px-4 text-sm font-bold text-[var(--primary-foreground)] disabled:opacity-50">
        {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Sparkles className="h-4 w-4" aria-hidden />}
        {busy ? 'Reading your links…' : 'Add links'}
      </button>
      <p className="text-[11px] text-[var(--muted-foreground)]">Instagram, Facebook, TikTok, LinkedIn, Google reviews, your website and more. We read your website to fill in your profile. Social pages are linked, not copied.</p>
      {note && <p className="rounded-lg bg-[var(--muted)] p-2 text-xs">{note}</p>}
      {error && <p role="alert" className="text-xs text-red-600">{error}</p>}
    </div>
  )
}

/** Copy a logo found on the member's website to our image host. */
export async function copyLogo(url: string): Promise<string | null> {
  const res = await fetch('/api/career/logo', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url }) })
  const j = await res.json().catch(() => ({}))
  return j?.success ? (j.data.url as string) : null
}
