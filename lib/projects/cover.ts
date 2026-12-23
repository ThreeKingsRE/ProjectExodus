// Which picture stands for an initiative. Pure, shared by the server and the pages.

const RENDERS = '/images/riverknoll-renewal'
const RIVERKNOLL_COVER = `${RENDERS}/courtyard-patio-cover-detail-20261214.webp`

/**
 * The cover to show. Riverknoll's saved cover is an older picture kept as text inside the database
 * (about 680 KB), so the newer file stands in for it before anything is sent to a browser. A cover
 * the organizers upload later is used as it is.
 */
export function initiativeCoverImage(slug: string, savedCover: string | null | undefined) {
  const previousCourtyard = 'data:image/webp;base64,UklGRhjDBwBXRUJQVlA4IAzDBwBQdxKdASqIBq0DPl0ij'
  return slug === 'riverknoll-renewal' && savedCover?.startsWith(previousCourtyard) ? RIVERKNOLL_COVER : savedCover
}

/** The same picture in a size that suits a small square. */
export function coverThumb(cover: string | null | undefined): string | null {
  if (!cover) return null
  if (cover === RIVERKNOLL_COVER) return cover.replace(/\.webp$/, '-thumb.webp')
  return cover.replace(/^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(?!w_)/, '$1w_240,h_240,c_fill,q_auto,f_auto/')
}
