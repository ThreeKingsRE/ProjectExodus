import Link from 'next/link'
import type { Metadata } from 'next'
import { KidsBack } from '@/components/kids/KidsBack'
import { GrownUpsLink } from '@/components/kids/GrownUpsLink'

export const metadata: Metadata = { title: 'Teaching at home: a short guide for grown-ups' }

// Each section says where its advice comes from, so parents can read more and judge for themselves.
// Links to other websites sit behind the grown-ups question, so a kid can't wander off the site.
const SECTIONS: { title: string; points: string[]; sources?: { name: string; url: string }[] }[] = [
  {
    title: 'You don\u2019t have to be an expert',
    points: [
      'You are your kid\u2019s partner, not a lecturer. Read together, wonder out loud and find answers side by side.',
      'Every lesson here has a teaching guide: what it covers, words to know, questions to ask, things to do and the quiz answers.',
      '"I don\u2019t know, let\u2019s find out" is one of the best things a kid can hear from a grown-up.',
    ],
  },
  {
    title: 'Keep lessons short and calm',
    points: [
      'Start small: one part of a lesson, then talk about it. Make the reading longer as your kid is ready.',
      'One lesson a day is plenty for younger kids. Stop while it\u2019s still fun.',
      'The kids site is calm on purpose: no ads, no flashing, no sounds unless your kid taps for them.',
    ],
    sources: [{ name: 'Simply Charlotte Mason: how to do narration', url: 'https://simplycharlottemason.com/blog/how-to-do-narration' }],
  },
  {
    title: 'Read, tell back, talk, do',
    points: [
      'Read: read a part out loud, or let your kid tap "Read to me" and follow the words.',
      'Tell back: ask your kid to tell you what it was about in their own words. Listen without correcting. This is called narration.',
      'Talk: ask a few kinds of questions. "What happened when...?" (remembering), "Why do you think...?" (open-ended) and "Where have we seen this at home?" (connecting it to their life).',
      'Do: one hands-on activity or drawing. Every guide has some, and most need nothing but paper and a walk outside.',
    ],
    sources: [
      { name: 'Simply Charlotte Mason: how to do narration', url: 'https://simplycharlottemason.com/blog/how-to-do-narration' },
      { name: 'Reading Rockets: dialogic reading', url: 'https://www.readingrockets.org/article/dialogic-reading-having-conversation-about-books' },
    ],
  },
  {
    title: 'A simple week',
    points: [
      'Pick one world for the week, like Water Wonders.',
      'Monday to Thursday: one lesson a day, with its talk and activity.',
      'Friday: the quiz together, then a project, a walk or a drawing day.',
      'Put the week on your Kids page: each kid sees their plan, your note and the day it\u2019s for.',
    ],
  },
  {
    title: 'When you\u2019re busy',
    points: [
      'Most lessons take about 15 minutes. Two or three evenings a week, or a weekend morning, is a real start.',
      'On your Kids page, a quick plan puts the next lessons on the days you choose: weekdays, three evenings, or weekends.',
      'Stopping is fine. Stars are saved as they\u2019re earned, and books open on the page your kid left.',
      'Read the teaching guide while your kid reads the lesson. You don\u2019t need to prepare the night before.',
      'Story Library books can go on the plan too, for a bedtime read together.',
    ],
  },
  {
    title: 'Teaching kids of different ages',
    points: [
      'Teach the topic together, then let each kid go deeper at their own level. Here, the same world comes in Sprouts (6 to 10) and Trailblazers (11 to 13).',
      'Read aloud as a family, do activities together, and give each kid their own lessons and quiz.',
      'Older kids can read to younger ones or help with an activity. Teaching it is great practice for them too.',
      'Track each kid on their own, not against each other.',
    ],
    sources: [{ name: 'Demme Learning: homeschooling multiple ages', url: 'https://demmelearning.com/blog/homeschool-multiple-ages/' }],
  },
  {
    title: 'Keep simple records',
    points: [
      'Homeschool rules are different in every US state. Some ask for attendance, hours, work samples, book lists or test scores. Check yours before you start.',
      'Your Kids page keeps each kid\u2019s stars and your private notes, and you can print them.',
      'Keep a folder of drawings and work for each kid. Many families keep this year\u2019s and the past two years\u2019.',
      'Projxodus Kids is an extra learning tool for energy, water, soil, food and homes. It is not a full curriculum for every subject.',
    ],
    sources: [
      { name: 'HSLDA: homeschool laws by state', url: 'https://hslda.org/legal' },
      { name: 'HSLDA: types of homeschool records', url: 'https://hslda.org/post/types-of-homeschool-records' },
    ],
  },
]

export default function TeachingAtHome() {
  return (
    <div className="container mx-auto max-w-3xl px-4 sm:px-6 pt-6 pb-10">
      <KidsBack fallback="/kids/grown-ups" />
      <header className="mt-6">
        <h1 className="text-3xl sm:text-4xl font-black text-[var(--foreground)]">Teaching at home</h1>
        <p className="mt-2 text-lg font-semibold text-theme-muted">
          A short guide for parents and caregivers who want to teach their kids themselves. We see you as our partner: together we&apos;re raising the next generation.
        </p>
      </header>

      {SECTIONS.map(s => (
        <section key={s.title} className="kids-card mt-6 p-5 sm:p-6">
          <h2 className="text-xl sm:text-2xl font-black text-[var(--foreground)]">{s.title}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 font-semibold text-[var(--foreground)]">
            {s.points.map(p => <li key={p}>{p}</li>)}
          </ul>
          {s.sources && (
            <p className="mt-3 text-sm font-semibold text-theme-muted">
              Read more:{' '}
              {s.sources.map((src, i) => (
                <span key={src.url}>{i > 0 && ' · '}<GrownUpsLink path={src.url} className="kids-inline-link underline">{src.name}</GrownUpsLink></span>
              ))}
            </p>
          )}
        </section>
      ))}

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/kids/grown-ups/teach" className="kids-big-btn text-base">See the teaching guides</Link>
      </div>
    </div>
  )
}
