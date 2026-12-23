'use client'

import { useRouter } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { hasPreviousPage } from '@/lib/navigation/inAppHistory'

interface BackButtonProps {
  label?: string
  /** Where to go when there is no earlier page on this site in this tab (a link opened fresh). */
  fallbackUrl?: string
  className?: string
}

/**
 * Goes back to the previous page (Stef, Dec 22: "any back buttons need to go back to the previous page").
 * The fallback is used only when the visitor has no earlier page on this site to return to.
 */
export function BackButton({
  label = 'Back',
  fallbackUrl,
  className = ''
}: BackButtonProps) {
  const router = useRouter()

  const handleBack = () => {
    if (hasPreviousPage()) {
      router.back()
    } else {
      router.push(fallbackUrl || '/')
    }
  }

  return (
    <Button
      onClick={handleBack}
      variant="outline"
      aria-label={label ? undefined : 'Back'}
      className={`flex items-center gap-2 font-bold ${className}`}
    >
      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
      {label}
    </Button>
  )
}
