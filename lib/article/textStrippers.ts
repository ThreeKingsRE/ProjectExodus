/**
 * Turn text-based article files (HTML, RTF, LaTeX) into plain text.
 * Shared by the upload page (files read in the browser) and the
 * chunked upload finalize route.
 */

/** Strip HTML tags, keep text content */
export function stripHtmlToText(html: string): string {
  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '')
    .replace(/<\/(?:p|div|h[1-6]|li|tr|br|hr)[^>]*>/gi, '\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

/** Strip RTF control words, keep text content */
export function stripRtf(rtf: string): string {
  return rtf
    // Paragraph marks become line breaks before other control words go
    .replace(/\\par[d]?\b\s?/gi, '\n')
    .replace(/\\line\b\s?/gi, '\n')
    .replace(/\\tab\b\s?/gi, '\t')
    // Unicode characters: \u233? -> é
    .replace(/\\u(-?\d+)\??/g, (_m, n) => {
      const code = parseInt(n, 10)
      return String.fromCharCode(code < 0 ? code + 65536 : code)
    })
    // Hex escapes: \'e9 -> é (Windows-1252 is close enough to Latin-1 here)
    .replace(/\\'([0-9a-f]{2})/gi, (_m, h) => String.fromCharCode(parseInt(h, 16)))
    // Drop header groups (font table, colors, styles, info)
    .replace(/\{\\(?:fonttbl|colortbl|stylesheet|info|\*)[^{}]*(?:\{[^{}]*\}[^{}]*)*\}/g, '')
    .replace(/\\\{/g, '\u0000LB')
    .replace(/\\\}/g, '\u0000RB')
    .replace(/\\\\/g, '\u0000BS')
    .replace(/\\[a-z]+-?\d*\s?/gi, '')
    .replace(/[{}]/g, '')
    .replace(/\u0000LB/g, '{')
    .replace(/\u0000RB/g, '}')
    .replace(/\u0000BS/g, '\\')
    .replace(/[ \t]+/g, ' ')
    .replace(/ *\n */g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

/** Strip LaTeX commands, keep text content */
export function stripLatex(latex: string): string {
  return latex
    .replace(/(^|[^\\])%.*$/gm, '$1')
    .replace(/\\(?:documentclass|usepackage|newcommand|renewcommand|setlength|pagestyle|thispagestyle|bibliographystyle|bibliography)\b[^\n]*(?:\n|$)/g, '\n')
    .replace(/\\(?:begin|end)\{[^}]+\}/g, '')
    .replace(/\\(?:section|subsection|subsubsection|chapter|part)\*?\{([^}]+)\}/g, '\n\n$1\n\n')
    .replace(/\\(?:title|author|date)\{([^}]+)\}/g, '$1\n')
    .replace(/\\(?:textbf|textit|emph|underline|textsc|texttt)\{([^}]+)\}/g, '$1')
    .replace(/\\(?:newpage|clearpage|noindent|bigskip|medskip|smallskip|hfill|vfill|centering|raggedright|raggedleft|maketitle|tableofcontents)\b/g, '')
    .replace(/\\(?:label|ref|cite|pageref|eqref)\{[^}]+\}/g, '')
    .replace(/\\([%&$#_])/g, '$1')
    .replace(/\\[a-zA-Z]+\{([^}]*)\}/g, '$1')
    .replace(/\\[a-zA-Z]+/g, '')
    .replace(/\$\$?/g, '')
    .replace(/[{}]/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

export type TextFileKind = 'text' | 'html' | 'rtf' | 'latex'

export function textFileKind(lowerName: string): TextFileKind | null {
  if (lowerName.endsWith('.txt') || lowerName.endsWith('.md')) return 'text'
  if (lowerName.endsWith('.html') || lowerName.endsWith('.htm')) return 'html'
  if (lowerName.endsWith('.rtf')) return 'rtf'
  if (lowerName.endsWith('.tex') || lowerName.endsWith('.latex')) return 'latex'
  return null
}

/** Plain text (and the raw HTML for .html files) from a text-based file. */
export function extractFromTextFile(kind: TextFileKind, raw: string): { text: string; html?: string } {
  switch (kind) {
    case 'html':
      return { text: stripHtmlToText(raw), html: raw }
    case 'rtf':
      return { text: stripRtf(raw) }
    case 'latex':
      return { text: stripLatex(raw) }
    default:
      return { text: raw }
  }
}
