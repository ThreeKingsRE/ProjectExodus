'use client'

// The home page tour below the hero: start from what people actually say, then let the
// visitor try four small things. Preview builds only for now (see app/page.tsx).
// Nothing typed or picked here is saved or sent anywhere, except the town search.

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PlaceSearch } from '@/components/meetings/PlaceSearch'

const SAID = [
  { say: 'Nobody cares.', answer: 'Be the nobody that’s the somebody who cares.' },
  { say: 'Nobody gives a shit.', answer: 'Then be the nobody who does.' },
  { say: 'Nobody listens.', answer: 'Be the nobody who listens first.' },
  { say: 'What can one person do?', answer: 'Start. Then you’re not just one.' },
  { say: 'Someone should do something.', answer: 'You’re someone.' },
  { say: 'It is what it is.', answer: 'It is what we make it.' },
  { say: 'It’ll never change.', answer: 'Not if every nobody stays home.' },
]

const LEVELS = [
  { name: 'Elementary', text: 'A rain garden is a garden in a low spot. When it rains, water goes there and soaks into the ground instead of making puddles in the street.' },
  { name: 'High school', text: 'A rain garden is a shallow, planted dip that catches runoff from roofs and pavement, so water soaks into the soil instead of rushing into storm drains and streams.' },
  { name: 'College', text: 'A rain garden is a bioretention area: graded to pond runoff briefly, it lets soil and roots filter pollutants and recharge groundwater while cutting peak flow to storm sewers.' },
  { name: 'PhD', text: 'Rain garden performance turns on the ratio of contributing impervious area to surface area, the saturated hydraulic conductivity of the media, ponding depth and drawdown time, with underdrains where native soils infiltrate poorly.' },
]

const MORE = [
  { name: 'Learn', href: '/learn', line: 'Lessons at your level' },
  { name: 'Initiatives', href: '/initiatives', line: 'Plans you can weigh in on' },
  { name: 'Community', href: '/community', line: 'News, talk and work' },
  { name: 'Meetings', href: '/meetings', line: 'Where it gets decided' },
  { name: 'Articles', href: '/articles', line: 'Longer reading' },
  { name: 'Network', href: '/network', line: 'People to build with' },
]

const pill = (on: boolean) => `no-min-size rounded-full border px-4 py-2.5 text-sm font-bold transition-colors ${on ? 'border-[var(--primary)] bg-[var(--primary)]/20' : 'border-[var(--border)] hover:border-[var(--primary)]'} text-[var(--foreground)]`
const go = 'no-min-size mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[var(--primary)]'

function Step({ n, color, title, earned, done, children }: { n: number; color: string; title: string; earned: string; done: boolean; children: React.ReactNode }) {
  return (
    <li className="relative pl-10 sm:pl-[4.5rem]">
      <span aria-hidden className="absolute left-0 top-0 grid h-7 w-7 place-items-center rounded-full border-2 text-sm font-black sm:h-12 sm:w-12 sm:text-lg" style={{ borderColor: color, background: done ? color : 'var(--background)', color: done ? '#14110f' : color }}>{done ? '✓' : n}</span>
      <div className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-[0_30px_60px_-40px_rgba(0,0,0,0.7)] sm:p-8">
        <h3 className="!m-0 text-xl font-extrabold leading-tight text-[var(--foreground)] sm:text-[1.7rem]">{title}</h3>
        {children}
        <p aria-live="polite" className="mt-4 h-4 text-xs font-bold uppercase tracking-widest" style={{ color }}>{done ? earned : ''}</p>
      </div>
    </li>
  )
}

export function YourTurn() {
  const [said, setSaid] = useState(0)
  const [change, setChange] = useState('')
  const [spoke, setSpoke] = useState(false)
  const [copied, setCopied] = useState(false)
  const [vote, setVote] = useState<string | null>(null)
  const [level, setLevel] = useState(1)
  const [learned, setLearned] = useState(false)
  const [searched, setSearched] = useState(false)

  const copy = () => navigator.clipboard?.writeText(change.trim()).then(() => setCopied(true)).catch(() => {})

  return (
    <section aria-label="Your turn" className="bg-[var(--background)] px-3 py-14 text-[var(--foreground)] sm:px-8 sm:py-24">
      <div className="mx-auto max-w-3xl">
        {/* What people say */}
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--muted-foreground)]">Ever said this? Tap one.</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {SAID.map((s, i) => <button key={s.say} type="button" title="See what we’d say back" aria-pressed={said === i} onClick={() => setSaid(i)} className={pill(said === i)}>{s.say}</button>)}
          </div>
          <div aria-live="polite" className="mt-8 flex min-h-[7.5rem] flex-col items-center justify-center sm:min-h-[10rem]">
            <p className="text-lg italic text-[var(--muted-foreground)] line-through decoration-[#c24f31] decoration-2">“{SAID[said].say}”</p>
            <p className="mt-2 max-w-2xl text-balance text-3xl font-black leading-[1.08] tracking-tight sm:text-5xl">{SAID[said].answer}</p>
          </div>
        </div>

        <p className="mt-12 text-center text-sm text-[var(--muted-foreground)] sm:text-base">Four small moves. Try them right here, no account needed.</p>
        <ol className="mt-6 list-none space-y-6 p-0 sm:space-y-9">
          <Step n={1} color="#5fbf72" title="What would you change about where you live?" earned="You spoke up" done={spoke}>
            <form className="mt-4 flex flex-col gap-2 sm:flex-row" onSubmit={(e) => { e.preventDefault(); if (change.trim()) setSpoke(true) }}>
              <input value={change} onChange={(e) => { setChange(e.target.value); setSpoke(false); setCopied(false) }} maxLength={280} aria-label="What would you change?" placeholder="The bus never comes…" className="min-w-0 flex-1 rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[16px] outline-none focus:border-[var(--primary)]" />
              <button type="submit" title="Nothing is saved until you choose to post it" className="rounded-xl bg-[#e0701f] px-5 py-3 text-sm font-extrabold text-[#1b120a]">Say it</button>
            </form>
            {spoke && (
              <div className="mt-4">
                <p className="text-base font-bold">Heard. That’s where every plan here starts.</p>
                <p className="mt-1 text-sm text-[var(--muted-foreground)]">Nothing has been saved. Copy it and post it where others can answer.</p>
                <div className="flex flex-wrap gap-4">
                  <button type="button" onClick={copy} title="Copy your words" className={go}>{copied ? 'Copied ✓' : 'Copy my words'}</button>
                  <Link href="/community/discussions" title="Open the discussion board" className={go}>Post it <ArrowRight className="h-4 w-4" aria-hidden /></Link>
                </div>
              </div>
            )}
          </Step>

          <Step n={2} color="#46b3b3" title="Judge a real plan" earned="You weighed in" done={vote !== null}>
            <img src="/images/riverknoll-renewal/accessible-front-door-tour-detail-20261214.webp" alt="Concept illustration of an accessible front door in the Riverknoll Renewal proposal" loading="lazy" className="mt-4 aspect-[4/3] w-full rounded-xl object-cover sm:aspect-[16/8]" />
            <p className="mt-1.5 text-xs text-[var(--muted-foreground)]">Riverknoll Renewal, a student proposal · concept illustration</p>
            <p className="mt-3 text-base font-bold">Would you live here?</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {['Yes', 'Yes, but…', 'No'].map((v) => <button key={v} type="button" title="Just for you: this tap isn’t counted" aria-pressed={vote === v} onClick={() => setVote(v)} className={pill(vote === v)}>{v}</button>)}
            </div>
            {vote && <Link href="/initiatives/riverknoll-renewal" title="Read the proposal and answer its survey" className={go}>{vote === 'Yes' ? 'Tell them what you like' : 'Tell them what you’d change'} <ArrowRight className="h-4 w-4" aria-hidden /></Link>}
          </Step>

          <Step n={3} color="#e8925f" title="Understand one thing, your way" earned="You learned something" done={learned}>
            <div className="mt-4 flex flex-wrap gap-2">
              {LEVELS.map((l, i) => <button key={l.name} type="button" title={`Read it at ${l.name} level`} aria-pressed={level === i} onClick={() => { setLevel(i); setLearned(true) }} className={pill(level === i)}>{l.name}</button>)}
            </div>
            <p className="mt-4 min-h-[6.5rem] text-base leading-7 sm:min-h-[3.5rem]">{LEVELS[level].text}</p>
            <Link href="/learn" title="Free lessons on food, water and energy" className={go}>More lessons <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </Step>

          <Step n={4} color="#b48ad6" title="Find the room where it gets decided" earned="You know where to show up" done={searched}>
            <div className="mt-4" onChange={() => setSearched(true)}>
              <PlaceSearch placeholder="Type your town" />
            </div>
            <p className="mt-2 text-sm text-[var(--muted-foreground)]">Town boards, councils, school boards: when they meet and how to join.</p>
          </Step>
        </ol>

        {/* The call */}
        <div className="mt-12 rounded-3xl px-5 py-10 text-center text-[#fff5ea] sm:mt-20 sm:px-10 sm:py-16" style={{ background: 'linear-gradient(135deg, #2f5f37, #7a3a24)' }}>
          <h2 className="!m-0 text-balance text-[1.75rem] font-black leading-[1.1] !text-[#fff5ea] sm:text-5xl">Nobody’s coming to fix it.<br />Be the nobody that’s the somebody who cares.</h2>
          <p className="mt-4 text-sm text-[#f3e2d4] sm:text-lg">Be as big a part of changing the world as you want to be.</p>
          <div className="mt-6 flex flex-col justify-center gap-2.5 sm:flex-row">
            <Link href="/auth/signup" title="Free account" className="rounded-xl bg-[#fff5ea] px-6 py-3.5 text-sm font-extrabold !text-[#2a1c12]">Make your first move</Link>
            <Link href="/initiatives" title="See initiatives and start your own" className="rounded-xl border border-white/45 px-6 py-3.5 text-sm font-bold !text-[#fff5ea]">Start an initiative</Link>
          </div>
        </div>

        {/* The quick intro to everything else */}
        <ul className="mt-10 grid list-none grid-cols-2 gap-2.5 p-0 sm:grid-cols-3">
          {MORE.map((m) => (
            <li key={m.name}>
              <Link href={m.href} title={m.line} className="block h-full rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 hover:border-[var(--primary)]">
                <span className="block text-sm font-extrabold">{m.name}</span>
                <span className="block text-xs text-[var(--muted-foreground)]">{m.line}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
