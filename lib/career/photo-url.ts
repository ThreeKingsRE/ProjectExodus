/**
 * Small versions of work photos for grid tiles and side rails, so a phone doesn't
 * download full-size photos to show 130-pixel squares.
 * - Photos on our image host get a resize in the address (400 px wide, best format).
 * - The sample photos have ready-made small copies in /t/.
 * Anything else is returned as it is. Pair with onError={fallbackToFull} so a tile
 * still shows the full photo if a small copy can't be served.
 */
const CLOUDINARY = /^(https:\/\/res\.cloudinary\.com\/[\w-]+\/image\/upload\/)(.+)$/
const SAMPLE = /^(\/images\/career-samples\/)([\w-]+\.webp)$/

export function thumbUrl(url: string): string {
  const c = CLOUDINARY.exec(url)
  if (c) return `${c[1]}c_limit,w_400,f_auto,q_auto/${c[2]}`
  const s = SAMPLE.exec(url)
  if (s) return `${s[1]}t/${s[2]}`
  return url
}

/** img onError: swap a small copy for the full photo once. */
export function fallbackToFull(full: string) {
  return (e: { currentTarget: HTMLImageElement }) => {
    const img = e.currentTarget
    if (img.dataset.full !== '1') { img.dataset.full = '1'; img.src = full }
  }
}
