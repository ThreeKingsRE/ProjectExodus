import type { BookArt } from '@/lib/kids/library/types'

/**
 * A book picture: a creator's artwork (WebP from public/), or a built-in scene for sample books.
 * Pictures are decorative to screen readers here; the page's alt text is read with its words.
 */
export function BookArtView({ art, className = '', eager = false }: { art?: BookArt; className?: string; eager?: boolean }) {
  if (!art) return <div className={`kids-scene kids-scene-day ${className}`} aria-hidden="true" />
  if (art.kind === 'image') {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- plain, cacheable files; no image optimizer calls
      <img src={art.src} width={art.width} height={art.height} alt="" aria-hidden="true" loading={eager ? 'eager' : 'lazy'} decoding="async"
        className={`h-full w-full object-contain ${className}`} />
    )
  }
  const friends = art.friends ?? []
  return (
    <div className={`kids-scene kids-scene-${art.sky} ${className}`} aria-hidden="true">
      <span className="kids-scene-hero kids-float-slow">{art.hero}</span>
      {friends.map((f, i) => (
        <span key={i} className={`kids-scene-friend kids-scene-friend-${i % 4} kids-float`} style={{ animationDelay: `${i * 0.7}s` }}>{f}</span>
      ))}
    </div>
  )
}
