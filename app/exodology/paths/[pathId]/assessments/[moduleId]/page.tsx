'use client'

import { useState, useEffect, type ReactNode } from 'react'
import { useSession } from 'next-auth/react'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft, ArrowRight, Award, CheckCircle2, XCircle,
  Clock, Lock, ChevronRight, Trophy, Loader2, RefreshCw
} from 'lucide-react'
import Link from 'next/link'
import { BackLink } from '@/components/navigation/BackLink'
import { notFound, useParams, useRouter } from 'next/navigation'
import { getModuleAssessment } from '@/lib/exodology/assessments'
import { moduleTitle } from '@/lib/exodology/moduleTitles'
import { getCourseByPath } from '@/data/exodology-courses'
import { isExodologyDemo } from '@/lib/exodology/demo'
import ExodologyBackdrop from '@/components/exodology/ExodologyBackdrop'

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

interface AssessmentQuestion {
  id: string
  question: string
  options: Array<{
    id: string
    text: string
    isCorrect: boolean
  }>
  explanation: string
}

interface Assessment {
  id: string
  title: string
  description: string
  passingScore: number
  questions: AssessmentQuestion[]
}

// ============================================================================
// PATH DATA
// ============================================================================

const pathMeta = {
  foundations: {
    title: 'Foundations of Exodology',
    color: 'amber',
    gradient: 'from-amber-500 to-orange-600'
  },
  applied: {
    title: 'Applied Exodology',
    color: 'teal',
    gradient: 'from-teal-500 to-cyan-600'
  },
  strategic: {
    title: 'Strategic Exodology',
    color: 'purple',
    gradient: 'from-purple-500 to-indigo-600'
  }
}


// ============================================================================
// PAGE FRAME: the Exodology look, breadcrumbs back to the course and module
// ============================================================================

function CheckShell({ pathId, moduleId, gradient, badge, title, sub, icon: Icon, children }: {
  pathId: string
  moduleId: string
  gradient: string
  badge: string
  title: string
  sub?: string
  icon: typeof Award
  children: ReactNode
}) {
  const mod = moduleTitle(moduleId)
  const moduleNumber = Number(moduleId.split('-m')[1]) || null
  return (
    <div className="exo-classroom min-h-screen">
      <ExodologyBackdrop />
      <div style={{ background: 'linear-gradient(180deg, transparent 0, color-mix(in srgb, var(--background) 86%, transparent) 14rem)' }}>
        <div className="container mx-auto max-w-3xl px-4 pb-20 pt-6 sm:px-6 sm:pt-10">
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-[var(--muted-foreground)]">
            <Link href="/exodology" className="no-min-size text-[var(--muted-foreground)] hover:text-[var(--foreground)]">Exodology</Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/my/learning" className="no-min-size text-[var(--muted-foreground)] hover:text-[var(--foreground)]">My Learning</Link>
            <ChevronRight className="h-3 w-3" />
            <Link href={`/exodology/paths/${pathId}`} className="no-min-size text-[var(--muted-foreground)] hover:text-[var(--foreground)]">{getCourseByPath(pathId)?.code ?? pathId}</Link>
            <ChevronRight className="h-3 w-3" />
            <Link href={`/exodology/paths/${pathId}?module=${moduleId}#module-${moduleId}`} className="no-min-size text-[var(--muted-foreground)] hover:text-[var(--foreground)]">
              Module {moduleNumber}{mod ? `: ${mod.title}` : ''}
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-[var(--foreground)]" aria-current="page">Module check</span>
          </nav>
          <header className="mb-6 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)]/85">
            <div className={`h-1 bg-gradient-to-r ${gradient}`} aria-hidden="true" />
            <div className="flex items-center gap-4 p-5">
              <div className={`flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-gradient-to-br ${gradient}`}>
                <Icon className="h-6 w-6 text-white" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">{badge}{sub ? ` · ${sub}` : ''}</p>
                <h1 className="text-xl font-semibold leading-snug text-[var(--foreground)] sm:text-2xl">{title}</h1>
              </div>
            </div>
          </header>
          {children}
        </div>
      </div>
    </div>
  )
}

// ============================================================================
// ASSESSMENT COMPONENT
// ============================================================================

export default function AssessmentPage() {
  const params = useParams()
  const router = useRouter()
  const { data: session } = useSession()
  // The look-only preview (preview deployments only) opens the check without an account
  const [demo, setDemo] = useState(false)
  useEffect(() => setDemo(isExodologyDemo()), [])

  const pathId = params.pathId as string
  const moduleId = params.moduleId as string

  // Assessment state
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [showResults, setShowResults] = useState(false)
  const [score, setScore] = useState(0)
  const [saving, setSaving] = useState(false)

  const meta = pathMeta[pathId as keyof typeof pathMeta]

  // Get assessment data (the adapter handles both key styles and data shapes)
  const assessmentData: Assessment | undefined = getModuleAssessment(moduleId)

  if (!meta) {
    notFound()
  }

  // Show sign-in prompt for unauthenticated users (the proxy normally sends them to sign in first)
  if (!session && !demo) {
    return (
      <CheckShell pathId={pathId} moduleId={moduleId} gradient={meta.gradient} badge="Locked" title="Module check" icon={Lock}>
        <main>
          <div className="max-w-2xl mx-auto">
            <Card className="border-4 border-[var(--primary)]/30 overflow-hidden">
              <div className={`h-2 bg-gradient-to-r ${meta.gradient}`} />
              <CardContent className="p-8 sm:p-12 text-center">
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-[var(--primary)]/10 flex items-center justify-center"
                >
                  <Lock className="w-10 h-10 text-[var(--primary)]" />
                </motion.div>

                <h2 className="text-3xl font-black text-[var(--foreground)] mb-4">
                  Sign In to Take Assessment
                </h2>
                <p className="text-lg text-[var(--muted-foreground)] mb-8 max-w-md mx-auto">
                  Create a free account to take assessments, track your progress, and get certificates of completion.
                </p>

                <div className="space-y-4">
                  <Link href="/auth/signin" className="block">
                    <Button className={`w-full font-bold text-lg py-6 bg-gradient-to-r ${meta.gradient}`}>
                      Sign In to Continue <ChevronRight className="w-5 h-5 ml-2" />
                    </Button>
                  </Link>

                  <p className="text-sm text-[var(--muted-foreground)]">
                    Don't have an account?{' '}
                    <Link href="/auth/signup" className="text-[var(--primary)] font-bold hover:underline">
                      Register for free
                    </Link>
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </CheckShell>
    )
  }

  // If no assessment data, show placeholder
  if (!assessmentData) {
    return (
      <CheckShell pathId={pathId} moduleId={moduleId} gradient={meta.gradient} badge="Module check" title="Module check" icon={Award}>
        <main>
          <div className="max-w-2xl mx-auto text-center">
            <Card className="border-2 border-[var(--border)]">
              <CardContent className="p-12">
                <Award className={`w-16 h-16 text-${meta.color}-500 mx-auto mb-4`} />
                <h2 className="text-2xl font-black text-[var(--foreground)] mb-2">
                  No Assessment Yet
                </h2>
                <p className="text-[var(--muted-foreground)] mb-6">
                  This module does not have an assessment yet. You can still work through its lessons.
                </p>
                <BackLink href={`/exodology/paths/${pathId}`}>
                  <Button variant="outline">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                  </Button>
                </BackLink>
              </CardContent>
            </Card>
          </div>
        </main>
      </CheckShell>
    )
  }

  const questions = assessmentData.questions
  const currentQ = questions[currentQuestion]
  const progress = ((currentQuestion + 1) / questions.length) * 100
  const isLastQuestion = currentQuestion === questions.length - 1

  const handleAnswer = (optionId: string) => {
    if (showResults) return
    setAnswers(prev => ({ ...prev, [currentQ.id]: optionId }))
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1)
    }
  }

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1)
    }
  }

  const handleSubmit = async () => {
    // Calculate score
    let correct = 0
    questions.forEach(q => {
      const selectedOption = q.options.find(o => o.id === answers[q.id])
      if (selectedOption?.isCorrect) {
        correct++
      }
    })

    const finalScore = Math.round((correct / questions.length) * 100)
    setScore(finalScore)
    setShowResults(true)

    // Save to API (not in the look-only preview)
    if (!session) return
    setSaving(true)
    try {
      await fetch('/api/exodology/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pathId,
          lessonId: `${moduleId}-assessment`,
          status: finalScore >= assessmentData.passingScore ? 'COMPLETED' : 'IN_PROGRESS',
          completionData: {
            score: finalScore,
            answers,
            passed: finalScore >= assessmentData.passingScore
          }
        })
      })
    } catch (error) {
      console.error('Error saving assessment:', error)
    } finally {
      setSaving(false)
    }
  }

  const handleRetry = () => {
    setCurrentQuestion(0)
    setAnswers({})
    setShowResults(false)
    setScore(0)
  }

  // Results view
  if (showResults) {
    const passed = score >= assessmentData.passingScore

    return (
      <CheckShell pathId={pathId} moduleId={moduleId} gradient={passed ? 'from-teal-500 to-emerald-600' : meta.gradient} badge={passed ? 'Passed' : 'Try again'} title={assessmentData.title} icon={passed ? Trophy : Award}>
        <main>
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            >
              <Card className={`border-4 ${passed ? 'border-green-500/30' : 'border-amber-500/30'} overflow-hidden`}>
                <div className={`h-2 bg-gradient-to-r ${passed ? 'from-green-500 to-emerald-500' : 'from-amber-500 to-orange-500'}`} />
                <CardContent className="p-8 sm:p-12 text-center">
                  <div className={`w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center ${
                    passed ? 'bg-green-500/20' : 'bg-amber-500/20'
                  }`}>
                    {passed ? (
                      <Trophy className="w-12 h-12 text-green-500" />
                    ) : (
                      <RefreshCw className="w-12 h-12 text-amber-500" />
                    )}
                  </div>

                  <h2 className="text-4xl font-black text-[var(--foreground)] mb-2">
                    {score}%
                  </h2>
                  <p className="text-lg text-[var(--muted-foreground)] mb-2">
                    {passed ? 'Congratulations! You passed!' : `You need ${assessmentData.passingScore}% to pass`}
                  </p>
                  <p className="text-sm text-[var(--muted-foreground)] mb-8">
                    {questions.filter(q => q.options.find(o => o.id === answers[q.id])?.isCorrect).length} of {questions.length} correct
                  </p>

                  <div className="flex gap-4 justify-center">
                    {!passed && (
                      <Button onClick={handleRetry} variant="outline">
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Try Again
                      </Button>
                    )}
                    <Link href={`/exodology/paths/${pathId}`}>
                      <Button className={`bg-gradient-to-r ${passed ? 'from-green-500 to-emerald-500' : meta.gradient}`}>
                        {passed ? 'Continue Learning' : 'Review Module'}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Review Answers */}
            <div className="mt-8 space-y-4">
              <h3 className="text-xl font-black text-[var(--foreground)]">Review Answers</h3>
              {questions.map((q, i) => {
                const selectedOption = q.options.find(o => o.id === answers[q.id])
                const isCorrect = selectedOption?.isCorrect

                return (
                  <Card key={q.id} className="border-2 border-[var(--border)]">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                          isCorrect ? 'bg-green-500/20' : 'bg-red-500/20'
                        }`}>
                          {isCorrect ? (
                            <CheckCircle2 className="w-5 h-5 text-green-500" />
                          ) : (
                            <XCircle className="w-5 h-5 text-red-500" />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-[var(--foreground)] mb-2">
                            {i + 1}. {q.question}
                          </p>
                          <p className="text-sm text-[var(--muted-foreground)]">
                            <strong>Your answer:</strong> {selectedOption?.text || 'Not answered'}
                          </p>
                          {!isCorrect && (
                            <p className="text-sm text-green-600 mt-1">
                              <strong>Correct:</strong> {q.options.find(o => o.isCorrect)?.text}
                            </p>
                          )}
                          <p className="text-sm text-[var(--muted-foreground)] mt-2 p-2 bg-[var(--muted)]/30 rounded">
                            {q.explanation}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </main>
      </CheckShell>
    )
  }

  // Question view
  return (
    <CheckShell pathId={pathId} moduleId={moduleId} gradient={meta.gradient} badge="Module check" sub={`${questions.length} questions · pass at ${assessmentData.passingScore}%`} title={assessmentData.title} icon={Award}>
        <main>
        <div className="max-w-2xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-[var(--muted-foreground)]">Question {currentQuestion + 1} of {questions.length}</span>
              <span className="font-bold text-[var(--foreground)]">{Math.round(progress)}% complete</span>
            </div>
            <div className="h-2 bg-[var(--muted)] rounded-full overflow-hidden">
              <motion.div
                className={`h-full bg-gradient-to-r ${meta.gradient}`}
                animate={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Question Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQ.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <Card className="border border-[var(--border)] bg-[var(--card)]/90">
                <CardContent className="p-5 sm:p-8">
                  <h2 className="text-xl font-bold text-[var(--foreground)] mb-6">
                    {currentQ.question}
                  </h2>

                  <div className="space-y-3">
                    {currentQ.options.map((option) => (
                      <button
                        key={option.id}
                        onClick={() => handleAnswer(option.id)}
                        className={`w-full min-h-[3.25rem] p-4 rounded-xl border-2 text-left transition-colors ${
                          answers[currentQ.id] === option.id
                            ? `bg-[var(--primary)]/20 border-[var(--primary)]`
                            : 'bg-[var(--card)] border-[var(--border)] hover:border-[var(--primary)]/50'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                            answers[currentQ.id] === option.id
                              ? 'border-[var(--primary)] bg-[var(--primary)]'
                              : 'border-[var(--muted-foreground)]'
                          }`}>
                            {answers[currentQ.id] === option.id && (
                              <CheckCircle2 className="w-4 h-4 text-white" />
                            )}
                          </div>
                          <span className="font-medium text-[var(--foreground)]">{option.text}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            <Button
              variant="outline"
              onClick={handlePrev}
              disabled={currentQuestion === 0}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>

            {isLastQuestion ? (
              <Button
                className={`bg-gradient-to-r ${meta.gradient}`}
                onClick={handleSubmit}
                disabled={Object.keys(answers).length < questions.length || saving}
              >
                {saving ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit Assessment
                    <CheckCircle2 className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            ) : (
              <Button
                onClick={handleNext}
                disabled={!answers[currentQ.id]}
              >
                Next
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            )}
          </div>

          {/* Question dots */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {questions.map((q, i) => (
              <button
                key={q.id}
                onClick={() => setCurrentQuestion(i)}
                aria-label={`Question ${i + 1}${answers[q.id] ? ', answered' : ''}`}
                aria-current={i === currentQuestion ? 'step' : undefined}
                className={`no-min-size h-8 w-8 rounded-full text-xs font-semibold tabular-nums transition-colors ${
                  i === currentQuestion
                    ? `bg-gradient-to-r ${meta.gradient} text-white`
                    : answers[q.id]
                    ? 'bg-[var(--primary)]/25 text-[var(--foreground)]'
                    : 'bg-[var(--muted)] text-[var(--muted-foreground)]'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      </main>
    </CheckShell>
  )
}
