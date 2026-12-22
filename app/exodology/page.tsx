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
import { BannerArt, exoLook } from '@/components/learning/hub/shared'
import { CONCENTRATIONS, REQUIREMENTS, TOTAL_CREDITS, COOP_TERMS, FOUNDATIONS, ELECTIVES } from '@/lib/exodology/degreeDraft'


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
// No backdrop blur: over the moving aurora a blur is worked out again on every frame of a scroll
const panel = 'rounded-2xl border border-[var(--border)] bg-[var(--card)]/85'
const summaryBase = 'flex cursor-pointer list-none items-center gap-3 [&::-webkit-details-marker]:hidden'

/** The small label over each section title */
function SectionEyebrow({ n, children }: { n?: string; children?: ReactNode }) {
  return (
    <div className="mb-3 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">
      <span className="h-px w-6 bg-[var(--border)]" aria-hidden="true" />
      {n && <span className="tabular-nums opacity-60">{n}</span>}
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
function SectionHeading({ n, eyebrow, title, accent, line }: { n?: string; eyebrow: string; title: string; accent: string; line?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mx-auto mb-6 max-w-2xl text-center"
    >
      <SectionEyebrow n={n}>{eyebrow}</SectionEyebrow>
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
  /** Courses need an account: signed out, a course button goes to sign in and then comes back */
  const courseHref = (pathId: string) =>
    isAuthenticated ? `/exodology/paths/${pathId}` : `/auth/signin?callbackUrl=${encodeURIComponent(`/exodology/paths/${pathId}`)}`

  return (
    <div className="exo-classroom min-h-screen">
      <ExodologyBackdrop />
      {/* 01 Welcome and 02 the campus tour */}
      <CampusTour />

      {/* From here down the page sits on a veil of the page colour. It fades in over a tall band
          instead of starting at a hard edge, so the tour flows into the classroom. */}
      <div
        className="relative"
        style={{ background: 'linear-gradient(180deg, transparent 0, color-mix(in srgb, var(--background) 82%, transparent) 14rem)' }}
      >

      {/* 03 The classroom, laid out like a campus course list: your seat, the four courses as
          tiles, then one tabbed panel for everything else (no long scroll of extras) */}
      <section id="classroom" className="scroll-mt-16 pb-14 pt-12 sm:pt-16">
        <span id="paths" className="block scroll-mt-20" aria-hidden="true" />
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            n="03"
            eyebrow="The classroom"
            title="Start"
            accent="learning"
            line="Four courses, each building on the last, from literacy to a capstone you lead with the people it serves."
          />

          {/* Your seat: signed out, how to get one; signed in, a way back to your own progress */}
          <div className={`mb-4 flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center ${panel}`}>
            <p className="flex min-w-0 flex-1 items-start gap-2.5 text-sm leading-snug text-[var(--muted-foreground)]">
              {isAuthenticated
                ? <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none exo-ink-teal" />
                : <Lock className="mt-0.5 h-4 w-4 flex-none exo-ink-gold" />}
              <span>
                {isAuthenticated
                  ? <><strong className="font-semibold text-[var(--foreground)]">Your seat is saved.</strong> Progress, notes and certificates are in My Learning.</>
                  : <><strong className="font-semibold text-[var(--foreground)]">Free, with an account.</strong> Sign in so your notes, progress and certificates stay yours.</>}
              </span>
            </p>
            <div className="flex flex-none gap-2">
              {isAuthenticated ? (
                <Link href="/my/learning" className={`${btnPrimary} h-9`}>My Learning <ArrowRight className="h-4 w-4" /></Link>
              ) : (
                <>
                  <Link href={`/auth/signin?callbackUrl=${encodeURIComponent('/exodology#classroom')}`} className={`${btnPrimary} h-9`}>Sign in</Link>
                  <Link href={`/auth/signup?callbackUrl=${encodeURIComponent('/exodology#classroom')}`} className={`${btnQuiet} h-9`}>Create an account</Link>
                </>
              )}
            </div>
          </div>

          {/* The four courses as tiles, in order: step one says start here */}
          <ol className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {exodologyPaths.map((path, index) => {
              const look = exoLook(path.id)
              const Icon = path.icon
              const course = getCourseByPath(path.id)
              return (
                <li key={path.id} className="flex">
                  <Link href={courseHref(path.id)} className={`group no-min-size flex w-full flex-col overflow-hidden ${panel} transition-shadow hover:shadow-lg`}>
                    <div className={`relative h-16 flex-none bg-gradient-to-br sm:h-20 ${look.band}`}>
                      <BannerArt art="spiral" />
                      <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full bg-black/25 px-2 py-0.5 text-[11px] font-semibold tracking-[0.1em] text-white">
                        <Icon className="h-3.5 w-3.5" /> {course?.code}
                      </span>
                      {index === 0 && (
                        <span className="absolute bottom-2 right-2.5 rounded-full bg-white/85 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-neutral-800">Start here</span>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-3 sm:p-4">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--muted-foreground)]">Step {index + 1} · {path.level}</p>
                      <h3 className="mt-0.5 text-sm font-semibold leading-snug text-[var(--foreground)] group-hover:underline sm:text-[15px]">{course?.title ?? path.title}</h3>
                      <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-[var(--muted-foreground)]">{path.short}</p>
                      <p className="mt-auto flex flex-wrap items-center gap-x-2 pt-2 text-[11px] text-[var(--muted-foreground)]">
                        <span>{path.modules} modules · {path.duration}</span>
                        {index < 3 && <span className="inline-flex items-center gap-1 exo-ink-gold"><Award className="h-3 w-3" /> Certificate</span>}
                      </p>
                      <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[var(--foreground)]">
                        {isAuthenticated ? 'Open the course' : 'Sign in to open'}
                        {isAuthenticated ? <ArrowRight className="h-3.5 w-3.5" /> : <Lock className="h-3 w-3" />}
                      </span>
                    </div>
                  </Link>
                </li>
              )
            })}
          </ol>

          <ClassroomTabs />
        </div>
      </section>
      </div>
    </div>
  )
}

/* Everything else about the classroom in one tabbed panel, like a course's nav bar, so the
   page ends after the courses instead of running on */
type ClassroomTab = 'module' | 'degree' | 'choose' | 'library' | 'certificates'
function ClassroomTabs() {
  const [tab, setTab] = useState<ClassroomTab>('module')
  const TABS: { id: ClassroomTab; label: string }[] = [
    { id: 'module', label: 'Inside a module' },
    { id: 'degree', label: 'Degree path (draft)' },
    { id: 'choose', label: 'Help choosing' },
    { id: 'library', label: 'The library' },
    { id: 'certificates', label: 'Certificates' },
  ]
  const rowLink = 'group flex items-center gap-3 px-4 py-3 transition-colors hover:bg-[var(--muted)]/60'
  return (
    <section id="library" aria-label="More about the classroom" className={`mt-5 scroll-mt-20 overflow-hidden ${panel}`}>
      <div className="flex gap-1 overflow-x-auto border-b border-[var(--border)] p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="tablist" aria-label="More about the classroom">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`no-min-size flex-none whitespace-nowrap rounded-xl px-3 py-2 text-sm font-medium transition-colors ${tab === t.id ? 'bg-[var(--muted)] text-[var(--foreground)]' : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'module' && (
        <div className="grid gap-x-6 gap-y-3 p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-4">
          {[
            { icon: PencilRuler, color: 'exo-ink-gold', name: 'A notebook', text: 'Your notes save as you write, and you choose whether others can read them.' },
            { icon: Users, color: 'exo-ink-teal', name: 'A discussion', text: 'Talk the module through with the other people taking it.' },
            { icon: Sparkles, color: 'exo-ink-violet', name: 'Practice', text: 'Games on the key terms, and in 101 to 301 the check that counts toward your certificate.' },
            { icon: Home, color: 'exo-ink-rose', name: 'Real cases', text: 'Riverknoll Renewal, a real housing proposal on Projxodus, runs through the lessons.' },
          ].map(({ icon: Icon, color, name, text }) => (
            <div key={name} className="flex items-start gap-3">
              <Icon className={`mt-0.5 h-4 w-4 flex-none ${color}`} />
              <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
                <strong className="block font-semibold text-[var(--foreground)]">{name}</strong>
                {text}
              </p>
            </div>
          ))}
        </div>
      )}

      {tab === 'degree' && (
        <div className="p-4 sm:p-5">
          <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
            <GraduationCap className="mr-1.5 inline h-4 w-4 exo-ink-teal" />
            A draft of how Exodology could grow into a four year degree: the four core courses above, {FOUNDATIONS.length} short foundation
            courses and {ELECTIVES.length} electives in four concentrations. It is a proposal only. Nothing here earns credit yet, and no
            university offers it. Prerequisites are recommendations, and you can waive one yourself.
          </p>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--muted-foreground)]">{TOTAL_CREDITS} credits and {COOP_TERMS} co-op terms</p>
              <ul className="mt-2 space-y-1.5">
                {REQUIREMENTS.map((r) => (
                  <li key={r.kind} className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="text-[var(--foreground)]">{r.label}</span>
                    <span className="flex-none tabular-nums text-[var(--muted-foreground)]">{r.credits}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--muted-foreground)]">Concentrations</p>
              <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
                {Object.entries(CONCENTRATIONS).map(([id, name]) => (
                  <li key={id} className="flex items-center gap-2 text-sm text-[var(--foreground)]">
                    <CheckCircle2 className="h-4 w-4 flex-none exo-ink-gold" />{name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href="/exodology/catalog" className={`${btnQuiet} h-9`}>See the course catalog <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/my/learning/plan" className={`${btnQuiet} h-9`}>Plan with the advisor <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      )}

      {tab === 'choose' && (
        <div className="grid divide-y divide-[var(--border)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[
            { href: '/exodology/start', icon: HelpCircle, title: 'Path quiz', subtitle: '4 questions to find your course', color: 'exo-ink-teal' },
            { href: '/exodology/guide', icon: BookOpen, title: 'Quick guide', subtitle: 'A 2 minute overview', color: 'exo-ink-gold' },
            { href: '/exodology/glossary', icon: Layers, title: 'Glossary', subtitle: 'The words of the field', color: 'exo-ink-violet' },
          ].map((item) => (
            <Link key={item.href} href={item.href} className={rowLink}>
              <item.icon className={`h-4 w-4 flex-none ${item.color}`} />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-[var(--foreground)]">{item.title}</span>
                <span className="block truncate text-xs text-[var(--muted-foreground)]">{item.subtitle}</span>
              </span>
              <ChevronRight className="h-4 w-4 flex-none text-[var(--muted-foreground)] transition-transform group-hover:translate-x-0.5" />
            </Link>
          ))}
        </div>
      )}

      {tab === 'library' && (
        <>
          <p className="px-4 pt-3 text-xs text-[var(--muted-foreground)]">Case studies, sources, draft founding documents and a place to talk. Open to anyone.</p>
          <div className="grid sm:grid-cols-2">
            {[
              { title: 'Research Hub', description: 'Case studies and a bibliography of published work', href: '/exodology/research', icon: BookOpen },
              { title: 'Founding Documents', description: 'Draft charter, ethics guidelines and style guide', href: '/exodology/about/charter', icon: Scale },
              { title: 'Practitioner Directory', description: 'People working on Exodology, once they agree to be named', href: '/exodology/community/directory', icon: Users },
              { title: 'Discussion Forum', description: 'Questions and discussion about the lessons', href: '/exodology/community/discussions', icon: Globe },
            ].map((resource) => (
              <Link key={resource.href} href={resource.href} className={rowLink}>
                <resource.icon className="h-4 w-4 flex-none text-[var(--muted-foreground)]" />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-[var(--foreground)]">{resource.title}</span>
                  <span className="block text-xs text-[var(--muted-foreground)]">{resource.description}</span>
                </span>
                <ChevronRight className="h-4 w-4 flex-none text-[var(--muted-foreground)] transition-transform group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1 border-t border-[var(--border)] px-4 py-3">
            {[
              { label: 'Timeline', href: '/exodology/about/timeline' },
              { label: 'Ethics Guidelines', href: '/exodology/about/ethics' },
              { label: 'Style Guide', href: '/exodology/about/style-guide' },
              { label: 'Sustainability library', href: '/learn' },
            ].map((link) => (
              <Link key={link.href} href={link.href} className="no-min-size text-xs text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]">{link.label}</Link>
            ))}
          </div>
        </>
      )}

      {tab === 'certificates' && (
        <div className="p-4 sm:p-5">
          <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
            <Award className="mr-1.5 inline h-4 w-4 exo-ink-gold" />
            EXO 101, 201 and 301 each end with a certificate of completion: finish every lesson and pass each module
            check to download it. These are not college credit or a professional license, and no university recognizes them.
          </p>
          <Link href="/exodology/certifications" className={`${btnQuiet} mt-3 h-9`}>See the certificates <ArrowRight className="h-4 w-4" /></Link>
        </div>
      )}
    </section>
  )
}
