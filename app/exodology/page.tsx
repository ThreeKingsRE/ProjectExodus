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
    textColor: 'exo-ink-gold',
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
    textColor: 'exo-ink-teal',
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
    textColor: 'exo-ink-violet',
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
    textColor: 'exo-ink-blue',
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
      className="exo-ink-gradient pr-1 font-normal italic"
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

      {/* The classroom: where the learning starts */}
      <section id="classroom" className="scroll-mt-20 py-16">
        <span id="paths" className="block scroll-mt-20" aria-hidden="true" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="The classroom"
            title="Start"
            accent="learning"
            line="Four courses, each building on the last, from literacy to a capstone you lead with the people it serves."
          />

          {/* Three quick ways in, in one slim bar */}
          <div className="mb-8">
          <div role="navigation" aria-label="Start here" className={`mx-auto grid max-w-4xl divide-y divide-[var(--border)] sm:grid-cols-3 sm:divide-x sm:divide-y-0 ${panel}`}>
            {[
              { href: '/exodology/guide', icon: BookOpen, title: 'Quick guide', subtitle: 'A 2 minute overview', color: 'exo-ink-gold' },
              { href: '/exodology/start', icon: HelpCircle, title: 'Path quiz', subtitle: '4 questions to find your path', color: 'exo-ink-teal' },
              { href: '/exodology/glossary', icon: Layers, title: 'Glossary', subtitle: 'The words of the field', color: 'exo-ink-violet' },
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
          {/* How you learn, in one line each */}
          <div className="mx-auto mt-10 grid max-w-5xl gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: 'Real cases', text: 'Riverknoll Renewal, a real housing proposal on Projxodus, runs through the lessons as a worked example.' },
              { name: 'Practice', text: 'Guided exercises and scenario choices in every module, not just reading.' },
              { name: 'Reflect as you go', text: 'Your answers save as you write, and you can download them.' },
              { name: 'Finish with a plan', text: 'Application and Stewardship end with a capstone plan, and Mastery is a real project presented in public.' },
            ].map(({ name, text }) => (
              <p key={name} className="flex items-start gap-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none exo-ink-teal" />
                <span><strong className="font-semibold text-[var(--foreground)]">{name}.</strong> {text}</span>
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Certificates */}
      <section className="pb-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`mx-auto max-w-3xl ${panel} p-6 sm:p-8`}
          >
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="min-w-0 flex-1">
                <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] exo-ink-gold">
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
