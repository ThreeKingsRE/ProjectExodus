import type { ReactNode } from 'react'
import { Facebook, Instagram, Youtube, Linkedin, Globe } from 'lucide-react'
import { Hint } from '@/components/ui/Hint'
import { SOCIAL_PLATFORMS, type SocialLinks as Links, type SocialPlatformId } from '@/lib/projects/social-links'

const XIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
)
const TikTokIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.6 6.7a4.8 4.8 0 0 1-3.8-4.2V2h-3.4v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .8.1V9.1a6.3 6.3 0 1 0 5.5 6.3V8.6a8.2 8.2 0 0 0 4.800 1.500V6.700z" /></svg>
)

const ICONS: Record<SocialPlatformId, (props: { size?: number }) => ReactNode> = {
  facebook: p => <Facebook size={p.size} aria-hidden="true" />,
  instagram: p => <Instagram size={p.size} aria-hidden="true" />,
  x: p => <XIcon size={p.size} />,
  youtube: p => <Youtube size={p.size} aria-hidden="true" />,
  linkedin: p => <Linkedin size={p.size} aria-hidden="true" />,
  tiktok: p => <TikTokIcon size={p.size} />,
  website: p => <Globe size={p.size} aria-hidden="true" />,
}

/** Brand colors for the icon tiles in the owner's settings. */
export const SOCIAL_COLORS: Record<SocialPlatformId, string> = {
  facebook: '#1877f2', instagram: '#c13584', x: '#111111', youtube: '#e00000', linkedin: '#0a66c2', tiktok: '#111111', website: '#555555',
}

export function SocialIcon({ id, size = 18 }: { id: SocialPlatformId; size?: number }) {
  return <>{ICONS[id]({ size })}</>
}

/** The owner's social links as a quiet row of icon buttons. Renders nothing when there are none. */
export function SocialLinkRow({ links, className = '' }: { links: Links | undefined; className?: string }) {
  const shown = SOCIAL_PLATFORMS.filter(p => links?.[p.id])
  if (shown.length === 0) return null
  return (
    <ul aria-label="Find us elsewhere" className={`flex flex-wrap items-center gap-2 ${className}`}>
      {shown.map(p => (
        <li key={p.id}>
          <Hint label={p.id === 'website' ? 'Visit our website' : `Open our ${p.label} page`}>
            <a
              href={links![p.id]}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${p.label} (opens in a new tab)`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--init-line)] bg-[var(--init-bg)] text-[var(--init-ink)] transition hover:border-[var(--init-acc)] hover:text-[var(--init-accink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <SocialIcon id={p.id} />
            </a>
          </Hint>
        </li>
      ))}
    </ul>
  )
}
