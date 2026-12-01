'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { ThumbsUp } from 'lucide-react'
import { Button } from '@/components/ui/Button'

/** Like toggle for a post or reply. The count comes from the cached page. */
export function ForumLikeButton({
  type,
  id,
  count,
  className = '',
}: {
  type: 'post' | 'reply'
  id: string
  count: number
  className?: string
}) {
  const { status } = useSession()
  const [likes, setLikes] = useState(count)
  const [liked, setLiked] = useState<boolean | null>(null)
  const [busy, setBusy] = useState(false)

  async function toggle() {
    if (status !== 'authenticated' || busy) return
    setBusy(true)
    try {
      const res = await fetch('/api/forum/like', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, id }),
      })
      const data = await res.json().catch(() => null)
      if (data?.success) {
        const nowLiked = data.action === 'liked'
        setLiked(nowLiked)
        setLikes((n) => Math.max(0, n + (nowLiked ? 1 : -1)))
      }
    } finally {
      setBusy(false)
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={status !== 'authenticated' || busy}
      aria-pressed={liked ?? undefined}
      className={`flex items-center gap-1 hover:text-ocean-600 transition-colors disabled:cursor-default ${liked ? 'text-ocean-600' : ''} ${className}`}
    >
      <ThumbsUp className="w-4 h-4" />
      <span>{likes}</span>
    </button>
  )
}

/** Reply box under a post. */
export function ForumReplyForm({ postId, locked }: { postId: string; locked: boolean }) {
  const { status } = useSession()
  const router = useRouter()
  const [content, setContent] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const signedIn = status === 'authenticated'

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!content.trim() || busy) return
    setBusy(true)
    setError('')
    try {
      const res = await fetch('/api/forum/replies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ postId, content }),
      })
      const data = await res.json().catch(() => null)
      if (!data?.success) {
        setError(data?.error || 'Your reply could not be posted. Please try again.')
        return
      }
      setContent('')
      router.refresh()
    } finally {
      setBusy(false)
    }
  }

  if (locked) {
    return (
      <p className="text-sm font-semibold text-[var(--muted-foreground)]">
        This round table is closed to new replies.
      </p>
    )
  }

  return (
    <form onSubmit={submit}>
      <h3 className="text-xl font-black mb-4 text-[var(--foreground)]">ADD YOUR REPLY</h3>
      <textarea
        className="w-full p-4 border-2 border-sand-300 rounded-xl font-semibold resize-none focus:outline-none focus:border-moss-500 bg-[var(--background)] text-[var(--foreground)]"
        rows={4}
        maxLength={10000}
        placeholder="Share your thoughts..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        disabled={!signedIn || busy}
      />
      {error && <p className="mt-2 text-sm font-semibold text-red-600">{error}</p>}
      <div className="mt-4 flex justify-between items-center gap-4">
        {signedIn ? (
          <span />
        ) : (
          <Link href="/auth/signin" className="text-sm font-semibold text-[var(--primary)] hover:underline">
            Sign in to post a reply
          </Link>
        )}
        <Button type="submit" size="lg" className="font-black" disabled={!signedIn || busy || !content.trim()}>
          {busy ? 'POSTING…' : 'POST REPLY'}
        </Button>
      </div>
    </form>
  )
}

/** New round table form. Categories come from the server page. */
export function ForumNewPostForm({
  categories,
  initialCategoryId,
}: {
  categories: { id: string; name: string; slug: string }[]
  initialCategoryId?: string
}) {
  const router = useRouter()
  const [categoryId, setCategoryId] = useState(initialCategoryId || categories[0]?.id || '')
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (busy) return
    setBusy(true)
    setError('')
    try {
      const res = await fetch('/api/forum/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ categoryId, title, content }),
      })
      const data = await res.json().catch(() => null)
      if (!data?.success) {
        setError(data?.error || 'Your post could not be created. Please try again.')
        return
      }
      router.push(`/community/forum/posts/${data.data.id}`)
    } finally {
      setBusy(false)
    }
  }

  const field =
    'w-full p-4 border-2 border-sand-300 rounded-xl font-semibold focus:outline-none focus:border-moss-500 bg-[var(--background)] text-[var(--foreground)]'

  return (
    <form onSubmit={submit} className="space-y-6">
      <label className="block">
        <span className="block mb-2 font-black text-[var(--foreground)]">CATEGORY</span>
        <select className={field} value={categoryId} onChange={(e) => setCategoryId(e.target.value)} required>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="block mb-2 font-black text-[var(--foreground)]">TITLE</span>
        <input className={field} value={title} onChange={(e) => setTitle(e.target.value)} maxLength={200} required />
      </label>
      <label className="block">
        <span className="block mb-2 font-black text-[var(--foreground)]">YOUR POST</span>
        <textarea className={`${field} resize-y`} rows={8} value={content} onChange={(e) => setContent(e.target.value)} maxLength={20000} required />
      </label>
      {error && <p className="text-sm font-semibold text-red-600">{error}</p>}
      <Button type="submit" size="lg" className="font-black" disabled={busy || !title.trim() || !content.trim() || !categoryId}>
        {busy ? 'POSTING…' : 'START ROUND TABLE'}
      </Button>
    </form>
  )
}
