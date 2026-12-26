import type { KidsBook } from '@/lib/kids/library/types'
import { pipTheRaindrop } from './pip-the-raindrop'

/** Every book in the Story Library, newest first. Add a book: one file here, one line below. */
export const KIDS_BOOKS: KidsBook[] = [pipTheRaindrop]

export function getKidsBook(slug: string): KidsBook | null {
  return KIDS_BOOKS.find(b => b.slug === slug) ?? null
}
