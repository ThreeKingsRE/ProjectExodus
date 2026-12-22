import NextAuth from "next-auth"
import { authConfig } from "./auth.config"

export default NextAuth(authConfig).auth

// Configure which routes the proxy (formerly middleware) runs on.
// /auth/* is no longer here: those pages are public, and the sign-in and sign-up
// pages send an already signed-in visitor onward themselves (RedirectIfSignedIn).
export const config = {
  matcher: [
    '/admin/:path*',      // Protect all admin routes
    '/profile/:path*',    // Protect user profile routes
    '/my/:path*',         // Protect user dashboards (analytics, volition)
    '/messages/:path*',   // Protect private messages
    '/settings',          // Protect user settings
    '/notifications',     // Protect user notifications
    '/dashboard',         // Protect user dashboard
    '/articles/write',    // Protect article creation
    '/events/create',     // Protect event creation
    // Pages below the public tab landings. The landings themselves (/community,
    // /community/projects, /community/discussions, /fishbowl) are left out: they
    // are public and check the session in the page, so the proxy only added a call.
    '/community/((?!(?:projects|discussions)/?$).+)',
    '/fishbowl/:path+',   // Private personal tank; /fishbowl itself is public
    '/initiatives/:path+', // Initiative pages at their new address (same rules as /community/projects/...)
    '/api/projects/:path*', // Protect underlying community data as well as pages
    '/api/social/:path*',
    '/api/users/:path*',
    '/api/network/:path*',
    '/api/fishbowl/:path*',
    '/api/forum/:path*',
    '/network/:path*',    // Protect social networking features
    // Exodology: the landing and campus tour stay public as the front door; the courses,
    // lessons, quizzes, the sample lesson and the learner dashboard need an account
    '/exodology/paths/:path*',
    '/exodology/preview',
    '/exodology/dashboard',
    '/exodology/reviews',
  ],
}
