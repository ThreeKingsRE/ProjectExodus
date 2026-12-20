'use client'

import { getCourseByPath } from '@/data/exodology-courses'
import CampusTour from '@/components/exodology/CampusTour'
import ExodologyBackdrop from '@/components/exodology/ExodologyBackdrop'
import { useState, useEffect, type ReactNode } from 'react'
import { useSession } from 'next-auth/react'
import { Card, CardContent } from '@/components/ui/Card'
import { motion } from 'framer-motion'
import {
  Compass, Map, Target, BookOpen, Droplet, Zap, Wheat,
  ChevronRight, Award, CheckCircle2, Lock, ArrowRight,
  Users, Globe, Shield, Layers, GitBranch, Scale, Play, Sparkles, HelpCircle,
  PencilRuler, Briefcase, HeartHandshake, Home, Network, Lightbulb, Rocket, GraduationCap
} from 'lucide-react'
import Link from 'next/link'


// Exodology learning paths data
const exodologyPaths = [
  {
    id: 'foundations',
    short: 'Who a system serves, who it leaves out, and when leaving is the right call',
    title: 'FOUNDATIONS OF EXODOLOGY',
    subtitle: 'Exodological Literacy',
    description: 'Understanding exit as a social, ethical, and systems level phenomenon, especially where sustainability efforts reach structural limits.',
    level: 'Beginner',
    duration: '6 weeks',
    modules: 11,
    icon: Compass,
    color: 'from-amber-500 to-orange-600',
    bgColor: 'bg-amber-500/10',
    borderColor: 'border-amber-500/30',
    textColor: 'text-amber-600',
    topics: [
      'Exit vs reform vs collapse',
      'Why people leave systems',
      'Historical and modern exoduses',
      'Food, water, and energy system failures',
      'Ethics of departure'
    ]
  },
  {
    id: 'applied',
    short: 'How to design, cost and build the alternative',
    title: 'APPLIED EXODOLOGY',
    subtitle: 'Exodological Application',
    description: 'Designing and evaluating exit capable systems, with emphasis on decentralized food, water, and energy solutions.',
    level: 'Intermediate',
    duration: '8 weeks',
    modules: 9,
    icon: Map,
    color: 'from-teal-500 to-cyan-600',
    bgColor: 'bg-teal-500/10',
    borderColor: 'border-teal-500/30',
    textColor: 'text-teal-600',
    topics: [
      'Designing exit ready systems',
      'Decentralized food networks',
      'Water autonomy models',
      'Microgrids and energy independence',
      'Managing partial exits'
    ]
  },
  {
    id: 'strategic',
    short: 'How to pay for it, govern it and lead the change so nobody is left behind',
    title: 'STRATEGIC EXODOLOGY',
    subtitle: 'Exodological Stewardship',
    description: 'Guiding large scale, ethical transitions and policy aware exits without causing instability or harm.',
    level: 'Advanced',
    duration: '10 weeks',
    modules: 10,
    icon: Target,
    color: 'from-purple-500 to-indigo-600',
    bgColor: 'bg-purple-500/10',
    borderColor: 'border-purple-500/30',
    textColor: 'text-purple-600',
    topics: [
      'Scaling exits without collapse',
      'Exit compatible governance',
      'Managing backlash and risk',
      'Equity and access',
      'Measuring successful transitions'
    ]
  },
  {
    id: 'mastery',
    short: 'Lead a real project with the people it serves and present it in public',
    title: 'EXODOLOGY MASTERY',
    subtitle: 'Research and Capstone',
    description: 'Lead a real project with the people it serves, test what you believe with evidence, and present it in public with residents.',
    level: 'Master',
    duration: '15 weeks',
    modules: 8,
    icon: GraduationCap,
    color: 'from-blue-500 to-indigo-600',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/30',
    textColor: 'text-blue-600',
    topics: [
      'Research, not advocacy',
      'Interviews and research ethics',
      'Designing with residents',
      'Stewardship proposal',
      'Community showcase'
    ]
  }
]

// Trinity pillars
// The certificates that exist today
const certificateCourses = ['Literacy', 'Application', 'Stewardship']

/* One quiet visual language for the whole page: hairline borders, soft glass panels, small
   rounded buttons, plain line icons. The first look says the point; more opens on a click. */
const btnPrimary = 'inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[var(--foreground)] px-4 text-sm font-semibold text-[var(--background)] transition-opacity hover:opacity-90'
const btnQuiet = 'inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--card)]/50 px-4 text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--muted)]'
const panel = 'rounded-2xl border border-[var(--border)] bg-[var(--card)]/70 backdrop-blur-sm'
const summaryBase = 'flex cursor-pointer list-none items-center gap-3 [&::-webkit-details-marker]:hidden'

/** The small label over each section title */
function SectionEyebrow({ children }: { children?: ReactNode }) {
  return (
    <div className="mb-3 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">
      <span className="h-px w-6 bg-[var(--border)]" aria-hidden="true" />
      {children}
      <span className="h-px w-6 bg-[var(--border)]" aria-hidden="true" />
    </div>
  )
}

/** The last words of a section title, in the serif italic the campus tour uses */
function SectionAccent({ children }: { children?: ReactNode }) {
  return (
    <em
      className="bg-gradient-to-r from-amber-500 via-teal-500 to-purple-500 bg-clip-text pr-1 font-normal italic text-transparent"
      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
    >
      {children}
    </em>
  )
}

/** A section title with its label and one line under it */
function SectionHeading({ eyebrow, title, accent, line }: { eyebrow: string; title: string; accent: string; line?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mx-auto mb-10 max-w-2xl text-center"
    >
      <SectionEyebrow>{eyebrow}</SectionEyebrow>
      <h2 className="text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
        {title} <SectionAccent>{accent}</SectionAccent>
      </h2>
      {line && <p className="mt-3 text-base text-[var(--muted-foreground)]">{line}</p>}
    </motion.div>
  )
}

/** The small arrow that turns when a "more" panel opens */
function OpenMark() {
  return <ChevronRight className="ml-auto h-4 w-4 flex-none text-[var(--muted-foreground)] transition-transform group-open:rotate-90" aria-hidden="true" />
}

export default function ExodologyPage() {
  const { data: session, status } = useSession()
  const isAuthenticated = status === 'authenticated' && !!session?.user

  return (
    <div className="exo-classroom min-h-screen">
      <ExodologyBackdrop />
      {/* Hero: the brand, then a carousel of the site's own pages */}
      <CampusTour />

      {/* Everything below the hero sits on a veil of the page colour, so the art behind the
          page still shows through faintly while the words stay easy to read */}
      <div className="relative bg-[var(--background)]/80">

      {/* Start here: three quick ways in, in one slim bar */}
      <section className="border-y border-[var(--border)] py-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div role="navigation" aria-label="Start here" className={`mx-auto grid max-w-4xl divide-y divide-[var(--border)] sm:grid-cols-3 sm:divide-x sm:divide-y-0 ${panel}`}>
            {[
              { href: '/exodology/guide', icon: BookOpen, title: 'Quick guide', subtitle: 'A 2 minute overview', color: 'text-amber-500' },
              { href: '/exodology/start', icon: HelpCircle, title: 'Path quiz', subtitle: '4 questions to find your path', color: 'text-teal-500' },
              { href: '/exodology/glossary', icon: Layers, title: 'Glossary', subtitle: 'The words of the field', color: 'text-purple-500' },
            ].map((item) => (
              <Link key={item.href} href={item.href} className="group flex items-center gap-3 px-4 py-3 transition-colors hover:bg-[var(--muted)]/60 sm:first:rounded-l-2xl sm:last:rounded-r-2xl">
                <item.icon className={`h-4 w-4 flex-none ${item.color}`} />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-[var(--foreground)]">{item.title}</span>
                  <span className="block truncate text-xs text-[var(--muted-foreground)]">{item.subtitle}</span>
                </span>
                <ChevronRight className="h-4 w-4 flex-none text-[var(--muted-foreground)] transition-transform group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability and Exodology, side by side */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`mx-auto max-w-4xl ${panel}`}
          >
            <div className="grid divide-y divide-[var(--border)] md:grid-cols-2 md:divide-x md:divide-y-0">
              {[
                { name: 'Sustainability', icon: Globe, color: 'text-[var(--primary)]', lead: 'Improves and maintains', rest: 'existing systems to reduce harm and increase efficiency.', points: ['Reform from within', 'Incremental improvement', 'System optimization'] },
                { name: 'Exodology', icon: Compass, color: 'text-amber-500', lead: 'Leaves what no longer works', rest: 'and builds something better with the people it affects.', points: ['A fair way out', 'A better alternative, built together', 'Plans and numbers in the open'] },
              ].map(({ name, icon: Icon, color, lead, rest, points }) => (
                <div key={name} className="p-6">
                  <div className="mb-3 flex items-center gap-2">
                    <Icon className={`h-4 w-4 ${color}`} />
                    <h3 className="text-base font-semibold text-[var(--foreground)]">{name}</h3>
                  </div>
                  <p className="mb-4 text-sm leading-relaxed text-[var(--muted-foreground)]">
                    <strong className="font-semibold text-[var(--foreground)]">{lead}</strong> {rest}
                  </p>
                  <ul className="space-y-1.5 text-sm text-[var(--muted-foreground)]">
                    {points.map((point) => (
                      <li key={point} className="flex items-center gap-2">
                        <CheckCircle2 className={`h-3.5 w-3.5 flex-none ${color}`} />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="border-t border-[var(--border)] px-6 py-4 text-center text-sm text-[var(--muted-foreground)]">
              <strong className="font-semibold text-[var(--foreground)]">Exodology picks up where reform runs out.</strong> It plans the way out and builds what comes next.
            </p>
          </motion.div>
        </div>
      </section>

      {/* What an Exodologist does */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <SectionHeading
              eyebrow="The practice"
              title="What an Exodologist"
              accent="does"
              line="We leave systems that no longer serve people or the planet and build better ones in their place, with the people who will live with them. Four kinds of work meet here. Leave one out and the work falls short."
            />

            {/* Four overlapping circles that meet in Exodology */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mx-auto mb-10 max-w-md"
            >
              <svg
                viewBox="0 0 440 380"
                className="h-auto w-full"
                role="img"
                aria-label="Four overlapping circles: Architecture, Entrepreneurship, Philanthropy and People. Where all four meet is Exodology."
              >
                <defs>
                  <linearGradient id="exoHubRing" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f59e0b" />
                    <stop offset="35%" stopColor="#14b8a6" />
                    <stop offset="70%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#f43f5e" />
                  </linearGradient>
                </defs>
                <circle cx="140" cy="125" r="118" fill="#f59e0b" fillOpacity="0.12" stroke="#f59e0b" strokeOpacity="0.5" strokeWidth="1" />
                <circle cx="300" cy="125" r="118" fill="#14b8a6" fillOpacity="0.12" stroke="#14b8a6" strokeOpacity="0.5" strokeWidth="1" />
                <circle cx="300" cy="255" r="118" fill="#8b5cf6" fillOpacity="0.12" stroke="#8b5cf6" strokeOpacity="0.5" strokeWidth="1" />
                <circle cx="140" cy="255" r="118" fill="#f43f5e" fillOpacity="0.1" stroke="#f43f5e" strokeOpacity="0.45" strokeWidth="1" />
                <circle cx="220" cy="190" r="46" style={{ fill: 'var(--card)' }} stroke="url(#exoHubRing)" strokeWidth="2" />
                <g textAnchor="middle" fontFamily="inherit">
                  <text x="102" y="95" fontSize="16" fontWeight="700" style={{ fill: 'var(--foreground)' }}>Architecture</text>
                  <text x="102" y="114" fontSize="12.5" style={{ fill: 'var(--muted-foreground)' }}>Design it</text>
                  <text x="338" y="95" fontSize="16" fontWeight="700" style={{ fill: 'var(--foreground)' }}>Entrepreneurship</text>
                  <text x="338" y="114" fontSize="12.5" style={{ fill: 'var(--muted-foreground)' }}>Pay for it</text>
                  <text x="338" y="288" fontSize="16" fontWeight="700" style={{ fill: 'var(--foreground)' }}>Philanthropy</text>
                  <text x="338" y="307" fontSize="12.5" style={{ fill: 'var(--muted-foreground)' }}>Keep it in reach</text>
                  <text x="102" y="288" fontSize="16" fontWeight="700" style={{ fill: 'var(--foreground)' }}>People</text>
                  <text x="102" y="307" fontSize="12.5" style={{ fill: 'var(--muted-foreground)' }}>Build it together</text>
                  <text x="220" y="195" fontSize="14" fontWeight="700" style={{ fill: 'var(--foreground)' }}>Exodology</text>
                </g>
              </svg>
            </motion.div>

            {/* The four kinds of work: the name and what it means at a glance, the rest on a click */}
            <div className="mb-4 grid items-start gap-3 sm:grid-cols-2">
              {[
                { icon: PencilRuler, name: 'Architecture', short: 'Design it', color: 'text-amber-500', text: 'Design the alternative for the people who will live with it, not for ego or profit. The design follows real demand, checked with research and with the people affected.' },
                { icon: Briefcase, name: 'Entrepreneurship', short: 'Pay for it', color: 'text-teal-500', text: 'Work out what it costs, who pays and how it keeps running. A plan with no honest budget is still only an idea.' },
                { icon: HeartHandshake, name: 'Philanthropy', short: 'Keep it in reach', color: 'text-purple-500', text: 'Keep it affordable with volunteer labor, rescued and donated materials, community fundraising and nonprofit ownership where they fit.' },
                { icon: Users, name: 'People', short: 'Build it together', color: 'text-rose-500', text: 'Design and build with people, not for them. They see every plan and every number, their input changes the work, and they can help build it. When it is someone\'s home, it is their say.' },
              ].map(({ icon: Icon, name, short, color, text }) => (
                <details key={name} className={`group ${panel} px-5 py-4`}>
                  <summary className={summaryBase}>
                    <Icon className={`h-4 w-4 flex-none ${color}`} />
                    <span className="text-sm font-semibold text-[var(--foreground)]">{name}</span>
                    <span className="text-sm text-[var(--muted-foreground)]">{short}</span>
                    <OpenMark />
                  </summary>
                  <p className="mt-3 pl-7 text-sm leading-relaxed text-[var(--muted-foreground)]">{text}</p>
                </details>
              ))}
            </div>

            {/* Entrepreneurial mindset, folded */}
            <details className={`group mb-10 ${panel} px-5 py-4`}>
              <summary className={summaryBase}>
                <Lightbulb className="h-4 w-4 flex-none text-teal-500" />
                <span className="text-sm font-semibold text-[var(--foreground)]">Entrepreneurial mindset</span>
                <span className="hidden text-sm text-[var(--muted-foreground)] sm:inline">How an Exodologist thinks</span>
                <OpenMark />
              </summary>
              <div className="mt-4 grid gap-x-8 gap-y-3 pl-7 sm:grid-cols-2">
                {[
                  { name: 'Social entrepreneur', text: 'Starts things that do good and can keep going, not one time fixes.' },
                  { name: 'Systems thinker', text: 'Looks at the whole picture: who depends on what, and what breaks if one part fails.' },
                  { name: 'Design thinker', text: 'Starts with the people, tests ideas early and changes the plan when they push back.' },
                  { name: 'Resourceful', text: 'Takes the first step with what is on hand and finds the money, materials and help along the way.' },
                ].map(({ name, text }) => (
                  <p key={name} className="text-sm leading-relaxed text-[var(--muted-foreground)]">
                    <strong className="font-semibold text-[var(--foreground)]">{name}.</strong> {text}
                  </p>
                ))}
              </div>
            </details>

            {/* A worked case */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`${panel} p-6`}
            >
              <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-600">
                <Home className="h-3.5 w-3.5" />
                A worked case from Projxodus
              </div>
              <h3 className="mb-2 text-xl font-semibold text-[var(--foreground)]">Riverknoll Renewal</h3>
              <p className="mb-5 max-w-3xl text-sm leading-relaxed text-[var(--muted-foreground)]">
                RIT plans to close Riverknoll, its lowest cost upperclass apartments, after the 2026 to 2027 school year. This student proposal asks what it would take to rebuild them as 497 beds of all electric townhomes, with every cost and every earlier version in the open. It is not an RIT project.
              </p>
              <div className="flex flex-wrap gap-2">
                <Link href="/exodology/research/case-studies/riverknoll-renewal" className={btnPrimary}>
                  Read the case study
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/community/projects/riverknoll-renewal" className={btnQuiet}>
                  See the initiative
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* The path: four courses */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="The path"
            title="From literacy"
            accent="to mastery"
            line="Four courses, each building on the last: understand, build, lead, then research and defend your own work."
          />

          {/* Course diagram: four overlapping circles around an Exodology hub */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-sm"
          >
            <svg
              viewBox="0 0 400 360"
              className="h-auto w-full"
              role="img"
              aria-label="Four overlapping circles around Exodology: Literacy (EXO 101), Application (EXO 201), Stewardship (EXO 301) and Mastery (EXO 401)."
            >
              <defs>
                <linearGradient id="exoCourseRing" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f59e0b" />
                  <stop offset="35%" stopColor="#14b8a6" />
                  <stop offset="70%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
              <circle cx="130" cy="120" r="108" fill="#f59e0b" fillOpacity="0.12" stroke="#f59e0b" strokeOpacity="0.5" strokeWidth="1" />
              <circle cx="270" cy="120" r="108" fill="#14b8a6" fillOpacity="0.12" stroke="#14b8a6" strokeOpacity="0.5" strokeWidth="1" />
              <circle cx="270" cy="240" r="108" fill="#8b5cf6" fillOpacity="0.12" stroke="#8b5cf6" strokeOpacity="0.5" strokeWidth="1" />
              <circle cx="130" cy="240" r="108" fill="#3b82f6" fillOpacity="0.12" stroke="#3b82f6" strokeOpacity="0.5" strokeWidth="1" />
              <circle cx="200" cy="180" r="44" style={{ fill: 'var(--card)' }} stroke="url(#exoCourseRing)" strokeWidth="2" />
              <g textAnchor="middle" fontFamily="inherit">
                <text x="96" y="74" fontSize="10.5" fontWeight="600" letterSpacing="1.5" style={{ fill: 'var(--muted-foreground)' }}>EXO 101</text>
                <text x="96" y="95" fontSize="16" fontWeight="700" style={{ fill: 'var(--foreground)' }}>Literacy</text>
                <text x="96" y="113" fontSize="12.5" style={{ fill: 'var(--muted-foreground)' }}>Understand</text>
                <text x="304" y="74" fontSize="10.5" fontWeight="600" letterSpacing="1.5" style={{ fill: 'var(--muted-foreground)' }}>EXO 201</text>
                <text x="304" y="95" fontSize="16" fontWeight="700" style={{ fill: 'var(--foreground)' }}>Application</text>
                <text x="304" y="113" fontSize="12.5" style={{ fill: 'var(--muted-foreground)' }}>Build</text>
                <text x="304" y="258" fontSize="10.5" fontWeight="600" letterSpacing="1.5" style={{ fill: 'var(--muted-foreground)' }}>EXO 301</text>
                <text x="304" y="279" fontSize="16" fontWeight="700" style={{ fill: 'var(--foreground)' }}>Stewardship</text>
                <text x="304" y="297" fontSize="12.5" style={{ fill: 'var(--muted-foreground)' }}>Lead</text>
                <text x="96" y="258" fontSize="10.5" fontWeight="600" letterSpacing="1.5" style={{ fill: 'var(--muted-foreground)' }}>EXO 401</text>
                <text x="96" y="279" fontSize="16" fontWeight="700" style={{ fill: 'var(--foreground)' }}>Mastery</text>
                <text x="96" y="297" fontSize="12.5" style={{ fill: 'var(--muted-foreground)' }}>Research</text>
                <text x="200" y="185" fontSize="13.5" fontWeight="700" style={{ fill: 'var(--foreground)' }}>Exodology</text>
              </g>
            </svg>
          </motion.div>

          {/* How you learn, in one line each */}
          <div className="mx-auto mt-10 grid max-w-5xl gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: 'Real cases', text: 'Riverknoll Renewal, a real housing proposal on Projxodus, runs through the lessons as a worked example.' },
              { name: 'Practice', text: 'Guided exercises and scenario choices in every module, not just reading.' },
              { name: 'Reflect as you go', text: 'Your answers save as you write, and you can download them.' },
              { name: 'Finish with a plan', text: 'Application and Stewardship end with a capstone plan, and Mastery is a real project presented in public.' },
            ].map(({ name, text }) => (
              <p key={name} className="flex items-start gap-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-teal-500" />
                <span><strong className="font-semibold text-[var(--foreground)]">{name}.</strong> {text}</span>
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* The courses */}
      <section id="paths" className="scroll-mt-20 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="The courses"
            title="Exodology"
            accent="learning paths"
            line="Four courses, from literacy to a capstone you lead with the people it serves."
          />

          <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2 lg:grid-cols-4">
            {exodologyPaths.map((path, index) => {
              const Icon = path.icon
              return (
                <motion.div
                  key={path.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className={`relative flex flex-col overflow-hidden ${panel} p-5`}
                >
                  <div className={`absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r ${path.color}`} aria-hidden="true" />
                  <div className="mb-3 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--muted-foreground)]">
                    <span className="flex items-center gap-2">
                      <Icon className={`h-4 w-4 ${path.textColor}`} />
                      {getCourseByPath(path.id)?.code}
                    </span>
                    <span>{path.level}</span>
                  </div>
                  <h3 className="text-[15px] font-semibold tracking-wide text-[var(--foreground)]">
                    <Link href={`/exodology/paths/${path.id}`} className="no-min-size text-[var(--foreground)] hover:underline">{path.title}</Link>
                  </h3>
                  <p className={`mb-2 text-sm ${path.textColor}`}>{path.subtitle}</p>
                  <p className="mb-3 text-sm leading-relaxed text-[var(--muted-foreground)]">{path.short}</p>
                  <p className="mb-3 text-xs text-[var(--muted-foreground)]">{path.modules} modules · {path.duration}</p>

                  <details className="group mb-4 border-t border-[var(--border)] pt-3">
                    <summary className={`${summaryBase} text-xs font-semibold text-[var(--foreground)]`}>
                      What it covers
                      <OpenMark />
                    </summary>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--muted-foreground)]">{path.description}</p>
                    <ul className="mt-2 space-y-1">
                      {path.topics.map((topic) => (
                        <li key={topic} className="flex items-center gap-2 text-xs text-[var(--muted-foreground)]">
                          <span className={`h-1 w-1 flex-none rounded-full bg-current ${path.textColor}`} aria-hidden="true" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </details>

                  <Link href={`/exodology/paths/${path.id}`} className={`${btnQuiet} mt-auto w-full`}>
                    Open the course
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Certificates */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`mx-auto max-w-3xl ${panel} p-6 sm:p-8`}
          >
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="min-w-0 flex-1">
                <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-600">
                  <Award className="h-3.5 w-3.5" />
                  Projxodus course certificates
                </div>
                <h3 className="mb-1 text-xl font-semibold text-[var(--foreground)]">Proof that you finished a course</h3>
                <p className="text-sm text-[var(--muted-foreground)]">{certificateCourses.join(' · ')}</p>
              </div>
              <Link href={isAuthenticated ? '/exodology/paths/foundations' : '/auth/signin'} className={`${btnPrimary} flex-none`}>
                {isAuthenticated ? 'Start EXO 101' : 'Sign in to start'}
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
            <details className="group mt-5 border-t border-[var(--border)] pt-4">
              <summary className={`${summaryBase} text-xs font-semibold text-[var(--foreground)]`}>
                How it works and what it is not
                <OpenMark />
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
                Finish every lesson in a course and pass each module check to get a downloadable
                certificate of completion. These are not college credit or a professional license,
                and no university recognizes them.
              </p>
            </details>
          </motion.div>
        </div>
      </section>

      {/* The library */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="The library"
            title="Reading and"
            accent="reference"
            line="Case studies, sources, draft founding documents and a place to talk."
          />

          <div className={`mx-auto grid max-w-4xl divide-y divide-[var(--border)] sm:grid-cols-2 sm:divide-y-0 ${panel}`}>
            {[
              { title: 'Research Hub', description: 'Case studies and a bibliography of published work', href: '/exodology/research', icon: BookOpen },
              { title: 'Founding Documents', description: 'Draft charter, ethics guidelines and style guide', href: '/exodology/about/charter', icon: Scale },
              { title: 'Practitioner Directory', description: 'People working on Exodology, once they agree to be named', href: '/exodology/community/directory', icon: Users },
              { title: 'Discussion Forum', description: 'Questions and discussion about the lessons', href: '/exodology/community/discussions', icon: Globe },
            ].map((resource, i) => (
              <Link
                key={resource.href}
                href={resource.href}
                className={`group flex items-center gap-3 px-5 py-4 transition-colors hover:bg-[var(--muted)]/60 ${i % 2 === 0 ? 'sm:border-r sm:border-[var(--border)]' : ''} ${i < 2 ? 'sm:border-b sm:border-[var(--border)]' : ''}`}
              >
                <resource.icon className="h-4 w-4 flex-none text-[var(--muted-foreground)]" />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-[var(--foreground)]">{resource.title}</span>
                  <span className="block text-xs text-[var(--muted-foreground)]">{resource.description}</span>
                </span>
                <ChevronRight className="h-4 w-4 flex-none text-[var(--muted-foreground)] transition-transform group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>

          {/* Quick links */}
          <div className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2">
            {[
              { label: 'Timeline', href: '/exodology/about/timeline' },
              { label: 'Ethics Guidelines', href: '/exodology/about/ethics' },
              { label: 'Style Guide', href: '/exodology/about/style-guide' },
              { label: 'Certifications', href: '/exodology/certifications' },
            ].map((link) => (
              <Link key={link.href} href={link.href} className="no-min-size text-sm text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Cross link to Sustainability */}
      <section className="border-t border-[var(--border)] py-10">
        <div className="container mx-auto px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm text-[var(--muted-foreground)]">
            New to sustainability concepts?{' '}
            <Link href="/learn" className="no-min-size inline-flex items-center gap-1 font-semibold text-[var(--foreground)] hover:underline">
              Start with the Sustainability learning paths
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </p>
        </div>
      </section>
      </div>
    </div>
  )
}
