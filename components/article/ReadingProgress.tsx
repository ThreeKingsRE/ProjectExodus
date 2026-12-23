'use client'

import { useState, useEffect, useRef } from 'react'
import { useSession } from 'next-auth/react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils/cn'
import { CheckCircle2, Clock, BookOpen } from 'lucide-react'

// How often progress is saved while someone reads (plus once when they leave or hide the tab)
const SAVE_EVERY_MS = 30_000

interface ReadingProgressProps {
  articleSlug: string
  estimatedReadTime: number // in minutes
  className?: string
}

export function ReadingProgress({ articleSlug, estimatedReadTime, className }: ReadingProgressProps) {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [timeSpent, setTimeSpent] = useState(0)
  const [isCompleted, setIsCompleted] = useState(false)
  const [showCompletion, setShowCompletion] = useState(false)
  const { status } = useSession()
  const scrollRef = useRef(0)
  const timeRef = useRef(0)
  // What the server already has: time and scroll at the last save, and whether completion was sent
  const savedRef = useRef({ scroll: 0, time: 0, completed: false })

  // Track scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight
      const documentHeight = document.documentElement.scrollHeight - windowHeight
      const scrolled = window.scrollY
      const progress = documentHeight > 0 ? Math.min(100, (scrolled / documentHeight) * 100) : 0
      setScrollProgress(progress)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // Initial calculation

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Track time spent (only while the tab is visible, so a background tab doesn't count as reading)
  useEffect(() => {
    const interval = setInterval(() => {
      if (document.visibilityState !== 'visible') return
      timeRef.current += 1
      setTimeSpent(timeRef.current)
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  // Keep the latest scroll position in a ref so the save timer doesn't restart on every change
  useEffect(() => {
    scrollRef.current = scrollProgress
  }, [scrollProgress])

  // Save progress: every 30 seconds while reading, and when the reader leaves or hides the tab.
  // Only for signed-in readers (the API needs an account), and only when something changed.
  useEffect(() => {
    if (status !== 'authenticated') return
    const url = `/api/articles/${encodeURIComponent(articleSlug)}/progress`

    const pending = () => {
      const scroll = scrollRef.current
      if (scroll <= 5) return null // Only save once the reader has scrolled a bit
      const delta = timeRef.current - savedRef.current.time
      const completed = scroll >= 90
      const changed =
        Math.abs(scroll - savedRef.current.scroll) >= 2 ||
        delta >= 15 ||
        (completed && !savedRef.current.completed)
      if (!changed) return null
      // timeSpent is the time since the last save; the API adds it to the total
      return { scrollProgress: Math.round(scroll * 10) / 10, timeSpent: delta, completed }
    }
    const markSaved = (body: { scrollProgress: number; timeSpent: number; completed: boolean }) => {
      savedRef.current = {
        scroll: body.scrollProgress,
        time: savedRef.current.time + body.timeSpent,
        completed: savedRef.current.completed || body.completed,
      }
    }

    const save = async () => {
      const body = pending()
      if (!body) return
      markSaved(body)
      try {
        await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
          keepalive: true,
        })
      } catch (error) {
        console.error('Error saving progress:', error)
      }
    }
    // Leaving or hiding the page: sendBeacon survives the page closing
    const flush = () => {
      const body = pending()
      if (!body) return
      markSaved(body)
      const blob = new Blob([JSON.stringify(body)], { type: 'application/json' })
      if (!navigator.sendBeacon?.(url, blob)) {
        fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), keepalive: true }).catch(() => {})
      }
    }
    const onVisibility = () => { if (document.visibilityState === 'hidden') flush() }

    const interval = setInterval(() => {
      if (document.visibilityState === 'visible') void save()
    }, SAVE_EVERY_MS)
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('pagehide', flush)
    return () => {
      clearInterval(interval)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pagehide', flush)
      flush() // leaving the article within the app (client-side navigation)
    }
  }, [status, articleSlug])

  // Mark as completed when progress >= 90%
  useEffect(() => {
    if (scrollProgress >= 90 && !isCompleted) {
      setIsCompleted(true)
      setShowCompletion(true)
      setTimeout(() => setShowCompletion(false), 5000)
    }
  }, [scrollProgress, isCompleted])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <>
      {/* Fixed Progress Bar at Top */}
      <div
        className={cn(
          'fixed top-0 left-0 right-0 z-50 h-1 bg-[var(--muted)]',
          className
        )}
      >
        <motion.div
          className="h-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]"
          style={{ width: `${scrollProgress}%` }}
          initial={{ width: 0 }}
          animate={{ width: `${scrollProgress}%` }}
          transition={{ duration: 0.1 }}
        />
      </div>

      {/* Floating Progress Info */}
      <motion.div
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-2 bg-[var(--card)] border border-[var(--border)] rounded-full shadow-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        {/* Progress Circle */}
        <div className="relative w-10 h-10">
          <svg className="w-10 h-10 transform -rotate-90">
            <circle
              cx="20"
              cy="20"
              r="16"
              className="stroke-[var(--muted)]"
              strokeWidth="3"
              fill="none"
            />
            <circle
              cx="20"
              cy="20"
              r="16"
              className="stroke-[var(--primary)]"
              strokeWidth="3"
              fill="none"
              strokeDasharray={100}
              strokeDashoffset={100 - scrollProgress}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center text-xs font-bold">
            {Math.round(scrollProgress)}%
          </div>
        </div>

        {/* Time Info */}
        <div className="flex flex-col text-xs">
          <span className="flex items-center gap-1 text-[var(--muted-foreground)]">
            <Clock className="w-3 h-3" />
            {formatTime(timeSpent)}
          </span>
          <span className="flex items-center gap-1 text-[var(--primary)]">
            <BookOpen className="w-3 h-3" />
            ~{estimatedReadTime}m read
          </span>
        </div>
      </motion.div>

      {/* Completion Celebration */}
      <AnimatePresence>
        {showCompletion && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-[var(--card)] border-2 border-[var(--primary)] rounded-2xl p-8 shadow-2xl text-center"
              initial={{ scale: 0.5, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0 }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.2 }}
              >
                <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
              </motion.div>
              <h3 className="text-xl font-bold text-[var(--foreground)] mb-2">
                Article Completed!
              </h3>
              <p className="text-[var(--muted-foreground)]">
                You earned <span className="text-[var(--primary)] font-bold">+10 points</span>
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
