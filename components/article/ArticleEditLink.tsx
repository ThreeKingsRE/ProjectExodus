'use client'

// The article page's Edit button, shown only to the article's author. It is checked
// in the browser so the page itself can be cached for everyone.

import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { Pencil } from 'lucide-react'

export function ArticleEditLink({ authorId, slug }: { authorId?: string | null; slug: string }) {
  const { data: session } = useSession()
  if (!authorId || session?.user?.id !== authorId) return null
  return (
    <Link
      href={`/articles/write?draft=${slug}`}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--card)] border-2 border-theme-primary text-sm font-bold hover:bg-theme-primary hover:text-[var(--primary-foreground)] transition-colors"
    >
      <Pencil className="w-4 h-4" />
      Edit
    </Link>
  )
}
