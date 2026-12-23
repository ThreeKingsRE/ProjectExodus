import { createHash, timingSafeEqual } from 'crypto'

/**
 * True when a scheduled job's request carries `Authorization: Bearer <CRON_SECRET>` (what Vercel Cron
 * sends). The header only, never the address: a secret in a URL ends up in logs. Compared in constant
 * time (hashes of equal length), and always false when CRON_SECRET isn't set.
 */
export function isCronAuthorized(authorization: string | null | undefined, secret: string | undefined = process.env.CRON_SECRET): boolean {
  if (!secret || typeof authorization !== 'string') return false
  const digest = (value: string) => createHash('sha256').update(value).digest()
  return timingSafeEqual(digest(authorization), digest(`Bearer ${secret}`))
}
