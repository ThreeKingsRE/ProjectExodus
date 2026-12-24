import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { KIDS_BOOKS, getKidsBook } from '@/data/kids-library'
import { BookReader } from '@/components/kids/library/BookReader'

type Props = { params: Promise<{ book: string }> }

export function generateStaticParams() {
  return KIDS_BOOKS.map(b => ({ book: b.slug }))
}
export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { book } = await params
  const b = getKidsBook(book)
  return { title: b?.title ?? 'Story', description: b?.summary }
}

export default async function BookPage({ params }: Props) {
  const { book } = await params
  const b = getKidsBook(book)
  if (!b) notFound()
  return <BookReader book={b} />
}
