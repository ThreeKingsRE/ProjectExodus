import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import {
  Accessibility,
  Eye,
  Ear,
  Mouse,
  Keyboard,
  Monitor,
  CheckCircle2,
  AlertCircle,
  Mail,
  Smartphone,
  Globe
} from 'lucide-react'
import Link from 'next/link'

export default function AccessibilityPage() {
  const lastUpdated = 'December 7, 2026'

  const features = [
    {
      icon: Keyboard,
      title: 'Keyboard Navigation',
      description: 'What we aim for so the site works without a mouse',
      items: [
        'Links, buttons and form fields reachable with the Tab key',
        'A sensible tab order',
        'Visible focus outlines',
        'Some games and animations may still need a mouse or touch'
      ]
    },
    {
      icon: Eye,
      title: 'Screen Readers',
      description: 'What we aim for with screen readers',
      items: [
        'Headings and landmarks in a logical order',
        'ARIA labels where plain HTML is not enough',
        'Alt text for images that carry meaning',
        'Labels tied to form fields'
      ]
    },
    {
      icon: Monitor,
      title: 'Visual Accessibility',
      description: 'Design choices that help people with low vision',
      items: [
        'Text that can be zoomed in the browser',
        'Not using color alone to show meaning',
        'Readable type sizes and spacing',
        'Light and dark themes'
      ]
    },
    {
      icon: Mouse,
      title: 'Motor Accessibility',
      description: 'Design choices that help people with limited movement',
      items: [
        'Reasonably large click and tap targets',
        'Space between clickable elements',
        'No time limits on forms'
      ]
    },
    {
      icon: Ear,
      title: 'Audio and Video',
      description: 'The site has very little audio or video',
      items: [
        'Media does not start playing on its own',
        'If we add video, we will add captions'
      ]
    },
    {
      icon: Smartphone,
      title: 'Phones and Tablets',
      description: 'The site is built to work on small screens',
      items: [
        'Layouts that adapt to screen size',
        'Pinch-to-zoom is not blocked',
        'Touch friendly buttons and menus'
      ]
    }
  ]

  const standards = [
    {
      name: 'WCAG 2.1 Level AA',
      description: 'The guideline we use as our target. The site has not been formally audited against it.',
      status: 'Target, not audited'
    },
    {
      name: 'ADA',
      description: 'We take the Americans with Disabilities Act into account, but have not had a legal review.',
      status: 'Not reviewed'
    },
    {
      name: 'Section 508',
      description: 'Section 508 applies to US federal agencies. We use it as a reference only.',
      status: 'Reference only'
    }
  ]

  const assistiveTech = [
    'NVDA (Windows)',
    'VoiceOver (macOS and iOS)',
    'TalkBack (Android)',
    'Browser zoom and built in reader modes'
  ]

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-24 bg-gradient-to-br from-[color-mix(in_srgb,var(--primary)_15%,var(--background))] via-[color-mix(in_srgb,var(--accent)_15%,var(--background))] to-[var(--muted)] relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] mb-6 shadow-xl">
              <Accessibility className="w-10 h-10 text-[var(--primary-foreground)]" />
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-[var(--foreground)]">
              ACCESSIBILITY STATEMENT
            </h1>
            <p className="text-xl font-semibold text-theme-muted max-w-2xl mx-auto">
              What we have done for accessibility, what we have not, and how to report a problem
            </p>
            <p className="text-sm font-bold text-theme-primary">
              Last Updated: {lastUpdated}
            </p>
          </div>
        </div>
      </section>

      {/* Our Commitment */}
      <section className="py-20 bg-[var(--background)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card className="border-4 border-theme-primary shadow-xl">
              <CardContent className="p-10">
                <h2 className="text-3xl font-black mb-6 text-[var(--foreground)]">
                  OUR COMMITMENT TO ACCESSIBILITY
                </h2>
                <div className="space-y-4 text-base font-medium text-theme-muted leading-relaxed">
                  <p>
                    Project Exodus is a small student-run project built by volunteers. We want people with
                    disabilities to be able to use the site, and we try to follow common accessibility practice
                    when we build pages.
                  </p>
                  <p>
                    We have not had a professional accessibility audit, and some parts of the site, such as the
                    learning games and animated scenes, are likely harder to use with a keyboard or screen reader.
                  </p>
                  <p>
                    This page lists what we aim for and how to tell us when something does not work for you.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Accessibility Features */}
      <section className="py-20 bg-[var(--muted)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black mb-4 text-[var(--foreground)]">
              ACCESSIBILITY FEATURES
            </h2>
            <p className="text-lg font-semibold text-theme-muted">
              What we aim for when building pages
            </p>
          </div>

          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
            {features.map((feature, i) => (
              <Card key={i} className="border-4 border-theme-primary hover:border-theme-accent transition-all">
                <CardContent className="p-8">
                  <div className="flex items-start gap-6 mb-6">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center shadow-lg flex-shrink-0">
                      <feature.icon className="w-7 h-7 text-[var(--primary-foreground)]" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-black mb-2 text-[var(--foreground)]">
                        {feature.title}
                      </h3>
                      <p className="text-sm font-medium text-theme-muted">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {feature.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-theme-primary flex-shrink-0 mt-1" />
                        <span className="font-medium text-theme-muted text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Standards Compliance */}
      <section className="py-20 bg-[var(--background)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-black mb-4 text-[var(--foreground)]">
                STANDARDS & COMPLIANCE
              </h2>
              <p className="text-lg font-semibold text-theme-muted">
                The standards we use as a reference, and where we stand
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {standards.map((standard, i) => (
                <Card key={i} className="border-2 border-[var(--border)]">
                  <CardContent className="p-8 text-center">
                    <Globe className="w-12 h-12 text-theme-primary mx-auto mb-4" />
                    <h3 className="text-xl font-black mb-3 text-[var(--foreground)]">
                      {standard.name}
                    </h3>
                    <p className="text-sm font-medium text-theme-muted mb-4">
                      {standard.description}
                    </p>
                    <span className="inline-block px-4 py-2 rounded-full bg-[color-mix(in_srgb,var(--primary)_20%,var(--background))] text-sm font-bold text-theme-primary">
                      {standard.status}
                    </span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Compatible Technologies */}
      <section className="py-20 bg-[var(--muted)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card className="border-4 border-theme-accent shadow-xl">
              <CardContent className="p-10">
                <h2 className="text-3xl font-black mb-6 text-center text-[var(--foreground)]">
                  COMPATIBLE ASSISTIVE TECHNOLOGIES
                </h2>
                <p className="text-center text-base font-medium text-theme-muted mb-8">
                  We try to check pages with these tools. We have not tested every page with each of them:
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  {assistiveTech.map((tech, i) => (
                    <div key={i} className="flex items-center gap-3 p-4 rounded-lg bg-[var(--background)]">
                      <CheckCircle2 className="w-5 h-5 text-theme-accent flex-shrink-0" />
                      <span className="font-bold text-[var(--foreground)]">{tech}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Known Issues */}
      <section className="py-20 bg-[var(--background)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card className="border-4 border-theme-secondary shadow-xl">
              <CardContent className="p-10">
                <div className="flex items-start gap-6">
                  <AlertCircle className="w-12 h-12 text-theme-secondary flex-shrink-0" />
                  <div>
                    <h2 className="text-3xl font-black mb-6 text-[var(--foreground)]">
                      KNOWN LIMITATIONS
                    </h2>
                    <div className="space-y-4 text-base font-medium text-theme-muted leading-relaxed">
                      <p>
                        Despite our best efforts, there may be some limitations to the accessibility of certain
                        features on Project Exodus:
                      </p>
                      <ul className="space-y-2 ml-6">
                        <li className="list-disc">
                          The architecture and structural learning games rely on drawing and dragging
                        </li>
                        <li className="list-disc">
                          Certain user-generated content may not meet accessibility standards
                        </li>
                        <li className="list-disc">
                          Decorative animations on some pages cannot yet be turned off from the site
                        </li>
                      </ul>
                      <p>
                        If one of these blocks you, tell us and we will try to find another way to give you the content.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testing & Evaluation */}
      <section className="py-20 bg-[var(--muted)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-black mb-4 text-[var(--foreground)]">
                TESTING & EVALUATION
              </h2>
            </div>

            <div className="space-y-6">
              <Card className="border-2 border-[var(--border)]">
                <CardContent className="p-6">
                  <h3 className="font-black text-lg mb-3 text-[var(--foreground)]">
                    AUTOMATED CHECKS
                  </h3>
                  <p className="font-medium text-theme-muted">
                    We use automated tools and our own testing to catch common problems. These miss many issues,
                    so they are not a substitute for a full audit.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-[var(--border)]">
                <CardContent className="p-6">
                  <h3 className="font-black text-lg mb-3 text-[var(--foreground)]">
                    YOUR REPORTS
                  </h3>
                  <p className="font-medium text-theme-muted">
                    We have not run formal testing with disabled users. Reports from people using the site are
                    the best way for us to find what is broken.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-[var(--border)]">
                <CardContent className="p-6">
                  <h3 className="font-black text-lg mb-3 text-[var(--foreground)]">
                    FIXES
                  </h3>
                  <p className="font-medium text-theme-muted">
                    When a problem is reported, we fix it as soon as a volunteer can get to it.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Feedback & Contact */}
      <section className="py-20 bg-[var(--background)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <Card className="border-4 border-theme-primary shadow-xl">
              <CardContent className="p-10 text-center">
                <Mail className="w-16 h-16 text-theme-primary mx-auto mb-6" />
                <h2 className="text-3xl font-black mb-4 text-[var(--foreground)]">
                  ACCESSIBILITY FEEDBACK
                </h2>
                <p className="text-lg font-semibold text-theme-muted mb-6">
                  We welcome your feedback on the accessibility of Project Exodus
                </p>
                <div className="space-y-4 mb-8">
                  <p className="text-base font-medium text-theme-muted leading-relaxed">
                    If something on the site does not work for you, tell us which page and what happened.
                    We will try to fix it or get you the content another way.
                  </p>
                  <div className="pt-4">
                    <p className="font-bold text-[var(--foreground)] mb-2">
                      Accessibility reports
                    </p>
                    <p className="font-bold text-[var(--foreground)]">
                      Send them through <Link href="/contact" className="text-theme-primary hover:opacity-80">our contact form</Link>
                    </p>
                  </div>
                </div>
                <Link href="/contact">
                  <Button size="lg" className="text-lg px-10 py-6 font-black shadow-lg">
                    CONTACT US
                  </Button>
                </Link>
                <p className="text-sm font-medium text-theme-muted mt-6">
                  The project is run by volunteers, so a reply may take a few days
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="py-20 bg-gradient-to-br from-[var(--primary)] via-[var(--accent)] to-[var(--secondary)] text-[var(--primary-foreground)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-4xl font-black">ACCESSIBILITY RESOURCES</h2>
            <p className="text-xl font-semibold opacity-90">
              Learn more about web accessibility
            </p>
            <div className="grid md:grid-cols-2 gap-6 pt-6">
              <a
                href="https://www.w3.org/WAI/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 rounded-xl bg-[var(--primary-foreground)] bg-opacity-10 backdrop-blur-sm hover:bg-opacity-20 transition-all"
              >
                <h3 className="font-black text-lg mb-2">W3C Web Accessibility Initiative</h3>
                <p className="text-sm opacity-90">Resources and guidelines for web accessibility</p>
              </a>
              <a
                href="https://www.ada.gov/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 rounded-xl bg-[var(--primary-foreground)] bg-opacity-10 backdrop-blur-sm hover:bg-opacity-20 transition-all"
              >
                <h3 className="font-black text-lg mb-2">ADA Information</h3>
                <p className="text-sm opacity-90">Americans with Disabilities Act resources</p>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
