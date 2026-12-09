import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Newspaper, Mail } from 'lucide-react'
import Link from 'next/link'

export default function PressPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-24 bg-gradient-to-br from-[color-mix(in_srgb,var(--primary)_15%,var(--background))] via-[color-mix(in_srgb,var(--accent)_15%,var(--background))] to-[var(--muted)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] mb-6 shadow-xl">
              <Newspaper className="w-10 h-10 text-[var(--primary-foreground)]" />
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-[var(--foreground)]">
              PRESS & MEDIA
            </h1>
            <p className="text-xl font-semibold text-theme-muted max-w-2xl mx-auto">
              Plain facts about the project for journalists. There has been no press coverage yet.
            </p>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-20 bg-[var(--background)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card className="border-4 border-theme-primary shadow-xl">
              <CardContent className="p-10">
                <h2 className="text-3xl font-black mb-6 text-[var(--foreground)]">
                  ABOUT PROJECT EXODUS
                </h2>
                <div className="space-y-4 text-base font-medium text-theme-muted leading-relaxed">
                  <p>
                    Project Exodus (projxodus.com) is a small student run project with a few volunteer
                    collaborators. It has no office and no paid staff.
                  </p>
                  <p>
                    The site has free sustainability lessons, the Exodology learning paths,
                    architecture and structural learning games, a discussion forum, public local government
                    meeting listings, and community initiatives. Exodology is a field the project is trying to
                    establish, blending architecture, entrepreneurship and philanthropy. It is not accredited.
                  </p>
                  <p>
                    The first public initiative is Riverknoll Renewal, a student proposal to rebuild RIT&apos;s
                    Riverknoll housing. RIT has not approved it. The shop section of the site is switched off,
                    and we do not publish user numbers.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 bg-gradient-to-br from-[var(--primary)] via-[var(--accent)] to-[var(--secondary)] text-[var(--primary-foreground)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <Mail className="w-16 h-16 mx-auto" />
            <h2 className="text-4xl font-black">MEDIA INQUIRIES</h2>
            <p className="text-xl font-semibold opacity-90">
              For interviews or questions, use the contact page.
            </p>
            <div className="pt-4">
              <Link href="/contact">
                <Button size="lg" className="text-lg px-10 py-6 bg-[var(--primary-foreground)] text-[var(--primary)] hover:opacity-90 font-black shadow-xl">
                  CONTACT US
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
