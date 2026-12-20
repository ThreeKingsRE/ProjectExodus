import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Briefcase, Heart, Users, Zap, Globe, Leaf } from 'lucide-react'
import Link from 'next/link'

export default function CareersPage() {
  const values = [
    {
      icon: Leaf,
      title: 'Unpaid, for now',
      description: 'There are no paid jobs. Everyone who works on the project is a volunteer.'
    },
    {
      icon: Users,
      title: 'Small group',
      description: 'A student runs the project with a few volunteer collaborators.'
    },
    {
      icon: Heart,
      title: 'Real work',
      description: 'Code for the site, lesson writing, research for initiatives, and design.'
    },
    {
      icon: Zap,
      title: 'Your own pace',
      description: 'Help on one task or stay longer. Tell us how much time you have.'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-24 bg-gradient-to-br from-[color-mix(in_srgb,var(--primary)_15%,var(--background))] via-[color-mix(in_srgb,var(--accent)_15%,var(--background))] to-[var(--muted)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] mb-6 shadow-xl">
              <Briefcase className="w-10 h-10 text-[var(--primary-foreground)]" />
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-[var(--foreground)]">
              VOLUNTEER WITH PROJECT EXODUS
            </h1>
            <p className="text-xl font-semibold text-theme-muted max-w-2xl mx-auto">
              There are no paid positions. If you want to help as a volunteer collaborator, this page explains what that looks like.
            </p>
          </div>
        </div>
      </section>

      {/* My Career */}
      <section className="py-12 bg-[var(--background)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-4xl flex-col items-start gap-4 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 sm:flex-row sm:items-center sm:p-6">
            <div className="flex-1">
              <h2 className="text-xl font-black text-[var(--foreground)] sm:text-2xl">Show the work you do</h2>
              <p className="mt-1 text-sm text-theme-muted sm:text-base">
                My Career is a free portfolio for workers and businesses. Take a photo of a job, add a caption, and it lands
                on your page. Paste your website and socials and your profile fills itself in. Run your own page and your
                business page from one account.
              </p>
            </div>
            <Link href="/my/career" prefetch={false}>
              <Button size="lg" className="font-black">Start my page</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-[var(--background)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card className="border-4 border-theme-primary shadow-xl">
              <CardContent className="p-10 text-center">
                <h2 className="text-3xl font-black mb-6 text-[var(--foreground)]">
                  WHAT VOLUNTEERS DO
                </h2>
                <p className="text-lg font-medium text-theme-muted leading-relaxed">
                  The site is built and written by volunteers. Help is useful on the Next.js code,
                  on sustainability and Exodology lessons, on research for initiatives such as the
                  Riverknoll Renewal proposal, and on design. You can do this alongside school or work.
                  There is no pay, no contract and no office.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-[var(--muted)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-black mb-12 text-center text-[var(--foreground)]">
              HOW IT WORKS
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, i) => (
                <Card key={i} className="border-4 border-theme-accent hover:border-theme-primary transition-all text-center">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center shadow-lg">
                      <value.icon className="w-8 h-8 text-[var(--primary-foreground)]" />
                    </div>
                    <h3 className="text-xl font-black mb-3 text-[var(--foreground)]">
                      {value.title}
                    </h3>
                    <p className="text-sm font-medium text-theme-muted">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-[var(--primary)] via-[var(--accent)] to-[var(--secondary)] text-[var(--primary-foreground)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <Globe className="w-16 h-16 mx-auto" />
            <h2 className="text-4xl font-black">WANT TO HELP?</h2>
            <p className="text-xl font-semibold opacity-90">
              Send a short note through the contact page about what you would like to work on and how much time you have.
            </p>
            <div className="pt-4">
              <Link href="/contact">
                <Button size="lg" className="text-lg px-10 py-6 bg-[var(--primary-foreground)] text-[var(--primary)] hover:opacity-90 font-black shadow-xl">
                  GET IN TOUCH
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
