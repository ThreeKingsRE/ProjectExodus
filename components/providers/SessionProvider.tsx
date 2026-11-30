'use client'

import { SessionProvider as NextAuthSessionProvider } from 'next-auth/react'
import { Session } from 'next-auth'

interface SessionProviderProps {
  children: React.ReactNode
  // Leave out to let the browser load the session (keeps pages cacheable). Pass one only from a page that already has it.
  session?: Session | null
}

// refetchOnWindowFocus off: switching back to the tab no longer calls the server each time.
// Sign-in and sign-out still sync across tabs (next-auth broadcasts those).
export function SessionProvider({ children, session }: SessionProviderProps) {
  return (
    <NextAuthSessionProvider session={session} refetchOnWindowFocus={false}>
      {children}
    </NextAuthSessionProvider>
  )
}
