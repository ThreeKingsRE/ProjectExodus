'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { refreshKid } from './useKid'
import { forgetKidPlan } from './KidPlan'
import { GrownUpsLink } from './GrownUpsLink'

/**
 * Pages opened from a one-time link: the token is in the #fragment (never sent to the server or
 * other sites). We take it out of the address bar first, then post it once.
 */
export function HashAction({ kind }: { kind: 'kid-link' | 'consent' }) {
  const [state, setState] = useState<'working' | 'ok' | 'error'>('working')
  const [message, setMessage] = useState('')
  const [name, setName] = useState('')
  const ran = useRef(false)
  useEffect(() => {
    if (ran.current) return
    ran.current = true
    const token = new URLSearchParams(window.location.hash.slice(1)).get('t') || ''
    history.replaceState(null, '', window.location.pathname)
    if (!token) { setState('error'); setMessage('This link is missing a piece.'); return }
    const url = kind === 'kid-link' ? '/api/kids/signin/link' : '/api/kids/grownup/consent/confirm'
    fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token }) })
      .then(r => r.json().then(d => ({ ok: r.ok && d.success !== false, d })))
      .then(({ ok, d }) => {
        if (!ok) { setState('error'); setMessage(d.error || 'That didn\u2019t work.'); return }
        if (kind === 'kid-link') { refreshKid(); forgetKidPlan(); setName(d.kid?.nickname || '') }
        setState('ok')
      })
      .catch(() => { setState('error'); setMessage('We couldn\u2019t reach Projxodus. Check the internet and open the link again.') })
  }, [kind])

  return (
    <div className="kids-card kids-pop mx-auto max-w-xl p-8 text-center">
      {state === 'working' && <p className="text-2xl font-black text-[var(--foreground)]">✨ One moment…</p>}
      {state === 'ok' && kind === 'kid-link' && (
        <>
          <p className="text-7xl" aria-hidden="true">🎉</p>
          <h1 className="mt-2 text-3xl font-black text-[var(--foreground)]">You&apos;re in{name ? `, ${name}` : ''}!</h1>
          <Link href="/kids" className="kids-big-btn mt-6">Go to the playground 🛝</Link>
        </>
      )}
      {state === 'ok' && kind === 'consent' && (
        <>
          <p className="text-7xl" aria-hidden="true">✅</p>
          <h1 className="mt-2 text-3xl font-black text-[var(--foreground)]">Consent confirmed</h1>
          <p className="mt-2 font-semibold text-theme-muted">Thank you. We sent you a confirmation email that says how to take consent back. You can add your kids now.</p>
          <GrownUpsLink className="kids-big-btn mt-6">Add my kids</GrownUpsLink>
        </>
      )}
      {state === 'error' && (
        <>
          <p className="text-7xl" aria-hidden="true">🙈</p>
          <h1 className="mt-2 text-2xl font-black text-[var(--foreground)]">{message}</h1>
          {kind === 'kid-link'
            ? <Link href="/kids/signin" className="kids-big-btn mt-6">Sign in another way</Link>
            : <GrownUpsLink className="kids-big-btn mt-6">Open my Kids page</GrownUpsLink>}
        </>
      )}
    </div>
  )
}
