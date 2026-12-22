'use client'

// Puts a careers pop-up (post viewer, QR code, photo editor) on the page body, so
// it sits above the site header instead of underneath it. Keeps the careers look.

import { createPortal } from 'react-dom'

export function CgLayer({ children }: { children: React.ReactNode }) {
  if (typeof document === 'undefined') return null
  return createPortal(<div className="cg cg-portal z-[300]">{children}</div>, document.body)
}
