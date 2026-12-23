import type { ReactNode } from 'react'

/**
 * A short hover hint for any button, icon or link. Shows on mouse hover and on
 * keyboard focus (and on a tap, since a tap focuses the control). The child keeps
 * its own accessible name; the hint is extra help, so screen readers skip it.
 */
export function Hint({ label, children, side = 'top', align = 'center', className = '' }: { label: string; children: ReactNode; side?: 'top' | 'bottom'; align?: 'center' | 'start' | 'end'; className?: string }) {
  const position = (side === 'top' ? 'bottom-full mb-2' : 'top-full mt-2') + (align === 'start' ? ' left-0 text-left' : align === 'end' ? ' right-0 text-right' : ' left-1/2 -translate-x-1/2 text-center')
  return (
    <span className={`group/hint relative inline-flex ${className}`}>
      {children}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute z-50 w-max max-w-[13rem] whitespace-normal rounded-lg bg-[#221e19] px-2.5 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover/hint:opacity-100 group-focus-within/hint:opacity-100 ${position}`}
      >
        {label}
      </span>
    </span>
  )
}
