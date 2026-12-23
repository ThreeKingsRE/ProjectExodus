'use client'
import { SOCIAL_PLATFORMS, type SocialLinks, type SocialPlatformId } from '@/lib/projects/social-links'
import { SocialIcon, SOCIAL_COLORS } from '@/components/projects/SocialLinks'

const PLACEHOLDER: Record<SocialPlatformId, string> = {
  facebook: 'facebook.com/yourpage', instagram: 'instagram.com/yourname', x: 'x.com/yourname', youtube: 'youtube.com/@yourchannel',
  linkedin: 'linkedin.com/company/yourname', tiktok: 'tiktok.com/@yourname', website: 'yourwebsite.org',
}

/** Owner settings: paste one link per platform. Empty ones are simply not shown to visitors. */
export function SocialLinksEditor({ value, onChange }: { value: SocialLinks; onChange: (next: SocialLinks) => void }) {
  return (
    <fieldset className="min-w-0 space-y-2">
      <legend className="block font-bold">Social links (optional)</legend>
      <p className="text-xs text-theme-muted">Paste a link and visitors get an icon that opens it in a new tab. Leave a box empty to hide it.</p>
      {SOCIAL_PLATFORMS.map(p => (
        <div key={p.id} className="flex items-center gap-2 sm:gap-3">
          <span aria-hidden="true" className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white" style={{ background: SOCIAL_COLORS[p.id] }}><SocialIcon id={p.id} size={18} /></span>
          <label htmlFor={`social-${p.id}`} className="w-[4.5rem] shrink-0 text-sm sm:w-20 font-semibold">{p.label}</label>
          <input
            id={`social-${p.id}`}
            type="url"
            inputMode="url"
            maxLength={300}
            value={value[p.id] ?? ''}
            onChange={event => onChange({ ...value, [p.id]: event.target.value })}
            placeholder={PLACEHOLDER[p.id]}
            className="min-w-0 flex-1 rounded-lg border-2 border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm"
          />
        </div>
      ))}
    </fieldset>
  )
}
