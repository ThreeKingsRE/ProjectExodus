'use client'

import { useState, useEffect, useRef } from 'react'
import { useSession } from 'next-auth/react'
import { Button } from '@/components/ui/Button'
import { motion } from 'framer-motion'
import {
  ArrowLeft, Download, Printer, Share2, Award,
  Compass, Map, Target, Crown, CheckCircle2
} from 'lucide-react'
import Link from 'next/link'
import { BackLink } from '@/components/navigation/BackLink'
import { useParams, notFound, useRouter } from 'next/navigation'
import ExodologyBackdrop from '@/components/exodology/ExodologyBackdrop'
import ExodologySubnav from '@/components/exodology/ExodologySubnav'

// Certificate data
const certificateInfo = {
  'exodology-literacy': {
    name: 'Exodological Literacy',
    fullTitle: 'Certificate of Exodological Literacy',
    description: 'Completed every lesson of EXO 101, Foundations of Exodology, and passed each module assessment on Projxodus.',
    icon: Compass,
    color: 'amber',
    gradient: 'from-amber-500 to-orange-600',
    bgGradient: 'from-amber-50 via-orange-50 to-amber-100',
    accentColor: '#f59e0b'
  },
  'exodology-application': {
    name: 'Exodological Application',
    fullTitle: 'Certificate of Exodological Application',
    description: 'Completed every lesson of EXO 201, Applied Exodology, and passed each module assessment on Projxodus.',
    icon: Map,
    color: 'teal',
    gradient: 'from-teal-500 to-cyan-600',
    bgGradient: 'from-teal-50 via-cyan-50 to-teal-100',
    accentColor: '#14b8a6'
  },
  'exodology-stewardship': {
    name: 'Exodological Stewardship',
    fullTitle: 'Certificate of Exodological Stewardship',
    description: 'Completed every lesson of EXO 301, Strategic Exodology, and passed each module assessment on Projxodus.',
    icon: Target,
    color: 'purple',
    gradient: 'from-purple-500 to-indigo-600',
    bgGradient: 'from-purple-50 via-indigo-50 to-purple-100',
    accentColor: '#8b5cf6'
  },
  'exodology-master': {
    name: 'Master Exodologist',
    fullTitle: 'Master Exodologist Certificate',
    description: 'Earned all three Projxodus Exodology course certificates: Literacy, Application, and Stewardship.',
    icon: Crown,
    color: 'yellow',
    gradient: 'from-yellow-400 via-amber-500 to-orange-600',
    bgGradient: 'from-yellow-50 via-amber-50 to-orange-100',
    accentColor: '#eab308'
  }
}

type CertId = keyof typeof certificateInfo

export default function CertificateViewPage() {
  const params = useParams()
  const certId = params.certId as string
  const router = useRouter()
  const { data: session } = useSession()
  const certificateRef = useRef<HTMLDivElement>(null)

  const [certData, setCertData] = useState<{
    certificateNumber: string
    issuedAt: string
    userName: string
  } | null>(null)
  const [loading, setLoading] = useState(true)

  const certInfo = certificateInfo[certId as CertId]

  // Fetch certificate data
  useEffect(() => {
    async function fetchCert() {
      if (!session?.user) {
        setLoading(false)
        return
      }
      try {
        const res = await fetch('/api/exodology/certifications')
        if (res.ok) {
          const data = await res.json()
          const cert = data.certifications.find((c: { certificationId: string }) => c.certificationId === certId)
          if (cert) {
            setCertData({
              certificateNumber: cert.certificateNumber,
              issuedAt: cert.issuedAt,
              userName: session.user.name || 'Learner'
            })
          }
        }
      } catch (error) {
        console.error('Error fetching certificate:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchCert()
  }, [session, certId])

  if (!certInfo) {
    notFound()
  }

  const handlePrint = () => {
    window.print()
  }

  const handleDownload = async () => {
    if (!certificateRef.current) return

    try {
      // Use html2canvas if available, otherwise trigger print
      const html2canvas = (await import('html2canvas')).default
      const canvas = await html2canvas(certificateRef.current, {
        scale: 2,
        backgroundColor: '#ffffff',
        useCORS: true
      })
      const link = document.createElement('a')
      link.download = `${certInfo.name.replace(/\s+/g, '-')}-Certificate.png`
      link.href = canvas.toDataURL('image/png')
      link.click()
    } catch {
      // Fallback to print
      handlePrint()
    }
  }

  const Icon = certInfo.icon

  if (loading) {
    return (
      <div className="exo-classroom min-h-screen flex items-center justify-center" style={{ background: 'color-mix(in srgb, var(--background) 80%, transparent)' }}>
      <ExodologyBackdrop />
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--primary)]" />
      </div>
    )
  }

  if (!session) {
    return (
      <div className="exo-classroom min-h-screen flex items-center justify-center" style={{ background: 'color-mix(in srgb, var(--background) 80%, transparent)' }}>
      <ExodologyBackdrop />
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Sign in to view certificate</h1>
          <Link href="/auth/signin">
            <Button>Sign In</Button>
          </Link>
        </div>
      </div>
    )
  }

  if (!certData) {
    return (
      <div className="exo-classroom min-h-screen flex items-center justify-center" style={{ background: 'color-mix(in srgb, var(--background) 80%, transparent)' }}>
      <ExodologyBackdrop />
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Certificate not found</h1>
          <p className="text-[var(--muted-foreground)] mb-4">You haven&apos;t earned this certificate yet.</p>
          <Link href="/exodology/certifications">
            <Button>View All Certifications</Button>
          </Link>
        </div>
      </div>
    )
  }

  const issuedDate = new Date(certData.issuedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  return (
    <div className="exo-classroom min-h-screen" style={{ background: 'color-mix(in srgb, var(--background) 80%, transparent)' }}>
      <ExodologyBackdrop />
      <ExodologySubnav title="Certificate" />
      {/* Toolbar (hidden when printing) */}
      <div className="container mx-auto max-w-4xl px-4 pt-6 sm:px-6 lg:px-8 print:hidden">
        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--card)]/85 px-4 py-3">
          <BackLink href="/exodology/certifications" className="no-min-size inline-flex items-center gap-1.5 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)]">
            <ArrowLeft className="h-4 w-4" /> Back
          </BackLink>
          <div className="ml-auto flex gap-2">
            <button type="button" onClick={handlePrint} className="no-min-size inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border)] px-3 text-sm font-semibold text-[var(--foreground)] hover:bg-[var(--muted)]/50">
              <Printer className="h-4 w-4" /> Print
            </button>
            <button type="button" onClick={handleDownload} className="no-min-size inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--foreground)] px-3 text-sm font-semibold text-[var(--background)] hover:opacity-90">
              <Download className="h-4 w-4" /> Download
            </button>
          </div>
        </div>
      </div>

      {/* Certificate */}
      <main className="py-8 print:py-0">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 print:px-0">
          <div className="mx-auto max-w-4xl">
            {/* The certificate itself: cream paper, a fine double rule, a golden spiral watermark */}
            <div
              ref={certificateRef}
              className="relative overflow-hidden rounded-sm p-3 shadow-2xl sm:p-5 print:shadow-none"
              style={{ background: '#fbf8f1', color: '#2b2620' }}
            >
              <div className="relative border p-1" style={{ borderColor: certInfo.accentColor }}>
                <div className="relative overflow-hidden border px-5 py-10 text-center sm:px-14 sm:py-14" style={{ borderColor: `${certInfo.accentColor}66` }}>
                  {/* Watermark: a golden rectangle and its spiral */}
                  <svg className="pointer-events-none absolute -right-10 -top-6 h-72 w-[29rem] opacity-[0.07]" viewBox="0 0 162 100" aria-hidden="true">
                    <g fill="none" stroke={certInfo.accentColor} strokeWidth="0.6">
                      <rect x="0.5" y="0.5" width="161" height="99" />
                      <path d="M100 0.5V99.5M100 62H161.5M138 62V99.5M138 85H100" />
                      <path d="M0.5 99.5A99 99 0 0 1 100 0.5A61.5 61.5 0 0 1 161.5 62A38 38 0 0 1 123.5 99.5" />
                    </g>
                  </svg>

                  <p className="text-[11px] font-semibold uppercase tracking-[0.35em]" style={{ color: certInfo.accentColor }}>Projxodus · Exodology</p>
                  <h1 className="mt-3 text-3xl sm:text-5xl" style={{ fontFamily: "'Playfair Display', Georgia, serif", color: '#2b2620' }}>
                    Certificate of Completion
                  </h1>
                  <div className="mx-auto mt-4 flex items-center justify-center gap-3" aria-hidden="true">
                    <span className="h-px w-16" style={{ background: certInfo.accentColor }} />
                    <Icon className="h-5 w-5" style={{ color: certInfo.accentColor }} />
                    <span className="h-px w-16" style={{ background: certInfo.accentColor }} />
                  </div>

                  <p className="mt-8 text-sm italic sm:text-base" style={{ color: '#6b6158', fontFamily: 'Georgia, serif' }}>This is to record that</p>
                  <h2 className="mt-2 text-3xl sm:text-5xl" style={{ fontFamily: "'Playfair Display', Georgia, serif", color: certInfo.accentColor }}>
                    {certData.userName}
                  </h2>
                  <p className="mt-4 text-sm italic sm:text-base" style={{ color: '#6b6158', fontFamily: 'Georgia, serif' }}>completed the Projxodus course requirements for</p>
                  <h3 className="mt-2 text-xl font-semibold sm:text-3xl" style={{ color: '#2b2620' }}>{certInfo.fullTitle}</h3>
                  <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed" style={{ color: '#6b6158' }}>{certInfo.description}</p>

                  <div className="mx-auto mt-10 grid max-w-lg grid-cols-2 gap-6 text-left">
                    <div className="border-t pt-2" style={{ borderColor: '#cfc6b8' }}>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em]" style={{ color: '#8a7f73' }}>Date issued</p>
                      <p className="mt-0.5 text-sm font-semibold">{issuedDate}</p>
                    </div>
                    <div className="border-t pt-2" style={{ borderColor: '#cfc6b8' }}>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em]" style={{ color: '#8a7f73' }}>Certificate no.</p>
                      <p className="mt-0.5 break-all font-mono text-xs">{certData.certificateNumber}</p>
                    </div>
                  </div>

                  {/* Seal */}
                  <div className="mt-10 flex justify-center" aria-hidden="true">
                    <div className={`flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br ${certInfo.gradient}`}>
                      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/60">
                        <CheckCircle2 className="h-8 w-8 text-white" />
                      </div>
                    </div>
                  </div>

                  <p className="mt-8 text-xs" style={{ color: '#8a7f73' }}>
                    Projxodus (Project Exodus) · Noncredit online course · Not college credit, a degree or a professional license
                  </p>
                </div>
              </div>
            </div>

            {/* Share Options (hidden when printing) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 text-center print:hidden"
            >
              <p className="text-[var(--muted-foreground)] mb-4">Share your certificate</p>
              <div className="flex justify-center gap-4">
                <Button variant="outline" onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: `${certInfo.name} Certificate`,
                      text: `I earned the ${certInfo.name} certificate for an Exodology course on Projxodus.`,
                      url: window.location.href
                    })
                  }
                }}>
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          body {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          .print\\:hidden {
            display: none !important;
          }
        }
      `}</style>
    </div>
  )
}
