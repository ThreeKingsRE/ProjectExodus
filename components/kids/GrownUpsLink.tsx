'use client'

import { useEffect, useState } from 'react'
import { mainSiteHref } from '@/lib/kids/site'

/**
 * A link to the grown-ups' Kids page on the main site. Grown-up accounts never sign in on the
 * kids domain, so on kids.projxodus.com this points at www.projxodus.com (worked out after the
 * page loads, so the server and the browser render the same link first).
 */
export function GrownUpsLink({ path = '/my/kids', className, children }: { path?: string; className?: string; children: React.ReactNode }) {
  const [href, setHref] = useState(path)
  useEffect(() => setHref(mainSiteHref(path)), [path])
  return <a href={href} className={className}>{children}</a>
}
