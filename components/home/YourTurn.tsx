'use client'

// The home page tour below the hero: start from what people actually say, then let the
// visitor try four small things. Preview builds only for now (see app/page.tsx).
// The question card saves to a survey (app/api/community-question); the other taps are not saved.

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import qrcode from 'qrcode-generator'
import { ArrowRight, BookOpen, Fish, GraduationCap, Hammer, Home, Landmark, MessageCircle, MessageSquare, Share2, Trophy, type LucideIcon } from 'lucide-react'
import { PlaceSearch } from '@/components/meetings/PlaceSearch'

const LEVELS = [
  { name: 'Elementary', text: 'A rain garden is a garden in a low spot. When it rains, water goes there and soaks into the ground instead of making puddles in the street.' },
  { name: 'High school', text: 'A rain garden is a shallow, planted dip that catches runoff from roofs and pavement, so water soaks into the soil instead of rushing into storm drains and streams.' },
  { name: 'College', text: 'A rain garden is a bioretention area: graded to pond runoff briefly, it lets soil and roots filter pollutants and recharge groundwater while cutting peak flow to storm sewers.' },
  { name: 'PhD', text: 'Rain garden performance turns on the ratio of contributing impervious area to surface area, the saturated hydraulic conductivity of the media, ponding depth and drawdown time, with underdrains where native soils infiltrate poorly.' },
]

// The rest of the site, each card answering something people say.
const ROOMS: { said?: string; does?: string; title: string; line: string; tag: string; href: string; icon: LucideIcon; rgb: string; wide?: boolean }[] = [
  { said: 'Nobody will listen.', does: 'listen', title: 'Say it out loud', line: 'Talk in the forum, comment on plans, read what’s happening.', tag: 'Community', href: '/community', icon: MessageCircle, rgb: '224,104,70' },
  { said: 'Nobody cares.', does: 'care', title: 'Find your people', line: 'Find members by their profiles and get in touch about a project.', tag: 'Network', href: '/network', icon: Share2, rgb: '70,179,179' },
  { said: 'Nobody notices.', does: 'notice', title: 'We notice', line: 'Points, badges and streaks for showing up.', tag: 'Achievements', href: '/dashboard', icon: Trophy, rgb: '232,170,70' },
  { title: 'Make your mark', line: 'Design your own fish, fill your tank, and use it to network with people.', tag: 'My Tank', href: '/my/volition', icon: Fish, rgb: '95,191,114' },
  { said: 'Nobody will read it.', does: 'read it', title: 'Write it anyway', line: 'Read articles and case studies on food, water and energy, or write your own.', tag: 'Articles', href: '/articles', icon: BookOpen, rgb: '180,138,214', wide: true },
]

const pill = (on: boolean) => `no-min-size rounded-full border px-3.5 py-2 text-sm font-bold transition-colors ${on ? 'border-[var(--primary)] bg-[var(--primary)]/20' : 'border-[var(--border)] hover:border-[var(--primary)]'} text-[var(--foreground)]`
const go = 'no-min-size mt-3 inline-flex items-center gap-1.5 text-sm font-bold'
const field = 'w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[16px] text-[var(--foreground)] outline-none focus:border-[var(--primary)]'

/** What people say. For a signed-in member it turns into what they, by account name, do about it. */
function Flip({ said, does, rgb }: { said: string; does: string; rgb: string }) {
  const { data } = useSession()
  const who = data?.user?.name?.trim()
  const ref = useRef<HTMLParagraphElement>(null)
  const [turned, setTurned] = useState(false)
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    const seen = new IntersectionObserver(([e]) => {
      clearTimeout(timer)
      if (e.isIntersecting) timer = setTimeout(() => { setTurned(true); seen.disconnect() }, 1800)
    }, { threshold: 1 })
    if (ref.current) seen.observe(ref.current)
    return () => { clearTimeout(timer); seen.disconnect() }
  }, [who])
  if (!who) return <p title="Sign in and your name takes Nobody’s place" className="relative mt-3 text-xs italic text-[var(--muted-foreground)] md:text-sm">“{said}”</p>
  const line = 'col-start-1 row-start-1 transition duration-700 motion-reduce:transition-none'
  return (
    <p ref={ref} title={`People say “${said}” ${who} does ${does}.`} className="relative mt-3 grid break-words text-xs md:text-sm">
      <span aria-hidden={turned} className={`${line} italic text-[var(--muted-foreground)] ${turned ? '-translate-y-2 opacity-0' : ''}`}>“{said}”</span>
      <span aria-hidden={!turned} className={`${line} font-extrabold ${turned ? '' : 'translate-y-2 opacity-0'}`} style={{ color: `color-mix(in srgb, rgb(${rgb}) 45%, var(--foreground))` }}>{who} does {does}.</span>
    </p>
  )
}

/** A card of the grid: tinted in its own colour, with a big faint icon behind it. */
function Card({ rgb, icon: Icon, tag, said, does, title, className = '', children }: { rgb: string; icon: LucideIcon; tag: string; said?: string; does?: string; title: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={`group relative flex flex-col rounded-2xl border border-[var(--border)] p-4 transition-shadow duration-300 hover:shadow-[0_14px_36px_-16px_rgba(0,0,0,0.6)] md:p-6 ${className}`}
      style={{ background: `linear-gradient(145deg, rgba(${rgb},0.16), rgba(${rgb},0.04) 55%, transparent), var(--card)` }}>
      <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
        <Icon className="absolute -right-4 -top-4 h-28 w-28 rotate-12 opacity-[0.09] transition-transform duration-500 group-hover:rotate-0" style={{ color: `rgb(${rgb})` }} />
      </span>
      <div className="relative flex items-center gap-2.5">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl" style={{ background: `rgba(${rgb},0.15)` }}><Icon className="h-5 w-5" style={{ color: `color-mix(in srgb, rgb(${rgb}) 65%, var(--foreground))` }} aria-hidden /></span>
        <span className="rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider" style={{ background: `rgba(${rgb},0.16)`, color: `color-mix(in srgb, rgb(${rgb}) 45%, var(--foreground))` }}>{tag}</span>
      </div>
      {said && does && <Flip said={said} does={does} rgb={rgb} />}
      <h3 className={`!m-0 ${said ? '' : '!mt-3'} relative text-lg font-extrabold leading-tight text-[var(--foreground)] md:text-xl`}>{title}</h3>
      <div className="relative mt-1.5 flex flex-1 flex-col">{children}</div>
    </div>
  )
}

const SITE = 'https://www.projxodus.com'
const INVITE = 'Somebody CAN change it. Come be the somebody who does:'

/** For members: the two quickest ways to bring someone else in. */
function Invite() {
  const [copied, setCopied] = useState(false)
  // Drawn here in the browser, so a scan goes straight to the site with no QR service in between.
  const [code] = useState(() => {
    const qr = qrcode(0, 'M')
    qr.addData(SITE, 'Byte')
    qr.make()
    return `data:image/svg+xml,${encodeURIComponent(qr.createSvgTag({ cellSize: 8, margin: 16, scalable: true }))}`
  })
  const share = async () => {
    if (navigator.share) {
      await navigator.share({ title: 'Project Exodus', text: INVITE, url: SITE }).catch(() => {})
      return
    }
    await navigator.clipboard.writeText(`${INVITE} ${SITE}`).then(() => setCopied(true)).catch(() => window.prompt('Copy this link', SITE))
  }
  const button = 'no-min-size inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-base font-extrabold sm:w-64'
  return (
    <div className="mx-auto mt-8 grid max-w-2xl items-center gap-6 sm:grid-cols-2 sm:gap-0">
      <div className="flex flex-col items-center gap-2 sm:pr-6">
        <img src={code} alt="QR code for projxodus.com" title="Let someone scan this to open the site" width={160} height={160} className="h-40 w-40 rounded-xl bg-white" />
        <p className="text-sm font-bold">Let them scan it</p>
      </div>
      <div className="flex flex-col items-center gap-3 sm:border-l sm:pl-6" style={{ borderColor: 'rgba(255,245,234,0.3)' }}>
        <button type="button" onClick={share} title="Send the site link to someone" className={`${button} bg-[#fff5ea] text-[#2a1c12]`}><Share2 className="h-5 w-5" aria-hidden /> <span aria-live="polite">{copied ? 'Link copied' : 'Share the link'}</span></button>
        <a href={`sms:?&body=${encodeURIComponent(`${INVITE} ${SITE}`)}`} title="Opens a text message with the link" className={`${button} border !text-[#fff5ea]`} style={{ borderColor: 'rgba(255,245,234,0.65)' }}><MessageSquare className="h-5 w-5" aria-hidden /> Text a friend</a>
      </div>
    </div>
  )
}

export function YourTurn() {
  const { status } = useSession()
  const [change, setChange] = useState('')
  const [why, setWhy] = useState('')
  const [town, setTown] = useState('')
  const [website, setWebsite] = useState('')
  const [sent, setSent] = useState<'saved' | 'preview' | null>(null)
  const [sending, setSending] = useState(false)
  const [problem, setProblem] = useState('')
  const [vote, setVote] = useState<string | null>(null)
  const [level, setLevel] = useState(1)

  const send = async (e: React.FormEvent) => {
    e.preventDefault()
    if (sending || !change.trim() || !why.trim()) return
    setSending(true)
    setProblem('')
    try {
      const res = await fetch('/api/community-question', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ change, why, town, website }) })
      const json = await res.json().catch(() => null)
      if (res.ok && json?.success) setSent(json.preview ? 'preview' : 'saved')
      else setProblem(res.status === 429 ? 'You’ve sent a few already. Try again in an hour.' : json?.error ?? 'That didn’t send. Your words are still here, so try again in a minute.')
    } catch {
      setProblem('That didn’t send. Your words are still here, so try again in a minute.')
    }
    setSending(false)
  }
  const another = () => { setChange(''); setWhy(''); setSent(null) }

  return (
    <section aria-label="Your turn" className="bg-[var(--background)] px-3 py-14 text-[var(--foreground)] sm:px-8 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="!mx-auto !my-0 max-w-3xl text-balance text-center text-3xl font-black leading-[1.08] tracking-tight sm:text-5xl">Be the nobody that’s the somebody who does.</h2>

        <div className="mt-10 grid grid-cols-2 gap-2.5 md:gap-4 lg:grid-cols-3">
          {/* The big card: one question for every first-timer */}
          <Card rgb="95,191,114" icon={Home} tag="Start here · no account" said="Nobody ever asks me." does="ask" title="We’re asking." className="col-span-2 lg:row-span-2">
            {sent ? (
              <div role="status" className="mt-4 rounded-xl border border-dashed border-[var(--border)] p-5">
                <p className="text-lg font-bold">Heard. Thank you.</p>
                <p className="mt-1 text-sm text-[var(--muted-foreground)]">{sent === 'preview' ? 'This is a test copy of the site, so your answer was not saved.' : 'Your answer is in. It helps us pick which problems to work on.'}</p>
                <button type="button" title="Tell us something else" onClick={another} className={`${go} text-[var(--primary)]`}>Add another</button>
              </div>
            ) : (
              <form className="flex flex-1 flex-col gap-3" onSubmit={send}>
                <label className="flex flex-1 flex-col">
                  <span className="mb-1.5 block text-base font-bold md:text-lg">If you could change one thing in the community around you, what would it be?</span>
                  <textarea required rows={3} maxLength={500} value={change} onChange={(e) => setChange(e.target.value)} placeholder="The bus never comes on our side of town…" className={`${field} flex-1 resize-none`} />
                </label>
                <label className="flex flex-1 flex-col">
                  <span className="mb-1.5 block text-base font-bold md:text-lg">Why?</span>
                  <textarea required rows={3} maxLength={500} value={why} onChange={(e) => setWhy(e.target.value)} placeholder="People miss work because of it…" className={`${field} flex-1 resize-none`} />
                </label>
                <input tabIndex={-1} autoComplete="off" aria-hidden value={website} onChange={(e) => setWebsite(e.target.value)} name="website" className="hidden" />
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input maxLength={100} value={town} onChange={(e) => setTown(e.target.value)} aria-label="Your town (optional)" placeholder="Your town (optional)" className={field} />
                  <button type="submit" disabled={sending} title="No account or name needed" className="shrink-0 whitespace-nowrap rounded-xl bg-[#e0701f] px-7 py-3 text-sm font-extrabold text-[#1b120a] disabled:opacity-60">{sending ? 'Sending…' : 'Send it'}</button>
                </div>
                {problem && <p role="alert" className="text-sm font-bold text-[#e0684a]">{problem}</p>}
                <p className="text-xs text-[var(--muted-foreground)]">No name needed. The student team reads these to find problems worth solving, so leave out anything private. <Link href="/privacy" className="underline">Privacy</Link></p>
              </form>
            )}
          </Card>

          <Card rgb="224,104,70" icon={Hammer} tag="Initiatives" said="Nobody’s trying to solve it." does="try to solve it" title="Turn yours into action" className="col-span-2 sm:col-span-1">
            <img src="/images/riverknoll-renewal/accessible-front-door-tour-detail-20261214.webp" alt="Concept illustration from the Riverknoll Renewal proposal" loading="lazy" className="mt-2 aspect-[16/9] w-full rounded-lg object-cover" />
            <p className="mt-1 text-[11px] text-[var(--muted-foreground)]">Riverknoll Renewal, a student proposal · concept illustration</p>
            <p className="mt-2 text-sm font-bold">Would you live here?</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {['Yes', 'Yes, but…', 'No'].map((v) => <button key={v} type="button" title="Just for you: this tap isn’t counted" aria-pressed={vote === v} onClick={() => setVote(v)} className={pill(vote === v)}>{v}</button>)}
            </div>
            <Link href="/initiatives/riverknoll-renewal" title="Read the proposal and answer its survey" className={`${go} text-[var(--primary)]`}>{vote === null ? 'See the plan' : vote === 'Yes' ? 'Tell them what you like' : 'Tell them what you’d change'} <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </Card>

          <Card rgb="70,179,179" icon={GraduationCap} tag="Learning Academy" said="Nobody taught me." does="teach" title="Learn it your way" className="col-span-2 sm:col-span-1">
            <div className="mt-1 flex flex-wrap gap-1.5">
              {LEVELS.map((l, i) => <button key={l.name} type="button" title={`Read it at ${l.name} level`} aria-pressed={level === i} onClick={() => setLevel(i)} className={pill(level === i)}>{l.name}</button>)}
            </div>
            <p className="mt-2 text-sm leading-6">{LEVELS[level].text}</p>
            <Link href="/learn" title="Free lessons on food, water and energy" className={`${go} text-[var(--primary)]`}>More lessons <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </Card>

          <Card rgb="180,138,214" icon={Landmark} tag="Meetings" said="Nobody told me there was a meeting." does="tell you" title="Find the room" className="col-span-2">
            <p className="mb-3 text-sm text-[var(--muted-foreground)]">Town boards, councils, school boards. Meetings are added by members: when they are and how to join.</p>
            <PlaceSearch placeholder="Type your town" />
          </Card>

          {ROOMS.map((r) => (
            <Link key={r.href} href={r.href} title={r.line} className={r.wide ? 'col-span-2 lg:col-span-3' : ''}>
              <Card rgb={r.rgb} icon={r.icon} tag={r.tag} said={r.said} does={r.does} title={r.title} className="h-full">
                <p className="text-sm leading-snug text-[var(--muted-foreground)]">{r.line}</p>
              </Card>
            </Link>
          ))}
        </div>

        {/* The call */}
        <div className="mt-12 rounded-3xl px-5 py-10 text-center text-[#fff5ea] sm:mt-20 sm:px-10 sm:py-16" style={{ background: 'linear-gradient(135deg, #2f5f37, #7a3a24)' }}>
          <h2 className="!mx-auto !my-0 max-w-3xl text-balance text-[1.6rem] font-black leading-[1.15] !text-[#fff5ea] sm:text-[2.5rem]">Somebody CAN change it. BE the somebody who does.</h2>
          {status === 'authenticated' ? <Invite /> : <Link href="/auth/signup" title="Make a free account" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#fff5ea] px-10 py-4 text-base font-extrabold !text-[#2a1c12] sm:w-auto">Sign up free <ArrowRight className="h-5 w-5" aria-hidden /></Link>}
        </div>
      </div>
    </section>
  )
}
