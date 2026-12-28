import type { Metadata } from 'next'
import { siteConfig } from '@/lib/metadata'
import Link from 'next/link'
import { SHOP_PAGES_LIVE } from '@/lib/features'
import { Suspense } from 'react'
import dynamic from 'next/dynamic'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import { Users, Heart, BookOpen, Award } from 'lucide-react'
import { FeatureShowcase } from '@/components/home/FeatureShowcase'
import { YourTurn } from '@/components/home/YourTurn'
import { OnboardingReminderBanner } from '@/components/onboarding/OnboardingReminderBanner'

// Lazy-load heavy decorative components
const TreeBranches = dynamic(() => import('@/components/decorative/TreeBranches').then(mod => ({ default: mod.TreeBranches })))
const FlyingBirds = dynamic(() => import('@/components/decorative/FlyingBirds').then(mod => ({ default: mod.FlyingBirds })))
const CircularCarousel = dynamic(() => import('@/components/carousel/CircularCarousel').then(mod => ({ default: mod.CircularCarousel })))
const ProgressiveSkyline = dynamic(() => import('@/components/decorative/ProgressiveSkyline').then(mod => ({ default: mod.ProgressiveSkyline })))

// The home page's own title (the root layout's "Sustainability Hub" is only the fallback).
export const metadata: Metadata = {
  title: 'Project Exodus: sustainable infrastructure for food, water and energy',
  description: siteConfig.description,
}

export default function Home() {
  // The new tour below the hero: preview builds and local development only, until Stef says yes.
  const tour = process.env.VERCEL_ENV === 'preview' || process.env.NODE_ENV === 'development'

  const commandments = [
    {
      number: 1,
      title: 'STEWARDSHIP',
      description: 'Guard, Protect, and Manage the Earth and her Natural Resources above all Profit.',
      iconName: 'Shield',
      color: '#36763d'
    },
    {
      number: 2,
      title: 'BIODIVERSITY',
      description: "Prioritize Diversification, Nurture Variety, not Uniform Yield, but allow Creation's Richness to Thrive.",
      iconName: 'Sprout',
      color: '#357777'
    },
    {
      number: 3,
      title: 'INTEGRITY',
      description: "Don't exploit sustainability, live it with integrity. Speak truthfully, align branding with practice and match words with proper action. Transparency ensures Accountability.",
      iconName: 'Heart',
      color: '#c24f31'
    },
    {
      number: 4,
      title: 'REST',
      description: 'Honor the rhythm of rest. The Land, Workers, and Community need time to recover. Operational models restore land, labor, and community capacity. Renewal brings Abundance.',
      iconName: 'Leaf',
      color: '#36763d'
    },
    {
      number: 5,
      title: 'LEGACY',
      description: 'Keep traditions that promote Life while innovating to nourish the lives of tomorrow.',
      iconName: 'BookOpen',
      color: '#357777'
    },
    {
      number: 6,
      title: 'SANCTITY',
      description: 'Protect and Promote human life, economic life, and ecological life. Do not destroy through waste, greed, and neglect. Every seed, every being, matters.',
      iconName: 'Shield',
      color: '#c24f31'
    },
    {
      number: 7,
      title: 'LOYALTY',
      description: 'Stand Loyal with the covenant of community. Do not exploit, betray, or abandon those who labor and live beside you.',
      iconName: 'Handshake',
      color: '#36763d'
    },
    {
      number: 8,
      title: 'EQUITY',
      description: 'Everyone gets their fair share in Justice. Avoid over extraction and prioritize long term balance over short term gain. Do not steal from the Soil, the Worker, or Future Generations.',
      iconName: 'Scale',
      color: '#357777'
    },
    {
      number: 9,
      title: 'TRANSPARENCY',
      description: 'Maintain a Transparent practice in reporting and operations. Be honest and tell the truth, never lie. Integrity is the Harvest of Truth.',
      iconName: 'Eye',
      color: '#c24f31'
    },
    {
      number: 10,
      title: 'SUSTAINABILITY',
      description: 'Embrace and focus on sufficiency, resilience, abundance, and shared prosperity. Reject growth for growth\'s sake.',
      iconName: 'Award',
      color: '#36763d'
    }
  ]

  return (
    <div className="min-h-screen overflow-hidden relative">
      {/* Decorative Elements - loaded after main content */}
      <Suspense fallback={null}>
        <TreeBranches />
      </Suspense>
      <Suspense fallback={null}>
        <FlyingBirds />
      </Suspense>

      {/* Hero Section */}
      {/* Hero fills the first screen exactly: the street at the bottom of the skyline sits on the fold.
          The header is sticky: 64px + 4px border on phones, 80px + 4px from sm up, plus the notch inset. */}
      <section className="relative min-h-[540px] h-[calc(100svh-68px-env(safe-area-inset-top))] sm:h-[calc(100svh-84px-env(safe-area-inset-top))] flex items-start justify-center overflow-hidden">
        <div className="relative z-10 container mx-auto px-5 sm:px-6 lg:px-8 pt-[11vh] md:pt-[13vh]">
          <div className="max-w-6xl mx-auto">
            {/* Massive Hero Title - Ultra Bold - Fits Above Fold */}
            <h1 className="text-center mb-4 md:mb-6" style={{
              fontSize: 'clamp(1.75rem, 6vw, 5rem)',
              fontWeight: 900,
              lineHeight: 0.95,
              letterSpacing: '-0.02em'
            }}>
              <div className="text-[var(--foreground)]" style={{ marginBottom: '0.2em' }}>
                WELCOME TO
              </div>
              <div style={{
                background: 'linear-gradient(135deg, #36763d 0%, #357777 50%, #c24f31 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                textShadow: '0 0 40px rgba(54, 118, 61, 0.3)',
                filter: 'drop-shadow(0 2px 8px rgba(0, 0, 0, 0.1))'
              }}>
                PROJECT EXODUS
              </div>
            </h1>

            {/* Subtitle - Large & Bold */}
            <p className="text-center max-w-4xl mx-auto mb-6 md:mb-8 text-[var(--foreground)]" style={{
              fontSize: 'clamp(0.9rem, 2vw, 1.5rem)',
              fontWeight: 600,
              lineHeight: 1.3
            }}>
              Building sustainable infrastructure for <span style={{
                background: 'linear-gradient(135deg, #36763d, #357777)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontWeight: 800
              }}>Food</span>, <span style={{
                background: 'linear-gradient(135deg, #357777, #c24f31)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontWeight: 800
              }}>Water</span>, and <span style={{
                background: 'linear-gradient(135deg, #c24f31, #36763d)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontWeight: 800
              }}>Energy</span>
            </p>
          </div>
        </div>

        {/* Progressive Skyline - Fixed to bottom of hero page */}
        <Suspense fallback={null}>
          <ProgressiveSkyline />
        </Suspense>
      </section>

      {/* Onboarding reminder banner — self-suppresses unless the
          signed-in user is missing profile fields or a fish design,
          and only shows once per device (localStorage dismiss). */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="max-w-4xl mx-auto">
          <OnboardingReminderBanner />
        </div>
      </div>

      {/* Feature Showcase - Platform Overview */}
      {tour ? <YourTurn /> : <FeatureShowcase />}

      {/* Mission Statement */}
      <section className="py-16 md:py-28 bg-[var(--background)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-6 md:mb-10 text-[var(--foreground)]">OUR MISSION</h2>
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] px-6 py-8 md:px-12 md:py-12">
              <Heart className="w-8 h-8 md:w-10 md:h-10 mx-auto mb-5 md:mb-6 text-theme-primary" strokeWidth={1.75} />
              <p className="text-lg md:text-2xl font-medium leading-relaxed text-[var(--foreground)]">
                It is our <span className="font-semibold text-theme-primary">duty, destiny, and responsibility</span> to ensure that those of you who choose to be a part of our family, and make it yours,{' '}
                will love it as much as, if not more than, the team and I here at Project Exodus.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Commandments of Sustainable Agriculture */}
      <section className="pb-6 md:py-6 bg-[var(--primary)] text-[var(--primary-foreground)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-2">
              <h2 className="text-[1.6rem] leading-tight md:text-4xl font-semibold tracking-tight mb-1 pt-6 md:pt-2 text-[var(--primary-foreground)]">THE COMMANDMENTS</h2>
              <p className="text-xs md:text-sm font-medium uppercase tracking-[0.2em] opacity-80 text-[var(--primary-foreground)]">OF SUSTAINABLE AGRICULTURE</p>
            </div>

            <Suspense fallback={<div className="h-96" />}>
              <CircularCarousel items={commandments} />
            </Suspense>
          </div>
        </div>
      </section>

      {/* Team Structure */}
      {!tour && <section className="py-16 md:py-28 bg-[var(--background)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-6 md:mb-14">
              <h2 className="text-[1.6rem] leading-tight md:text-4xl font-semibold tracking-tight mb-2 md:mb-4 text-[var(--foreground)]">PLANNED STRUCTURE</h2>
              <p className="text-base md:text-lg text-theme-muted">
                How we plan to organize the project as more people join. These groups are not set up yet.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-8">
              <Card className="border border-[var(--border)] bg-[var(--card)] shadow-none">
                <CardHeader className="max-md:p-4 max-md:pb-1">
                  <div className="flex items-center gap-3 md:block md:text-center">
                    <div className="w-11 h-11 md:w-14 md:h-14 shrink-0 md:mx-auto md:mb-4 rounded-full bg-[color-mix(in_srgb,var(--primary)_14%,transparent)] flex items-center justify-center">
                      <Users className="w-5 h-5 md:w-6 md:h-6 text-theme-primary" />
                    </div>
                    <h3 className="text-lg md:text-xl font-semibold text-[var(--foreground)]">ROUND TABLE</h3>
                  </div>
                </CardHeader>
                <CardContent className="md:text-center max-md:px-4 max-md:pb-4 max-md:pt-1">
                  <p className="text-sm md:text-base text-theme-muted">
                    Planned: a group of members who would vote on the project&apos;s direction. Today, Round Table is the name of the site&apos;s discussion forum.
                  </p>
                </CardContent>
              </Card>

              <Card className="border border-[var(--border)] bg-[var(--card)] shadow-none">
                <CardHeader className="max-md:p-4 max-md:pb-1">
                  <div className="flex items-center gap-3 md:block md:text-center">
                    <div className="w-11 h-11 md:w-14 md:h-14 shrink-0 md:mx-auto md:mb-4 rounded-full bg-[color-mix(in_srgb,var(--accent)_14%,transparent)] flex items-center justify-center">
                      <BookOpen className="w-5 h-5 md:w-6 md:h-6 text-theme-accent" />
                    </div>
                    <h3 className="text-lg md:text-xl font-semibold text-[var(--foreground)]">ITJ COMMITTEE</h3>
                  </div>
                </CardHeader>
                <CardContent className="md:text-center max-md:px-4 max-md:pb-4 max-md:pt-1">
                  <p className="text-sm md:text-base text-theme-muted">
                    Innovation, Technology &amp; Justice. Planned: a committee to review the technical and ethical side of each initiative.
                  </p>
                </CardContent>
              </Card>

              <Card className="border border-[var(--border)] bg-[var(--card)] shadow-none">
                <CardHeader className="max-md:p-4 max-md:pb-1">
                  <div className="flex items-center gap-3 md:block md:text-center">
                    <div className="w-11 h-11 md:w-14 md:h-14 shrink-0 md:mx-auto md:mb-4 rounded-full bg-[color-mix(in_srgb,var(--secondary)_14%,transparent)] flex items-center justify-center">
                      <Award className="w-5 h-5 md:w-6 md:h-6 text-theme-secondary" />
                    </div>
                    <h3 className="text-lg md:text-xl font-semibold text-[var(--foreground)]">BIZ OP</h3>
                  </div>
                </CardHeader>
                <CardContent className="md:text-center max-md:px-4 max-md:pb-4 max-md:pt-1">
                  <p className="text-sm md:text-base text-theme-muted">
                    Business Operations. Planned: a group to handle funding, budgets and outside contacts.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>}

      {/* Business Philosophy */}
      <section className="scroll-mt-24 py-16 md:py-28 bg-[var(--background)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            {/* Sacred divider */}
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[var(--primary)] to-transparent" />
              <span className="text-2xl text-[var(--primary)]">☥</span>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-[var(--primary)] to-transparent" />
            </div>

            <h2 className="text-[1.6rem] leading-tight sm:text-4xl font-semibold tracking-tight text-center mb-4 md:mb-8 text-[var(--foreground)]">OUR PHILOSOPHY</h2>

            {/* Decorative framed content */}
            <div className="relative">
              {/* Decorative corners */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[var(--primary)]/30" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[var(--primary)]/30" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[var(--primary)]/30" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[var(--primary)]/30" />

              <div className="px-5 py-8 md:px-8 md:py-12 text-center space-y-4 md:space-y-6">
                {/* Core message */}
                <p className="text-lg sm:text-2xl font-serif italic text-[var(--foreground)] leading-relaxed">
                  "Every action we take today becomes the foundation for tomorrow."
                </p>

                {/* The seed metaphor */}
                <p className="text-lg text-[var(--muted-foreground)] leading-relaxed max-w-2xl mx-auto">
                  When you <span className="font-semibold text-theme-primary">plant a seed</span>, it grows into a tree.
                  Everyone who encounters that tree interacts with it differently.
                </p>

                <p className="text-lg text-[var(--muted-foreground)] leading-relaxed max-w-2xl mx-auto">
                  Some find shade. Others find fruit. Some find shelter.
                  But the tree stands as a testament to <span className="font-semibold text-[var(--foreground)]">the seed that was planted with intention</span>.
                </p>

                <p className="text-lg text-[var(--muted-foreground)] leading-relaxed max-w-2xl mx-auto">
                  Project Exodus is a small student run project with a few volunteer collaborators.
                  The site is where we write up proposals, build learning material and talk them through in the open.
                </p>

                <div className="pt-2 space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto text-left">
                    <div className="p-4 bg-[var(--card)] rounded-xl border border-[var(--border)]">
                      <p className="font-semibold text-[var(--foreground)] mb-1">On the site today:</p>
                      <ul className="text-sm text-[var(--muted-foreground)] space-y-1">
                        <li>• Initiatives, such as the Riverknoll Renewal proposal</li>
                        <li>• Exodology lessons and sustainability learning pages</li>
                        <li>• A discussion forum and public meeting listings</li>
                      </ul>
                    </div>

                    <div className="p-4 bg-[var(--card)] rounded-xl border border-[var(--border)]">
                      <p className="font-semibold text-[var(--foreground)] mb-1">Not done yet:</p>
                      <ul className="text-sm text-[var(--muted-foreground)] space-y-1">
                        <li>• Riverknoll Renewal is a proposal, not approved by RIT</li>
                        <li>• Exodology is not accredited by any university</li>
                        <li>• The shop is switched off</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sacred divider */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[var(--primary)] to-transparent" />
              <span className="text-2xl text-[var(--primary)]">✦</span>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-[var(--primary)] to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!tour && <section className="py-16 md:py-28 bg-[var(--primary)] text-[var(--primary-foreground)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-[var(--primary-foreground)] mb-4 md:mb-5" style={{
              fontSize: 'clamp(1.9rem, 5vw, 3.25rem)',
              fontWeight: 650,
              lineHeight: 1.1,
              letterSpacing: '-0.03em',
            }}>
              WANT TO TAKE PART?
            </h2>
            <p className="text-base md:text-xl mb-8 md:mb-10 opacity-85 text-[var(--primary-foreground)]">
              Make a free account to post in discussions, comment on initiatives and track your lessons.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/auth/signup"
                className="inline-flex items-center justify-center rounded-full px-7 py-3 text-base font-semibold bg-[var(--primary-foreground)] text-[var(--primary)] hover:opacity-90 transition-opacity"
              >
                GET STARTED →
              </Link>
              {SHOP_PAGES_LIVE && (
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center rounded-full px-7 py-3 text-base font-semibold border border-[var(--primary-foreground)] text-[var(--primary-foreground)] hover:bg-[var(--primary-foreground)] hover:text-[var(--primary)] transition-colors"
                >
                  VIEW DEMO
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>}

    </div>
  )
}
