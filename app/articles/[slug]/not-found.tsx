'use client'

// Shown when /articles/[slug] has no published article. The page is cached for
// everyone, so it can't tell whether the visitor wrote an unpublished draft under this
// address. A signed-in visitor gets one check, and their own draft opens in its preview.

import { useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import NotFoundPage from '@/app/not-found'

export default function ArticleNotFound() {
  const pathname = usePathname()
  const router = useRouter()
  const { status } = useSession()

  useEffect(() => {
    const match = pathname?.match(/^\/articles\/([^/]+)$/)
    if (status !== 'authenticated' || !match) return
    let cancelled = false
    fetch(`/api/articles/${match[1]}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data?.success && data.data?.status && data.data.status !== 'PUBLISHED') {
          router.replace(`/articles/${match[1]}/draft`)
        }
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [pathname, status, router])

  return <NotFoundPage />
}
