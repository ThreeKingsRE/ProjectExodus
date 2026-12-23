import type { Metadata } from 'next'
import { NOTICE_SECTIONS, NOTICE_VERSION, operatorLines } from '@/lib/kids/notice'
import { KidsBack } from '@/components/kids/KidsBack'

export const metadata: Metadata = { title: 'Kids\u2019 privacy notice' }

// The online notice COPPA asks for (16 CFR 312.4(d)). Same text as the consent email.
export default function KidsPrivacy() {
  return (
    <div className="container mx-auto max-w-3xl px-4 sm:px-6 pt-8 pb-8">
      <KidsBack fallback="/kids/grown-ups" />
      <article className="kids-card mt-6 p-6 sm:p-8">
        <h1 className="text-3xl sm:text-4xl font-black text-[var(--foreground)]">Kids&apos; privacy notice</h1>
        <p className="mt-2 font-semibold text-theme-muted">For parents and guardians. Projxodus Kids is for children 13 and under. Updated {NOTICE_VERSION}.</p>
        {NOTICE_SECTIONS.map(s => (
          <section key={s.heading} className="mt-6">
            <h2 className="text-xl font-black text-[var(--foreground)]">{s.heading}</h2>
            <ul className="mt-2 list-disc space-y-1 pl-6 font-semibold text-[var(--foreground)]">
              {s.points.map(p => <li key={p}>{p}</li>)}
            </ul>
          </section>
        ))}
        <section className="mt-6">
          <h2 className="text-xl font-black text-[var(--foreground)]">How consent works</h2>
          <p className="mt-2 font-semibold text-[var(--foreground)]">
            A parent or guardian with a verified email on Projxodus reads this notice and asks to set up a family classroom. We email this notice with a link; using the link gives consent, and we then send a second email confirming it and saying how to take it back. We use this method because we never share or show kids&apos; information to anyone else. We can&apos;t add a kid until consent is confirmed.
          </p>
        </section>
        <section className="mt-6">
          <h2 className="text-xl font-black text-[var(--foreground)]">Contact us</h2>
          <p className="mt-2 font-semibold text-[var(--foreground)]">{operatorLines().map(l => <span key={l} className="block">{l}</span>)}</p>
        </section>
      </article>
    </div>
  )
}
