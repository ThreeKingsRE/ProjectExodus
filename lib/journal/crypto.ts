import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'node:crypto'

/**
 * Journal text is encrypted at rest (AES-256-GCM), so it can't be read by browsing the database.
 * Key: JOURNAL_SECRET, or AUTH_SECRET when that isn't set. Set JOURNAL_SECRET before go-live and
 * keep it: changing it makes older entries unreadable (they show as "can't be opened").
 */
function key(): Buffer {
  const secret = process.env.JOURNAL_SECRET || process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET
  if (!secret) throw new Error('No JOURNAL_SECRET or AUTH_SECRET set')
  return createHash('sha256').update('projxodus-journal-v1:' + secret).digest()
}

export function sealJournal(text: string): string {
  const iv = randomBytes(12)
  const c = createCipheriv('aes-256-gcm', key(), iv)
  const data = Buffer.concat([c.update(text, 'utf8'), c.final()])
  return 'v1:' + Buffer.concat([iv, c.getAuthTag(), data]).toString('base64')
}

/** The text, or null if it can't be opened (a changed key or a damaged row) */
export function openJournal(sealed: string): string | null {
  try {
    if (!sealed.startsWith('v1:')) return null
    const raw = Buffer.from(sealed.slice(3), 'base64')
    const d = createDecipheriv('aes-256-gcm', key(), raw.subarray(0, 12))
    d.setAuthTag(raw.subarray(12, 28))
    return Buffer.concat([d.update(raw.subarray(28)), d.final()]).toString('utf8')
  } catch {
    return null
  }
}
