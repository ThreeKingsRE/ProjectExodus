'use client'

// Current Events as a newspaper front page (preview only; see app/community/page.tsx).

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { StopThePresses, COLUMNS, type Story } from './StopThePresses'
import type { WorkPost } from '@/components/career/WorkCard'
import type { NewsItem } from '@/lib/news/feeds'

interface HubItem { id: string; category: string; title: string; preview: string; userName: string; targetUrl: string }

/** Which column of the paper each kind of activity falls down. */
const COLUMN_OF: Record<string, number> = { projects: 0, discussions: 1, members: 1, events: 1, articles: 3 }

export function Chronicle({ news, careerPosts }: { news: NewsItem[]; careerPosts: WorkPost[] }) {
  const { status } = useSession()
  const guest = status !== 'authenticated'
  const [items, setItems] = useState<HubItem[]>([])
  const [today, setToday] = useState('')
  // The game is for computers only: a wide screen with a mouse. It is never mounted on phones or tablets.
  const [desktop, setDesktop] = useState(false)
  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)')
    const update = () => setDesktop(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  // One read when the page opens: nothing polls.
  useEffect(() => {
    setToday(new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }))
    fetch('/api/discussions/hub?limit=40').then(r => r.json()).then(j => { if (j.success) setItems(j.data.items) }).catch(() => {})
  }, [])

  const stories = useMemo<Story[]>(() => {
    const columns: Story[][] = COLUMNS.map(() => [])
    const titles = new Set<string>()
    for (const it of items) {
      if (!/ shared a post$/.test(it.title)) { if (titles.has(it.title)) continue; titles.add(it.title) }
      const column = COLUMN_OF[it.category] ?? 1
      columns[column].push({ id: it.id, column, title: / shared a post$/.test(it.title) && it.preview ? it.preview : it.title, byline: it.userName, href: it.targetUrl === '/social' ? '/community/discussions' : it.targetUrl.replace(/^\/community\/projects\//, '/initiatives/'), external: false })
    }
    news.forEach(n => columns[2].push({ id: n.url, column: 2, title: n.title, byline: n.source, href: n.url, external: true }))
    careerPosts.forEach(p => columns[3].push({ id: p.id, column: 3, title: p.title ?? 'New work', byline: p.author?.name ?? 'A member', href: p.author?.handle ? `/career/${p.author.handle}` : '/my/career', external: false }))
    // Deal them out one column at a time so no column starves.
    const longest = Math.max(0, ...columns.map(c => c.length))
    return Array.from({ length: longest }, (_, i) => columns.flatMap(c => c[i] ? [c[i]] : [])).flat()
  }, [items, news, careerPosts])

  const lead = items.find(it => it.category === 'discussions' && it.preview)

  return (
    <div className="min-h-screen px-2 py-4 sm:px-6 sm:py-8" style={{ background: 'var(--background)' }}>
      <article className="mx-auto max-w-5xl bg-[#f6efe0] px-3 py-5 text-[#2b2118] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)] sm:px-8 sm:py-8">
        <header className="text-center">
          <p className="flex justify-between border-b border-[#2b2118] pb-1 font-serif text-[10px] uppercase tracking-[0.18em] sm:text-xs"><span>Vol. 1</span><span>{today}</span><span>Free</span></p>
          <h1 className="!my-2 font-serif !text-[#2b2118]" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 900, fontSize: 'clamp(2rem, 8.5vw, 4.5rem)', lineHeight: 1 }}>The Exodus Chronicle</h1>
          <p className="border-y-[3px] border-double border-[#2b2118] py-1 font-serif text-xs italic sm:text-sm">Written by nobodies who showed up</p>
        </header>

        <div className="mt-4 grid gap-4 sm:grid-cols-[1.6fr_1fr] sm:divide-x sm:divide-[#2b2118]/30">
          <div>
            <p className="font-serif text-[11px] font-black uppercase tracking-[0.2em] text-[#b3261e]">Front page</p>
            <h2 className="!m-0 !mt-1 font-serif !text-[#2b2118]" style={{ fontSize: 'clamp(1.5rem, 4.5vw, 2.4rem)', lineHeight: 1.08, fontWeight: 900 }}>Students draw their own plan for Riverknoll</h2>
            <p className="mt-2 font-serif text-sm leading-6">Three homes with the roof lifted off, the costs written down, and a survey that asks what you would change.</p>
            <Link href="/initiatives/riverknoll-renewal" className="no-min-size mt-1 inline-block font-serif text-sm font-bold underline underline-offset-4">Read it and have your say</Link>
          </div>
          <img src="/images/riverknoll-renewal/axon-accessible-apartment-20261228-small.webp" alt="Cutaway of the accessible apartment in the Riverknoll proposal" className="w-full border border-[#2b2118]/40 bg-white sm:pl-0" />
        </div>

        <div className="mt-5">
          {desktop ? <StopThePresses stories={stories} guest={guest} /> : (
            <section aria-label="Latest from the community" className="border-y-[3px] border-double border-[#2b2118] py-3">
              <h2 className="!m-0 font-serif text-xl font-black !text-[#2b2118]">Fresh off the press</h2>
              <ul className="list-none p-0 sm:columns-2 sm:gap-6">
                {stories.filter(s => !s.external).slice(0, 8).map(s => {
                  const locked = guest && s.href.startsWith('/community')
                  return (
                    <li key={s.id} className="break-inside-avoid border-b border-[#2b2118]/20 py-2 last:border-b-0">
                      <Link href={locked ? '/auth/signin?callbackUrl=/community' : s.href} className="no-min-size block">
                        <span className="block text-[10px] font-bold uppercase tracking-widest" style={{ color: COLUMNS[s.column].ink }}>{COLUMNS[s.column].name}</span>
                        <span className="line-clamp-2 font-serif text-sm font-bold leading-snug">{s.title}</span>
                        <span className="block text-[11px] text-[#6d5f52]">{s.byline}{locked ? ' · sign in to read' : ''}</span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </section>
          )}
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-3 sm:divide-x sm:divide-[#2b2118]/30">
          <section>
            <h3 className="!m-0 border-b border-[#2b2118] pb-1 font-serif text-base font-black !text-[#2b2118]">From the world</h3>
            {news.slice(0, 4).map(n => <a key={n.url} href={n.url} target="_blank" rel="noopener noreferrer" className="no-min-size block border-b border-[#2b2118]/20 py-2 font-serif text-sm font-bold leading-snug">{n.title}<span className="block text-[11px] font-normal text-[#6d5f52]">{n.source}</span></a>)}
            {news.length === 0 && <p className="py-2 text-xs italic">The wire is quiet. Check back in an hour.</p>}
          </section>
          <section className="sm:pl-5">
            <h3 className="!m-0 border-b border-[#2b2118] pb-1 font-serif text-base font-black !text-[#2b2118]">Letters</h3>
            {lead ? <p className="py-2 font-serif text-sm leading-6">“{lead.preview}” <span className="block text-[11px] text-[#6d5f52]">{lead.userName}</span></p> : <p className="py-2 text-xs italic">No letters yet. Write the first.</p>}
            <Link href="/community/discussions" className="no-min-size font-serif text-sm font-bold underline underline-offset-4">Write back</Link>
          </section>
          <section className="sm:pl-5">
            <h3 className="!m-0 border-b border-[#2b2118] pb-1 font-serif text-base font-black !text-[#2b2118]">Public notices</h3>
            <p className="py-2 font-serif text-sm leading-6">Town halls, boards and councils, added by members: when they are and how to join.</p>
            <Link href="/meetings" className="no-min-size font-serif text-sm font-bold underline underline-offset-4">Find your meetings</Link>
          </section>
        </div>
      </article>
    </div>
  )
}
