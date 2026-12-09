'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Users, Rocket, BookOpen, MessageSquare, TrendingUp, Quote } from 'lucide-react'

interface StatData {
  members: { total: number; thisWeek: number }
  projects: { total: number; thisWeek: number }
  articles: { total: number; thisWeek: number }
  courses: { total: number }
  discussions: { activeThisWeek: number }
}

// Animated counter component
function AnimatedCounter({
  value,
  duration = 2000,
}: {
  value: number
  duration?: number
}) {
  const [displayValue, setDisplayValue] = useState(0)
  const startTime = useRef<number | null>(null)
  const animationFrame = useRef<number | undefined>(undefined)

  useEffect(() => {
    startTime.current = null

    const animate = (timestamp: number) => {
      if (!startTime.current) startTime.current = timestamp
      const progress = Math.min((timestamp - startTime.current) / duration, 1)

      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      setDisplayValue(Math.floor(easeOutQuart * value))

      if (progress < 1) {
        animationFrame.current = requestAnimationFrame(animate)
      } else {
        setDisplayValue(value)
      }
    }

    animationFrame.current = requestAnimationFrame(animate)

    return () => {
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current)
      }
    }
  }, [value, duration])

  return <span>{displayValue.toLocaleString()}</span>
}

// Pulsing growth badge
function GrowthBadge({ value, label }: { value: number; label: string }) {
  if (value <= 0) return null

  return (
    <motion.div
      className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-emerald-500/10"
      animate={{
        scale: [1, 1.05, 1],
        opacity: [0.8, 1, 0.8],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <TrendingUp className="w-2.5 h-2.5 text-emerald-500" />
      <span className="text-[9px] font-medium text-emerald-600">
        +{value} {label}
      </span>
    </motion.div>
  )
}

// Default stats to show while loading - ensures real data is always visible
const defaultStats: StatData = {
  members: { total: 1, thisWeek: 0 },
  projects: { total: 0, thisWeek: 0 },
  articles: { total: 0, thisWeek: 0 },
  courses: { total: 6 },
  discussions: { activeThisWeek: 0 },
}

export function AnimatedStatsBar() {
  const [stats, setStats] = useState<StatData>(defaultStats)
  const [hasLoaded, setHasLoaded] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchStats() {
      try {
        const res = await fetch('/api/community/public-stats', { signal: controller.signal })
        const data = await res.json()

        if (data.success && data.data) {
          setStats(data.data)
        }
      } catch {
        // Keep default stats on error
      } finally {
        setHasLoaded(true)
      }
    }

    fetchStats()

    // Refresh stats every 5 minutes
    const interval = setInterval(() => { if (!document.hidden) fetchStats() }, 5 * 60 * 1000)   // only while the tab is on screen
    return () => {
      controller.abort()
      clearInterval(interval)
    }
  }, [])

  const statItems = [
    {
      icon: Users,
      label: 'Members',
      value: stats.members.total,
      growth: stats.members.thisWeek,
      growthLabel: 'this week',
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      icon: Rocket,
      label: 'Projects',
      value: stats.projects.total,
      growth: stats.projects.thisWeek,
      growthLabel: 'new',
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10',
    },
    {
      icon: BookOpen,
      label: 'Articles',
      value: stats.articles.total,
      growth: stats.articles.thisWeek,
      growthLabel: 'new',
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-500/10',
    },
    {
      icon: MessageSquare,
      label: 'Active Discussions',
      value: stats.discussions.activeThisWeek,
      growth: 0,
      growthLabel: '',
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
    },
  ]

  return (
    <motion.div
      className="flex flex-col items-center py-2 px-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {/* Stats row */}
      <div className="flex items-center justify-center gap-3 sm:gap-6 overflow-x-auto w-full">
        {statItems.map((stat, index) => {
          const Icon = stat.icon

          return (
            <motion.div
              key={stat.label}
              className="flex flex-col items-center min-w-[70px]"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
            >
              {/* Icon with pulsing background */}
              <motion.div
                className={`w-10 h-10 rounded-xl ${stat.bgColor} flex items-center justify-center mb-1.5`}
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  delay: index * 0.5,
                  ease: 'easeInOut',
                }}
              >
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </motion.div>

              {/* Value with animated counter */}
              <div className="text-lg font-bold text-[var(--foreground)]">
                <AnimatedCounter value={stat.value} duration={2000 + index * 300} />
              </div>

              {/* Label */}
              <div className="text-[10px] text-[var(--muted-foreground)] whitespace-nowrap">
                {stat.label}
              </div>

              {/* Growth badge */}
              <div className="h-5 mt-0.5">
                <GrowthBadge value={stat.growth} label={stat.growthLabel} />
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Philosophical quote - "The small are mighty" */}
      <motion.div
        className="flex items-center justify-center gap-2 mt-2 pt-2 border-t border-[var(--border)]/20 w-full max-w-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        <Quote className="w-3 h-3 text-[var(--primary)]/60 flex-shrink-0" />
        <p className="text-[11px] text-[var(--muted-foreground)] italic text-center leading-relaxed">
          Every great change begins with one. Through conviction and purpose, we will make our mark, <span className="font-semibold text-[var(--primary)]">even if it&apos;s just me.</span>
        </p>
        <Quote className="w-3 h-3 text-[var(--primary)]/60 flex-shrink-0 rotate-180" />
      </motion.div>
    </motion.div>
  )
}
