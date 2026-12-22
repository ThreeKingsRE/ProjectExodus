'use client'

import { useRouter } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/Button'

interface BackButtonProps {
  label?: string
  fallbackUrl?: string
  className?: string
}

export function BackButton({
  label = 'Back',
  fallbackUrl,
  className = ''
}: BackButtonProps) {
  const router = useRouter()

  const handleBack = () => {
    // Go back to the page the visitor came from; the fallback is only for a tab with no history
    if (window.history.length > 1) router.back()
    else router.push(fallbackUrl || '/')
  }

  return (
    <Button
      onClick={handleBack}
      variant="outline"
      className={`flex items-center gap-2 font-bold ${className}`}
    >
      <ArrowLeft className="w-4 h-4" />
      {label}
    </Button>
  )
}
