/**
 * Lesson HTML comes from our own books (no visitor writes it), but the kids' pages still hold it
 * to a short list: no scripts, frames, forms, outside links or event handlers. Picture
 * placeholders become "Draw it!" boxes, so an unfinished picture turns into an activity.
 */
export function kidsSafeHtml(html: string): string {
  let out = html
    .replace(/<\s*(script|style|iframe|object|embed|form|input|button|textarea|select)\b[\s\S]*?<\s*\/\s*\1\s*>/gi, '')
    .replace(/<\s*(script|style|iframe|object|embed|form|input|button|textarea|select|link|meta)\b[^>]*\/?>/gi, '')
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/\s(href|src|srcset|action|formaction|xlink:href)\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    // Keep link text, drop the link
    .replace(/<\s*a\b[^>]*>/gi, '<span class="kids-link-text">')
    .replace(/<\s*\/\s*a\s*>/gi, '</span>')
  out = out.replace(
    /<div class="image-placeholder" data-caption="([^"]*)">[\s\S]*?<\/div>/g,
    (_m, caption: string) =>
      `<div class="kids-draw-it"><p class="kids-draw-it-label">Draw it!</p><p>${caption}</p></div>`,
  )
  return out
}
