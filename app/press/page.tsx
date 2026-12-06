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
              News, resources, and media assets for journalists and content creators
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
                    Project Exodus is a sustainable living marketplace and community platform that connects
                    conscious consumers with eco-friendly products, educational resources, and like-minded
                    changemakers.
                  </p>
                  <p>
                    Our mission is to make sustainable living accessible, practical, and impactful by providing
                    a curated marketplace of verified sustainable vendors, comprehensive educational content,
                    and a vibrant community of sustainability advocates.
                  </p>
                  <p>
                    Founded in 2025, Project Exodus serves thousands of users worldwide committed to reducing
                    their environmental impact and building a more sustainable future.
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
              For press inquiries, interviews, or media requests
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
