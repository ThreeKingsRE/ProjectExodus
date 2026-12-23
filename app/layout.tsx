import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SessionProvider } from "@/components/providers/SessionProvider";
import { TimeThemeProvider } from "@/components/providers/TimeThemeProvider";
import { SkyThemeProvider } from "@/components/theme/SkyThemeProvider";
import { generateMetadata, siteConfig } from "@/lib/metadata";
import { Toaster } from "react-hot-toast";
import { MainLayoutWrapper } from "@/components/layout/MainLayoutWrapper";
import { DigitalScrollProvider } from "@/components/learning/DigitalScroll/DigitalScrollContext";
import { SageProvider } from "@/components/ai/SageContext";

// Toaster config extracted as static constant to avoid re-creating on every render
const toasterOptions = {
  duration: 4000,
  style: {
    background: 'var(--card)',
    color: 'var(--foreground)',
    border: '2px solid var(--border)',
    fontWeight: '600' as const,
  },
  success: {
    iconTheme: {
      primary: 'var(--primary)',
      secondary: 'white',
    },
  },
  error: {
    iconTheme: {
      primary: 'var(--destructive)',
      secondary: 'white',
    },
  },
};

// Viewport configuration for mobile responsiveness
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#36763d' },
    { media: '(prefers-color-scheme: dark)', color: '#223e25' },
  ],
};

export const metadata: Metadata = {
  ...generateMetadata({
    title: 'Sustainability Hub',
    description: siteConfig.description,
  }),
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/logo.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180' },
    ],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: siteConfig.name,
  },
  formatDetection: {
    telephone: true,
    date: true,
    address: true,
    email: true,
  },
  other: {
    'mobile-web-app-capable': 'yes',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // No auth() here: reading the sign-in cookie in the root layout made every page on the site render on the
  // server for every visit (Vercel function time). The browser now asks for the session itself, so pages without
  // their own per-user data can be served from Vercel's cache. Pages that need the user still call auth() themselves.
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth" style={{
      '--font-geist-sans': 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      '--font-geist-mono': '"SF Mono", Monaco, "Cascadia Code", "Roboto Mono", Consolas, monospace'
    } as React.CSSProperties}>
      <head>
        {/* Google Fonts - preconnect for faster loading */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap" rel="stylesheet" />
        {/* A reader who starts scrolling before React loads must not be pulled back (lib/hooks/useScrollPosition.ts) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `['wheel','touchmove','keydown'].forEach(function(e){addEventListener(e,function(){window.__readerMoved=true},{once:true,passive:true})})`,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var d = document.documentElement;
                var themeClasses = ['day','night','sunrise','sunset','dusk','evening'];
                function setTheme(t) {
                  themeClasses.forEach(function(c) { d.classList.remove(c); });
                  d.classList.add(t);
                }
                try {
                  var prefs = JSON.parse(localStorage.getItem('project_exodus_theme_prefs') || '{}');
                  var mode = prefs.mode || 'auto';

                  if (mode === 'morning') { setTheme('day'); return; }
                  if (mode === 'night') { setTheme('night'); return; }

                  var hour = new Date().getHours();
                  if (hour >= 5 && hour < 8) { setTheme('sunrise'); }
                  else if (hour >= 8 && hour < 18) { setTheme('day'); }
                  else if (hour >= 18 && hour < 21) { setTheme('sunset'); }
                  else { setTheme('night'); }
                } catch (e) {
                  setTheme('day');
                }
              })();
            `,
          }}
        />
      </head>
      <body className="antialiased">
        <SessionProvider>
          <TimeThemeProvider>
            <SkyThemeProvider>
              <DigitalScrollProvider>
                <SageProvider>
                  <MainLayoutWrapper>
                    {children}
                  </MainLayoutWrapper>
                </SageProvider>
                {/* Toast Notifications */}
                <Toaster position="top-right" toastOptions={toasterOptions} />
              </DigitalScrollProvider>
            </SkyThemeProvider>
          </TimeThemeProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
