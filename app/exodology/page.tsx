'use client'

import { getCourseByPath } from '@/data/exodology-courses'
import { useState, useEffect } from 'react'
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
const trinityPillars = [
  { name: 'Literacy', icon: BookOpen, description: 'Understanding why systems fail' },
  { name: 'Application', icon: Layers, description: 'Building exit capable alternatives' },
  { name: 'Stewardship', icon: Shield, description: 'Leading ethical transitions' }
]

export default function ExodologyPage() {
  const { data: session, status } = useSession()
  const isAuthenticated = status === 'authenticated' && !!session?.user
  const [hoveredPath, setHoveredPath] = useState<string | null>(null)

  return (
    <div className="exo-classroom min-h-screen">
      {/* Hero Section: the site's own sky shows through, as on the homepage, and
          eases into the page colour at the bottom. */}
      <section className="relative overflow-hidden pt-14 sm:pt-20 lg:pt-24 pb-24 sm:pb-28 lg:pb-32">
        {/* A faint warm glow behind the title so it reads over any sky */}
        <div className="pointer-events-none absolute left-1/2 top-24 -translate-x-1/2 w-[46rem] max-w-[100vw] h-72 rounded-full bg-teal-500/10 blur-3xl" aria-hidden="true" />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[var(--background)]" aria-hidden="true" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--card)]/70 backdrop-blur-sm border border-[var(--border)] shadow-sm mb-6"
            >
              <GitBranch className="w-4 h-4 text-amber-500" />
              <span className="text-sm font-bold text-[var(--foreground)]">A New Field, Still Being Built</span>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl sm:text-7xl lg:text-8xl leading-none tracking-tight font-black mb-5 bg-gradient-to-r from-amber-400 via-teal-400 to-purple-400 bg-clip-text text-transparent"
              style={{ filter: 'drop-shadow(0 0 28px rgba(45, 212, 191, 0.22))' }}
            >
              EXODOLOGY
            </motion.h1>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl sm:text-2xl font-semibold text-[var(--foreground)] mb-6"
            >
              Architecture, entrepreneurship and philanthropy, built with people
            </motion.p>

            {/* What it is, in one breath */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="max-w-[42rem] mx-auto mb-10"
            >
              <p className="font-body-serif text-lg sm:text-xl leading-relaxed text-[var(--foreground)]/90">
                We leave systems that no longer serve people or the planet and build better ones in their place, with the people who will live with them. Every plan and every number is out in the open, and the people it is for have a real say.
              </p>
            </motion.div>

            {/* Key focus areas */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap justify-center gap-4 mb-8"
            >
              {[
                { icon: Home, label: 'Housing', color: 'text-rose-500' },
                { icon: Wheat, label: 'Food', color: 'text-amber-500' },
                { icon: Droplet, label: 'Water', color: 'text-teal-500' },
                { icon: Zap, label: 'Energy', color: 'text-purple-500' }
              ].map(({ icon: Icon, label, color }) => (
                <div key={label} className="flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--card)]/70 backdrop-blur-sm border border-[var(--border)] shadow-sm">
                  <Icon className={`w-5 h-5 ${color}`} />
                  <span className="font-semibold text-[var(--foreground)]">{label}</span>
                </div>
              ))}
            </motion.div>

            {/* Getting Started CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <Link
                href="/exodology/start"
                className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-base font-bold bg-[var(--foreground)] text-[var(--background)] shadow-lg hover:opacity-90 transition-opacity"
              >
                <Sparkles className="w-5 h-5" />
                Find My Path
              </Link>
              <Link
                href="/exodology/preview"
                className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-base font-bold border border-[var(--border)] bg-[var(--card)]/60 backdrop-blur-sm text-[var(--foreground)] hover:bg-[var(--card)] transition-colors"
              >
                <Play className="w-5 h-5" />
                Try Sample Lesson
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Everything below the hero sits on the page colour, as on the homepage */}
      <div className="relative bg-[var(--background)]">
      {/* Getting Started Section */}
      <section className="py-12 bg-gradient-to-r from-amber-500/5 via-teal-500/5 to-purple-500/5 border-y border-[var(--border)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                {
                  href: '/exodology/guide',
                  icon: BookOpen,
                  title: 'Quick Guide',
                  subtitle: 'New here? Start with a 2 min overview',
                  color: 'text-amber-500'
                },
                {
                  href: '/exodology/start',
                  icon: HelpCircle,
                  title: 'Path Quiz',
                  subtitle: 'Answer 4 questions to find your path',
                  color: 'text-teal-500'
                },
                {
                  href: '/exodology/glossary',
                  icon: Layers,
                  title: 'Glossary',
                  subtitle: 'Learn the language of transitions',
                  color: 'text-purple-500'
                }
              ].map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.1 }}
                >
                  <Link href={item.href}>
                    <Card className="h-full border border-[var(--border)] hover:border-[var(--primary)]/50 transition-all cursor-pointer group">
                      <CardContent className="p-4 flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-[var(--muted)] flex items-center justify-center group-hover:scale-110 transition-transform">
                          <item.icon className={`w-6 h-6 ${item.color}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-base font-bold text-[var(--foreground)] group-hover:text-[var(--primary)] transition-colors">
                            {item.title}
                          </h3>
                          <p className="text-xs text-[var(--muted-foreground)]">{item.subtitle}</p>
                        </div>
                        <ChevronRight className="w-5 h-5 text-[var(--muted-foreground)] group-hover:text-[var(--primary)] group-hover:translate-x-1 transition-all" />
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Relationship to Sustainability */}
      <section className="py-16 bg-[var(--muted)]/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Sustainability */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl bg-[var(--card)] border-2 border-[var(--primary)]/30"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-[var(--primary)]/20 flex items-center justify-center">
                    <Globe className="w-6 h-6 text-[var(--primary)]" />
                  </div>
                  <h3 className="text-xl font-black text-[var(--foreground)]">Sustainability</h3>
                </div>
                <p className="text-[var(--muted-foreground)] mb-4">
                  Focuses on <strong className="text-[var(--foreground)]">improving and maintaining</strong> existing systems to reduce harm and increase efficiency.
                </p>
                <ul className="space-y-2 text-sm text-[var(--muted-foreground)]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--primary)]" />
                    Reform from within
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--primary)]" />
                    Incremental improvement
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--primary)]" />
                    System optimization
                  </li>
                </ul>
              </motion.div>

              {/* Exodology */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl bg-[var(--card)] border-2 border-amber-500/30"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center">
                    <Compass className="w-6 h-6 text-amber-500" />
                  </div>
                  <h3 className="text-xl font-black text-[var(--foreground)]">Exodology</h3>
                </div>
                <p className="text-[var(--muted-foreground)] mb-4">
                  Focuses on <strong className="text-[var(--foreground)]">leaving what no longer works</strong> and building something better with the people it affects.
                </p>
                <ul className="space-y-2 text-sm text-[var(--muted-foreground)]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-500" />
                    A fair way out
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-500" />
                    A better alternative, built together
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-500" />
                    Plans and numbers in the open
                  </li>
                </ul>
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center text-[var(--muted-foreground)] mt-8"
            >
              <strong className="text-[var(--foreground)]">Exodology picks up where reform runs out.</strong> It plans the way out and builds what comes next.
            </motion.p>
          </div>
        </div>
      </section>

      {/* What an Exodologist does */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl sm:text-4xl font-black text-[var(--foreground)] mb-4"
              >
                WHAT AN EXODOLOGIST DOES
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto"
              >
                Exodology is where four kinds of work meet. Leave one out and the work falls short.
              </motion.p>
            </div>

            {/* Four overlapping circles that meet in Exodology */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-xl mx-auto mb-12"
            >
              <svg
                viewBox="0 0 440 380"
                className="w-full h-auto"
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
                <circle cx="140" cy="125" r="118" fill="#f59e0b" fillOpacity="0.15" stroke="#f59e0b" strokeOpacity="0.55" strokeWidth="1.5" />
                <circle cx="300" cy="125" r="118" fill="#14b8a6" fillOpacity="0.15" stroke="#14b8a6" strokeOpacity="0.55" strokeWidth="1.5" />
                <circle cx="300" cy="255" r="118" fill="#8b5cf6" fillOpacity="0.15" stroke="#8b5cf6" strokeOpacity="0.55" strokeWidth="1.5" />
                <circle cx="140" cy="255" r="118" fill="#f43f5e" fillOpacity="0.13" stroke="#f43f5e" strokeOpacity="0.5" strokeWidth="1.5" />
                <circle cx="220" cy="190" r="46" style={{ fill: 'var(--card)' }} stroke="url(#exoHubRing)" strokeWidth="2.5" />
                <g textAnchor="middle" fontFamily="inherit">
                <text x="102" y="95" fontSize="16" fontWeight="800" style={{ fill: 'var(--foreground)' }}>Architecture</text>
                <text x="102" y="114" fontSize="12.5" style={{ fill: 'var(--muted-foreground)' }}>Design it</text>
                <text x="338" y="95" fontSize="16" fontWeight="800" style={{ fill: 'var(--foreground)' }}>Entrepreneurship</text>
                <text x="338" y="114" fontSize="12.5" style={{ fill: 'var(--muted-foreground)' }}>Pay for it</text>
                <text x="338" y="288" fontSize="16" fontWeight="800" style={{ fill: 'var(--foreground)' }}>Philanthropy</text>
                <text x="338" y="307" fontSize="12.5" style={{ fill: 'var(--muted-foreground)' }}>Keep it in reach</text>
                <text x="102" y="288" fontSize="16" fontWeight="800" style={{ fill: 'var(--foreground)' }}>People</text>
                <text x="102" y="307" fontSize="12.5" style={{ fill: 'var(--muted-foreground)' }}>Build it together</text>
                <text x="220" y="195" fontSize="14" fontWeight="800" style={{ fill: 'var(--foreground)' }}>Exodology</text>
                </g>
              </svg>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
              {[
                { icon: PencilRuler, name: 'Architecture', color: 'text-amber-500', ring: 'bg-amber-500/15', text: 'Design the alternative for the people who will live with it, not for ego or profit. The design follows real demand, checked with research and with the people affected.' },
                { icon: Briefcase, name: 'Entrepreneurship', color: 'text-teal-500', ring: 'bg-teal-500/15', text: 'Work out what it costs, who pays and how it keeps running. A plan with no honest budget is still only an idea.' },
                { icon: HeartHandshake, name: 'Philanthropy', color: 'text-purple-500', ring: 'bg-purple-500/15', text: 'Keep it affordable with volunteer labor, rescued and donated materials, community fundraising and nonprofit ownership where they fit.' },
                { icon: Users, name: 'People', color: 'text-rose-500', ring: 'bg-rose-500/15', text: 'Design and build with people, not for them. They see every plan and every number, their input changes the work, and they can help build it. When it is someone\'s home, it is their say.' }
              ].map(({ icon: Icon, name, color, ring, text }, i) => (
                <motion.div
                  key={name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.08 * i }}
                  className="p-6 rounded-2xl bg-[var(--card)]/70 backdrop-blur-sm border border-[var(--border)] shadow-sm"
                >
                  <div className={`w-12 h-12 rounded-xl ${ring} flex items-center justify-center mb-4`}>
                    <Icon className={`w-6 h-6 ${color}`} />
                  </div>
                  <h3 className="text-xl font-black text-[var(--foreground)] mb-2">{name}</h3>
                  <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">{text}</p>
                </motion.div>
              ))}
            </div>

            {/* Entrepreneurial mindset */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-10 p-6 sm:p-8 rounded-2xl bg-[var(--card)]/70 backdrop-blur-sm border border-[var(--border)]"
            >
              <h3 className="text-xl font-black text-[var(--foreground)] mb-1">Entrepreneurial mindset</h3>
              <p className="text-sm text-[var(--muted-foreground)] mb-5">How an Exodologist thinks, whatever they are working on.</p>
              <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
                {[
                  { icon: HeartHandshake, name: 'Social entrepreneur', text: 'Starts things that do good and can keep going, not one time fixes.' },
                  { icon: Network, name: 'Systems thinker', text: 'Looks at the whole picture: who depends on what, and what breaks if one part fails.' },
                  { icon: Lightbulb, name: 'Design thinker', text: 'Starts with the people, tests ideas early and changes the plan when they push back.' },
                  { icon: Rocket, name: 'Resourceful', text: 'Takes the first step with what is on hand and finds the money, materials and help along the way.' }
                ].map(({ icon: Icon, name, text }) => (
                  <div key={name} className="flex items-start gap-3">
                    <Icon className="w-5 h-5 mt-0.5 text-teal-500 flex-shrink-0" />
                    <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
                      <strong className="text-[var(--foreground)]">{name}.</strong> {text}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-6 sm:p-8 rounded-2xl bg-[var(--card)] border-2 border-amber-500/30"
            >
              <div className="flex flex-col sm:flex-row sm:items-start gap-5">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center flex-shrink-0">
                  <Home className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-500 mb-1">A worked case from Projxodus</p>
                  <h3 className="text-2xl font-black text-[var(--foreground)] mb-2">Riverknoll Renewal</h3>
                  <p className="text-[var(--muted-foreground)] leading-relaxed mb-4">
                    RIT plans to close Riverknoll, its lowest cost upperclass apartments, after the 2026 to 2027 school year. This student proposal asks what it would take to rebuild them as 497 beds of all electric townhomes, accepts every demand of the tenants as a requirement, and publishes every cost and every earlier version so anyone can check the work. It is not an RIT project.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      href="/exodology/research/case-studies/riverknoll-renewal"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--foreground)] text-[var(--background)] font-bold text-sm hover:opacity-90 transition-opacity"
                    >
                      Read the case study
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      href="/community/projects/riverknoll-renewal"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--border)] bg-[var(--card)]/60 backdrop-blur-sm text-[var(--foreground)] font-bold text-sm hover:bg-[var(--muted)] transition-colors"
                    >
                      See the initiative
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trinity Certification Visual */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl font-black text-[var(--foreground)] mb-4"
            >
              FROM LITERACY TO MASTERY
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto"
            >
              Four courses, each building on the last: understand, build, lead, then research and defend your own work
            </motion.p>
          </div>

          {/* Course diagram: four overlapping circles around an Exodology hub */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-lg mx-auto"
          >
            <svg
              viewBox="0 0 400 360"
              className="w-full h-auto"
              role="img"
              aria-label="Four overlapping circles around Exodology: Literacy (EXO 101), Application (EXO 201), Stewardship (EXO 301) and Mastery (EXO 401)."
            >
              <circle cx="130" cy="120" r="108" fill="#f59e0b" fillOpacity="0.15" stroke="#f59e0b" strokeOpacity="0.55" strokeWidth="1.5" />
              <circle cx="270" cy="120" r="108" fill="#14b8a6" fillOpacity="0.15" stroke="#14b8a6" strokeOpacity="0.55" strokeWidth="1.5" />
              <circle cx="270" cy="240" r="108" fill="#8b5cf6" fillOpacity="0.15" stroke="#8b5cf6" strokeOpacity="0.55" strokeWidth="1.5" />
              <circle cx="130" cy="240" r="108" fill="#3b82f6" fillOpacity="0.15" stroke="#3b82f6" strokeOpacity="0.55" strokeWidth="1.5" />

              <circle cx="200" cy="180" r="44" style={{ fill: 'var(--card)' }} stroke="url(#exoCourseRing)" strokeWidth="2.5" />
              <defs>
                <linearGradient id="exoCourseRing" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f59e0b" />
                  <stop offset="35%" stopColor="#14b8a6" />
                  <stop offset="70%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>

              <g textAnchor="middle" fontFamily="inherit">
                <text x="96" y="74" fontSize="10.5" fontWeight="700" letterSpacing="1.5" style={{ fill: 'var(--muted-foreground)' }}>EXO 101</text>
                <text x="96" y="95" fontSize="16" fontWeight="800" style={{ fill: 'var(--foreground)' }}>Literacy</text>
                <text x="96" y="113" fontSize="12.5" style={{ fill: 'var(--muted-foreground)' }}>Understand</text>

                <text x="304" y="74" fontSize="10.5" fontWeight="700" letterSpacing="1.5" style={{ fill: 'var(--muted-foreground)' }}>EXO 201</text>
                <text x="304" y="95" fontSize="16" fontWeight="800" style={{ fill: 'var(--foreground)' }}>Application</text>
                <text x="304" y="113" fontSize="12.5" style={{ fill: 'var(--muted-foreground)' }}>Build</text>

                <text x="304" y="258" fontSize="10.5" fontWeight="700" letterSpacing="1.5" style={{ fill: 'var(--muted-foreground)' }}>EXO 301</text>
                <text x="304" y="279" fontSize="16" fontWeight="800" style={{ fill: 'var(--foreground)' }}>Stewardship</text>
                <text x="304" y="297" fontSize="12.5" style={{ fill: 'var(--muted-foreground)' }}>Lead</text>

                <text x="96" y="258" fontSize="10.5" fontWeight="700" letterSpacing="1.5" style={{ fill: 'var(--muted-foreground)' }}>EXO 401</text>
                <text x="96" y="279" fontSize="16" fontWeight="800" style={{ fill: 'var(--foreground)' }}>Mastery</text>
                <text x="96" y="297" fontSize="12.5" style={{ fill: 'var(--muted-foreground)' }}>Research</text>

                <text x="200" y="185" fontSize="13.5" fontWeight="800" style={{ fill: 'var(--foreground)' }}>Exodology</text>
              </g>
            </svg>
          </motion.div>

          <div className="max-w-5xl mx-auto mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { step: '1', code: 'EXO 101', name: 'Literacy', text: 'Who a system serves, who it leaves out, and when leaving is the right call', dot: 'bg-amber-500', href: '/exodology/paths/foundations' },
              { step: '2', code: 'EXO 201', name: 'Application', text: 'How to design, cost and build the alternative', dot: 'bg-teal-500', href: '/exodology/paths/applied' },
              { step: '3', code: 'EXO 301', name: 'Stewardship', text: 'How to pay for it, govern it and lead the change so nobody is left behind', dot: 'bg-purple-500', href: '/exodology/paths/strategic' },
              { step: '4', code: 'EXO 401', name: 'Mastery', text: 'Lead a real project with the people it serves and present it in public', dot: 'bg-blue-500', href: '/exodology/paths/mastery' }
            ].map(({ step, code, name, text, dot, href }) => (
              <Link
                key={name}
                href={href}
                className="group flex items-start gap-3 p-4 rounded-2xl border border-[var(--border)] bg-[var(--card)]/70 backdrop-blur-sm hover:bg-[var(--card)] hover:shadow-md transition-all"
              >
                <span className={`mt-0.5 w-7 h-7 rounded-full ${dot} text-white text-sm font-black flex items-center justify-center flex-shrink-0`}>{step}</span>
                <span>
                  <span className="block text-[11px] font-bold tracking-widest text-[var(--muted-foreground)]">{code}</span>
                  <span className="block font-bold text-[var(--foreground)]">{name}</span>
                  <span className="block text-sm text-[var(--muted-foreground)] leading-snug">{text}</span>
                </span>
              </Link>
            ))}
          </div>

          <div className="max-w-5xl mx-auto mt-12">
            <h3 className="text-center text-lg font-black text-[var(--foreground)] mb-5">How you learn</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4">
              {[
                { name: 'Real cases', text: 'Riverknoll Renewal, a real housing proposal on Projxodus, shows up in the lessons and the case study library as a worked example.' },
                { name: 'Practice in every module', text: 'Guided exercises and scenario choices, not just reading.' },
                { name: 'Reflect as you go', text: 'Your answers save as you write, and you can download them.' },
                { name: 'Finish with a plan', text: 'Application and Stewardship end with a capstone plan, and Mastery is a real project presented in public.' }
              ].map(({ name, text }) => (
                <div key={name} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 mt-0.5 text-teal-500 flex-shrink-0" />
                  <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
                    <strong className="text-[var(--foreground)]">{name}.</strong> {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Learning Paths */}
      <section id="paths" className="py-20 bg-[var(--muted)]/30 scroll-mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl font-black text-[var(--foreground)] mb-4"
            >
              EXODOLOGY LEARNING PATHS
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto"
            >
              Four courses, each building on the last, from literacy to a capstone you lead with the people it serves.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {exodologyPaths.map((path, index) => {
              const Icon = path.icon
              return (
                <motion.div
                  key={path.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  onMouseEnter={() => setHoveredPath(path.id)}
                  onMouseLeave={() => setHoveredPath(null)}
                >
                  <Link href={`/exodology/paths/${path.id}`}>
                    <Card className={`h-full border-2 ${path.borderColor} hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer`}>
                      {/* Header gradient */}
                      <div className={`h-2 bg-gradient-to-r ${path.color}`} />

                      <CardContent className="p-6">
                        {/* Icon and level */}
                        <div className="flex items-center justify-between mb-4">
                          <motion.div
                            animate={hoveredPath === path.id ? { rotate: [0, -10, 10, 0] } : {}}
                            transition={{ duration: 0.5 }}
                            className={`w-14 h-14 rounded-xl bg-gradient-to-br ${path.color} flex items-center justify-center shadow-lg`}
                          >
                            <Icon className="w-7 h-7 text-white" />
                          </motion.div>
                          <span className={`text-xs font-bold uppercase tracking-wide ${path.textColor} px-3 py-1 rounded-full ${path.bgColor}`}>
                            {path.level}
                          </span>
                        </div>

                        {/* Title and subtitle */}
                        <h3 className="text-lg font-black text-[var(--foreground)] mb-1 group-hover:text-[var(--primary)] transition-colors">
                          {path.title}
                        </h3>
                        <p className={`text-sm font-semibold ${path.textColor} mb-3`}>
                          {path.subtitle}
                        </p>

                        {/* Description */}
                        <p className="text-sm text-[var(--muted-foreground)] mb-4 line-clamp-3">
                          {path.description}
                        </p>

                        {/* Stats */}
                        <div className="flex items-center gap-4 mb-4 text-xs text-[var(--muted-foreground)]">
                          <span className="font-bold text-[var(--foreground)]">{getCourseByPath(path.id)?.code}</span>
                          <span className="flex items-center gap-1">
                            <BookOpen className="w-4 h-4" />
                            {path.modules} modules
                          </span>
                          <span>{path.duration}</span>
                        </div>

                        {/* Topics preview */}
                        <div className="space-y-1.5 mb-4">
                          {path.topics.slice(0, 3).map((topic, i) => (
                            <div key={i} className="flex items-center gap-2 text-xs text-[var(--muted-foreground)]">
                              <CheckCircle2 className={`w-3.5 h-3.5 ${path.textColor}`} />
                              <span>{topic}</span>
                            </div>
                          ))}
                          {path.topics.length > 3 && (
                            <span className="text-xs text-[var(--muted-foreground)] pl-5">
                              +{path.topics.length - 3} more topics
                            </span>
                          )}
                        </div>

                        {/* CTA */}
                        <div className={`flex items-center gap-2 font-bold ${path.textColor} group-hover:gap-3 transition-all`}>
                          <span>Explore Path</span>
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Certification Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <Card className="border-4 border-amber-500/50 bg-gradient-to-br from-amber-500/10 via-[var(--card)] to-purple-500/10 overflow-hidden">
              <CardContent className="p-8 sm:p-12 text-center">
                {/* Badge */}
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-amber-500 via-teal-500 to-purple-500 flex items-center justify-center shadow-2xl"
                >
                  <Award className="w-12 h-12 text-white" />
                </motion.div>

                <h3 className="text-3xl font-black text-[var(--foreground)] mb-2">
                  PROJXODUS COURSE CERTIFICATES
                </h3>
                <p className="text-lg text-[var(--muted-foreground)] mb-6">
                  Proof that you finished a course on Projxodus
                </p>

                <div className="flex flex-wrap justify-center gap-4 mb-8">
                  {trinityPillars.map(({ name, icon: Icon, description }) => (
                    <div key={name} className="flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--muted)] border border-[var(--border)]">
                      <Icon className="w-4 h-4 text-[var(--primary)]" />
                      <span className="font-semibold text-[var(--foreground)]">{name}</span>
                    </div>
                  ))}
                </div>

                <p className="text-[var(--muted-foreground)] mb-8 max-w-xl mx-auto">
                  Finish every lesson in a course and pass each module check to get a downloadable
                  certificate of completion. These are not college credit or a professional license,
                  and no university recognizes them.
                </p>

                {isAuthenticated ? (
                  <Link
                    href="/exodology/paths/foundations"
                    className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-lg font-bold bg-[var(--foreground)] text-[var(--background)] shadow-lg hover:opacity-90 transition-opacity"
                  >
                    Start EXO 101
                    <ChevronRight className="w-5 h-5" />
                  </Link>
                ) : (
                  <Link
                    href="/auth/signin"
                    className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-lg font-bold bg-[var(--foreground)] text-[var(--background)] shadow-lg hover:opacity-90 transition-opacity"
                  >
                    Sign In to Start
                    <ChevronRight className="w-5 h-5" />
                  </Link>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Academic Resources Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl font-black text-[var(--foreground)] mb-4"
            >
              READING AND REFERENCE
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto"
            >
              Case studies, sources, draft founding documents and a place to talk
            </motion.p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              {
                title: 'Research Hub',
                description: 'Case studies and a bibliography of published work',
                href: '/exodology/research',
                icon: BookOpen,
                gradient: 'from-indigo-500 to-purple-600'
              },
              {
                title: 'Founding Documents',
                description: 'Draft charter, ethics guidelines and style guide',
                href: '/exodology/about/charter',
                icon: Scale,
                gradient: 'from-violet-500 to-indigo-600'
              },
              {
                title: 'Practitioner Directory',
                description: 'People working on Exodology, once they agree to be named',
                href: '/exodology/community/directory',
                icon: Users,
                gradient: 'from-teal-500 to-cyan-600'
              },
              {
                title: 'Discussion Forum',
                description: 'Questions and discussion about the lessons',
                href: '/exodology/community/discussions',
                icon: Globe,
                gradient: 'from-blue-500 to-indigo-600'
              }
            ].map((resource, i) => (
              <motion.div
                key={resource.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link href={resource.href}>
                  <Card className="h-full border-2 border-[var(--border)] hover:border-[var(--primary)]/50 transition-all cursor-pointer group">
                    <CardContent className="p-6">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${resource.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                        <resource.icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-base font-bold text-[var(--foreground)] mb-2 group-hover:text-[var(--primary)] transition-colors">
                        {resource.title}
                      </h3>
                      <p className="text-sm text-[var(--muted-foreground)]">
                        {resource.description}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Quick links */}
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {[
              { label: 'Timeline', href: '/exodology/about/timeline' },
              { label: 'Ethics Guidelines', href: '/exodology/about/ethics' },
              { label: 'Style Guide', href: '/exodology/about/style-guide' },
              { label: 'Certifications', href: '/exodology/certifications' }
            ].map(link => (
              <Link key={link.href} href={link.href}>
                <span className="text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors">
                  {link.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-link to Sustainability */}
      <section className="py-12 bg-[var(--muted)]/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-[var(--muted-foreground)] mb-4">
              New to sustainability concepts?
            </p>
            <Link href="/learn" className="inline-flex items-center gap-2 text-[var(--primary)] font-bold hover:underline">
              Start with our Sustainability Learning Paths
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
      </div>
    </div>
  )
}
