import Link from 'next/link'
import type { KidsBook } from '@/lib/kids/library/types'
import { SHELVES } from '@/lib/kids/library/types'
import { BookArtView } from './BookArtView'

export function BookCover({ book }: { book: KidsBook }) {
  return (
    <Link href={`/kids/library/${book.slug}`} className="kids-card group flex flex-col overflow-hidden">
      <div className="relative aspect-[4/3]">
        <BookArtView art={book.cover} />
        {book.sample && <span className="absolute left-3 top-3 rounded-full bg-amber-300 px-2 py-0.5 text-xs font-black text-amber-950">Sample book</span>}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <span className="text-lg font-black leading-snug text-[var(--foreground)]">{book.title}</span>
        <span className="mt-1 flex-1 text-sm font-semibold text-theme-muted">{book.summary}</span>
        <span className="mt-2 text-sm font-black text-theme-primary">{SHELVES[book.shelf].emoji} Ages {book.ages} · {book.pages.length} pages</span>
      </div>
    </Link>
  )
}
