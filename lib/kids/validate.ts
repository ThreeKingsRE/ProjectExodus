// Checks on what grown-ups type for their kids (pure functions, tested in scripts/kids.test.mjs).

/** Nicknames: letters, spaces, apostrophes and hyphens, up to 20, so no one types an email or a number in. */
export function cleanNickname(v: unknown): string | null {
  if (typeof v !== 'string') return null
  const s = v.normalize('NFC').replace(/\s+/g, ' ').trim()
  if (s.length < 1 || s.length > 20) return null
  return /^[\p{L}][\p{L}\p{M} '\-]*$/u.test(s) ? s : null
}

export function cleanPin(v: unknown): string | null {
  return typeof v === 'string' && /^\d{4}$/.test(v) ? v : null
}

export function cleanNote(v: unknown): string | null {
  if (typeof v !== 'string') return null
  const s = v.replace(/\s+/g, ' ').trim().slice(0, 200)
  return s || null
}

export function cleanDay(v: unknown): Date | null {
  if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return null
  const d = new Date(`${v}T00:00:00Z`)
  return Number.isNaN(d.getTime()) ? null : d
}

/** A grown-up's private teaching note: up to 1000 characters, line breaks kept, nothing empty. */
export function cleanTeacherNote(v: unknown): string | null {
  if (typeof v !== 'string') return null
  const s = v.replace(/\r\n?/g, '\n').replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').replace(/\n{3,}/g, '\n\n').trim().slice(0, 1000)
  return s || null
}
