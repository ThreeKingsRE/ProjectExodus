'use client'

// My Career: your own portfolio of real-world work you're proud of.

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { BadgeCheck, Building2, Check, ChevronDown, ChevronsUpDown, ExternalLink, Globe, Loader2, Lock, Pencil, Pin, PinOff, Plus, Send, Trash2, User, Users } from 'lucide-react'
import { PostComposer } from '@/components/career/PostComposer'
import { PortfolioGrid } from '@/components/career/PortfolioGrid'
import { Logo, ProfileHeader, Tabs, type CareerProfileView } from '@/components/career/ProfileHeader'
import { ProfileForm, type BusinessView, type WorkerView } from '@/components/career/ProfileForm'
import type { Person, WorkPost } from '@/components/career/WorkCard'
import { TradeIconStrip } from '@/components/career/TradeIcons'
import { MAX_BUSINESSES } from '@/lib/career/business'

interface Vouch { id: string; signerName: string; signerRole: string | null; state: 'requested' | 'awaiting-email' | 'sealed' | 'edited' | 'declined' | 'expired' }
type OwnerPost = WorkPost & { vouches: Vouch[] }
type Profile = WorkerView & CareerProfileView & { person: Person; businesses: BusinessView[] }

const input = 'w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm outline-none focus:border-[var(--primary)]'
const btn = 'inline-flex min-h-9 items-center gap-1 rounded-full border border-[var(--border)] px-3 text-xs font-semibold hover:bg-[var(--muted)]'
const STATE: Record<Vouch['state'], string> = {
  requested: 'waiting for them', 'awaiting-email': 'signed, waiting for their email confirmation', sealed: 'vouched',
  edited: 'seal removed after an edit', declined: 'declined', expired: 'link expired',
}
const VIS = { PUBLIC: [Globe, 'Public'], MEMBERS: [Users, 'Members only'], PRIVATE: [Lock, 'Only me'] } as const

function Vouching({ post, onChange }: { post: OwnerPost; onChange: () => void }) {
  const [open, setOpen] = useState(post.vouches.length > 0)
  const [name, setName] = useState(''), [role, setRole] = useState(''), [email, setEmail] = useState('')
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState<{ url: string; emailed: boolean } | null>(null)
  const [error, setError] = useState<string | null>(null)
  const ask = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setError(null)
    try {
      const res = await fetch(`/api/career/posts/${post.id}/vouches`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ signerName: name, signerRole: role, signerEmail: email }) })
      const j = await res.json()
      if (!j.success) throw new Error(j.error)
      setResult(j.data); setName(''); setRole(''); onChange()
    } catch (err) { setError(err instanceof Error && err.message ? err.message : 'Couldn’t create the request.') }
    setBusy(false)
  }
  const remove = async (id: string) => { await fetch(`/api/career/posts/${post.id}/vouches/${id}`, { method: 'DELETE' }); onChange() }
  return (
    <div className="rounded-xl bg-[var(--muted)] p-2.5 text-xs">
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className="flex w-full items-center gap-1.5 font-semibold">
        <BadgeCheck className="h-4 w-4 text-emerald-600" aria-hidden /> Ask your boss or client to vouch <span className="font-normal text-[var(--muted-foreground)]">(optional)</span>
        <ChevronDown className={`ml-auto h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden />
      </button>
      {open && (
        <div className="mt-2 space-y-2">
          <p className="text-[var(--muted-foreground)]">If your supervisor or the client cares too, they can confirm this work. They don’t need an account. A “Vouched by” seal shows once they confirm by email.</p>
          {post.vouches.length > 0 && (
            <ul className="space-y-1">
              {post.vouches.map((v) => (
                <li key={v.id} className="flex items-center gap-2">
                  <span className="min-w-0 flex-1"><strong>{v.signerName}</strong>{v.signerRole ? `, ${v.signerRole}` : ''}: {STATE[v.state]}</span>
                  <button type="button" onClick={() => remove(v.id)} className="shrink-0 underline">Remove</button>
                </li>
              ))}
            </ul>
          )}
          {result ? (
            <div className="space-y-1.5">
              <p className="font-semibold">{result.emailed ? 'Emailed.' : 'Request ready.'} You can also text them this link:</p>
              <p className="break-all rounded bg-[var(--background)] p-2 font-mono text-[11px]">{result.url}</p>
              <div className="flex gap-2">
                <button type="button" className={btn} onClick={() => navigator.clipboard?.writeText(result.url)}>Copy link</button>
                <button type="button" className={btn} onClick={() => setResult(null)}>Done</button>
              </div>
            </div>
          ) : (
            <form onSubmit={ask} className="grid gap-1.5 sm:grid-cols-3">
              <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Their name" aria-label="Their name" className={input} />
              <input value={role} onChange={(e) => setRole(e.target.value)} placeholder="Foreman, homeowner…" aria-label="Their role" className={input} />
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email (optional)" aria-label="Their email" className={input} />
              {error && <p role="alert" className="text-red-600 sm:col-span-3">{error}</p>}
              <button type="submit" disabled={busy} className="inline-flex min-h-9 items-center justify-center gap-1 rounded-full bg-[var(--primary)] px-3 font-bold text-[var(--primary-foreground)] disabled:opacity-60 sm:col-span-3 sm:justify-self-start">
                {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> : <Send className="h-3.5 w-3.5" aria-hidden />} Create request
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  )
}

const ACTING_KEY = 'career-acting-as'
const START_KEY = 'career-start-dismissed'

const bizPerson = (b: BusinessView): Person => ({ id: b.id, name: b.name, image: b.logo, handle: b.handle })

/** Instagram-style switcher between your own portfolio and the business pages you run */
function AccountSwitcher({ me, businesses, active, onPick, onAdd }: {
  me: Person
  businesses: BusinessView[]
  active: BusinessView | null
  onPick: (id: string | null) => void
  onAdd: () => void
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [open])
  const current = active ? bizPerson(active) : me
  const row = 'flex min-h-11 w-full items-center gap-2.5 rounded-xl px-2.5 text-left text-sm hover:bg-[var(--muted)]'
  return (
    <div ref={ref} className="relative">
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-haspopup="menu"
        className="inline-flex min-h-10 max-w-full items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] py-1 pl-1 pr-3 text-sm font-bold hover:bg-[var(--muted)]">
        <Logo p={current} size={30} business={!!active} />
        <span className="truncate">{active ? active.name : `${me.name} (you)`}</span>
        <ChevronsUpDown className="h-4 w-4 shrink-0 text-[var(--muted-foreground)]" aria-hidden />
      </button>
      {open && (
        <div role="menu" className="absolute left-0 z-40 mt-1.5 w-72 max-w-[calc(100vw-1.5rem)] rounded-2xl border border-[var(--border)] bg-[var(--card)] p-1.5 shadow-xl">
          <p className="px-2.5 pb-1 pt-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--muted-foreground)]">Switch page</p>
          <button type="button" role="menuitem" className={row} onClick={() => { onPick(null); setOpen(false) }}>
            <Logo p={me} size={32} />
            <span className="min-w-0 flex-1"><span className="block truncate font-semibold">{me.name}</span><span className="flex items-center gap-1 text-xs text-[var(--muted-foreground)]"><User className="h-3 w-3" aria-hidden /> Your work</span></span>
            {!active && <Check className="h-4 w-4 text-[var(--primary)]" aria-label="Current" />}
          </button>
          {businesses.map((b) => (
            <button key={b.id} type="button" role="menuitem" className={row} onClick={() => { onPick(b.id); setOpen(false) }}>
              <Logo p={bizPerson(b)} size={32} business />
              <span className="min-w-0 flex-1"><span className="block truncate font-semibold">{b.name}</span><span className="flex items-center gap-1 text-xs text-[var(--muted-foreground)]"><Building2 className="h-3 w-3" aria-hidden /> Business</span></span>
              {active?.id === b.id && <Check className="h-4 w-4 text-[var(--primary)]" aria-label="Current" />}
            </button>
          ))}
          {businesses.length < MAX_BUSINESSES && (
            <button type="button" role="menuitem" className={`${row} border-t border-[var(--border)] font-semibold text-[var(--primary)]`} onClick={() => { onAdd(); setOpen(false) }}>
              <span className="grid h-8 w-8 place-items-center rounded-2xl border-2 border-dashed border-current"><Plus className="h-4 w-4" aria-hidden /></span> Add a business page
            </button>
          )}
        </div>
      )}
    </div>
  )
}

/** First visit: pick who the page is for, then paste links */
function StartPanel({ onWorker, onBusiness, onSkip }: { onWorker: () => void; onBusiness: () => void; onSkip: () => void }) {
  const card = 'flex min-h-20 flex-1 items-center gap-3 rounded-2xl border-2 border-[var(--border)] bg-[var(--background)] p-3 text-left hover:border-[var(--primary)]'
  return (
    <section className="space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-3 sm:p-4" aria-labelledby="career-start">
      <div>
        <h2 id="career-start" className="text-lg font-black">Show the work you do</h2>
        <p className="text-sm text-[var(--muted-foreground)]">Snap a photo of a job, add a caption, and it lands in your portfolio. Who is this page for?</p>
      </div>
      <div className="flex flex-col gap-2 sm:flex-row">
        <button type="button" onClick={onWorker} className={card}>
          <User className="h-7 w-7 shrink-0 text-[var(--primary)]" aria-hidden />
          <span><span className="block font-bold">Me</span><span className="text-xs text-[var(--muted-foreground)]">A portfolio of my own work</span></span>
        </button>
        <button type="button" onClick={onBusiness} className={card}>
          <Building2 className="h-7 w-7 shrink-0 text-[var(--primary)]" aria-hidden />
          <span><span className="block font-bold">My business</span><span className="text-xs text-[var(--muted-foreground)]">A page for the company, with its own posts</span></span>
        </button>
      </div>
      <p className="text-xs text-[var(--muted-foreground)]">You can have both and switch between them any time. <button type="button" onClick={onSkip} className="font-semibold underline">Skip and post first</button></p>
    </section>
  )
}

export default function CareerDashboard() {
  const [profile, setProfile] = useState<Profile | null>(null)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [posts, setPosts] = useState<OwnerPost[] | null>(null)
  const [tagged, setTagged] = useState<WorkPost[]>([])
  const [tab, setTab] = useState<'work' | 'tagged'>('work')
  const [editing, setEditing] = useState<OwnerPost | null>(null)
  const [form, setForm] = useState<null | 'worker' | 'business-new' | 'business-edit'>(null)
  const [startDismissed, setStartDismissed] = useState(true)
  const [note, setNote] = useState<string | null>(null)

  const active = profile?.businesses.find((b) => b.id === activeId) ?? null

  const loadPosts = useCallback((id: string | null) => {
    setPosts(null)
    return fetch(`/api/career/posts${id ? `?business=${encodeURIComponent(id)}` : ''}`).then((r) => r.json()).then((j) => { if (j.success) setPosts(j.data) })
  }, [])

  useEffect(() => {
    setStartDismissed(localStorage.getItem(START_KEY) === '1')
    fetch('/api/career/profile').then((r) => r.json()).then((j) => {
      if (!j.success) return
      setProfile(j.data)
      const saved = localStorage.getItem(ACTING_KEY)
      const id = saved && j.data.businesses.some((b: BusinessView) => b.id === saved) ? saved : null
      setActiveId(id)
      loadPosts(id)
    })
    fetch('/api/career/tagged').then((r) => r.json()).then((j) => { if (j.success) setTagged(j.data) })
  }, [loadPosts])

  const pick = (id: string | null) => {
    if (id === activeId) return
    setActiveId(id); setEditing(null); setForm(null); setTab('work'); setNote(null)
    if (id) localStorage.setItem(ACTING_KEY, id); else localStorage.removeItem(ACTING_KEY)
    loadPosts(id)
  }
  const reload = () => loadPosts(activeId)
  const dismissStart = () => { localStorage.setItem(START_KEY, '1'); setStartDismissed(true) }

  const pin = async (p: OwnerPost) => {
    setNote(null)
    const j = await (await fetch(`/api/career/posts/${p.id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ pinned: !p.pinned }) })).json()
    if (!j.success) setNote(j.error); else reload()
  }
  const remove = async (p: OwnerPost, close: () => void) => {
    if (!confirm('Delete this post?')) return
    await fetch(`/api/career/posts/${p.id}`, { method: 'DELETE' })
    close(); reload()
  }
  const untag = async (p: WorkPost, close: () => void) => {
    await fetch(`/api/career/tagged/${p.id}`, { method: 'DELETE' })
    close(); setTagged((t) => t.filter((x) => x.id !== p.id))
  }

  const counts = { posts: posts?.length ?? 0, tagged: active ? 0 : tagged.length, vouched: posts?.filter((p) => p.seals.length > 0).length ?? 0 }
  const empty = !!profile && !profile.headline && !profile.about && profile.links.length === 0 && profile.businesses.length === 0 && posts?.length === 0
  const showStart = empty && !startDismissed && !form && !active
  const btn2 = 'inline-flex min-h-9 items-center gap-1 rounded-full border border-[var(--border)] px-3 text-xs font-semibold hover:bg-[var(--muted)]'

  const headerPerson: Person | null = profile ? (active ? bizPerson(active) : profile.person) : null
  const headerProfile: CareerProfileView | null = profile ? (active ? { ...active, kind: 'business' } : { ...profile, kind: 'worker' }) : null

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <TradeIconStrip size={22} gap={18} speed={34} className="border-b border-[var(--border)] py-2.5 text-[var(--primary)] opacity-60 sm:py-3" />
      <div className="mx-auto max-w-3xl space-y-4 px-3 py-4 sm:px-6 sm:py-8">
        {profile && (
          <AccountSwitcher me={profile.person} businesses={profile.businesses} active={active} onPick={pick}
            onAdd={() => { setForm('business-new'); dismissStart() }} />
        )}

        {showStart && <StartPanel onWorker={() => { setForm('worker'); dismissStart() }} onBusiness={() => { setForm('business-new'); dismissStart() }} onSkip={dismissStart} />}

        {form === 'worker' && profile && (
          <ProfileForm mode={{ kind: 'worker', initial: profile }} ownerName={profile.person.name} onClose={() => setForm(null)}
            onSaved={(w) => { setProfile({ ...profile, ...(w as WorkerView), person: { ...profile.person, handle: (w as WorkerView).handle } }); setForm(null) }} />
        )}
        {form === 'business-new' && profile && (
          <ProfileForm mode={{ kind: 'business' }} onClose={() => setForm(null)}
            onSaved={(b) => {
              const biz = b as BusinessView
              setProfile({ ...profile, businesses: [...profile.businesses, biz] })
              setForm(null); setActiveId(biz.id); localStorage.setItem(ACTING_KEY, biz.id); setPosts([])
              setNote(`${biz.name} is ready. Posts you share now show on its page. Switch back to yourself at the top.`)
            }} />
        )}
        {form === 'business-edit' && profile && active && (
          <ProfileForm key={active.id} mode={{ kind: 'business', initial: active }} onClose={() => setForm(null)}
            onSaved={(b) => { setProfile({ ...profile, businesses: profile.businesses.map((x) => (x.id === active.id ? (b as BusinessView) : x)) }); setForm(null) }}
            onDeleted={() => { setProfile({ ...profile, businesses: profile.businesses.filter((x) => x.id !== active.id) }); setForm(null); pick(null) }} />
        )}

        {!form && (headerPerson && headerProfile
          ? <ProfileHeader person={headerPerson} profile={headerProfile} counts={counts}
              actions={<>
                <button type="button" onClick={() => setForm(active ? 'business-edit' : 'worker')} className={btn2}><Pencil className="h-3.5 w-3.5" aria-hidden /> {active ? 'Edit page' : 'Edit profile'}</button>
                <Link href={`/career/${headerProfile.handle}`} prefetch={false} className={btn2}><ExternalLink className="h-3.5 w-3.5" aria-hidden /> View page</Link>
              </>} />
          : <div className="h-32 animate-pulse rounded-2xl bg-[var(--muted)]" />)}

        {note && <p role="status" className="rounded-lg bg-[var(--muted)] p-2 text-xs">{note}</p>}

        {profile && !form && (editing
          ? <PostComposer key={editing.id} initial={editing} sealed={editing.seals.length > 0}
              onSaved={() => { setEditing(null); reload() }} onCancel={() => setEditing(null)} />
          : <PostComposer key={activeId ?? 'me'} businessId={activeId} postingAs={active?.name} onSaved={() => { setNote(null); reload() }} />)}

        {active ? <div className="border-t border-[var(--border)]" /> : <Tabs tab={tab} counts={counts} onSelect={setTab} />}
        {tab === 'work' || active ? (
          posts === null
            ? <div className="flex justify-center py-10"><Loader2 className="h-6 w-6 animate-spin text-[var(--primary)]" aria-label="Loading" /></div>
            : <PortfolioGrid posts={posts}
                empty={<p className="py-12 text-center text-sm text-[var(--muted-foreground)]">{active ? `Post the first job ${active.name} is proud of. It shows on the business page.` : 'Clean mower lines, a straight brick course, a smooth pour… post the first thing you’re proud of.'}</p>}
                renderFooter={(p, close) => {
                  const [Icon, label] = VIS[p.visibility as keyof typeof VIS] ?? VIS.PUBLIC
                  return (
                    <div className="space-y-2 border-t border-[var(--border)] pt-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 text-xs text-[var(--muted-foreground)]"><Icon className="h-3.5 w-3.5" aria-hidden />{label}</span>
                        <div className="ml-auto flex flex-wrap gap-1.5">
                          <button type="button" onClick={() => { pin(p); close() }} className={btn}>{p.pinned ? <PinOff className="h-3.5 w-3.5" aria-hidden /> : <Pin className="h-3.5 w-3.5" aria-hidden />}{p.pinned ? 'Unpin' : 'Pin'}</button>
                          <button type="button" onClick={() => { setEditing(p); close(); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className={btn}><Pencil className="h-3.5 w-3.5" aria-hidden /> Edit</button>
                          <button type="button" onClick={() => remove(p, close)} aria-label="Delete post" className={btn}><Trash2 className="h-3.5 w-3.5" aria-hidden /></button>
                        </div>
                      </div>
                      <Vouching post={p} onChange={reload} />
                    </div>
                  )
                }} />
        ) : (
          <PortfolioGrid posts={tagged} showAuthor
            empty={<p className="py-12 text-center text-sm text-[var(--muted-foreground)]">When a crewmate tags you in their work, it shows here and on your portfolio.</p>}
            renderFooter={(p, close) => (
              <div className="border-t border-[var(--border)] pt-2 text-right">
                <button type="button" onClick={() => untag(p, close)} className={btn}>Remove me from this post</button>
              </div>
            )} />
        )}
      </div>
    </div>
  )
}
