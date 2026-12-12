'use client'

// Last resort if even the root layout fails. It must render its own <html> and <body>.
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'system-ui, sans-serif', background: '#0f1a14', color: '#e8f3ea', textAlign: 'center', padding: 16 }}>
        <div style={{ maxWidth: 420 }}>
          <h1>We will be back soon</h1>
          <p style={{ opacity: 0.8 }}>Project Exodus is having trouble loading right now. Please try again in a few minutes.</p>
          <button onClick={() => reset()} style={{ padding: '10px 20px', borderRadius: 8, border: 0, background: '#3fa66a', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>Try again</button>
        </div>
      </body>
    </html>
  )
}
