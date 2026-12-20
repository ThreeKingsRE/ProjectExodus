'use client'

// One form for a worker profile and a business page. The fastest way in is to paste
// your links: we fill the empty fields from your website, and you check them.

import { useRef, useState } from 'react'
import { ImagePlus, Loader2, Trash2 } from 'lucide-react'
import type { CareerLink } from '@/lib/career/links'
import { loadImage } from '@/lib/career/photo'
import { copyLogo, LinkReader, type LinkSuggestion } from './LinkReader'
import { Logo } from './ProfileHeader'

export interface BusinessView {
  id: string; handle: string; name: string; logo: string | null; headline: string | null; about: string | null
  trades: string[]; serviceArea: string | null; links: CareerLink[]
}
export interface WorkerView {
  handle: string; headline: string | null; about: string | null; trades: string[]; serviceArea: string | null; links: CareerLink[]
}

type Mode = { kind: 'worker'; initial: WorkerView } | { kind: 'business'; initial?: BusinessView }

const input = 'w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm outline-none focus:border-[var(--primary)]'
const label = 'text-xs font-semibold'

/** Shrink a logo on the phone before upload: 512px max, PNG keeps transparency. */
async function uploadLogoFile(file: File): Promise<string> {
  const img = await loadImage(file)
  const scale = Math.min(1, 512 / Math.max(img.naturalWidth, img.naturalHeight))
  const c = document.createElement('canvas')
  c.width = Math.round(img.naturalWidth * scale); c.height = Math.round(img.naturalHeight * scale)
  c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height)
  const res = await fetch('/api/upload', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ image: c.toDataURL('image/png'), folder: 'career-logos' }) })
  const j = await res.json().catch(() => ({}))
  const url = j?.data?.url
  if (!res.ok || !url) throw new Error(j?.error || 'Upload failed')
  return url
}

export function ProfileForm({ mode, ownerName, onSaved, onDeleted, onClose }: {
  mode: Mode
  /** The member's own name, shown on a worker profile */
  ownerName?: string
  onSaved: (saved: BusinessView | WorkerView) => void
  onDeleted?: () => void
  onClose: () => void
}) {
  const business = mode.kind === 'business'
  const init = mode.initial
  const editing = !!init && (!business || !!(init as BusinessView).id)
  const [name, setName] = useState(business ? (init as BusinessView | undefined)?.name ?? '' : '')
  const [logo, setLogo] = useState<string | null>(business ? (init as BusinessView | undefined)?.logo ?? null : null)
  const [handle, setHandle] = useState(init?.handle ?? '')
  const [headline, setHeadline] = useState(init?.headline ?? '')
  const [about, setAbout] = useState(init?.about ?? '')
  const [trades, setTrades] = useState((init?.trades ?? []).join(', '))
  const [area, setArea] = useState(init?.serviceArea ?? '')
  const [links, setLinks] = useState<CareerLink[]>(init?.links ?? [])
  const [busy, setBusy] = useState(false)
  const [logoBusy, setLogoBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  // Fill only what's empty, so nothing the member typed is overwritten
  const suggest = async (s: LinkSuggestion) => {
    if (business && s.name) setName((v) => v || s.name!)
    if (s.about) setAbout((v) => v || s.about!)
    if (s.area) setArea((v) => v || s.area!)
    if (business && s.logo && !logo) {
      setLogoBusy(true)
      const hosted = await copyLogo(s.logo).catch(() => null)
      if (hosted) setLogo((v) => v || hosted)
      setLogoBusy(false)
    }
  }

  const pickLogo = async (file: File | undefined) => {
    if (!file) return
    setLogoBusy(true); setError(null)
    try { setLogo(await uploadLogoFile(file)) } catch { setError('That logo didn’t upload. Try a JPG or PNG.') }
    setLogoBusy(false)
  }

  const save = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setError(null)
    const body: Record<string, unknown> = {
      headline, about, serviceArea: area, links,
      trades: trades.split(',').map((t) => t.trim().replace(/^#/, '')).filter(Boolean),
    }
    if (handle.trim()) body.handle = handle.trim().toLowerCase()
    if (business) { body.name = name; body.logo = logo }
    const id = business ? (init as BusinessView | undefined)?.id : undefined
    const url = !business ? '/api/career/profile' : id ? `/api/career/businesses/${id}` : '/api/career/businesses'
    try {
      const res = await fetch(url, { method: business && !id ? 'POST' : 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      const j = await res.json()
      if (!j.success) throw new Error(j.error)
      onSaved(j.data)
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : 'Couldn’t save.')
    }
    setBusy(false)
  }

  const remove = async () => {
    const id = (init as BusinessView | undefined)?.id
    if (!id || !confirm(`Delete the ${name} page and everything posted as it? This can’t be undone.`)) return
    await fetch(`/api/career/businesses/${id}`, { method: 'DELETE' })
    onDeleted?.()
  }

  return (
    <form onSubmit={save} className="space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-3 sm:p-4">
      <h2 className="text-base font-black">{business ? (editing ? 'Edit business page' : 'Add your business') : 'Your profile'}</h2>

      {business && (
        <label className={`${label} block`}>Business name
          <input required value={name} onChange={(e) => setName(e.target.value)} maxLength={80} placeholder="Wilson Lawn & Garden" className={`${input} mt-1`} />
        </label>
      )}

      <div className="space-y-1">
        <p className={label}>Your links <span className="font-normal text-[var(--muted-foreground)]">(the fastest way to fill this in)</span></p>
        <LinkReader links={links} onChange={setLinks} onSuggestion={suggest} />
      </div>

      {business && (
        <div className="flex items-center gap-3">
          <Logo p={{ id: 'logo', name: name || 'B', image: logo, handle: null }} size={56} business />
          <div className="flex flex-wrap gap-1.5">
            <button type="button" onClick={() => fileRef.current?.click()} disabled={logoBusy}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[var(--border)] px-3 text-xs font-semibold hover:bg-[var(--muted)] disabled:opacity-60">
              {logoBusy ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> : <ImagePlus className="h-3.5 w-3.5" aria-hidden />} {logo ? 'Change logo' : 'Upload logo'}
            </button>
            {logo && <button type="button" onClick={() => setLogo(null)} className="min-h-9 rounded-full px-3 text-xs font-semibold hover:bg-[var(--muted)]">Remove</button>}
          </div>
          <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={(e) => { pickLogo(e.target.files?.[0]); e.target.value = '' }} />
        </div>
      )}

      <div className="grid gap-2 sm:grid-cols-2">
        <label className={label}>Headline
          <input value={headline} onChange={(e) => setHeadline(e.target.value)} maxLength={120}
            placeholder={business ? 'Lawn care and hardscape since 2015' : 'Landscaper · 8 years'} className={`${input} mt-1`} />
        </label>
        <label className={label}>Area you work in
          <input value={area} onChange={(e) => setArea(e.target.value)} maxLength={80} placeholder="Greater Rochester, NY" className={`${input} mt-1`} />
        </label>
        <label className={`${label} sm:col-span-2`}>About {business ? 'the business' : 'you'}
          <textarea value={about} onChange={(e) => setAbout(e.target.value)} maxLength={1000} rows={3}
            placeholder={business ? 'What you do, who you work for, what you’re known for.' : 'What you do and what you’re good at.'} className={`${input} mt-1`} />
        </label>
        <label className={label}>Trades
          <input value={trades} onChange={(e) => setTrades(e.target.value)} placeholder="landscaping, hardscape" className={`${input} mt-1`} />
        </label>
        <label className={label}>Page link: projxodus.com/career/…
          <input value={handle} onChange={(e) => setHandle(e.target.value.toLowerCase())} placeholder={business ? 'made from the name if blank' : ''} className={`${input} mt-1`} />
        </label>
      </div>

      {!business && ownerName && <p className="text-[11px] text-[var(--muted-foreground)]">Your name and photo come from your account: {ownerName}.</p>}
      {error && <p role="alert" className="text-xs text-red-600">{error}</p>}

      <div className="flex flex-wrap items-center gap-2">
        <button type="submit" disabled={busy || logoBusy} className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[var(--primary)] px-5 text-sm font-bold text-[var(--primary-foreground)] disabled:opacity-60">
          {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />} {business && !editing ? 'Create page' : 'Save'}
        </button>
        <button type="button" onClick={onClose} className="min-h-10 rounded-full px-4 text-sm font-semibold hover:bg-[var(--muted)]">Cancel</button>
        {business && editing && (
          <button type="button" onClick={remove} className="ml-auto inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-red-600 hover:bg-red-500/10">
            <Trash2 className="h-3.5 w-3.5" aria-hidden /> Delete page
          </button>
        )}
      </div>
    </form>
  )
}
