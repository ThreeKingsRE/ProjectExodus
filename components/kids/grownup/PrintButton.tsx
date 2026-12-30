'use client'

/** Prints the page (teaching guides are made to work on paper too). */
export function PrintButton({ label = 'Print this guide' }: { label?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className="kids-big-btn kids-quiet text-base">
      <span aria-hidden="true">🖨️</span> {label}
    </button>
  )
}
