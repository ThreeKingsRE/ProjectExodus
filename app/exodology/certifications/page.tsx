'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { useSession } from 'next-auth/react'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft, ArrowRight, Award, Trophy, Lock, ChevronRight, CheckCircle2,
  Loader2, Compass, Map, Target, Crown, Star, Download
} from 'lucide-react'
import Link from 'next/link'
import { exodologyCourses, CREDIT_NOTE } from '@/data/exodology-courses'
import ExodologyBackdrop from '@/components/exodology/ExodologyBackdrop'
import ExodologySubnav from '@/components/exodology/ExodologySubnav'

const exo401 = exodologyCourses.find((c) => c.code === 'EXO 401')

// ============================================================================
// CONFETTI COMPONENT
// ============================================================================

interface ConfettiPiece {
  x: number
  y: number
  rotation: number
  color: string
  speedX: number
  speedY: number
  size: number
}

function Confetti({ active, duration = 3000 }: { active: boolean; duration?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [pieces, setPieces] = useState<ConfettiPiece[]>([])
  const animationRef = useRef<number | null>(null)

  const colors = ['#f59e0b', '#10b981', '#8b5cf6', '#ef4444', '#3b82f6', '#ec4899', '#06b6d4']

  const createPieces = useCallback(() => {
    const newPieces: ConfettiPiece[] = []
    for (let i = 0; i < 150; i++) {
      newPieces.push({
        x: Math.random() * window.innerWidth,
        y: -20 - Math.random() * 100,
        rotation: Math.random() * 360,
        color: colors[Math.floor(Math.random() * colors.length)],
        speedX: (Math.random() - 0.5) * 4,
        speedY: Math.random() * 3 + 2,
        size: Math.random() * 10 + 5
      })
    }
    setPieces(newPieces)
  }, [])

  useEffect(() => {
    if (!active) {
      setPieces([])
      return
    }

    createPieces()

    const timeout = setTimeout(() => {
      setPieces([])
    }, duration)

    return () => clearTimeout(timeout)
  }, [active, duration, createPieces])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || pieces.length === 0) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    let localPieces = [...pieces]

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      localPieces = localPieces.map(piece => ({
        ...piece,
        x: piece.x + piece.speedX,
        y: piece.y + piece.speedY,
        rotation: piece.rotation + 3,
        speedY: piece.speedY + 0.1
      })).filter(piece => piece.y < canvas.height + 20)

      localPieces.forEach(piece => {
        ctx.save()
        ctx.translate(piece.x, piece.y)
        ctx.rotate((piece.rotation * Math.PI) / 180)
        ctx.fillStyle = piece.color
        ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 0.6)
        ctx.restore()
      })

      if (localPieces.length > 0) {
        animationRef.current = requestAnimationFrame(animate)
      }
    }

    animate()

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [pieces])

  if (!active && pieces.length === 0) return null

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50"
      style={{ width: '100%', height: '100%' }}
    />
  )
}

// ============================================================================
// CERTIFICATION DATA
// ============================================================================

const certifications = [
  {
    id: 'exodology-literacy',
    name: 'Exodological Literacy',
    description: 'Shows that you finished EXO 101, Foundations of Exodology, on Projxodus.',
    pathId: 'foundations',
    icon: Compass,
    color: 'amber',
    gradient: 'from-amber-500 to-orange-600',
    badge: '/badges/exodology-literacy.svg',
    requirements: [
      'Complete every lesson in the 11 Foundations modules',
      'Pass every module assessment (70% or higher)',
      'The synthesis lessons in Module 11 are self-checked; no one grades them'
    ]
  },
  {
    id: 'exodology-application',
    name: 'Exodological Application',
    description: 'Shows that you finished EXO 201, Applied Exodology, on Projxodus.',
    pathId: 'applied',
    icon: Map,
    color: 'teal',
    gradient: 'from-teal-500 to-cyan-600',
    badge: '/badges/exodology-application.svg',
    requirements: [
      'Complete every lesson in the 9 Applied modules',
      'Pass every module assessment (70% or higher)',
      'The exit plan capstone lesson is self-checked; there is no submission or grading yet'
    ]
  },
  {
    id: 'exodology-stewardship',
    name: 'Exodological Stewardship',
    description: 'Shows that you finished EXO 301, Strategic Exodology, on Projxodus.',
    pathId: 'strategic',
    icon: Target,
    color: 'purple',
    gradient: 'from-purple-500 to-indigo-600',
    badge: '/badges/exodology-stewardship.svg',
    requirements: [
      'Complete every lesson in the 10 Strategic modules',
      'Pass every module assessment (70% or higher)',
      'The capstone lessons are self-checked; there is no submission or grading yet'
    ]
  },
  {
    id: 'exodology-master',
    name: 'Master Exodologist',
    description: 'Given on Projxodus to learners who hold all three course certificates. It is a completion record, not a degree.',
    pathId: null,
    icon: Crown,
    color: 'yellow',
    gradient: 'from-yellow-400 via-amber-500 to-orange-600',
    badge: '/badges/exodology-master.svg',
    requirements: [
      'Earn the Exodological Literacy certificate',
      'Earn the Exodological Application certificate',
      'Earn the Exodological Stewardship certificate',
      'Recommended now: EXO 401, Exodology Research and Capstone. Its capstone will be required once review by people is set up'
    ]
  }
]

// ============================================================================
// MAIN COMPONENT
// ============================================================================

// Type definitions for progress
type PathProgress = { completed: number; required: number; earned: boolean }
type MasterProgress = { earned: boolean }

export default function CertificationsPage() {
  const { data: session } = useSession()
  const [certData, setCertData] = useState<{
    certifications: Array<{ certificationId: string; issuedAt: string; certificateNumber: string }>
    progress: {
      foundations: PathProgress
      applied: PathProgress
      strategic: PathProgress
      master: MasterProgress
    }
  } | null>(null)
  const [loading, setLoading] = useState(true)
  const [claiming, setClaiming] = useState<string | null>(null)
  const [showConfetti, setShowConfetti] = useState(false)
  const [celebrationMessage, setCelebrationMessage] = useState<string | null>(null)

  // Fetch certification data
  useEffect(() => {
    async function fetchCerts() {
      if (!session) {
        setLoading(false)
        return
      }
      try {
        const res = await fetch('/api/exodology/certifications')
        if (res.ok) {
          const data = await res.json()
          setCertData(data)
        }
      } catch (error) {
        console.error('Error fetching certifications:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchCerts()
  }, [session])

  const handleClaimCert = async (certId: string) => {
    setClaiming(certId)
    try {
      const res = await fetch('/api/exodology/certifications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ certificationId: certId })
      })
      if (res.ok) {
        const data = await res.json()
        // Refresh cert data
        const refreshRes = await fetch('/api/exodology/certifications')
        if (refreshRes.ok) {
          setCertData(await refreshRes.json())
        }
        // Trigger celebration
        setShowConfetti(true)
        setCelebrationMessage(data.message)
        setTimeout(() => {
          setShowConfetti(false)
          setCelebrationMessage(null)
        }, 5000)
      } else {
        const error = await res.json()
        alert(error.error)
      }
    } catch (error) {
      console.error('Error claiming certification:', error)
    } finally {
      setClaiming(null)
    }
  }

  const getCertProgress = (certId: string): PathProgress | MasterProgress | null => {
    if (!certData?.progress) return null

    switch (certId) {
      case 'exodology-literacy':
        return certData.progress.foundations
      case 'exodology-application':
        return certData.progress.applied
      case 'exodology-stewardship':
        return certData.progress.strategic
      case 'exodology-master':
        return certData.progress.master
      default:
        return null
    }
  }

  // Type guard for path progress
  const isPathProgress = (p: PathProgress | MasterProgress | null): p is PathProgress => {
    return p !== null && 'completed' in p
  }

  const isEarned = (certId: string) => {
    return certData?.certifications.some(c => c.certificationId === certId) || false
  }

  const getCertDetails = (certId: string) => {
    return certData?.certifications.find(c => c.certificationId === certId)
  }

  return (
    <div className="exo-classroom min-h-screen" style={{ background: 'color-mix(in srgb, var(--background) 80%, transparent)' }}>
      <ExodologyBackdrop />
      <ExodologySubnav title="Certificates" />
      {/* Confetti Celebration */}
      <Confetti active={showConfetti} duration={5000} />

      {/* Celebration Message Overlay */}
      <AnimatePresence>
        {celebrationMessage && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed inset-0 z-40 flex items-center justify-center pointer-events-none"
          >
            <div className="bg-gradient-to-br from-amber-500 via-orange-500 to-purple-600 text-white px-8 py-6 rounded-2xl shadow-2xl text-center max-w-md mx-4">
              <Trophy className="w-16 h-16 mx-auto mb-4 animate-bounce" />
              <h2 className="text-2xl font-semibold mb-2">Certificate Earned!</h2>
              <p className="text-white/90">{celebrationMessage}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="container mx-auto max-w-5xl px-4 pb-6 pt-8 sm:px-6 sm:pt-10 lg:px-8">
        <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">Certificates</p>
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">Proof that you finished</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--muted-foreground)] sm:text-base">
          Each course ends with a certificate of completion. All three add up to Master Exodologist.
        </p>

        {/* The ladder: three course certificates lead to the Master certificate */}
        <ol className="mt-6 grid grid-cols-4 items-start gap-1 sm:gap-3" aria-label="How the certificates add up">
          {certifications.map((cert, i) => {
            const earned = isEarned(cert.id)
            const Icon = earned ? Trophy : cert.icon
            return (
              <li key={cert.id} className="relative flex flex-col items-center text-center">
                {i < certifications.length - 1 && (
                  <span className="absolute left-1/2 top-5 h-px w-full bg-[var(--border)] sm:top-6" aria-hidden="true" />
                )}
                <span className={`relative flex h-10 w-10 items-center justify-center rounded-full sm:h-12 sm:w-12 ${earned ? `bg-gradient-to-br ${cert.gradient} text-white` : 'border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)]'}`}>
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>
                <span className="mt-2 text-[11px] font-medium leading-tight text-[var(--foreground)] sm:text-xs">{cert.name.replace('Exodological ', '')}</span>
                <span className="text-[10px] text-[var(--muted-foreground)] sm:text-[11px]">{earned ? 'Earned' : cert.pathId ? exodologyCourses.find((c) => c.pathId === cert.pathId)?.code : 'All three'}</span>
              </li>
            )
          })}
        </ol>
      </header>

      <main className="container mx-auto max-w-5xl px-4 pb-20 sm:px-6 lg:px-8">
        {/* Not signed in */}
        {!session && (
          <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-[var(--border)] bg-[var(--card)]/85 p-5 sm:flex-row sm:items-center">
            <Lock className="h-5 w-5 flex-none exo-ink-gold" />
            <p className="min-w-0 flex-1 text-sm text-[var(--muted-foreground)]">
              <strong className="font-semibold text-[var(--foreground)]">Sign in to see your progress.</strong> Your certificates are kept with your account.
            </p>
            <Link href="/auth/signin?callbackUrl=%2Fexodology%2Fcertifications" className="no-min-size inline-flex h-10 flex-none items-center justify-center rounded-lg bg-[var(--foreground)] px-4 text-sm font-semibold text-[var(--background)] hover:opacity-90">
              Sign in
            </Link>
          </div>
        )}

        {loading && session && (
          <div className="py-12 text-center">
            <Loader2 className="mx-auto mb-3 h-6 w-6 animate-spin text-[var(--muted-foreground)]" />
            <p className="text-sm text-[var(--muted-foreground)]">Loading your certificates</p>
          </div>
        )}

        {!loading && (
          <div className="grid gap-4 md:grid-cols-2">
            {certifications.map((cert) => {
              const earned = isEarned(cert.id)
              const progress = getCertProgress(cert.id)
              const details = getCertDetails(cert.id)
              const Icon = cert.icon
              const pathProgress = isPathProgress(progress) ? progress : null
              const progressPercent = pathProgress ? Math.round((pathProgress.completed / pathProgress.required) * 100) : 0
              const canClaim = !earned && pathProgress && pathProgress.completed >= pathProgress.required
              const course = cert.pathId ? exodologyCourses.find((c) => c.pathId === cert.pathId) : null
              return (
                <article key={cert.id} className={`flex flex-col overflow-hidden rounded-2xl border bg-[var(--card)]/85 ${earned ? 'border-teal-500/40' : 'border-[var(--border)]'}`}>
                  <div className={`h-1 bg-gradient-to-r ${cert.gradient}`} aria-hidden="true" />
                  <div className="flex flex-1 flex-col p-5">
                    <div className="mb-3 flex items-start gap-3">
                      <span className={`flex h-11 w-11 flex-none items-center justify-center rounded-xl ${earned ? `bg-gradient-to-br ${cert.gradient} text-white` : 'border border-[var(--border)] bg-[var(--background)]/50'}`}>
                        {earned ? <Trophy className="h-5 w-5" /> : <Icon className="h-5 w-5 text-[var(--muted-foreground)]" />}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--muted-foreground)]">{course ? course.code : 'All three courses'}</p>
                        <h2 className="text-lg font-semibold leading-snug text-[var(--foreground)]">{cert.name}</h2>
                      </div>
                      {earned && <span className="flex-none rounded-full bg-teal-500/15 px-2 py-0.5 text-[11px] font-semibold exo-ink-teal">Earned</span>}
                    </div>
                    <p className="mb-4 text-sm text-[var(--muted-foreground)]">{cert.description}</p>

                    <ul className="mb-4 space-y-1.5">
                      {cert.requirements.map((req) => (
                        <li key={req} className="flex items-start gap-2 text-sm text-[var(--foreground)]/85">
                          <CheckCircle2 className={`mt-0.5 h-4 w-4 flex-shrink-0 ${earned ? 'text-teal-500' : 'text-[var(--muted-foreground)]/70'}`} />
                          {req}
                        </li>
                      ))}
                    </ul>

                    {session && pathProgress && !earned && (
                      <div className="mb-4">
                        <div className="mb-1 flex justify-between text-xs text-[var(--muted-foreground)]">
                          <span>Lessons and module checks</span>
                          <span className="tabular-nums text-[var(--foreground)]">{pathProgress.completed} of {pathProgress.required}</span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-[var(--muted)]">
                          <div className={`h-full rounded-full bg-gradient-to-r ${cert.gradient}`} style={{ width: `${Math.min(progressPercent, 100)}%` }} />
                        </div>
                      </div>
                    )}

                    {earned && details && (
                      <p className="mb-4 rounded-lg bg-[var(--muted)]/40 px-3 py-2 text-xs text-[var(--muted-foreground)]">
                        Issued {new Date(details.issuedAt).toLocaleDateString()} · No. {details.certificateNumber}
                      </p>
                    )}

                    <div className="mt-auto flex flex-wrap gap-2">
                      {earned ? (
                        <>
                          <Link href={`/exodology/certifications/${cert.id}`} className="no-min-size inline-flex h-10 items-center gap-2 rounded-lg bg-[var(--foreground)] px-4 text-sm font-semibold text-[var(--background)] hover:opacity-90">
                            <Download className="h-4 w-4" /> View and print
                          </Link>
                          <button
                            type="button"
                            onClick={() => {
                              if (navigator.share) {
                                navigator.share({
                                  title: `${cert.name} Certificate`,
                                  text: `I just earned my ${cert.name} certificate from Project Exodus!`,
                                  url: `${window.location.origin}/exodology/certifications/${cert.id}`,
                                })
                              }
                            }}
                            className="no-min-size inline-flex h-10 items-center gap-2 rounded-lg border border-[var(--border)] px-4 text-sm font-semibold text-[var(--foreground)] hover:bg-[var(--muted)]/50"
                          >
                            <Star className="h-4 w-4" /> Share
                          </button>
                        </>
                      ) : canClaim ? (
                        <button
                          type="button"
                          onClick={() => handleClaimCert(cert.id)}
                          disabled={claiming === cert.id}
                          className={`no-min-size inline-flex h-10 items-center gap-2 rounded-lg bg-gradient-to-r ${cert.gradient} px-4 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-60`}
                        >
                          {claiming === cert.id ? <><Loader2 className="h-4 w-4 animate-spin" /> Claiming</> : <><Trophy className="h-4 w-4" /> Claim your certificate</>}
                        </button>
                      ) : cert.pathId ? (
                        <Link href={`/exodology/paths/${cert.pathId}`} className="no-min-size inline-flex h-10 items-center gap-2 rounded-lg border border-[var(--border)] px-4 text-sm font-semibold text-[var(--foreground)] hover:bg-[var(--muted)]/50">
                          {pathProgress && pathProgress.completed > 0 ? 'Keep going' : `Open ${course?.code ?? 'the course'}`} <ChevronRight className="h-4 w-4" />
                        </Link>
                      ) : (
                        <span className="inline-flex h-10 items-center rounded-lg border border-dashed border-[var(--border)] px-4 text-sm text-[var(--muted-foreground)]">
                          Opens when you hold all three
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}

        {/* EXO 401 */}
        {exo401 && (
          <section className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--card)]/85 p-5 sm:p-6">
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.16em] exo-ink-blue">Open now · {exo401.level}</p>
            <h2 className="mb-2 text-lg font-semibold text-[var(--foreground)]">{exo401.code}: {exo401.title}</h2>
            <p className="mb-4 text-sm text-[var(--muted-foreground)]">
              Prerequisite: {exo401.prerequisite}. Eight modules over about 15 weeks, in a team with a weekly coach, ending in a public showcase with residents.
            </p>
            <details className="group mb-4">
              <summary className="flex cursor-pointer list-none items-center gap-1 text-sm font-medium text-[var(--foreground)] [&::-webkit-details-marker]:hidden">
                What you will be able to do <ChevronRight className="h-4 w-4 transition-transform group-open:rotate-90" />
              </summary>
              <ul className="mt-2 space-y-1.5">
                {exo401.outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-2 text-sm text-[var(--muted-foreground)]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none exo-ink-blue" /> {o}
                  </li>
                ))}
              </ul>
            </details>
            <Link href="/exodology/paths/mastery" className="no-min-size inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--foreground)] hover:underline">
              Open EXO 401 <ArrowRight className="h-4 w-4" />
            </Link>
          </section>
        )}

        {/* What they are */}
        <details className="group mt-6 rounded-2xl border border-[var(--border)] bg-[var(--card)]/70 p-5">
          <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-semibold text-[var(--foreground)] [&::-webkit-details-marker]:hidden">
            What these certificates are, and are not
            <ChevronRight className="ml-auto h-4 w-4 text-[var(--muted-foreground)] transition-transform group-open:rotate-90" />
          </summary>
          <div className="mt-3 space-y-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
            <p>Each certificate shows that you completed one Exodology course on Projxodus: every lesson, plus a passing score on each module check. Projxodus issues them itself. They are not accredited, and no university or employer has agreed to recognize them.</p>
            <p>The <strong className="text-[var(--foreground)]">Master Exodologist</strong> certificate goes to learners who hold all three course certificates: Literacy, Application, and Stewardship. EXO 401 is open now. Once review by people is set up, the Master certificate will also require a reviewed capstone.</p>
            <p>{CREDIT_NOTE}</p>
          </div>
        </details>
      </main>
    </div>
  )
}
