import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import {
  Mail,
  BookOpen,
  HelpCircle,
  Package,
  Users,
  ShieldCheck,
  Leaf,
  ChevronDown
} from 'lucide-react'
import Link from 'next/link'

export default function SupportPage() {
  const faqs = [
    {
      category: 'Getting Started',
      icon: Leaf,
      questions: [
        {
          q: 'What is Project Exodus?',
          a: 'A small student-run project with a few volunteer collaborators. The site has free sustainability lessons, the Exodology learning path, community initiatives such as the Riverknoll Renewal proposal, a discussion forum and public meeting listings.'
        },
        {
          q: 'How do I create an account?',
          a: 'Use the "Sign Up" button at the top of the page. You can sign up with an email address, and with Google or GitHub where those buttons are shown. Accounts are free.'
        },
        {
          q: 'Is Project Exodus free to use?',
          a: 'Yes. Reading lessons and articles, posting in discussions and commenting on initiatives are all free. The site does not sell anything right now.'
        }
      ]
    },
    {
      category: 'Shop',
      icon: Package,
      questions: [
        {
          q: 'Can I buy products on the site?',
          a: 'No. A shop section was planned, but it is switched off. There are no products, vendors, orders or returns on the site at the moment.'
        }
      ]
    },
    {
      category: 'Community',
      icon: Users,
      questions: [
        {
          q: 'How do I take part in the community?',
          a: 'Create a free account, then go to Community to post in discussions, comment on initiatives and see current events.'
        },
        {
          q: 'Can I share my own sustainability project?',
          a: 'Yes. Go to Community > Initiatives to propose one. Proposals are public, so only post what you are happy for others to read.'
        },
        {
          q: 'How do I earn badges?',
          a: 'Badges and points are given for activity on the site. Your dashboard shows what you have earned.'
        }
      ]
    },
    {
      category: 'Account & Privacy',
      icon: ShieldCheck,
      questions: [
        {
          q: 'How is my data handled?',
          a: 'We do not sell personal information. The Privacy Policy explains what is collected and why.'
        },
        {
          q: 'How do I update my profile?',
          a: 'Click your profile icon at the top of the page and open your profile settings to change your details.'
        },
        {
          q: 'Can I delete my account?',
          a: 'Yes. Open your profile settings and use Delete Account. This is permanent and cannot be undone.'
        }
      ]
    }
  ]

  const contactOptions = [
    {
      icon: Mail,
      title: 'Contact Us',
      description: 'Send a question or correction',
      availability: 'Contact form',
      action: 'Send a Message',
      href: '/contact'
    },
    {
      icon: BookOpen,
      title: 'Lessons',
      description: 'The sustainability learning pages',
      availability: 'Free to read',
      action: 'Open Lessons',
      href: '/learn'
    }
  ]

  const popularTopics = [
    { title: 'Account Setup', href: '#getting-started', icon: '🚀' },
    { title: 'Is There a Shop?', href: '#shop', icon: '📦' },
    { title: 'Community', href: '#community', icon: '👥' },
    { title: 'Privacy & Account', href: '#account-privacy', icon: '🔒' }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-24 bg-gradient-to-br from-[color-mix(in_srgb,var(--primary)_15%,var(--background))] via-[color-mix(in_srgb,var(--accent)_15%,var(--background))] to-[var(--muted)] relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] mb-6 shadow-xl">
              <HelpCircle className="w-10 h-10 text-[var(--primary-foreground)]" />
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-[var(--foreground)]">
              HOW CAN WE HELP?
            </h1>
            <p className="text-xl font-semibold text-theme-muted max-w-2xl mx-auto">
              Answers to common questions, and how to reach us
            </p>

          </div>
        </div>
      </section>

      {/* Popular Topics */}
      <section className="py-16 bg-[var(--background)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-black mb-6 text-[var(--foreground)]">TOPICS</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {popularTopics.map((topic, i) => (
                <a
                  key={i}
                  href={topic.href}
                  className="flex items-center gap-3 p-4 rounded-xl bg-[var(--card)] border-2 border-[var(--border)] hover:border-theme-primary transition-all transform hover:scale-105 group"
                >
                  <span className="text-2xl">{topic.icon}</span>
                  <span className="font-bold text-[var(--foreground)] group-hover:text-theme-primary transition-colors">
                    {topic.title}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Options */}
      <section className="py-20 bg-[var(--muted)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black mb-4 text-[var(--foreground)]">GET IN TOUCH</h2>
            <p className="text-lg font-semibold text-theme-muted">
              Two ways to get an answer
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {contactOptions.map((option, i) => (
              <Card key={i} className="border-4 border-theme-primary hover:border-theme-accent transition-all transform hover:scale-105">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[color-mix(in_srgb,var(--primary)_20%,var(--background))] flex items-center justify-center">
                    <option.icon className="w-8 h-8 text-theme-primary" />
                  </div>
                  <CardTitle className="text-2xl font-black text-[var(--foreground)]">
                    {option.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  <p className="font-semibold text-theme-muted">{option.description}</p>
                  <p className="text-sm font-bold text-theme-primary">{option.availability}</p>
                  <Link href={option.href}>
                    <Button className="w-full font-black">
                      {option.action} →
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="py-20 bg-[var(--background)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-black mb-4 text-[var(--foreground)]">
                FREQUENTLY ASKED QUESTIONS
              </h2>
              <p className="text-lg font-semibold text-theme-muted">
                Short answers about the site
              </p>
            </div>

            <div className="space-y-12">
              {faqs.map((section, i) => (
                <div key={i} id={section.category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center shadow-lg">
                      <section.icon className="w-6 h-6 text-[var(--primary-foreground)]" />
                    </div>
                    <h3 className="text-3xl font-black text-[var(--foreground)]">
                      {section.category.toUpperCase()}
                    </h3>
                  </div>

                  <div className="space-y-4 ml-15">
                    {section.questions.map((faq, j) => (
                      <Card key={j} className="border-2 border-[var(--border)] hover:border-theme-accent transition-all">
                        <CardContent className="p-6">
                          <details className="group">
                            <summary className="flex items-start justify-between cursor-pointer list-none">
                              <h4 className="font-black text-lg text-[var(--foreground)] pr-4">
                                {faq.q}
                              </h4>
                              <ChevronDown className="w-5 h-5 text-theme-primary mt-1 transition-transform group-open:rotate-180 flex-shrink-0" />
                            </summary>
                            <p className="mt-4 text-base font-medium text-theme-muted leading-relaxed">
                              {faq.a}
                            </p>
                          </details>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-[var(--primary)] via-[var(--accent)] to-[var(--secondary)] text-[var(--primary-foreground)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-4xl font-black">STILL NEED HELP?</h2>
            <p className="text-xl font-semibold opacity-90">
              Use the contact form. The project is run by volunteers, so a reply may take a few days.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/contact">
                <Button size="lg" className="text-lg px-10 py-6 bg-[var(--primary-foreground)] text-[var(--primary)] hover:opacity-90 font-black shadow-xl">
                  <Mail className="w-5 h-5 mr-2" />
                  Contact Us
                </Button>
              </Link>
              <Link href="/community">
                <Button size="lg" variant="outline" className="text-lg px-10 py-6 border-4 border-[var(--primary-foreground)] text-[var(--primary-foreground)] hover:bg-[var(--primary-foreground)] hover:text-[var(--primary)] font-black">
                  <Users className="w-5 h-5 mr-2" />
                  Ask Community
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
