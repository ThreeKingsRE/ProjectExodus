'use client'

import Link from 'next/link'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { KID_AVATARS, avatarEmoji, type KidAvatar } from '@/lib/kids/avatars'
import { BANDS, bandFromLevel, kidsUrl } from '@/lib/kids/site'
import { NOTICE_SECTIONS } from '@/lib/kids/notice'
import { BackButton } from '@/components/navigation/BackButton'

type Level = 'ELEMENTARY' | 'MIDDLE_SCHOOL'
interface Progress { topic: string; moduleSlug: string; lessonId: string; completedAt: string }
interface Note { id: string; body: string; onDay: string; createdAt: string }
interface Kid { id: string; nickname: string; gradeBand: Level; avatar: string; needsGrownUp: boolean; lockedUntil: string | null; lastActiveAt: string | null; createdAt: string; progress: Progress[]; notes: Note[] }
interface Assignment { id: string; kidId: string | null; topic: string; moduleSlug: string; note: string | null; dueOn: string | null }
interface Family { id: string; familyCode: string; classroomName: string | null; status: 'PENDING_CONSENT' | 'ACTIVE'; consentRequestedAt: string | null; consentGivenAt: string | null; kids: Kid[]; assignments: Assignment[] }
interface CatalogTopic { topic: string; name: string; emoji: string; modules: { slug: string; title: string; lessonIds: string[] }[] }

const card = 'rounded-2xl border-2 border-[var(--border)] bg-[var(--card)] p-5 sm:p-6 shadow-sm'
const btn = 'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 font-bold transition-opacity disabled:opacity-50'
const btnPrimary = `${btn} bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90`
const btnQuiet = `${btn} border-2 border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--muted)]`
const input = 'w-full rounded-xl border-2 border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-[var(--foreground)] focus:border-[var(--primary)] focus:outline-none'
// Selects draw their own (light) box on some browsers, which left light text on a light box at night:
// draw them ourselves, with the page's colors and a chevron
const select = `${input} appearance-none pr-10 bg-no-repeat bg-[right_0.75rem_center] bg-[length:1rem] [&>option]:bg-[var(--card)] [&>option]:text-[var(--foreground)] bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='%23888'%3E%3Cpath d='M5.5 7.5l4.5 5 4.5-5z'/%3E%3C/svg%3E")]`

async function call(url: string, method: string, body?: unknown) {
  const r = await fetch(url, { method, headers: body ? { 'Content-Type': 'application/json' } : undefined, body: body ? JSON.stringify(body) : undefined })
  const d = await r.json().catch(() => ({}))
  return { ok: r.ok && d.success !== false, data: d }
}

function day(d: string | null) {
  return d ? new Date(d).toLocaleDateString(undefined, { month: 'short', day: 'numeric', timeZone: 'UTC' }) : ''
}
/** Monday of the week holding this day, as YYYY-MM-DD (UTC, like the plan's days). */
function mondayOf(d: Date) {
  const x = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()))
  x.setUTCDate(x.getUTCDate() - ((x.getUTCDay() + 6) % 7))
  return x
}
function iso(d: Date) { return d.toISOString().slice(0, 10) }
function addDays(d: Date, n: number) { const x = new Date(d); x.setUTCDate(x.getUTCDate() + n); return x }
function weekday(d: Date) { return d.toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric', timeZone: 'UTC' }) }

function ago(d: string | null) {
  if (!d) return 'not yet'
  return new Date(d).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

export function KidsDashboard() {
  const [family, setFamily] = useState<Family | null>(null)
  const [catalog, setCatalog] = useState<CatalogTopic[]>([])
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const load = useCallback(async () => {
    const r = await call('/api/kids/grownup', 'GET')
    if (!r.ok) { setError(r.data.error || 'Could not load your Kids page.'); setLoaded(true); return }
    setFamily(r.data.family); setCatalog(r.data.catalog || []); setError(''); setLoaded(true)
  }, [])
  useEffect(() => { void load() }, [load])

  return (
    <div className="kids-dash container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <BackButton fallbackUrl="/learn" />
      <header>
        <p className="text-sm font-black uppercase tracking-wide text-theme-primary">Projxodus Kids · for grown-ups</p>
        <h1 className="mt-1 text-3xl sm:text-4xl font-black text-[var(--foreground)]">{family?.classroomName || 'My kids'}</h1>
        <p className="mt-1 font-semibold text-theme-muted">
          Plan the week, teach from the lesson guides, and keep notes on how each kid is doing. Kids use <a href={kidsUrl('/kids')} className="text-theme-primary underline">the kids site</a>; you manage everything here.
        </p>
      </header>
      {notice && <p role="status" className="rounded-xl bg-[var(--muted)] p-3 font-bold text-[var(--foreground)]">{notice}</p>}
      {!loaded && <p className="font-bold text-theme-muted">Loading…</p>}
      {loaded && error && <p role="alert" className={`${card} font-bold text-[var(--foreground)]`}>{error}</p>}
      {loaded && !error && (!family || family.status === 'PENDING_CONSENT') && <ConsentStep family={family} onDone={msg => { setNotice(msg); void load() }} />}
      {loaded && !error && family?.status === 'ACTIVE' && (
        <>
          <FamilyCode family={family} />
          {family.kids.length > 0 && <ClassroomPlan family={family} catalog={catalog} reload={load} setNotice={setNotice} />}
          <KidsList family={family} catalog={catalog} reload={load} setNotice={setNotice} />
          <AddKid count={family.kids.length} reload={load} setNotice={setNotice} />
          <TeachingHelp />
          <DangerZone reload={load} setNotice={setNotice} />
        </>
      )}
    </div>
  )
}

function ConsentStep({ family, onDone }: { family: Family | null; onDone: (msg: string) => void }) {
  const [name, setName] = useState(family?.classroomName || '')
  const [read, setRead] = useState(false)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  async function send() {
    setBusy(true); setErr('')
    const r = await call('/api/kids/grownup/consent', 'POST', { readNotice: read, classroomName: name })
    setBusy(false)
    if (!r.ok) { setErr(r.data.error || 'That didn\u2019t work.'); return }
    onDone(`We emailed the consent link to ${r.data.sentTo}. Open it to finish (it works for 14 days).`)
  }
  return (
    <section className={card}>
      <h2 className="text-2xl font-black text-[var(--foreground)]">Step 1: parental consent</h2>
      {family?.status === 'PENDING_CONSENT' && (
        <p className="mt-2 rounded-xl bg-amber-100 p-3 font-bold text-amber-950">We emailed you a consent link{family.consentRequestedAt ? ` on ${ago(family.consentRequestedAt)}` : ''}. Open it from your inbox to finish, or send a new one below.</p>
      )}
      <p className="mt-2 font-semibold text-theme-muted">US law (COPPA) asks a parent or guardian to agree before a site for kids under 13 keeps anything about them. Here is everything we keep and promise:</p>
      <div className="mt-4 space-y-4">
        {NOTICE_SECTIONS.map(s => (
          <div key={s.heading}>
            <h3 className="font-black text-[var(--foreground)]">{s.heading}</h3>
            <ul className="mt-1 list-disc pl-6 text-[var(--foreground)]">{s.points.map(p => <li key={p}>{p}</li>)}</ul>
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm font-semibold text-theme-muted">Full notice, with our contact details: <a href={kidsUrl('/kids/privacy')} className="text-theme-primary underline">kids&apos; privacy notice</a>.</p>
      <label className="mt-5 block font-bold text-[var(--foreground)]" htmlFor="classroom-name">Name your classroom (optional, only your family sees it)</label>
      <input id="classroom-name" className={`${input} mt-1`} maxLength={60} value={name} onChange={e => setName(e.target.value)} placeholder="Our Home School" />
      <label className="mt-4 flex items-start gap-2 font-semibold text-[var(--foreground)]">
        <input type="checkbox" className="mt-1 h-5 w-5" checked={read} onChange={e => setRead(e.target.checked)} />
        I&apos;ve read this notice. Email me the link to give consent as the parent or legal guardian.
      </label>
      {err && <p role="alert" className="mt-3 font-bold text-red-600">{err}</p>}
      <button type="button" onClick={send} disabled={!read || busy} className={`${btnPrimary} mt-4`}>{busy ? 'Sending…' : 'Email me the consent link'}</button>
    </section>
  )
}

function FamilyCode({ family }: { family: Family }) {
  const [copied, setCopied] = useState(false)
  const pretty = `${family.familyCode.slice(0, 4)} ${family.familyCode.slice(4)}`
  return (
    <section className={`${card} flex flex-wrap items-center justify-between gap-4`}>
      <div>
        <h2 className="text-xl font-black text-[var(--foreground)]">Your family code</h2>
        <p className="font-semibold text-theme-muted">Kids type this on the kids site, tap their picture and type their PIN. Keep it in the family.</p>
      </div>
      <div className="flex items-center gap-3">
        <span className="rounded-xl bg-[var(--muted)] px-4 py-2 font-mono text-2xl font-black tracking-widest text-[var(--foreground)]">{pretty}</span>
        <button type="button" className={btnQuiet} onClick={() => { void navigator.clipboard?.writeText(family.familyCode); setCopied(true) }}>{copied ? 'Copied' : 'Copy'}</button>
      </div>
    </section>
  )
}

function KidsList({ family, catalog, reload, setNotice }: { family: Family; catalog: CatalogTopic[]; reload: () => Promise<void>; setNotice: (s: string) => void }) {
  const [link, setLink] = useState<{ kidId: string; url: string } | null>(null)
  const [pinFor, setPinFor] = useState<string | null>(null)
  const [pin, setPin] = useState('')
  const titles = useMemo(() => new Map(catalog.flatMap(t => t.modules.map(m => [m.slug, m.title] as const))), [catalog])

  async function patch(id: string, body: unknown, msg: string) {
    const r = await call(`/api/kids/grownup/kids/${id}`, 'PATCH', body)
    setNotice(r.ok ? msg : r.data.error || 'That didn\u2019t work.')
    if (r.ok) await reload()
  }
  async function makeLink(id: string) {
    const r = await call(`/api/kids/grownup/kids/${id}/link`, 'POST')
    if (!r.ok) { setNotice(r.data.error || 'That didn\u2019t work.'); return }
    setLink({ kidId: id, url: r.data.url })
  }
  async function remove(k: Kid) {
    if (!window.confirm(`Delete ${k.nickname} and all their stars? This can't be undone.`)) return
    const r = await call(`/api/kids/grownup/kids/${k.id}`, 'DELETE')
    setNotice(r.ok ? `${k.nickname} was deleted, with everything we kept about them.` : r.data.error || 'That didn\u2019t work.')
    if (r.ok) await reload()
  }

  if (!family.kids.length) return null
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-black text-[var(--foreground)]">Your kids</h2>
      {family.kids.map(k => {
        const lessons = k.progress.filter(p => p.lessonId !== 'quiz').length
        const trophies = k.progress.filter(p => p.lessonId === 'quiz').length
        const locked = k.needsGrownUp || (k.lockedUntil && new Date(k.lockedUntil) > new Date())
        const band = BANDS[bandFromLevel(k.gradeBand)]
        const recent = [...new Set(k.progress.map(p => p.moduleSlug))].slice(0, 3).map(s => titles.get(s) || s)
        return (
          <article key={k.id} className={card}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-5xl" aria-hidden="true">{avatarEmoji(k.avatar)}</span>
                <div>
                  <h3 className="text-xl font-black text-[var(--foreground)]">{k.nickname}</h3>
                  <p className="font-semibold text-theme-muted">{band.emoji} {band.name} · ⭐ {lessons} pages · 🏆 {trophies} quizzes · last here {ago(k.lastActiveAt)}</p>
                  {recent.length > 0 && <p className="text-sm font-semibold text-theme-muted">Lately: {recent.join(', ')}</p>}
                  {locked && <p className="mt-1 rounded-lg bg-amber-100 px-2 py-1 text-sm font-bold text-amber-950">Sign-in paused after too many wrong PINs.</p>}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="button" className={btnPrimary} onClick={() => makeLink(k.id)}>Sign in on this device</button>
                {locked && <button type="button" className={btnQuiet} onClick={() => patch(k.id, { unlock: true }, `${k.nickname} can sign in again.`)}>Unpause sign-in</button>}
              </div>
            </div>
            <details className="mt-3">
              <summary className="cursor-pointer font-bold text-theme-muted">More for {k.nickname}: PIN, level, sign out, delete</summary>
              <div className="mt-2 flex flex-wrap gap-2">
                <button type="button" className={btnQuiet} onClick={() => { setPinFor(pinFor === k.id ? null : k.id); setPin('') }}>New PIN</button>
                <button type="button" className={btnQuiet} onClick={() => patch(k.id, { gradeBand: k.gradeBand === 'ELEMENTARY' ? 'MIDDLE_SCHOOL' : 'ELEMENTARY' }, `${k.nickname} is now a ${k.gradeBand === 'ELEMENTARY' ? 'Trailblazer' : 'Sprout'}.`)}>
                  Make a {k.gradeBand === 'ELEMENTARY' ? 'Trailblazer' : 'Sprout'}
                </button>
                <button type="button" className={btnQuiet} onClick={() => patch(k.id, { signOutEverywhere: true }, `${k.nickname} was signed out on every device.`)}>Sign out everywhere</button>
                <button type="button" className={`${btnQuiet} text-red-600`} onClick={() => remove(k)}>Delete</button>
              </div>
            </details>
            {link?.kidId === k.id && (
              <div className="mt-4 rounded-xl bg-[var(--muted)] p-4">
                <p className="font-bold text-[var(--foreground)]">Open this link on {k.nickname}&apos;s device. It works once, for 10 minutes.</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <a href={link.url} className={btnPrimary}>Open it here</a>
                  <button type="button" className={btnQuiet} onClick={() => void navigator.clipboard?.writeText(link.url)}>Copy link</button>
                </div>
              </div>
            )}
            <KidNotes kid={k} reload={reload} setNotice={setNotice} />
            <p className="mt-3"><Link href={`/my/kids/record/${k.id}`} className="font-bold text-theme-primary underline">Printable record for {k.nickname}</Link></p>
            {pinFor === k.id && (
              <form className="mt-4 flex flex-wrap items-end gap-2" onSubmit={e => { e.preventDefault(); void patch(k.id, { pin }, `${k.nickname}'s new PIN is set.`).then(() => setPinFor(null)) }}>
                <label className="font-bold text-[var(--foreground)]">New 4-number PIN
                  <input className={`${input} mt-1 w-32 font-mono text-xl tracking-widest`} inputMode="numeric" pattern="\d{4}" maxLength={4} value={pin} onChange={e => setPin(e.target.value.replace(/\D/g, ''))} autoComplete="off" />
                </label>
                <button type="submit" className={btnPrimary} disabled={pin.length !== 4}>Save PIN</button>
              </form>
            )}
          </article>
        )
      })}
    </section>
  )
}

function AddKid({ count, reload, setNotice }: { count: number; reload: () => Promise<void>; setNotice: (s: string) => void }) {
  const [open, setOpen] = useState(count === 0)
  const [nickname, setNickname] = useState('')
  const [gradeBand, setGradeBand] = useState<Level>('ELEMENTARY')
  const [avatar, setAvatar] = useState<KidAvatar>('fox')
  const [pin, setPin] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  async function save() {
    setBusy(true); setErr('')
    const r = await call('/api/kids/grownup/kids', 'POST', { nickname, gradeBand, avatar, pin })
    setBusy(false)
    if (!r.ok) { setErr(r.data.error || 'That didn\u2019t work.'); return }
    setNotice(`${nickname} is ready to explore. Give them the family code and their PIN, or use "Sign in on this device".`)
    setNickname(''); setPin(''); setOpen(false)
    await reload()
  }
  if (!open) return <button type="button" className={btnPrimary} onClick={() => setOpen(true)}>+ Add a kid</button>
  return (
    <section className={card}>
      <h2 className="text-2xl font-black text-[var(--foreground)]">Add a kid</h2>
      <p className="mt-1 font-semibold text-theme-muted">Only these four things are kept. No email, last name, birthday or photo.</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="font-bold text-[var(--foreground)]">First name or nickname
          <input className={`${input} mt-1`} maxLength={20} value={nickname} onChange={e => setNickname(e.target.value)} autoComplete="off" />
        </label>
        <label className="font-bold text-[var(--foreground)]">4-number PIN they&apos;ll remember
          <input className={`${input} mt-1 font-mono text-xl tracking-widest`} inputMode="numeric" maxLength={4} value={pin} onChange={e => setPin(e.target.value.replace(/\D/g, ''))} autoComplete="off" />
        </label>
      </div>
      <fieldset className="mt-4">
        <legend className="font-bold text-[var(--foreground)]">Reading level</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {(['ELEMENTARY', 'MIDDLE_SCHOOL'] as Level[]).map(l => {
            const b = BANDS[bandFromLevel(l)]
            return (
              <button key={l} type="button" onClick={() => setGradeBand(l)} aria-pressed={gradeBand === l}
                className={`${btn} border-2 ${gradeBand === l ? 'border-[var(--primary)] bg-[var(--muted)]' : 'border-[var(--border)]'} text-[var(--foreground)]`}>
                {b.emoji} {b.name} (ages {b.ages})
              </button>
            )
          })}
        </div>
      </fieldset>
      <fieldset className="mt-4">
        <legend className="font-bold text-[var(--foreground)]">Their picture</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {(Object.keys(KID_AVATARS) as KidAvatar[]).map(a => (
            <button key={a} type="button" onClick={() => setAvatar(a)} aria-pressed={avatar === a} aria-label={a}
              className={`h-14 w-14 rounded-2xl border-4 text-3xl ${avatar === a ? 'border-[var(--primary)] bg-[var(--muted)]' : 'border-transparent'}`}>{KID_AVATARS[a]}</button>
          ))}
        </div>
      </fieldset>
      {err && <p role="alert" className="mt-3 font-bold text-red-600">{err}</p>}
      <div className="mt-5 flex gap-2">
        <button type="button" className={btnPrimary} onClick={save} disabled={busy || !nickname.trim() || pin.length !== 4}>{busy ? 'Saving…' : 'Add kid'}</button>
        {count > 0 && <button type="button" className={btnQuiet} onClick={() => setOpen(false)}>Cancel</button>}
      </div>
    </section>
  )
}

// When busy families teach: the days of the week (0 = Monday) a quick plan fills
const RHYTHMS = {
  weekdays: { label: 'Weekdays', help: 'Monday to Thursday, Friday free', days: [0, 1, 2, 3] },
  evenings: { label: 'Three evenings', help: 'Monday, Wednesday and Friday', days: [0, 2, 4] },
  weekends: { label: 'Weekends', help: 'Saturday and Sunday', days: [5, 6] },
} as const

function ClassroomPlan({ family, catalog, reload, setNotice }: { family: Family; catalog: CatalogTopic[]; reload: () => Promise<void>; setNotice: (s: string) => void }) {
  const [week, setWeek] = useState(() => mondayOf(new Date()))
  const [adding, setAdding] = useState(false)
  const [kidId, setKidId] = useState('')
  const [topic, setTopic] = useState(catalog[0]?.topic || '')
  const [moduleSlug, setModuleSlug] = useState('')
  const [dueOn, setDueOn] = useState('')
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)
  const [rhythm, setRhythm] = useState<keyof typeof RHYTHMS>('weekdays')
  const modules = catalog.find(t => t.topic === topic)?.modules || []
  const lookup = useMemo(() => new Map(catalog.flatMap(t => t.modules.map(m => [m.slug, { ...m, topic: t }] as const))), [catalog])
  const days = [0, 1, 2, 3, 4, 5, 6].map(i => addDays(week, i))
  const inWeek = (a: Assignment) => a.dueOn && a.dueOn.slice(0, 10) >= iso(week) && a.dueOn.slice(0, 10) <= iso(addDays(week, 6))
  const undated = family.assignments.filter(a => !a.dueOn)
  const thisWeek = family.assignments.filter(inWeek)
  const isThisWeek = iso(week) === iso(mondayOf(new Date()))

  async function add(body: { kidId: string | null; topic: string; moduleSlug: string; dueOn: string | null; note: string }) {
    return call('/api/kids/grownup/assignments', 'POST', body)
  }
  async function addOne() {
    setBusy(true)
    const r = await add({ kidId: kidId || null, topic, moduleSlug, dueOn: dueOn || null, note })
    setBusy(false)
    setNotice(r.ok ? 'Added to the plan.' : r.data.error || 'That didn\u2019t work.')
    if (r.ok) { setNote(''); setModuleSlug(''); await reload() }
  }
  // Put the next lessons of one world that aren't on the plan yet on the days of the chosen rhythm
  async function planWeek() {
    const planned = new Set(family.assignments.filter(a => !kidId || !a.kidId || a.kidId === kidId).map(a => a.moduleSlug))
    // This week: only the days still ahead (today counts); if none are left, plan next week instead
    let start = week
    let slots: number[] = [...RHYTHMS[rhythm].days]
    if (isThisWeek) {
      const today = (new Date().getDay() + 6) % 7
      slots = slots.filter(d => d >= today)
      if (!slots.length) { start = addDays(week, 7); slots = [...RHYTHMS[rhythm].days]; setWeek(start) }
    }
    const next = modules.filter(m => !planned.has(m.slug)).slice(0, slots.length)
    if (!next.length) { setNotice('Every lesson in this world is already on the plan.'); return }
    setBusy(true)
    let ok = 0
    for (let i = 0; i < next.length; i++) {
      const r = await add({ kidId: kidId || null, topic, moduleSlug: next[i].slug, dueOn: iso(addDays(start, slots[i])), note: '' })
      if (r.ok) ok++
    }
    setBusy(false)
    setNotice(ok ? `Planned ${ok} ${ok === 1 ? 'lesson' : 'lessons'} for the week of ${day(iso(start))}.` : 'That didn\u2019t work.')
    await reload()
  }
  async function remove(id: string) {
    const r = await call(`/api/kids/grownup/assignments/${id}`, 'DELETE')
    if (r.ok) await reload()
  }

  function Item({ a }: { a: Assignment }) {
    const m = lookup.get(a.moduleSlug)
    const kids = a.kidId ? family.kids.filter(k => k.id === a.kidId) : family.kids
    const total = m?.lessonIds.length || 0
    const band = bandFromLevel(kids[0]?.gradeBand || 'ELEMENTARY')
    const book = a.topic === 'library'
    return (
      <li className="rounded-xl border-2 border-[var(--border)] p-3">
        <p className="font-black text-[var(--foreground)]">{m?.topic.emoji} {m?.title || a.moduleSlug}</p>
        {a.note && <p className="text-sm font-semibold text-theme-muted">“{a.note}”</p>}
        {book ? <p className="mt-1 text-sm font-bold text-theme-muted">A story to read together · for {kids.map(k => k.nickname).join(', ')}</p> : <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm font-bold text-[var(--foreground)]">
          {kids.map(k => {
            const done = new Set(k.progress.filter(p => p.moduleSlug === a.moduleSlug && p.lessonId !== 'quiz').map(p => p.lessonId)).size
            const quiz = k.progress.some(p => p.moduleSlug === a.moduleSlug && p.lessonId === 'quiz')
            return <span key={k.id}>{avatarEmoji(k.avatar)} {k.nickname}: {done}/{total}{quiz ? ' · quiz done' : ''}</span>
          })}
        </p>}
        <p className="mt-2 flex flex-wrap gap-2">
          {m && !book && <a className={`${btnQuiet} py-1.5 text-sm`} href={kidsUrl(`/kids/grown-ups/teach/${band}/${a.topic}/${a.moduleSlug}`)}>Teaching guide</a>}
          {m && !book && <a className={`${btnQuiet} py-1.5 text-sm`} href={kidsUrl(`/kids/learn/${band}/${a.topic}/${a.moduleSlug}`)}>Lesson</a>}
          {m && book && <a className={`${btnQuiet} py-1.5 text-sm`} href={kidsUrl(`/kids/library/${a.moduleSlug}`)}>Open the book</a>}
          <button type="button" className={`${btnQuiet} py-1.5 text-sm`} onClick={() => remove(a.id)}>Remove</button>
        </p>
      </li>
    )
  }

  return (
    <section className={card}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-black text-[var(--foreground)]">{isThisWeek ? 'This week' : `Week of ${day(iso(week))}`}</h2>
        <div className="flex gap-2">
          <button type="button" className={btnQuiet} onClick={() => setWeek(addDays(week, -7))} aria-label="Previous week">←</button>
          {!isThisWeek && <button type="button" className={btnQuiet} onClick={() => setWeek(mondayOf(new Date()))}>This week</button>}
          <button type="button" className={btnQuiet} onClick={() => setWeek(addDays(week, 7))} aria-label="Next week">→</button>
        </div>
      </div>
      <p className="mt-1 font-semibold text-theme-muted">Your kids see their plan when they sign in, with your note and the day it&apos;s for. Each lesson has a teaching guide for you.</p>

      {thisWeek.length === 0 ? (
        <p className="mt-4 rounded-xl bg-[var(--muted)] p-4 font-semibold text-[var(--foreground)]">Nothing planned for this week yet. Add a lesson, or plan the whole week from one world.</p>
      ) : (
        <ol className="mt-4 space-y-4">
          {days.map(d => {
            const items = thisWeek.filter(a => a.dueOn!.slice(0, 10) === iso(d))
            if (!items.length) return null
            return (
              <li key={iso(d)}>
                <h3 className="mb-2 font-black text-[var(--foreground)]">{weekday(d)}</h3>
                <ul className="grid gap-2 md:grid-cols-2">{items.map(a => <Item key={a.id} a={a} />)}</ul>
              </li>
            )
          })}
        </ol>
      )}
      {undated.length > 0 && (
        <div className="mt-5">
          <h3 className="mb-2 font-black text-[var(--foreground)]">Any day</h3>
          <ul className="grid gap-2 md:grid-cols-2">{undated.map(a => <Item key={a.id} a={a} />)}</ul>
        </div>
      )}

      <div className="mt-6 border-t-2 border-[var(--border)] pt-5">
        {!adding ? (
          <button type="button" className={btnPrimary} onClick={() => setAdding(true)}>+ Add to the plan</button>
        ) : (
          <div>
            <h3 className="font-black text-[var(--foreground)]">Add to the plan</h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <label className="font-bold text-[var(--foreground)]">For
                <select className={`${select} mt-1`} value={kidId} onChange={e => setKidId(e.target.value)}>
                  <option value="">Every kid</option>
                  {family.kids.map(k => <option key={k.id} value={k.id}>{k.nickname}</option>)}
                </select>
              </label>
              <label className="font-bold text-[var(--foreground)]">World
                <select className={`${select} mt-1`} value={topic} onChange={e => { setTopic(e.target.value); setModuleSlug('') }}>
                  {catalog.map(t => <option key={t.topic} value={t.topic}>{t.emoji} {t.name}</option>)}
                </select>
              </label>
            </div>
            {topic !== 'library' && (
              <div className="mt-4 rounded-xl bg-[var(--muted)] p-4">
                <p className="font-bold text-[var(--foreground)]">Quick plan for the week of {day(iso(week))}</p>
                <p className="text-sm font-semibold text-theme-muted">Each lesson takes about 15 minutes. Pick when you teach and we&apos;ll put the next lessons of this world on those days.</p>
                <fieldset className="mt-3 grid gap-2 sm:grid-cols-3">
                  <legend className="sr-only">When do you teach?</legend>
                  {(Object.keys(RHYTHMS) as (keyof typeof RHYTHMS)[]).map(k => (
                    <label key={k} className={`flex cursor-pointer items-start gap-2 rounded-xl border-2 p-3 ${rhythm === k ? 'border-[var(--primary)]' : 'border-[var(--border)]'}`}>
                      <input type="radio" name="rhythm" className="mt-1" checked={rhythm === k} onChange={() => setRhythm(k)} />
                      <span><span className="block font-bold text-[var(--foreground)]">{RHYTHMS[k].label}</span><span className="block text-sm font-semibold text-theme-muted">{RHYTHMS[k].help}</span></span>
                    </label>
                  ))}
                </fieldset>
                <button type="button" className={`${btnQuiet} mt-3`} onClick={planWeek} disabled={busy}>Plan this week</button>
              </div>
            )}
            <p className="mt-4 font-bold text-[var(--foreground)]">{topic === 'library' ? 'Add a book' : 'Or add one lesson'}</p>
            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              <label className="font-bold text-[var(--foreground)] sm:col-span-2">{topic === 'library' ? 'Book' : 'Lesson'}
                <select className={`${select} mt-1`} value={moduleSlug} onChange={e => setModuleSlug(e.target.value)}>
                  <option value="">{topic === 'library' ? 'Pick a book…' : 'Pick a lesson…'}</option>
                  {modules.map(m => <option key={m.slug} value={m.slug}>{m.title}</option>)}
                </select>
              </label>
              <label className="font-bold text-[var(--foreground)]">Day (optional)
                <input type="date" className={`${input} mt-1`} value={dueOn} onChange={e => setDueOn(e.target.value)} />
              </label>
              <label className="font-bold text-[var(--foreground)]">Note for your kids (optional)
                <input className={`${input} mt-1`} maxLength={200} value={note} onChange={e => setNote(e.target.value)} placeholder="Read this one together after lunch!" />
              </label>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" className={btnPrimary} onClick={addOne} disabled={busy || !moduleSlug}>Add to plan</button>
              <button type="button" className={btnQuiet} onClick={() => setAdding(false)}>Done</button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

/** A grown-up's private teaching notes about one kid: a quick line per day, newest first. */
function KidNotes({ kid, reload, setNotice }: { kid: Kid; reload: () => Promise<void>; setNotice: (s: string) => void }) {
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  async function save() {
    setBusy(true)
    const r = await call(`/api/kids/grownup/kids/${kid.id}/notes`, 'POST', { body: text })
    setBusy(false)
    if (r.ok) { setText(''); setNotice(`Note saved for ${kid.nickname}.`); await reload() } else setNotice(r.data.error || 'That didn\u2019t work.')
  }
  async function remove(id: string) {
    const r = await call(`/api/kids/grownup/notes/${id}`, 'DELETE')
    if (r.ok) await reload()
  }
  return (
    <details className="mt-4 rounded-xl border-2 border-[var(--border)] p-3">
      <summary className="cursor-pointer font-black text-[var(--foreground)]">Teaching notes{kid.notes.length ? ` (${kid.notes.length}${kid.notes.length >= 30 ? '+' : ''})` : ''}</summary>
      <p className="mt-2 text-sm font-semibold text-theme-muted">Only you see these. Jot what {kid.nickname} enjoyed, found hard, or asked about. They also go in {kid.nickname}&apos;s printable record.</p>
      <label className="mt-2 block font-bold text-[var(--foreground)]">Today&apos;s note
        <textarea className={`${input} mt-1 min-h-[5rem]`} maxLength={1000} value={text} onChange={e => setText(e.target.value)} placeholder="Loved the worm hunt. Come back to the water cycle next week." />
      </label>
      <button type="button" className={`${btnPrimary} mt-2`} onClick={save} disabled={busy || !text.trim()}>Save note</button>
      {kid.notes.length > 0 && (
        <ul className="mt-3 space-y-2">
          {kid.notes.map(n => (
            <li key={n.id} className="rounded-lg bg-[var(--muted)] p-3">
              <p className="text-sm font-black text-theme-muted">{day(n.onDay)}</p>
              <p className="whitespace-pre-line font-semibold text-[var(--foreground)]">{n.body}</p>
              <button type="button" className="mt-1 text-sm font-bold text-theme-muted underline" onClick={() => remove(n.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </details>
  )
}

function TeachingHelp() {
  return (
    <section className={`${card} grid gap-4 sm:grid-cols-2`}>
      <a href={kidsUrl('/kids/grown-ups/teach')} className="rounded-xl border-2 border-[var(--border)] p-4 hover:bg-[var(--muted)]">
        <span className="block text-lg font-black text-[var(--foreground)]">Teaching guides</span>
        <span className="mt-1 block font-semibold text-theme-muted">A guide for every lesson: what to read, what to ask, what to do away from the screen, and the quiz answers.</span>
      </a>
      <a href={kidsUrl('/kids/grown-ups/teaching-at-home')} className="rounded-xl border-2 border-[var(--border)] p-4 hover:bg-[var(--muted)]">
        <span className="block text-lg font-black text-[var(--foreground)]">Teaching at home</span>
        <span className="mt-1 block font-semibold text-theme-muted">A short guide: a simple week, teaching kids of different ages, and keeping records for your state.</span>
      </a>
    </section>
  )
}

function DangerZone({ reload, setNotice }: { reload: () => Promise<void>; setNotice: (s: string) => void }) {
  async function revoke() {
    if (!window.confirm('Take back consent? This deletes your family classroom, every kid in it, their stars and your plan. It can\u2019t be undone.')) return
    const r = await call('/api/kids/grownup', 'DELETE')
    setNotice(r.ok ? 'Consent taken back. Everything about your kids was deleted.' : r.data.error || 'That didn\u2019t work.')
    if (r.ok) await reload()
  }
  return (
    <section className={`${card} border-red-300`}>
      <h2 className="text-xl font-black text-[var(--foreground)]">Take back consent</h2>
      <p className="mt-1 font-semibold text-theme-muted">Deletes your family classroom and everything we keep about your kids. You can set it up again later.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className={`${btnQuiet} text-red-600`} onClick={revoke}>Take back consent and delete</button>
        <Link href="/kids/privacy" className={btnQuiet}>Kids&apos; privacy notice</Link>
      </div>
    </section>
  )
}
