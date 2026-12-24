import type { Metadata } from 'next'
import { KIDS_BOOKS } from '@/data/kids-library'
import { SHELVES, type ShelfSlug } from '@/lib/kids/library/types'
import { BookCover } from '@/components/kids/library/BookCover'

export const metadata: Metadata = { title: 'Story Library' }

// Free picture books for any child with internet. Static and cached: no sign-in, no database.
export default function StoryLibrary() {
  const shelves = (Object.keys(SHELVES) as ShelfSlug[]).map(slug => ({ slug, ...SHELVES[slug], books: KIDS_BOOKS.filter(b => b.shelf === slug) }))
  return (
    <div className="container mx-auto max-w-6xl px-4 sm:px-6 pt-8 pb-8">
      <header className="text-center">
        <span className="kids-float inline-block text-7xl" aria-hidden="true">📚</span>
        <h1 className="kids-pop mt-2 text-4xl sm:text-5xl font-black text-[var(--foreground)]">The Story Library</h1>
        <p className="mx-auto mt-3 max-w-2xl text-lg font-semibold text-theme-muted">
          Picture books made by real authors and artists, free for every kid, on any phone, tablet or computer. Tap “Read to me” to hear a story.
        </p>
      </header>
      {shelves.map(s => (
        <section key={s.slug} className="mt-10">
          <h2 className="mb-4 text-2xl font-black text-[var(--foreground)]">{s.emoji} {s.name} <span className="text-base font-bold text-theme-muted">ages {s.ages}</span></h2>
          {s.books.length ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{s.books.map(b => <BookCover key={b.slug} book={b} />)}</div>
          ) : (
            <p className="kids-card p-5 font-bold text-theme-muted">✏️ New books for this shelf are being written and drawn right now.</p>
          )}
        </section>
      ))}
    </div>
  )
}
