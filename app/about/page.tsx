import type { CSSProperties } from 'react'
import Link from 'next/link'
import { SHOP_PAGES_LIVE } from '@/lib/features'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import { Leaf, Droplet, Zap, Users, Heart, Shield, Sprout, BookOpen, Scale, Eye, Handshake, Award, Building2 } from 'lucide-react'

export default function AboutPage() {
  const commandments = [
    {
      number: 1,
      title: 'STEWARDSHIP',
      description: 'Guard, Protect, and Manage the Earth',
      icon: Shield,
      color: '#36763d'
    },
    {
      number: 2,
      title: 'BIODIVERSITY',
      description: 'Prioritize Diversification',
      icon: Sprout,
      color: '#357777'
    },
    {
      number: 3,
      title: 'INTEGRITY',
      description: "Don't exploit sustainability, live it",
      icon: Heart,
      color: '#c24f31'
    },
    {
      number: 4,
      title: 'REST',
      description: 'Honor the rhythm of rest',
      icon: Leaf,
      color: '#36763d'
    },
    {
      number: 5,
      title: 'LEGACY',
      description: 'Keep traditions while innovating',
      icon: BookOpen,
      color: '#357777'
    },
    {
      number: 6,
      title: 'SANCTITY',
      description: 'Protect human, economic, ecological life',
      icon: Shield,
      color: '#c24f31'
    },
    {
      number: 7,
      title: 'LOYALTY',
      description: 'Stand with community',
      icon: Handshake,
      color: '#36763d'
    },
    {
      number: 8,
      title: 'EQUITY',
      description: 'Fair share in Justice',
      icon: Scale,
      color: '#357777'
    },
    {
      number: 9,
      title: 'TRANSPARENCY',
      description: 'Maintain honest reporting',
      icon: Eye,
      color: '#c24f31'
    },
    {
      number: 10,
      title: 'SUSTAINABILITY',
      description: 'Embrace sufficiency and resilience',
      icon: Award,
      color: '#36763d'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero - Project Description */}
      <section className="py-32 bg-gradient-to-br from-[color-mix(in_srgb,var(--primary)_10%,var(--background))] via-[color-mix(in_srgb,var(--accent)_10%,var(--background))] to-[var(--background)] relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto text-center space-y-12">
            <h1 className="text-[var(--foreground)]" style={{
              fontSize: 'clamp(2rem, 9vw, 7rem)',
              fontWeight: 900,
              lineHeight: 1
            }}>
              PROJECT EXODUS
            </h1>
            <p className="text-3xl font-black leading-relaxed text-[var(--foreground)]">
              A STUDENT RUN PROJECT ON{' '}
              <span style={{
                background: 'linear-gradient(135deg, var(--primary), var(--accent))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontWeight: 900
              }}>FOOD, WATER AND ENERGY</span>{' '}
              IN THE PLACES WE LIVE
            </p>

            {/* Food, Water, Energy Icons */}
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto pt-8">
              <Card className="border-4 border-moss-300 bg-gradient-to-br from-[color-mix(in_srgb,var(--primary)_6%,var(--card))] to-[color-mix(in_srgb,var(--primary)_14%,var(--card))] shadow-xl">
                <CardContent className="p-8 text-center">
                  <Leaf className="w-16 h-16 text-moss-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-black text-[var(--primary)]">FOOD</h3>
                  <p className="mt-3 text-base font-bold text-[var(--muted-foreground)]">
                    How food is grown, shared and composted
                  </p>
                </CardContent>
              </Card>
              <Card className="border-4 border-ocean-300 bg-gradient-to-br from-[color-mix(in_srgb,var(--accent)_6%,var(--card))] to-[color-mix(in_srgb,var(--accent)_14%,var(--card))] shadow-xl">
                <CardContent className="p-8 text-center">
                  <Droplet className="w-16 h-16 text-ocean-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-black text-[var(--accent)]">WATER</h3>
                  <p className="mt-3 text-base font-bold text-[var(--muted-foreground)]">
                    Collecting, saving and reusing water
                  </p>
                </CardContent>
              </Card>
              <Card className="border-4 border-terra-300 bg-gradient-to-br from-[color-mix(in_srgb,var(--secondary)_6%,var(--card))] to-[color-mix(in_srgb,var(--secondary)_14%,var(--card))] shadow-xl">
                <CardContent className="p-8 text-center">
                  <Zap className="w-16 h-16 text-terra-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-black text-[var(--secondary)]">ENERGY</h3>
                  <p className="mt-3 text-base font-bold text-[var(--muted-foreground)]">
                    Solar, wind and storage at building scale
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section id="mission" className="py-32 bg-[var(--card)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-6xl font-black mb-8 text-[var(--foreground)]">OUR MISSION</h2>
            </div>
            <Card className="border-4 border-moss-300 bg-gradient-to-br from-[color-mix(in_srgb,var(--primary)_6%,var(--card))] to-[color-mix(in_srgb,var(--accent)_10%,var(--card))] shadow-2xl">
              <CardContent className="p-12">
                <div className="flex items-center justify-center mb-8">
                  <Heart className="w-20 h-20 text-moss-600" />
                </div>
                <p className="text-2xl font-bold leading-relaxed text-center text-[var(--foreground)]">
                  It is our <span style={{
                    background: 'linear-gradient(135deg, var(--primary), var(--accent))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    fontWeight: 900
                  }}>duty, destiny, and responsibility</span> to ensure that those of you who choose to be a part of our family, and make it yours,{' '}
                  <span className="font-black text-[var(--primary)]">will love it as much as, if not more than, the team and I here at Project Exodus.</span>
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* The Commandments of Sustainable Agriculture */}
      <section className="py-32 bg-gradient-to-br from-moss-500 via-ocean-500 to-terra-500 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-7xl font-black mb-8 text-white">THE COMMANDMENTS</h2>
              <p className="text-3xl font-bold">OF SUSTAINABLE AGRICULTURE</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {commandments.map((commandment) => (
                <Card
                  key={commandment.number}
                  className="border-4 border-[var(--card)] bg-[var(--card)]/95 shadow-2xl transform hover:scale-105 transition-all"
                >
                  <CardContent className="p-8">
                    <div className="flex items-start gap-6">
                      <div
                        className="flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center text-white text-3xl font-black shadow-xl"
                        style={{
                          background: `linear-gradient(135deg, ${commandment.color}, ${commandment.color}dd)`
                        }}
                      >
                        {commandment.number}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-black mb-3 text-[var(--cmd)] dark:text-[color-mix(in_srgb,var(--cmd)_45%,white)]" style={{ '--cmd': commandment.color } as CSSProperties}>
                          {commandment.title}
                        </h3>
                        <p className="text-lg font-bold text-[var(--muted-foreground)]">
                          {commandment.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Planned Structure */}
      <section id="structure" className="py-32 bg-[var(--card)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-6xl font-black mb-6 text-[var(--foreground)]">PLANNED STRUCTURE</h2>
              <p className="text-xl font-semibold text-[var(--muted-foreground)]">
                How we plan to organize the project as more people join. These groups are not set up yet.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="border-4 border-moss-300 bg-gradient-to-br from-[color-mix(in_srgb,var(--primary)_6%,var(--card))] to-[color-mix(in_srgb,var(--primary)_14%,var(--card))] shadow-xl">
                <CardHeader>
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-moss-500 to-moss-600 flex items-center justify-center shadow-xl">
                      <Users className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-black text-[var(--primary)]">ROUND TABLE</h3>
                  </div>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-base font-bold text-[var(--muted-foreground)]">
                    Planned: a group of members who would vote on the project&apos;s direction. Today, Round Table is the name of the site&apos;s discussion forum.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-4 border-ocean-300 bg-gradient-to-br from-[color-mix(in_srgb,var(--accent)_6%,var(--card))] to-[color-mix(in_srgb,var(--accent)_14%,var(--card))] shadow-xl">
                <CardHeader>
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-ocean-500 to-ocean-600 flex items-center justify-center shadow-xl">
                      <BookOpen className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-black text-[var(--accent)]">ITJ COMMITTEE</h3>
                  </div>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-base font-bold text-[var(--muted-foreground)]">
                    Innovation, Technology &amp; Justice. Planned: a committee to review the technical and ethical side of each initiative.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-4 border-terra-300 bg-gradient-to-br from-[color-mix(in_srgb,var(--secondary)_6%,var(--card))] to-[color-mix(in_srgb,var(--secondary)_14%,var(--card))] shadow-xl">
                <CardHeader>
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-terra-500 to-terra-600 flex items-center justify-center shadow-xl">
                      <Award className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-black text-[var(--secondary)]">BIZ OP</h3>
                  </div>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-base font-bold text-[var(--muted-foreground)]">
                    Business Operations. Planned: a group to handle funding, budgets and outside contacts.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* What exists today */}
      <section id="today" className="pt-20 pb-32 bg-sand-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto flex flex-col items-center justify-center">
            <div className="text-center mb-16">
              <h2 className="text-6xl font-black mb-6 text-[var(--foreground)]">WHERE THINGS STAND</h2>
              <p className="text-xl font-semibold text-[var(--muted-foreground)]">
                Project Exodus is run by a student with a few volunteer collaborators. There is no office and no paid staff.
              </p>
            </div>

            <Card className="border-4 border-moss-300 shadow-2xl w-full">
              <CardContent className="p-12">
                <div className="space-y-8">
                  <div className="text-center mb-8">
                    <Building2 className="w-16 h-16 text-moss-600 mx-auto" />
                  </div>
                  <div className="text-lg leading-relaxed space-y-6 text-[var(--foreground)]">
                    <p>
                      <span className="font-black text-[var(--primary)]">On the site now:</span>{' '}
                      sustainability lessons written at six reading levels, the Exodology learning paths,
                      architecture and structural learning games, a discussion forum, the Fish Tank, public local government
                      meeting listings, and community initiatives.
                    </p>
                    <p>
                      <span className="font-black text-[var(--primary)]">Exodology</span> is a field we are trying to establish.
                      It blends architecture, entrepreneurship, philanthropy and people: we design and build with the people we serve, in the open. An Exodologist thinks like a social entrepreneur and a systems thinker, uses design thinking, and takes the first step with what is on hand. It is not accredited and has no university recognition.
                    </p>
                    <p>
                      <span className="font-black text-[var(--primary)]">Riverknoll Renewal</span> is our first public initiative:
                      a student proposal to rebuild RIT&apos;s Riverknoll housing. RIT has not approved it.
                    </p>
                    <p className="text-[var(--muted-foreground)]">
                      Not built yet: the shop is switched off, and the groups described above are plans.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-gradient-to-br from-moss-500 via-ocean-500 to-terra-500 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-6xl font-black text-white">TAKE PART</h2>
            <p className="text-2xl font-semibold">
              A free account lets you post in discussions, comment on initiatives and keep track of lessons.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link href="/auth/signup">
                <Button size="lg" className="text-xl px-12 py-8 bg-white text-earth-900 hover:bg-sand-100 font-black shadow-2xl rounded-2xl">
                  CREATE AN ACCOUNT
                </Button>
              </Link>
              {SHOP_PAGES_LIVE && (
                <Link href="/products">
                  <Button size="lg" variant="outline" className="text-xl px-12 py-8 border-4 border-white text-white hover:bg-white hover:text-earth-900 font-black rounded-2xl">
                    EXPLORE PRODUCTS
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
