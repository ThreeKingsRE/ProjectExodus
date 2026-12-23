'use client'

import Link from 'next/link'
import { SHOP_PAGES_LIVE, isLinkLive } from '@/lib/features'
import { useState } from 'react'
import { Mail, Send, Leaf } from 'lucide-react'
import { Button } from '@/components/ui/Button'

// Static data extracted to module scope — avoids re-creating on every render
const allFooterSections = {
  company: [
    { name: 'About', href: '/about' },
    { name: 'Our Mission', href: '/about#mission' },
    { name: 'Where Things Stand', href: '/about#today' },
    { name: 'Volunteer', href: '/careers' },
    { name: 'Press', href: '/press' },
  ],
  products: [
    { name: 'Browse Products', href: '/products' },
    { name: 'Categories', href: '/products#categories' },
    { name: 'Vendors', href: '/vendors' },
    { name: 'New Arrivals', href: '/products?filter=new' },
    { name: 'Best Sellers', href: '/products?filter=popular' },
  ],
  resources: [
    { name: 'Learn Hub', href: '/learn' },
    { name: 'Sustainability Guide', href: '/learn/guide' },
    { name: 'Community Forum', href: '/community/forum' },
    { name: 'Projects', href: '/community/projects' },
    { name: 'Articles', href: '/articles' },
  ],
  support: [
    { name: 'Help Center', href: '/support' },
    { name: 'Contact Us', href: '/contact' },
    { name: 'Shipping Info', href: '/shipping' },
    { name: 'Returns', href: '/returns' },
    { name: 'FAQ', href: '/faq' },
  ],
}

// Links into pages that are switched off (lib/features.ts) are left out
const footerSections = Object.fromEntries(
  Object.entries(allFooterSections).map(([k, links]) => [k, links.filter((l) => isLinkLive(l.href))])
) as typeof allFooterSections

const legalLinks = [
  { name: 'Privacy Policy', href: '/privacy' },
  { name: 'Terms of Service', href: '/terms' },
  { name: 'Cookie Policy', href: '/cookies' },
  { name: 'Accessibility', href: '/accessibility' },
]

export function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState('')

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setMessage('')

    try {
      const res = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, source: 'footer' }),
      })

      const data = await res.json()

      if (data.success) {
        setSubscribed(true)
        setEmail('')
        setMessage(data.message)
        setTimeout(() => {
          setSubscribed(false)
          setMessage('')
        }, 5000)
      } else {
        setMessage(data.error || 'Failed to subscribe')
        setTimeout(() => setMessage(''), 5000)
      }
    } catch (error) {
      setMessage('An error occurred. Please try again.')
      setTimeout(() => setMessage(''), 5000)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <footer className="bg-[var(--card)] text-[var(--card-foreground)] border-t-8 border-theme-primary">
      {/* Main Footer Content */}
      {/* Phones: extra room at the bottom so Sage's floating button doesn't sit on the last links */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 sm:pb-16">
        {/* Top Section - Newsletter */}
        <div className="mb-16 pb-12 border-b border-[var(--border)]">
          <div className="grid grid-cols-1 gap-12 items-center [&>*]:min-w-0">
            {/* Newsletter Signup */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Mail className="w-8 h-8 text-theme-primary" />
                <h3 className="text-3xl font-black tracking-tight">
                  NEWSLETTER
                </h3>
              </div>
              <p className="text-theme-muted text-lg mb-6 font-medium">
                {SHOP_PAGES_LIVE
                  ? 'Get the latest sustainable products, tips, and community updates delivered to your inbox.'
                  : 'Get new lessons, initiative updates, and community news delivered to your inbox.'}
              </p>
              <form onSubmit={handleSubscribe} className="flex flex-col gap-3 max-w-lg">
                <div className="flex gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    disabled={isSubmitting}
                    className="flex-1 min-w-0 px-4 sm:px-6 py-4 rounded-xl bg-[var(--muted)] border-2 border-[var(--border)] text-[var(--foreground)] placeholder:text-theme-muted focus:outline-none focus:border-theme-primary transition-colors text-base font-medium disabled:opacity-50"
                  />
                  <Button
                    type="submit"
                    size="sm"
                    disabled={isSubmitting}
                    className="px-3 py-2 rounded-md font-bold text-xs shadow-md hover:scale-105 transition-transform"
                  >
                    {subscribed ? '✓' : isSubmitting ? '...' : (
                      <>
                        <Send className="w-3 h-3 mr-1" />
                        Subscribe
                      </>
                    )}
                  </Button>
                </div>
                {message && (
                  <p className={`text-sm font-bold ${subscribed ? 'text-theme-accent' : 'text-theme-secondary'}`}>
                    {message}
                  </p>
                )}
              </form>
            </div>

          </div>
        </div>

        {/* Links Grid */}
        <div className={footerSections.products.length > 0 ? 'grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16' : 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12 mb-16'}>
          {/* Brand Column */}
          <div className={footerSections.products.length > 0 ? 'col-span-2 md:col-span-4 lg:col-span-1' : 'col-span-2 md:col-span-3 lg:col-span-1'}>
            <Link href="/" className="flex items-center gap-3 mb-6 group">
              <div className="w-12 h-12 rounded-full flex items-center justify-center pulse-alive shadow-lg" style={{
                background: 'linear-gradient(135deg, var(--primary), var(--accent))'
              }}>
                <Leaf className="w-7 h-7 text-[var(--primary-foreground)]" />
              </div>
              <span className="text-2xl font-black tracking-tight" style={{
                background: 'linear-gradient(135deg, var(--primary), var(--accent))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                PROJECT
                <br />
                EXODUS
              </span>
            </Link>
            <p className="text-theme-muted font-medium leading-relaxed">
              A student run volunteer project on food, water and energy.
            </p>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-lg font-black mb-6 text-theme-primary tracking-wide">
              PROJECT
            </h4>
            <ul className="space-y-3">
              {footerSections.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-theme-muted hover:text-theme-primary transition-colors font-medium block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products (left out while the shop pages are switched off) */}
          {footerSections.products.length > 0 && (
          <div>
            <h4 className="text-lg font-black mb-6 text-theme-primary tracking-wide">
              PRODUCTS
            </h4>
            <ul className="space-y-3">
              {footerSections.products.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-theme-muted hover:text-theme-primary transition-colors font-medium block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          )}

          {/* Resources */}
          <div>
            <h4 className="text-lg font-black mb-6 text-theme-primary tracking-wide">
              RESOURCES
            </h4>
            <ul className="space-y-3">
              {footerSections.resources.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-theme-muted hover:text-theme-primary transition-colors font-medium block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-black mb-6 text-theme-primary tracking-wide">
              SUPPORT
            </h4>
            <ul className="space-y-3">
              {footerSections.support.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-theme-muted hover:text-theme-primary transition-colors font-medium block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[var(--border)]">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Copyright */}
            <p className="text-theme-muted font-bold tracking-wide text-center md:text-left">
              © {new Date().getFullYear()} PROJECT EXODUS • IN COLLABORATION WITH MR. NOBODY
            </p>

            {/* Legal Links */}
            <div className="flex flex-wrap justify-center gap-6">
              {legalLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-theme-muted hover:text-theme-primary transition-colors font-semibold text-sm"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
