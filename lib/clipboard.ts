'use client'

/** Copy text to the clipboard. Returns false when the browser refuses (no permission, an
 *  insecure page, an old browser), so the caller can show the text to copy by hand. */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (!navigator.clipboard?.writeText) return false
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

/** When copying failed: a short message with the link already selected, to copy by hand. */
export function copyByHand(text: string, message = 'Copy this link:') {
  window.prompt(message, text)
}

/** True when the visitor closed the phone's share sheet (nothing went wrong). */
export function isShareCancel(error: unknown) {
  return error instanceof DOMException && error.name === 'AbortError'
}
