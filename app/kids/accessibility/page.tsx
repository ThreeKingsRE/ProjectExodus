import type { Metadata } from 'next'
import { KidsBack } from '@/components/kids/KidsBack'

export const metadata: Metadata = { title: 'Accessibility' }

const SECTIONS: { heading: string; emoji: string; points: string[] }[] = [
  {
    heading: 'Kids who are blind or have low vision', emoji: '🦯',
    points: [
      'Every page works with screen readers (VoiceOver, TalkBack, NVDA, JAWS) and a keyboard or switch control.',
      'A "Skip to the page" link, clear headings and landmarks, and big, bright focus outlines.',
      '"Read to me" on every lesson and book, and "Tap to hear" for any words on the screen.',
      'Every picture has a description. Text can be made up to twice as big and still fits a phone screen.',
      'High contrast mode: black, white and yellow, with thick outlines.',
    ],
  },
  {
    heading: 'Kids who are deaf or hard of hearing', emoji: '🧏',
    points: [
      'Nothing on Projxodus Kids needs sound. Everything that is read aloud is also on the screen.',
      'When a book is read aloud, each word lights up as it is spoken.',
      'Stars, trophies and other surprises show on screen, never as a sound alone.',
      'Recorded readings added later will come with the same words on screen, word by word.',
    ],
  },
  {
    heading: 'Kids with dyslexia, ADHD, autism or other learning differences', emoji: '🧠',
    points: [
      'Easy-read letters, extra space between letters, words and lines, and bigger text.',
      'A reading strip that follows your finger to help you keep your place.',
      'One page at a time, with the same buttons in the same places everywhere.',
      'Calm mode turns off moving pictures and decorations.',
      'Read-aloud speed you can slow down or speed up, and picture helpers next to every button.',
    ],
  },
  {
    heading: 'Kids with physical disabilities', emoji: '🦾',
    points: [
      'Big tap targets everywhere (48 pixels or more), and a Bigger buttons helper.',
      'No time limits, no fast tapping, no dragging needed.',
      'Works with switch controls, voice control and keyboards.',
    ],
  },
]

export default function KidsAccessibility() {
  return (
    <div className="container mx-auto max-w-3xl px-4 sm:px-6 pt-8 pb-8">
      <KidsBack fallback="/kids" />
      <article className="kids-card mt-6 p-6 sm:p-8">
        <h1 className="text-3xl sm:text-4xl font-black text-[var(--foreground)]">Projxodus Kids is for every kid</h1>
        <p className="mt-2 text-lg font-semibold text-[var(--foreground)]">
          Tap <strong>Helpers</strong> at the top of any page to make the playground work your way. Your helpers stay on your device.
        </p>
        {SECTIONS.map(s => (
          <section key={s.heading} className="mt-6">
            <h2 className="text-xl font-black text-[var(--foreground)]"><span aria-hidden="true">{s.emoji} </span>{s.heading}</h2>
            <ul className="mt-2 list-disc space-y-1 pl-6 font-semibold text-[var(--foreground)]">
              {s.points.map(p => <li key={p}>{p}</li>)}
            </ul>
          </section>
        ))}
        <section className="mt-6">
          <h2 className="text-xl font-black text-[var(--foreground)]">Our goal</h2>
          <p className="mt-2 font-semibold text-[var(--foreground)]">
            We build to the Web Content Accessibility Guidelines (WCAG) 2.2, level AA, and go further where kids need it. If something doesn&apos;t work for your child, a grown-up can tell us at accounts@projxodus.com and we&apos;ll fix it.
          </p>
        </section>
      </article>
    </div>
  )
}
