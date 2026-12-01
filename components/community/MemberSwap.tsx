'use client'

// The public landing comes from the cache, the same for every visitor. Once the
// browser knows the visitor is signed in, the member view takes its place, so the
// page never has to read the session on the server.

import type { ReactNode } from 'react'
import { useSession } from 'next-auth/react'

export function MemberSwap({ guest, member }: { guest: ReactNode; member: ReactNode }) {
  const { status } = useSession()
  return <>{status === 'authenticated' ? member : guest}</>
}
