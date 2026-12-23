'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { avatarEmoji } from '@/lib/kids/avatars'
import { refreshKid } from './useKid'
import { forgetKidPlan } from './KidPlan'
import { GrownUpsLink } from './GrownUpsLink'

const CODE_KEY = 'kx_family_code'
type Kid = { id: string; nickname: string; avatar: string }

async function post(url: string, body: unknown) {
  const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  const d = await r.json().catch(() => ({}))
  return { ok: r.ok && d.success !== false, data: d as { error?: string; kids?: Kid[] } }
}

/** Family code, then the kid's picture, then their 4-number PIN on a big keypad. */
export function KidSignIn() {
  const router = useRouter()
  const [code, setCode] = useState('')
  const [remember, setRemember] = useState(true)
  const [kids, setKids] = useState<Kid[] | null>(null)
  const [kid, setKid] = useState<Kid | null>(null)
  const [pin, setPin] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CODE_KEY)
      if (saved) { setCode(saved); void findFamily(saved, true) }
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function findFamily(c = code, quiet = false) {
    setBusy(true); setError('')
    const r = await post('/api/kids/signin/family', { familyCode: c })
    setBusy(false)
    if (!r.ok) { if (!quiet) setError(r.data.error || 'Hmm, that didn\u2019t work.'); return }
    setKids(r.data.kids || [])
    try { if (remember) localStorage.setItem(CODE_KEY, c.toUpperCase().replace(/[^A-Z0-9]/g, '')); else localStorage.removeItem(CODE_KEY) } catch {}
  }

  async function tryPin(p: string) {
    if (!kid) return
    setBusy(true); setError('')
    const r = await post('/api/kids/signin', { familyCode: code, kidId: kid.id, pin: p })
    setBusy(false)
    if (!r.ok) { setError(r.data.error || 'Try again!'); setPin(''); return }
    refreshKid(); forgetKidPlan()
    router.push('/kids')
  }

  function press(d: string) {
    if (busy) return
    const p = (pin + d).slice(0, 4)
    setPin(p)
    if (p.length === 4) void tryPin(p)
  }

  return (
    <div className="kids-card mx-auto max-w-xl p-6 sm:p-8 text-center">
      {!kids && (
        <form onSubmit={e => { e.preventDefault(); void findFamily() }}>
          <p className="text-6xl" aria-hidden="true">🏡</p>
          <h1 className="mt-2 text-3xl font-black text-[var(--foreground)]">What&apos;s your family code?</h1>
          <p className="mt-1 font-semibold text-theme-muted">Your grown-up has it. It has 8 letters and numbers.</p>
          <label htmlFor="family-code" className="sr-only">Family code</label>
          <input id="family-code" value={code} onChange={e => setCode(e.target.value.toUpperCase())} maxLength={12} autoComplete="off" autoCapitalize="characters" spellCheck={false}
            className="mt-5 w-full rounded-2xl border-4 border-[var(--border)] bg-[var(--background)] px-4 py-4 text-center font-mono text-3xl font-black tracking-[0.3em] text-[var(--foreground)] focus:border-[var(--primary)] focus:outline-none"
            placeholder="ABCD2345" />
          <label className="mt-3 inline-flex items-center gap-2 font-bold text-theme-muted">
            <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} className="h-5 w-5" /> Remember my family on this device
          </label>
          <div><button type="submit" disabled={busy} className="kids-big-btn mt-5">Let&apos;s go! 🚀</button></div>
        </form>
      )}

      {kids && !kid && (
        <div>
          <h1 className="text-3xl font-black text-[var(--foreground)]">Who&apos;s exploring today?</h1>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-4">
            {kids.map(k => (
              <button key={k.id} type="button" onClick={() => { setKid(k); setPin(''); setError('') }} className="kids-card group flex flex-col items-center p-4">
                <span className="kids-wiggle-hover text-6xl" aria-hidden="true">{avatarEmoji(k.avatar)}</span>
                <span className="mt-2 text-lg font-black text-[var(--foreground)]">{k.nickname}</span>
              </button>
            ))}
          </div>
          <button type="button" onClick={() => { setKids(null); try { localStorage.removeItem(CODE_KEY) } catch {} }} className="mt-6 font-bold text-theme-primary underline kids-inline-link">Use a different family code</button>
        </div>
      )}

      {kid && (
        <div>
          <p className="text-7xl" aria-hidden="true">{avatarEmoji(kid.avatar)}</p>
          <h1 className="mt-2 text-3xl font-black text-[var(--foreground)]">Hi {kid.nickname}! Type your secret numbers.</h1>
          <div className="mt-4 flex justify-center gap-3" aria-label={`${pin.length} of 4 numbers typed`}>
            {[0, 1, 2, 3].map(i => (
              <span key={i} className={`h-6 w-6 rounded-full border-4 ${i < pin.length ? 'bg-theme-primary border-[var(--primary)]' : 'border-[var(--border)]'}`} />
            ))}
          </div>
          <div className="mx-auto mt-5 grid max-w-xs grid-cols-3 gap-3">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(d => (
              <button key={d} type="button" onClick={() => press(d)} disabled={busy} className="kids-card h-16 text-3xl font-black text-[var(--foreground)]">{d}</button>
            ))}
            <button type="button" onClick={() => setPin(pin.slice(0, -1))} className="kids-card h-16 text-2xl" aria-label="Delete">⌫</button>
            <button type="button" onClick={() => press('0')} disabled={busy} className="kids-card h-16 text-3xl font-black text-[var(--foreground)]">0</button>
            <button type="button" onClick={() => { setKid(null); setPin(''); setError('') }} className="kids-card h-16 text-2xl" aria-label="Pick someone else">👥</button>
          </div>
        </div>
      )}

      {error && <p role="alert" className="kids-pop mt-5 rounded-2xl bg-amber-100 p-3 font-bold text-amber-950">{error}</p>}
      <p className="mt-6 text-sm font-semibold text-theme-muted">
        Grown-up? You sign in on the main site, not here. <GrownUpsLink className="kids-inline-link text-theme-primary underline">Open your Kids page</GrownUpsLink>
      </p>
    </div>
  )
}
