import type { NextConfig } from "next";
import { SHOP_PAGES_LIVE } from "./lib/features";

// Projxodus Kids (lib/kids/site.ts). On kids.projxodus.com every page lives under /kids, so any
// other page address there is sent to its /kids twin (kids.projxodus.com → /kids). The API,
// Next's own files and anything with a file extension (public/ assets) pass through untouched.
// Redirects, not rewrites: a rewritten page would render the main site's header on the server.
// These are routing rules at Vercel's edge, so they add no function calls.
const KIDS_HOST = 'kids.projxodus.com'
const KIDS_HOST_HAS = [{ type: 'host' as const, value: KIDS_HOST }]
// Once NEXT_PUBLIC_KIDS_ORIGIN is set (go-live), /kids pages on the main site move to the kids domain.
const KIDS_ORIGIN = process.env.NEXT_PUBLIC_KIDS_ORIGIN?.trim().replace(/\/$/, '') || '';

const nextConfig: NextConfig = {
  // Render page titles and meta tags in the <head> for every visitor, not streamed
  // into the body, so readers, link previews and text tools never see them as page text.
  htmlLimitedBots: /.*/,
  // Image optimization
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 31536000, // 1 year - leverage browser/CDN caching
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com',
      },
    ],
  },
  // Tree-shake heavy libraries - only bundle what's actually imported
  // Packages with native bindings or complex CJS that must stay out of the
  // serverless bundle and be resolved at runtime from node_modules
  serverExternalPackages: ['pdf-parse', 'mammoth'],
  // Initiative files live in /private (not public). Bundle them only with the
  // server routes that read them: the access-checked file route and live tables.
  // Every server function was shipping Prisma's runtimes for edge, wasm, React Native
  // and four other databases (~70 MB). The Node client only loads
  // runtime/library.js and the native query engine (*.so.node), so leave the rest out.
  outputFileTracingExcludes: {
    '*': [
      'node_modules/@prisma/client/runtime/query_compiler_bg.*',
      'node_modules/@prisma/client/runtime/query_engine_bg.*',
      'node_modules/@prisma/client/runtime/{edge,edge-esm,react-native,binary,client,wasm-compiler-edge,wasm-engine-edge}.*',
      'node_modules/@prisma/client/runtime/*.d.mts',
      'node_modules/.prisma/client/{edge,wasm,index-browser}.js',
      'node_modules/.prisma/client/query_engine_bg.*',
      'node_modules/.prisma/client/wasm-*',
    ],
    // The initiative page only reads the previews manifest, and the preview page only
    // the sheet and text copies; the page images are served by the [page] route.
    '/community/projects/\\[slug\\]/page': ['private/projects/*/previews/*/**'],
    '/community/projects/\\[slug\\]/preview/\\[id\\]/page': ['private/projects/**/*.jpg'],
  },
  // Keys are globs matched anywhere in the route's entry name (e.g.
  // "app/community/projects/[slug]/page"), so brackets must be escaped and each key
  // ends in /page or /route. Unescaped, "[...path]" matched "/projects/page" and
  // copied every private file into the public initiatives list as well.
  outputFileTracingIncludes: {
    '/projects/\\[...path\\]/route': ['./private/projects/**/*'],
    '/api/projects/\\[projectId\\]/live-tables/route': ['./private/projects/**/*'],
    '/api/projects/\\[projectId\\]/files/route': ['./private/projects/**/*'],
    '/api/projects/\\[projectId\\]/files/\\[fileId\\]/route': ['./private/projects/**/*'],
    // Public read-only previews (page images, sheet values, text), never the originals
    '/community/projects/\\[slug\\]/page': ['./private/projects/*/previews/manifest.json'],
    '/community/projects/\\[slug\\]/preview/\\[id\\]/page': ['./private/projects/*/previews/**/*.{json,md}'],
    '/community/projects/\\[slug\\]/preview/\\[id\\]/\\[page\\]/route': ['./private/projects/*/previews/**/*'],
  },

  experimental: {
    // Keep a page the visitor just saw for 30 seconds, so going back to it (a tab,
    // the Back button) is instant and asks the server for nothing.
    staleTimes: { dynamic: 30 },
    optimizePackageImports: [
      'lucide-react',
      '@tiptap/react',
      '@tiptap/starter-kit',
      '@tiptap/extension-collaboration',
      'recharts',
      'framer-motion',
      'date-fns',
      'suncalc',
    ],
  },
  // Initiatives have their own home at /initiatives (Stef, Dec 19). The pages
  // still live under app/community/projects, so /initiatives is served from there, and old
  // /community/projects links (shared links, link previews, emails) send people to the new address.
  // The redirects are temporary ones, so browsers don't hold on to them if this ever changes.
  async redirects() {
    return [
      { source: '/', has: KIDS_HOST_HAS, destination: '/kids', permanent: false },
      // "Grown-ups" became "Parents" (Stef, Dec 25): old links still land on the right page
      { source: '/kids/grown-ups/:path*', destination: '/kids/parents/:path*', permanent: false },
      { source: '/:path((?!kids(?:/|$)|api/|_next/|.*\\.[A-Za-z0-9]+$).+)', has: KIDS_HOST_HAS, destination: '/kids/:path', permanent: false },
      ...(KIDS_ORIGIN.startsWith('https://')
        ? ['projxodus.com', 'www.projxodus.com'].map(host => ({ source: '/kids/:path*', has: [{ type: 'host' as const, value: host }], destination: `${KIDS_ORIGIN}/kids/:path*`, permanent: false }))
        : []),
      { source: '/community/projects', destination: '/initiatives', permanent: false },
      { source: '/community/projects/:path*', destination: '/initiatives/:path*', permanent: false },
      // While the shop is off, its pages go home before any of their code or database reads run.
      // (Each page's layout redirects too, but the page would still load its data first.)
      ...(SHOP_PAGES_LIVE ? [] : ['products', 'shipping', 'vendors', 'marketplace', 'returns'].map(page => ({ source: `/${page}/:path*`, destination: '/', permanent: false }))),
    ]
  },
  async rewrites() {
    return [
      { source: '/initiatives', destination: '/community/projects' },
      { source: '/initiatives/:path*', destination: '/community/projects/:path*' },
    ]
  },
  // Security headers configuration
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY'
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains'
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin'
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(self)'
          },
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              // SECURITY: unsafe-inline and unsafe-eval needed for Next.js dev mode and some dynamic features
              // TODO: Remove unsafe-inline/unsafe-eval and use nonces for production in a future update
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.jsdelivr.net https://js.pusher.com https://stats.pusher.com",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              // Allow images from Cloudinary and other CDNs
              "img-src 'self' data: https: blob: https://res.cloudinary.com",
              "font-src 'self' data: https://fonts.gstatic.com",
              "connect-src 'self' https://api.pusher.com wss://*.pusher.com https://*.pusher.com https://*.cloudinary.com https://*.partykit.dev wss://*.partykit.dev ws://localhost:* http://localhost:*",
              // Workspace file previews (Google, Microsoft 365, Figma, Canva)
              "frame-src 'self' https://docs.google.com https://drive.google.com https://view.officeapps.live.com https://onedrive.live.com https://*.sharepoint.com https://www.figma.com https://embed.figma.com https://www.canva.com",
              "frame-ancestors 'none'",
              "base-uri 'self'",
              "form-action 'self'",
              "object-src 'none'",
              "upgrade-insecure-requests"
            ].join('; ')
          }
        ]
      }
    ]
  }
};

export default nextConfig;
