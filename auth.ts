import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import Google from "next-auth/providers/google"
import GitHub from "next-auth/providers/github"
import Facebook from "next-auth/providers/facebook"
import Apple from "next-auth/providers/apple"
import { authConfig } from "./auth.config"

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    // Google OAuth (optional - only enabled if credentials are set)
    ...(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
      ? [Google({
          clientId: process.env.GOOGLE_CLIENT_ID,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        })]
      : []
    ),
    // GitHub OAuth (optional - only enabled if credentials are set)
    ...(process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET
      ? [GitHub({
          clientId: process.env.GITHUB_CLIENT_ID,
          clientSecret: process.env.GITHUB_CLIENT_SECRET,
        })]
      : []
    ),
    // Facebook OAuth (optional - only enabled if credentials are set)
    ...(process.env.FACEBOOK_CLIENT_ID && process.env.FACEBOOK_CLIENT_SECRET
      ? [Facebook({
          clientId: process.env.FACEBOOK_CLIENT_ID,
          clientSecret: process.env.FACEBOOK_CLIENT_SECRET,
        })]
      : []
    ),
    // Apple OAuth (optional - only enabled if credentials are set)
    ...(process.env.APPLE_ID && process.env.APPLE_SECRET
      ? [Apple({
          clientId: process.env.APPLE_ID,
          clientSecret: process.env.APPLE_SECRET,
        })]
      : []
    ),
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials, request) {
        if (typeof credentials?.email !== 'string' || typeof credentials?.password !== 'string' || !credentials.email.trim() || !credentials.password) {
          throw new Error("Missing credentials")
        }
        const email = credentials.email.trim().toLowerCase()

        // The database client and bcrypt load only here, for an email-and-password sign-in.
        // Every other use of this module (reading the session on a page or API route,
        // the OAuth providers) never touches them, so those functions start faster.
        const [{ prisma }, { default: bcrypt }, { rateLimitKey, clientIp }] = await Promise.all([import("@/lib/db"), import("bcryptjs"), import("@/lib/rate-limit")])

        // Password guessing: at most 10 tries per email and 50 per IP in 15 minutes.
        // Over the limit it is an ordinary failed sign-in, so it says nothing about the account.
        const ip = request?.headers ? clientIp(request.headers) : 'unknown'
        const [byEmail, byIp] = await Promise.all([
          rateLimitKey(`signin-email:${email}`, { id: 'signin-email', limit: 10, windowSeconds: 15 * 60 }),
          rateLimitKey(`signin-ip:${ip}`, { id: 'signin-ip', limit: 50, windowSeconds: 15 * 60 }),
        ])
        if (!byEmail.success || !byIp.success) return null

        const user = await prisma.user.findUnique({
          where: {
            email
          }
        })

        if (!user || !user.password) {
          throw new Error("Invalid credentials")
        }

        const isPasswordValid = await bcrypt.compare(
          credentials.password as string,
          user.password
        )

        if (!isPasswordValid) {
          throw new Error("Invalid credentials")
        }

        // A ban recorded by an admin (UserBan: active, and permanent or not yet expired) stops the sign-in
        const ban = await prisma.userBan.findFirst({
          where: { userId: user.id, active: true, OR: [{ expiresAt: null }, { expiresAt: { gt: new Date() } }] },
          select: { id: true },
        })
        if (ban) return null

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,
          role: user.role
        }
      }
    })
  ],
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  callbacks: {
    // Extend the jwt callback from authConfig
    async jwt({ token, user }) {
      // Call base jwt callback logic
      if (user) {
        token.id = user.id
        token.role = user.role
      }

      // No "update" branch: a session update must never copy what the browser
      // sends into the token, or anyone could set their own id or role.

      return token
    },
    // Extend the session callback from authConfig
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string
        session.user.role = token.role as string
      }
      return session
    },
    // Keep the authorized callback from authConfig (it's merged via spread)
    authorized: authConfig.callbacks.authorized,
    async redirect({ url, baseUrl }) {
      // Allows relative callback URLs
      if (url.startsWith("/")) return `${baseUrl}${url}`
      // Allows callback URLs on the same origin
      else if (new URL(url).origin === baseUrl) return url
      return baseUrl
    }
  },
  debug: process.env.NODE_ENV === "development",
  // Security: Configure secure cookie settings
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
    callbackUrl: {
      name: process.env.NODE_ENV === 'production'
        ? '__Secure-next-auth.callback-url'
        : 'next-auth.callback-url',
      options: {
        httpOnly: false, // Callback URL needs to be readable
        sameSite: 'lax',
        path: '/',
        secure: process.env.NODE_ENV === 'production',
      },
    },
    csrfToken: {
      name: process.env.NODE_ENV === 'production'
        ? '__Host-next-auth.csrf-token'
        : 'next-auth.csrf-token',
      options: {
        httpOnly: false, // CSRF token must be readable by JavaScript
        sameSite: 'lax',
        path: '/',
        secure: process.env.NODE_ENV === 'production',
      },
    },
  },
})
