'use client'

import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { motion } from 'framer-motion'
import {
  ArrowLeft, Globe, Clock, Users, Target, TrendingUp,
  AlertTriangle, CheckCircle2, Lightbulb, BookOpen, ChevronRight,
  Download, Share2, Zap
} from 'lucide-react'
import { BackLink } from '@/components/navigation/BackLink'
import { useParams, notFound } from 'next/navigation'
import { caseStudies } from '@/data/exodology-case-studies'
import ExodologyBackdrop from '@/components/exodology/ExodologyBackdrop'
import ExodologySubnav from '@/components/exodology/ExodologySubnav'

export default function CaseStudyPage() {
  const params = useParams()
  const studyId = params.studyId as string

  const study = caseStudies.find(s => s.id === studyId)

  if (!study) {
    notFound()
  }

  return (
    <div className="exo-classroom min-h-screen">
      <ExodologyBackdrop />
      <ExodologySubnav title="Case study" />
      {/* Header: the sky shows through, then fades into the page */}
      <header className="relative overflow-hidden">
        <div className="absolute -top-16 -right-10 w-[32rem] max-w-[100vw] h-72 rounded-full bg-amber-500/15 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-[var(--background)]" aria-hidden="true" />
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-14 sm:pt-12 sm:pb-16">
          <div className="max-w-4xl mx-auto">
            <BackLink
              fallback="/exodology/research/case-studies"
              className="inline-flex items-center gap-2 text-[var(--muted-foreground)] hover:text-[var(--foreground)] mb-6 font-medium text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </BackLink>

            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-amber-500/40 bg-amber-500/15 text-amber-500">
                {study.category}
              </span>
              <span className="text-xs px-2.5 py-1 rounded-full border border-[var(--border)] bg-[var(--card)]/60 text-[var(--foreground)]">
                {study.scale}
              </span>
              <span className="text-xs px-2.5 py-1 rounded-full border border-[var(--border)] bg-[var(--card)]/60 text-[var(--foreground)]">
                {study.status}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-semibold text-[var(--foreground)] mb-2">{study.title}</h1>
            <p className="text-xl font-semibold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent mb-4">{study.subtitle}</p>

            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--card)]/60 text-[var(--foreground)]">
                <Globe className="w-4 h-4 text-amber-500" />
                {study.location}
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--card)]/60 text-[var(--foreground)]">
                <Clock className="w-4 h-4 text-amber-500" />
                {study.duration}
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="bg-[var(--background)]">
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Summary */}
          <Card className="border border-[var(--border)] mb-8">
            <CardContent className="p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-[var(--foreground)] mb-4">Summary</h2>
              <p className="text-[var(--muted-foreground)] leading-relaxed">
                {study.summary}
              </p>
            </CardContent>
          </Card>

          {/* Context & Background */}
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-[var(--foreground)] mb-6 flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-[var(--primary)]" />
              Context & Background
            </h2>

            <div className="space-y-6">
              <Card className="border border-[var(--border)]">
                <CardContent className="p-6">
                  <h3 className="text-base font-bold text-[var(--foreground)] mb-3">Historical Background</h3>
                  <p className="text-[var(--muted-foreground)]">{study.context.background}</p>
                </CardContent>
              </Card>

              <Card className="border border-[var(--border)]">
                <CardContent className="p-6">
                  <h3 className="text-base font-bold text-[var(--foreground)] mb-3">Initial System Configuration</h3>
                  <p className="text-[var(--muted-foreground)]">{study.context.initialSystem}</p>
                </CardContent>
              </Card>

              <div className="grid md:grid-cols-2 gap-6">
                <Card className="border border-[var(--border)]">
                  <CardContent className="p-6">
                    <h3 className="text-base font-bold text-[var(--foreground)] mb-3 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-500" />
                      Pressures
                    </h3>
                    <ul className="space-y-2">
                      {study.context.pressures.map((pressure, i) => (
                        <li key={i} className="text-sm text-[var(--muted-foreground)] flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 flex-shrink-0" />
                          {pressure}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border border-[var(--border)]">
                  <CardContent className="p-6">
                    <h3 className="text-base font-bold text-[var(--foreground)] mb-3 flex items-center gap-2">
                      <Users className="w-4 h-4 text-blue-500" />
                      Key Stakeholders
                    </h3>
                    <ul className="space-y-2">
                      {study.context.stakeholders.map((stakeholder, i) => (
                        <li key={i} className="text-sm text-[var(--muted-foreground)] flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                          {stakeholder}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Exodological Analysis */}
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-[var(--foreground)] mb-6 flex items-center gap-2">
              <Target className="w-6 h-6 text-purple-500" />
              Exodological Analysis
            </h2>

            <Card className="border-2 border-purple-500/30 bg-purple-500/5 mb-6">
              <CardContent className="p-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-sm font-bold text-purple-600 uppercase tracking-wider mb-2">Transition Type</h3>
                    <p className="text-[var(--foreground)] font-medium">{study.exodologicalAnalysis.transitionType}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-purple-600 uppercase tracking-wider mb-2">Phase Identification</h3>
                    <p className="text-[var(--muted-foreground)] text-sm">{study.exodologicalAnalysis.phaseIdentification}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border border-[var(--border)]">
                <CardContent className="p-6">
                  <h3 className="text-base font-bold text-[var(--foreground)] mb-3 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-green-500" />
                    Key Mechanisms
                  </h3>
                  <ul className="space-y-2">
                    {study.exodologicalAnalysis.keyMechanisms.map((mechanism, i) => (
                      <li key={i} className="text-sm text-[var(--muted-foreground)] flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                        {mechanism}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="border border-[var(--border)]">
                <CardContent className="p-6">
                  <h3 className="text-base font-bold text-[var(--foreground)] mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-500" />
                    Resistance Patterns
                  </h3>
                  <ul className="space-y-2">
                    {study.exodologicalAnalysis.resistancePatterns.map((pattern, i) => (
                      <li key={i} className="text-sm text-[var(--muted-foreground)] flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 flex-shrink-0" />
                        {pattern}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            <Card className="border border-[var(--border)] mt-6">
              <CardContent className="p-6">
                <h3 className="text-base font-bold text-[var(--foreground)] mb-3 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-500" />
                  Catalytic Events
                </h3>
                <div className="space-y-3">
                  {study.exodologicalAnalysis.catalyticEvents.map((event, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-amber-500/5">
                      <span className="w-6 h-6 rounded-full bg-amber-500 text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                        {i + 1}
                      </span>
                      <p className="text-sm text-[var(--muted-foreground)]">{event}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Implementation Timeline */}
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-[var(--foreground)] mb-6 flex items-center gap-2">
              <Clock className="w-6 h-6 text-teal-500" />
              Implementation
            </h2>

            <Card className="border border-[var(--border)] mb-6">
              <CardContent className="p-6">
                <h3 className="text-base font-bold text-[var(--foreground)] mb-3">Approach</h3>
                <p className="text-[var(--muted-foreground)]">{study.implementation.approach}</p>
              </CardContent>
            </Card>

            <div className="space-y-4">
              {study.implementation.timeline.map((phase, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-teal-500 text-white flex items-center justify-center font-bold">
                      {i + 1}
                    </div>
                    {i < study.implementation.timeline.length - 1 && (
                      <div className="w-0.5 h-full bg-teal-500/30 my-2" />
                    )}
                  </div>
                  <Card className="flex-1 border border-[var(--border)]">
                    <CardContent className="p-4">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <h4 className="text-sm font-bold text-[var(--foreground)]">{phase.phase}</h4>
                        <span className="text-xs text-[var(--muted-foreground)] bg-[var(--muted)]/50 px-2 py-0.5 rounded">
                          {phase.duration}
                        </span>
                      </div>
                      <p className="text-sm text-[var(--muted-foreground)]">{phase.activities}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Outcomes */}
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-[var(--foreground)] mb-6 flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-green-500" />
              Outcomes
            </h2>

            {/* Metrics */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {study.outcomes.metrics.map((metric, i) => (
                <Card key={i} className="border border-[var(--border)]">
                  <CardContent className="p-4 text-center">
                    <p className="text-xs text-[var(--muted-foreground)] mb-1">{metric.label}</p>
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-xs text-red-500 line-through">{metric.before}</span>
                      <ChevronRight className="w-3 h-3 text-[var(--muted-foreground)]" />
                      <span className="text-sm font-bold text-green-600">{metric.after}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border border-green-500/30 bg-green-500/5">
                <CardContent className="p-6">
                  <h3 className="text-base font-bold text-green-600 mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Successes
                  </h3>
                  <ul className="space-y-2">
                    {study.outcomes.successes.map((success, i) => (
                      <li key={i} className="text-sm text-[var(--muted-foreground)] flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                        {success}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="border border-amber-500/30 bg-amber-500/5">
                <CardContent className="p-6">
                  <h3 className="text-base font-bold text-amber-600 mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    Limitations
                  </h3>
                  <ul className="space-y-2">
                    {study.outcomes.limitations.map((limitation, i) => (
                      <li key={i} className="text-sm text-[var(--muted-foreground)] flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 flex-shrink-0" />
                        {limitation}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Lessons Learned */}
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-[var(--foreground)] mb-6 flex items-center gap-2">
              <Lightbulb className="w-6 h-6 text-amber-500" />
              Lessons Learned
            </h2>

            <Card className="border-2 border-amber-500/30 bg-amber-500/5">
              <CardContent className="p-6">
                <div className="grid gap-4">
                  {study.lessonsLearned.map((lesson, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-start gap-3 p-3 rounded-lg bg-[var(--background)]"
                    >
                      <span className="w-6 h-6 rounded-full bg-amber-500 text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                        {i + 1}
                      </span>
                      <p className="text-[var(--muted-foreground)]">{lesson}</p>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Implications */}
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-[var(--foreground)] mb-6">Broader Implications</h2>
            <Card className="border-2 border-[var(--primary)]/20 bg-[var(--primary)]/5">
              <CardContent className="p-6">
                <p className="text-[var(--muted-foreground)] leading-relaxed">
                  {study.implications}
                </p>
              </CardContent>
            </Card>
          </section>

          {/* References */}
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-[var(--foreground)] mb-6 flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-[var(--primary)]" />
              References
            </h2>
            <Card className="border border-[var(--border)]">
              <CardContent className="p-6">
                <ul className="space-y-3">
                  {study.references.map((ref, i) => (
                    <li key={i} className="text-sm text-[var(--muted-foreground)]">
                      <span className="text-[var(--foreground)]">{ref.author}</span> ({ref.year}).{' '}
                      {ref.url ? (
                        <a href={ref.url} target="_blank" rel="noopener noreferrer" className="italic underline decoration-dotted hover:text-[var(--foreground)]">{ref.title}</a>
                      ) : (
                        <em>{ref.title}</em>
                      )}.{' '}
                      <span className="text-xs text-[var(--muted-foreground)]">[{ref.type}]</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </section>

          {/* About this summary */}
          <Card className="border border-[var(--border)]">
            <CardContent className="p-6 text-sm text-[var(--muted-foreground)]">
              {study.note ?? 'Summary written for Projxodus from the published sources listed above. It is not peer reviewed.'}
            </CardContent>
          </Card>
        </div>
      </main>
      </div>
    </div>
  )
}
