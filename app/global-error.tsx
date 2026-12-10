'use client'

// Last-resort page if even the root layout fails. Must render its own <html>/<body>.
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'system-ui, sans-serif', background: '#0f1a14', color: '#e8f3ea', textAlign: 'center', padding: 16 }}>
        <div style={{ maxWidth: 420 }}>
          <div style={{ fontSize: 48 }}>🌱</div>
          <h1>We&apos;ll be right back</h1>
          <p style={{ opacity: 0.8 }}>Something on our side hiccuped, and we&apos;re already on it. Your data is safe. Please try again in a few minutes.</p>
          <button onClick={() => reset()} style={{ padding: '10px 20px', borderRadius: 8, border: 0, background: '#3fa66a', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>Try again</button>
        </div>
      </body>
    </html>
  )
}
