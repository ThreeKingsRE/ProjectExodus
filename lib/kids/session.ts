/**
 * Kid sessions for Projxodus Kids. Completely separate from the grown-ups' NextAuth session:
 * - its own cookie, host-only (no Domain attribute, "__Host-" prefix in production), so it is
 *   never sent to projxodus.com and the grown-ups' cookie is never sent to kids.projxodus.com
 * - SameSite=Strict, HttpOnly, Secure
 * - signed with a key derived for this one purpose, so no other token in the app can pass as one
 * - carries no email, no full name: only the kid's id, family id, nickname, picture and level
 *
 * Reading the cookie checks the signature only (no database read). Anything that writes or reads
 * the kid's own data also checks sessionVersion in the database, so a grown-up can sign a kid out
 * everywhere at once.
 */
import { createHash, randomBytes } from 'crypto'

export const KID_SESSION_DAYS = 7
export const KID_COOKIE =
  process.env.NODE_ENV === 'production' ? '__Host-kx_session' : 'kx_session'

export interface KidClaims {
  kid: string // KidAccount id
  fam: string // KidsFamily id
  v: number // sessionVersion
  nick: string
  av: string
  lvl: 'ELEMENTARY' | 'MIDDLE_SCHOOL'
  exp: number // seconds since epoch
}

const encoder = new TextEncoder()

function secret(): string {
  const base = process.env.KIDS_SESSION_SECRET || process.env.AUTH_SECRET
  if (!base) throw new Error('KIDS_SESSION_SECRET or AUTH_SECRET must be set')
  return `projxodus-kids-session:v1:${base}`
}

function b64url(bytes: Uint8Array): string {
  return Buffer.from(bytes).toString('base64url')
}

async function hmac(data: string): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret()), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  return new Uint8Array(await crypto.subtle.sign('HMAC', key, encoder.encode(data)))
}

function safeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i]
  return diff === 0
}

export async function signKidSession(claims: Omit<KidClaims, 'exp'>): Promise<string> {
  const full: KidClaims = { ...claims, exp: Math.floor(Date.now() / 1000) + KID_SESSION_DAYS * 86400 }
  const payload = b64url(encoder.encode(JSON.stringify(full)))
  return `${payload}.${b64url(await hmac(payload))}`
}

export async function verifyKidSession(token: string | undefined | null): Promise<KidClaims | null> {
  if (!token || token.length > 2048) return null
  const [payload, sig] = token.split('.')
  if (!payload || !sig) return null
  try {
    const expected = await hmac(payload)
    if (!safeEqual(expected, new Uint8Array(Buffer.from(sig, 'base64url')))) return null
    const claims = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as KidClaims
    if (typeof claims.exp !== 'number' || claims.exp < Date.now() / 1000) return null
    if (typeof claims.kid !== 'string' || typeof claims.fam !== 'string' || typeof claims.v !== 'number') return null
    return claims
  } catch {
    return null
  }
}

export function kidCookieOptions(maxAgeSeconds = KID_SESSION_DAYS * 86400) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict' as const,
    path: '/',
    maxAge: maxAgeSeconds,
  }
}

/** A random token for links and codes, and the hash we keep instead of the token itself. */
export function newToken(bytes = 32): { token: string; hash: string } {
  const token = randomBytes(bytes).toString('base64url')
  return { token, hash: hashToken(token) }
}
export function hashToken(token: string): string {
  return createHash('sha256').update(token).digest('hex')
}

// Family codes: 8 letters/digits with no look-alikes (no 0/O, 1/I/L), easy for a kid to type.
const CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'
export function newFamilyCode(): string {
  const bytes = randomBytes(8)
  let out = ''
  for (const b of bytes) out += CODE_ALPHABET[b % CODE_ALPHABET.length]
  return out
}
export function normalizeFamilyCode(input: unknown): string | null {
  if (typeof input !== 'string') return null
  const v = input.toUpperCase().replace(/[^A-Z0-9]/g, '')
  return /^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{8}$/.test(v) ? v : null
}
