'use client'

import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import {
  Mail,
  MapPin,
  Send,
  Clock,
  Leaf
} from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [error, setError] = useState('')
  const [website, setWebsite] = useState('') // honeypot

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    setError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, website }),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok && data.success) {
        setStatus('sent')
        setFormData({ name: '', email: '', subject: '', message: '' })
      } else {
        setStatus('error')
        setError(data.error || 'Your message could not be sent. Please try again.')
      }
    } catch {
      setStatus('error')
      setError('Your message could not be sent. Please try again.')
    }
  }

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-24 bg-gradient-to-br from-[color-mix(in_srgb,var(--primary)_15%,var(--background))] via-[color-mix(in_srgb,var(--accent)_15%,var(--background))] to-[var(--muted)] relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] mb-6 shadow-xl">
              <Mail className="w-10 h-10 text-[var(--primary-foreground)]" />
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-[var(--foreground)]">
              GET IN TOUCH
            </h1>
            <p className="text-xl font-semibold text-theme-muted max-w-2xl mx-auto">
              Have a question or feedback? We'd love to hear from you. Our team is here to help.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-[var(--muted)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-black mb-4 text-[var(--foreground)]">SEND US A MESSAGE</h2>
              <p className="text-lg font-semibold text-theme-muted">
                Fill out the form below and we'll get back to you as soon as possible
              </p>
            </div>

            <Card className="border-4 border-theme-primary shadow-xl">
              <CardContent className="p-8">
                {status === 'sent' ? (
                  <div role="status" className="text-center space-y-3 py-8">
                    <Send className="w-10 h-10 mx-auto text-theme-primary" />
                    <p className="text-2xl font-black text-[var(--foreground)]">Message sent</p>
                    <p className="text-base font-medium text-theme-muted">Thanks for reaching out. We&apos;ll reply to the email you gave.</p>
                    <Button type="button" variant="outline" onClick={() => setStatus('idle')}>Send another</Button>
                  </div>
                ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="hidden" aria-hidden="true">
                    <label>
                      Leave this empty
                      <input type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
                    </label>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-[var(--foreground)] mb-2">
                        YOUR NAME *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-4 py-3 rounded-lg bg-[var(--background)] border-2 border-[var(--border)] text-[var(--foreground)] placeholder:text-theme-muted focus:outline-none focus:border-theme-primary transition-colors font-medium"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-[var(--foreground)] mb-2">
                        EMAIL ADDRESS *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full px-4 py-3 rounded-lg bg-[var(--background)] border-2 border-[var(--border)] text-[var(--foreground)] placeholder:text-theme-muted focus:outline-none focus:border-theme-primary transition-colors font-medium"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-[var(--foreground)] mb-2">
                      SUBJECT *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({...formData, subject: e.target.value})}
                      className="w-full px-4 py-3 rounded-lg bg-[var(--background)] border-2 border-[var(--border)] text-[var(--foreground)] placeholder:text-theme-muted focus:outline-none focus:border-theme-primary transition-colors font-medium"
                      placeholder="How can we help you?"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-[var(--foreground)] mb-2">
                      MESSAGE *
                    </label>
                    <textarea
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      rows={6}
                      className="w-full px-4 py-3 rounded-lg bg-[var(--background)] border-2 border-[var(--border)] text-[var(--foreground)] placeholder:text-theme-muted focus:outline-none focus:border-theme-primary transition-colors font-medium resize-none"
                      placeholder="Tell us more about your question or feedback..."
                    />
                  </div>

                  {status === 'error' && (
                    <p role="alert" className="text-sm font-bold text-theme-secondary">{error}</p>
                  )}

                  <Button type="submit" size="lg" disabled={status === 'sending'} className="w-full text-lg py-6 font-black shadow-lg">
                    <Send className="w-5 h-5 mr-2" />
                    {status === 'sending' ? 'SENDING…' : 'SEND MESSAGE'}
                  </Button>
                </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Office Location */}
      <section className="py-20 bg-[var(--background)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-black mb-4 text-[var(--foreground)]">
                FIND US
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-4 border-theme-accent">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 rounded-full bg-[color-mix(in_srgb,var(--accent)_20%,var(--background))] flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-theme-accent" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-black text-[var(--foreground)] mb-3">
                        HEADQUARTERS
                      </h3>
                      <p className="text-base font-medium text-theme-muted leading-relaxed">
                        123 Sustainability Lane<br />
                        Green City, CA 94016<br />
                        United States
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-4 border-theme-secondary">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 rounded-full bg-[color-mix(in_srgb,var(--secondary)_20%,var(--background))] flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-theme-secondary" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-black text-[var(--foreground)] mb-3">
                        BUSINESS HOURS
                      </h3>
                      <div className="text-base font-medium text-theme-muted space-y-2">
                        <p><span className="font-bold">Monday - Friday:</span> 9:00 AM - 6:00 PM EST</p>
                        <p><span className="font-bold">Saturday:</span> 10:00 AM - 4:00 PM EST</p>
                        <p><span className="font-bold">Sunday:</span> Closed</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-[var(--primary)] via-[var(--accent)] to-[var(--secondary)] text-[var(--primary-foreground)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <Leaf className="w-16 h-16 mx-auto opacity-90" />
            <h2 className="text-4xl font-black">JOIN OUR COMMUNITY</h2>
            <p className="text-xl font-semibold opacity-90">
              Connect with thousands of changemakers building a sustainable future
            </p>
            <Link href="/auth/signup" className="inline-block">
              <Button size="lg" className="text-lg px-10 py-6 bg-[var(--primary-foreground)] text-[var(--primary)] hover:opacity-90 font-black shadow-xl">
                JOIN NOW →
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
