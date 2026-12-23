'use client'

import { fallbackToFull, thumbUrl } from '@/lib/career/photo-url'

/** A small copy of a work photo for tiles and rails; shows the full photo if the small one fails. */
export function Thumb({ src, className, style }: { src: string; className?: string; style?: React.CSSProperties }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={thumbUrl(src)} onError={fallbackToFull(src)} alt="" loading="lazy" decoding="async" className={className} style={style} />
}
