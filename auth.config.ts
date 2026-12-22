import type { NextAuthConfig } from "next-auth"

// This config is used in middleware (Edge Runtime compatible)
// Do NOT import Prisma, bcrypt, or other Node.js-only modules here
export const authConfig = {
  secret: process.env.AUTH_SECRET,
  pages: {
    signIn: '/auth/signin',
    signOut: '/auth/signout',
    error: '/auth/error',
  },
  session: {
    strategy: "jwt",
  },
  // CRITICAL: Cookie config must match auth.ts so middleware can find the session
  cookies: {
    sessionToken: {
      name: process.env.NODE_ENV === 'production'
        ? '__Secure-next-auth.session-token'
        : 'next-auth.session-token',
      options: {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        secure: process.env.NODE_ENV === 'production',
      },
    },
  },
  callbacks: {
    // JWT callback - runs on every request in middleware
    // This MUST be here for the middleware to see the role
    jwt({ token, user }) {
      if (user) {
        token.id = user.id
        token.role = user.role
      }
      return token
    },
    // Session callback - makes role available in session
    session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string
        session.user.role = token.role as string
      }
      return session
    },
    authorized({ auth, request }) {
      const { nextUrl, method } = request
      const isLoggedIn = !!auth?.user
      const isOnAdmin = nextUrl.pathname.startsWith('/admin')
      const isOnAuth = nextUrl.pathname.startsWith('/auth')

      // Require authentication for admin routes
      if (isOnAdmin) {
        if (!isLoggedIn) return false // Redirect to login page

        // Check admin role (ADMIN, SUPER_ADMIN, or MODERATOR can access admin panel)
        const userRole = auth.user?.role
        const isAdmin = userRole === 'ADMIN' || userRole === 'SUPER_ADMIN' || userRole === 'MODERATOR'
        return isAdmin
      }

      // Redirect authenticated users away from auth pages
      if (isLoggedIn && isOnAuth && !nextUrl.pathname.includes('/signout')) {
        return Response.redirect(new URL('/', nextUrl))
      }

      // Allow unauthenticated access to auth pages (signin, signup, etc.)
      if (isOnAuth) {
        return true
      }

      // Tab introductions are public. Individual initiative pages verify an
      // explicit creator opt-in before rendering their limited public overview.
      const publicCommunityPages = [
        '/community',
        '/community/discussions',
        '/community/projects',
        '/fishbowl',
      ]
      // /initiatives is the new address of /community/projects; the same rules apply.
      const pathname = nextUrl.pathname.replace(/\/$/, '').replace(/^\/initiatives(?=\/|$)/, '/community/projects') || '/'
      if (publicCommunityPages.includes(pathname)) return true
      if (/^\/community\/projects\/[^/]+$/.test(pathname) && pathname !== '/community/projects/new') return true
      if (/^\/community\/projects\/[^/]+\/opengraph-image$/.test(pathname)) return true
      // Read-only file previews; the page checks the initiative is public.
      if (/^\/community\/projects\/[^/]+\/preview\/[^/]+(\/[^/]+)?$/.test(pathname)) return true
      // Detail pages behind a public initiative's story; the page itself decides whether it shows. Link previews need its picture too.
      if (/^\/community\/projects\/[^/]+\/details\/[^/]+(\/opengraph-image)?$/.test(pathname)) return true
      // Survey pages check the survey's own audience (members, signed in, or anyone).
      if (/^\/community\/projects\/[^/]+\/surveys\/[^/]+$/.test(pathname)) return true

      // Read-only data behind the public initiative page. Each route checks that the initiative
      // is public (or that the caller is a member) before it returns anything, so a signed-out
      // visitor sees only what the owner chose to share. Writes and everything else stay gated.
      if (method === 'GET' || method === 'HEAD') {
        if (/^\/api\/projects\/[^/]+\/(meetings|polls|volunteers|decisions|changes|section-comments)$/.test(pathname)) return true
        // The anonymous calendar file of an open meeting, and the one-click "stop these emails" link
        // (it carries its own signed token).
        if (/^\/api\/projects\/[^/]+\/timeline\/[^/]+\/ics$/.test(pathname)) return true
        if (/^\/api\/projects\/[^/]+\/unsubscribe$/.test(pathname)) return true
      }

      // Exodology learning and My Learning need an account. Link previews (the share images) stay
      // public, and a signed-out visitor goes to sign in with a plain path to come back to afterwards.
      if (pathname.startsWith('/exodology/') || pathname === '/my/learning' || pathname.startsWith('/my/learning/')) {
        if (/\/opengraph-image[^/]*$/.test(pathname)) return true
        // Preview deployments only: the look-only demo of the learner pages (lib/exodology/demo.ts)
        if (process.env.VERCEL_ENV === 'preview' && (nextUrl.searchParams.get('demo') === '1' || request.cookies.get('exo_demo')?.value === '1')) return true
        if (!isLoggedIn) {
          const back = `${pathname}${nextUrl.search}`
          return Response.redirect(new URL(`/auth/signin?callbackUrl=${encodeURIComponent(back)}`, nextUrl))
        }
        return true
      }

      // API callers receive a clear denial, never a sign-in HTML response.
      if (!isLoggedIn && pathname.startsWith('/api/')) {
        return Response.json(
          { success: false, error: 'Sign in to access community content.' },
          { status: 401, headers: { 'Cache-Control': 'no-store' } },
        )
      }

      // My Career is where new workers and businesses arrive from a shared link:
      // send them to a short sign-up that comes straight back, not the sign-in form
      if (!isLoggedIn && pathname === '/my/career') {
        return Response.redirect(new URL('/auth/signup?callbackUrl=%2Fmy%2Fcareer', nextUrl))
      }

      // All other matched routes require authentication
      // The proxy matcher in proxy.ts controls which routes reach this point
      if (!isLoggedIn) {
        return false // Redirects to signIn page defined above
      }

      return true
    },
  },
  providers: [], // Add providers in auth.ts
} satisfies NextAuthConfig
