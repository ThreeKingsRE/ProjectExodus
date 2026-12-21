'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft, ArrowRight, Compass, Map, Target, Award,
  BookOpen, Layers, Shield, ChevronRight, Check, Play,
  Lightbulb, Zap, Globe, Users, GraduationCap
} from 'lucide-react'
import Link from 'next/link'
import ExodologyBackdrop from '@/components/exodology/ExodologyBackdrop'
import ExodologySubnav from '@/components/exodology/ExodologySubnav'

const guideSteps = [
  {
    id: 'welcome',
    title: 'Welcome to Exodology',
    subtitle: 'Architecture, entrepreneurship, philanthropy and people',
    content: 'Exodology is the study and practice of leaving systems that no longer serve people or the planet, and building better ones with the people they are for. It blends architecture, entrepreneurship, philanthropy and people. While sustainability focuses on improving existing systems, Exodology asks when leaving is the right response, how to leave well, and what to build so that leaving is possible. We design with people, not for them, and we do it in the open. It is learned by doing: the courses use real plans, like the Riverknoll Renewal housing proposal, as worked examples.',
    visual: 'intro',
    icon: Compass
  },
  {
    id: 'trinity',
    title: 'The Exodology Trinity',
    subtitle: 'Understand, build, lead',
    content: 'Four courses are open: Literacy (who a system serves and why it fails), Application (designing and building the alternative), Stewardship (paying for it and leading the change) and Mastery (EXO 401), a capstone where your team leads a real project with the people it serves and presents it in public.',
    visual: 'trinity',
    icon: Award
  },
  {
    id: 'paths',
    title: 'Choose Your Path',
    subtitle: 'Three courses in order',
    content: 'Each course builds on the one before. Start with Foundations (EXO 101) if you\'re new. Finishing a course gets you a Projxodus certificate of completion, which is not college credit.',
    visual: 'paths',
    icon: Map
  },
  {
    id: 'features',
    title: 'Your Learning Experience',
    subtitle: 'What the site gives you',
    content: 'When you sign in, the site saves your progress and notes, schedules review of past lessons, and gives you a certificate when you finish a course.',
    visual: 'features',
    icon: Lightbulb
  },
  {
    id: 'start',
    title: 'Ready to Begin?',
    subtitle: 'Where to go next',
    content: 'Take the four question quiz to pick a starting course, or browse the lessons yourself. The courses are free.',
    visual: 'cta',
    icon: Play
  }
]

export default function GuidePage() {
  const [currentStep, setCurrentStep] = useState(0)

  const nextStep = () => {
    if (currentStep < guideSteps.length - 1) {
      setCurrentStep(prev => prev + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1)
    }
  }

  const step = guideSteps[currentStep]
  const progress = ((currentStep + 1) / guideSteps.length) * 100

  return (
    <div className="exo-classroom min-h-screen flex flex-col" style={{ background: 'color-mix(in srgb, var(--background) 80%, transparent)' }}>
      <ExodologyBackdrop />
      <ExodologySubnav title="Quick guide" />
      {/* Header */}
      <header className="container mx-auto flex max-w-4xl items-center justify-between px-4 pt-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">Quick guide · {currentStep + 1} of {guideSteps.length}</p>
        <Link
          href="/exodology/start"
          className="text-sm text-[var(--primary)] font-medium hover:underline"
        >
          Skip to quiz
        </Link>
      </header>

      {/* Progress Dots */}
      <div className="flex justify-center gap-2 py-4">
        {guideSteps.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentStep(i)}
            aria-label={`Step ${i + 1}`}
            aria-current={i === currentStep ? 'step' : undefined}
            className={`w-2.5 h-2.5 rounded-full transition-all ${
              i === currentStep
                ? 'w-8 bg-gradient-to-r from-amber-500 via-teal-500 to-purple-500'
                : i < currentStep
                ? 'bg-[var(--foreground)]/40'
                : 'bg-[var(--muted)]'
            }`}
          />
        ))}
      </div>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl border border-[var(--border)] bg-[var(--card)]/85 px-5 py-10 text-center sm:px-10"
            >
              {/* Visual */}
              <div className="mb-8">
                {step.visual === 'intro' && <IntroVisual />}
                {step.visual === 'trinity' && <TrinityVisual />}
                {step.visual === 'paths' && <PathsVisual />}
                {step.visual === 'features' && <FeaturesVisual />}
                {step.visual === 'cta' && <CTAVisual />}
              </div>

              {/* Text */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <h1 className="text-2xl sm:text-3xl font-semibold text-[var(--foreground)] mb-2">
                  {step.title}
                </h1>
                <p className="text-lg text-[var(--muted-foreground)] mb-4">
                  {step.subtitle}
                </p>
                <p className="text-[var(--muted-foreground)] max-w-xl mx-auto">
                  {step.content}
                </p>
              </motion.div>

              {/* CTA for final step */}
              {step.visual === 'cta' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="mt-8 flex flex-col sm:flex-row gap-3 justify-center"
                >
                  <Link href="/exodology/start">
                    <Button size="lg" className="bg-[var(--foreground)] text-[var(--background)] hover:opacity-90 border-0 border-0 px-8">
                      Find My Path
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </Link>
                  <Link href="/exodology#paths">
                    <Button variant="outline" size="lg" className="px-8">
                      Explore Curriculum
                    </Button>
                  </Link>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Navigation */}
      <footer className="p-4 flex justify-between items-center max-w-4xl mx-auto w-full">
        <Button
          variant="ghost"
          onClick={prevStep}
          disabled={currentStep === 0}
          className={currentStep === 0 ? 'invisible' : ''}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        {currentStep < guideSteps.length - 1 ? (
          <Button onClick={nextStep}>
            Next
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        ) : (
          <div />
        )}
      </footer>
    </div>
  )
}

// Visual Components
function IntroVisual() {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="relative w-40 h-40 mx-auto"
    >
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-amber-500 via-teal-500 to-purple-500 opacity-20" />
      <div className="absolute inset-2 rounded-2xl bg-gradient-to-br from-amber-500 via-teal-500 to-purple-500 flex items-center justify-center">
        <Compass className="w-16 h-16 text-white" />
      </div>
    </motion.div>
  )
}

function TrinityVisual() {
  const pillars = [
    { icon: BookOpen, color: 'from-amber-500 to-orange-600', label: 'Literacy' },
    { icon: Layers, color: 'from-teal-500 to-cyan-600', label: 'Application' },
    { icon: Shield, color: 'from-purple-500 to-indigo-600', label: 'Stewardship' }
  ]

  return (
    <div className="flex justify-center gap-4">
      {pillars.map((pillar, i) => (
        <motion.div
          key={pillar.label}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.15 }}
          className="flex flex-col items-center"
        >
          <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${pillar.color} flex items-center justify-center shadow-lg`}>
            <pillar.icon className="w-8 h-8 text-white" />
          </div>
          <span className="mt-2 text-sm font-bold text-[var(--foreground)]">{pillar.label}</span>
        </motion.div>
      ))}
    </div>
  )
}

function PathsVisual() {
  const paths = [
    { icon: Compass, color: 'from-amber-500 to-orange-600', name: 'Foundations' },
    { icon: Map, color: 'from-teal-500 to-cyan-600', name: 'Applied' },
    { icon: Target, color: 'from-purple-500 to-indigo-600', name: 'Strategic' }
  ]

  return (
    <div className="flex justify-center items-center gap-2">
      {paths.map((path, i) => (
        <motion.div
          key={path.name}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.1 }}
          className="flex items-center"
        >
          <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${path.color} flex items-center justify-center shadow-lg`}>
            <path.icon className="w-7 h-7 text-white" />
          </div>
          {i < paths.length - 1 && (
            <ChevronRight className="w-5 h-5 text-[var(--muted-foreground)] mx-1" />
          )}
        </motion.div>
      ))}
    </div>
  )
}

function FeaturesVisual() {
  const features = [
    { icon: Zap, label: 'Progress' },
    { icon: Award, label: 'Certificates' },
    { icon: BookOpen, label: 'Resources' },
    { icon: Users, label: 'Community' }
  ]

  return (
    <div className="grid grid-cols-4 gap-4 max-w-xs mx-auto">
      {features.map((feature, i) => (
        <motion.div
          key={feature.label}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.1 }}
          className="flex flex-col items-center"
        >
          <div className="w-12 h-12 rounded-xl bg-[var(--muted)] flex items-center justify-center">
            <feature.icon className="w-6 h-6 text-[var(--primary)]" />
          </div>
          <span className="mt-1 text-xs text-[var(--muted-foreground)]">{feature.label}</span>
        </motion.div>
      ))}
    </div>
  )
}

function CTAVisual() {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="relative w-32 h-32 mx-auto"
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 rounded-full border border-dashed border-[var(--primary)]/30"
      />
      <div className="absolute inset-4 rounded-full bg-gradient-to-br from-amber-500 via-teal-500 to-purple-500 flex items-center justify-center">
        <GraduationCap className="w-12 h-12 text-white" />
      </div>
    </motion.div>
  )
}
