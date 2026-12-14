/**
 * Content Parser for Article Uploads
 *
 * Parses pasted content (research papers, essays, articles) to extract:
 * - Title
 * - Body content
 * - Works Cited / References / Bibliography
 * - Citation format detection (MLA, APA, Chicago)
 */

export interface ParsedReference {
  id: string
  raw: string
  title: string
  authors?: string
  year?: string
  url?: string
  publisher?: string
  format: 'MLA' | 'APA' | 'Chicago' | 'Unknown'
}

export interface ParsedContent {
  title: string
  body: string
  excerpt: string
  references: ParsedReference[]
  suggestedCategory?: string
  wordCount: number
  estimatedReadTime: number
}

// Common section headers for works cited
const WORKS_CITED_HEADERS = [
  'works cited',
  'references',
  'bibliography',
  'sources',
  'works consulted',
  'literature cited',
  'citations',
  'reference list',
]

// Category keywords for auto-suggestion
const CATEGORY_KEYWORDS: Record<string, string[]> = {
  sustainability: ['sustainable', 'sustainability', 'eco-friendly', 'green', 'environmental', 'climate'],
  water: ['water', 'hydration', 'ocean', 'river', 'aquatic', 'watershed', 'irrigation'],
  energy: ['energy', 'solar', 'wind', 'renewable', 'electricity', 'power', 'grid'],
  waste: ['waste', 'recycling', 'compost', 'landfill', 'pollution', 'plastic', 'zero-waste'],
  nature: ['nature', 'biodiversity', 'wildlife', 'forest', 'ecosystem', 'conservation', 'species'],
  building: ['building', 'architecture', 'construction', 'housing', 'urban', 'infrastructure', 'LEED'],
  food: ['food', 'agriculture', 'farming', 'organic', 'nutrition', 'diet', 'crop'],
  community: ['community', 'social', 'local', 'neighborhood', 'civic', 'collective', 'grassroots'],
}

/**
 * Detect citation format based on patterns
 */
function detectCitationFormat(citation: string): 'MLA' | 'APA' | 'Chicago' | 'Unknown' {
  const trimmed = citation.trim()

  // APA: Author, A. A. (Year). Title...
  if (/^[A-Z][a-z]+,\s*[A-Z]\.\s*[A-Z]?\.*\s*\(\d{4}\)/.test(trimmed)) {
    return 'APA'
  }

  // MLA: Author. "Title." Container, ...
  if (/^[A-Z][a-z]+,\s*[A-Z][a-z]+\.?\s*"/.test(trimmed) ||
      /^[A-Z][a-z]+,\s*[A-Z][a-z]+\.?\s*[A-Z]/.test(trimmed)) {
    return 'MLA'
  }

  // Chicago: Author. Title. Place: Publisher, Year.
  if (/^[A-Z][a-z]+,\s*[A-Z][a-z]+\.\s*[A-Z]/.test(trimmed) &&
      /:\s*[A-Z][a-z]+.*,\s*\d{4}\.?$/.test(trimmed)) {
    return 'Chicago'
  }

  return 'Unknown'
}

/**
 * Parse a single citation into structured data
 */
function parseCitation(raw: string, index: number): ParsedReference {
  const trimmed = raw.trim()
  const format = detectCitationFormat(trimmed)

  let authors = ''
  let year = ''
  let title = ''
  let url = ''
  let publisher = ''

  // Extract URL if present - handle various formats
  // Use a comprehensive regex that captures URLs in many contexts
  const urlPatterns = [
    // Standard URLs - more permissive to catch full URLs
    /https?:\/\/[^\s<>"{}|\\^`\[\]()]+(?:\([^\s<>"{}|\\^`\[\]]*\))?[^\s<>"{}|\\^`\[\]()]*/gi,
    // URLs in parentheses or angle brackets
    /[<(](https?:\/\/[^\s<>()]+)[>)]/gi,
    // www. URLs
    /www\.[a-zA-Z0-9][a-zA-Z0-9-]*\.[a-zA-Z]{2,}[^\s<>"{}|\\^`\[\]]*/gi,
    // DOI URLs
    /doi\.org\/[^\s<>"{}|\\^`\[\]]+/gi,
    // doi: format
    /doi:\s*10\.[^\s<>"{}|\\^`\[\]]+/gi,
  ]

  for (const pattern of urlPatterns) {
    // Reset lastIndex for global patterns
    pattern.lastIndex = 0
    const match = trimmed.match(pattern)
    if (match) {
      url = match[0]
        // Remove surrounding brackets/parens if captured
        .replace(/^[<(]|[>)]$/g, '')
        // Remove trailing punctuation that's not part of URL
        .replace(/[.,;:)\]>'"]+$/, '')
        // Convert doi: to URL
        .replace(/^doi:\s*/i, 'https://doi.org/')
      if (!url.startsWith('http')) {
        url = 'https://' + url
      }
      break
    }
  }

  // Check for "Retrieved from", "Available at", or "Accessed" patterns
  if (!url) {
    const retrievedPatterns = [
      /(?:Retrieved|Accessed|Available)\s+(?:from|at)[:\s]+(\S+)/i,
      /(?:Retrieved|Accessed)\s+\w+\s+\d+,?\s+\d{4},?\s+from\s+(\S+)/i, // "Retrieved January 15, 2024, from URL"
      /URL:\s*(\S+)/i,
      /Link:\s*(\S+)/i,
    ]

    for (const pattern of retrievedPatterns) {
      const match = trimmed.match(pattern)
      if (match) {
        url = match[1].replace(/[.,;:)\]>'"]+$/, '')
        if (!url.startsWith('http') && !url.startsWith('www.')) {
          // Skip if it doesn't look like a URL
          if (url.includes('.') && url.length > 5) {
            url = 'https://' + url
          } else {
            url = ''
          }
        } else if (url.startsWith('www.')) {
          url = 'https://' + url
        }
        if (url) break
      }
    }
  }

  // Check if citation ends with a URL (common in website citations)
  if (!url) {
    // Look for URL at end of citation after common separators
    const endUrlMatch = trimmed.match(/(?:,|\.|;)\s*(https?:\/\/[^\s<>"]+)\s*\.?$/i)
    if (endUrlMatch) {
      url = endUrlMatch[1].replace(/[.,;:)\]>'"]+$/, '')
    }
  }

  // Extract year - multiple patterns
  const yearPatterns = [
    /\((\d{4})\)/,                    // (2020)
    /\((\d{4}),/,                     // (2020,
    /,\s*(\d{4})\./,                  // , 2020.
    /\b(19|20)\d{2}\b/,               // standalone year
  ]

  for (const pattern of yearPatterns) {
    const match = trimmed.match(pattern)
    if (match) {
      year = match[1] || match[0]
      break
    }
  }

  // Extract authors (usually first part before period, parenthesis, or year)
  const authorPatterns = [
    /^([^.(]+?)\s*\(\d{4}\)/,         // Authors (Year)
    /^([^.]+?)\.\s*["(]/,             // Authors. "Title or (Year
    /^([^.]+?)\.\s*[A-Z]/,            // Authors. Title
  ]

  for (const pattern of authorPatterns) {
    const match = trimmed.match(pattern)
    if (match) {
      authors = match[1].trim().replace(/,$/, '').replace(/\s+/g, ' ')
      break
    }
  }

  // Fallback: first part before period
  if (!authors) {
    const fallbackMatch = trimmed.match(/^([^.]+)/)
    if (fallbackMatch) {
      authors = fallbackMatch[1].trim().replace(/,$/, '')
    }
  }

  // Extract title - try multiple patterns
  const titlePatterns = [
    /"([^"]+)"/,                       // "Quoted title"
    /''([^']+)''/,                     // ''Single quoted''
    /<i>([^<]+)<\/i>/i,               // <i>Italic title</i>
    /<em>([^<]+)<\/em>/i,             // <em>Italic title</em>
    /\*([^*]+)\*/,                     // *Markdown italic*
    /\(\d{4}\)\.\s*([^.]+\.)/,        // (Year). Title.
  ]

  for (const pattern of titlePatterns) {
    const match = trimmed.match(pattern)
    if (match) {
      title = match[1].trim()
      break
    }
  }

  // Fallback: try to extract title after first period (skip author)
  if (!title) {
    const parts = trimmed.split(/\.\s+/)
    if (parts.length > 1) {
      for (let i = 1; i < parts.length; i++) {
        const part = parts[i].trim()
        // Skip if it's just initials, year, or very short
        if (part.length > 15 &&
            !part.match(/^\d{4}$/) &&
            !part.match(/^[A-Z]\.$/) &&
            !part.match(/^[A-Z]\.\s*[A-Z]\.$/)) {
          title = part.replace(/\.$/, '')
          break
        }
      }
    }
  }

  // If still no title, use a cleaned portion of raw text
  if (!title) {
    // Remove URL and author portion, use what's left
    const remaining = trimmed
      .replace(/https?:\/\/[^\s]+/g, '')
      .replace(/^[^.]+\.\s*/, '')
      .trim()
    title = remaining.slice(0, 100) + (remaining.length > 100 ? '...' : '')
  }

  // Extract publisher
  const publisherPatterns = [
    /:\s*([^,]+),\s*\d{4}/,                                    // Place: Publisher, Year
    /([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?\s*(?:Press|Publishing|Publications|Books|University|Inc\.|Ltd\.))/,
    /In\s+([^(]+)\s*\(/,                                        // In Journal Name (
  ]

  for (const pattern of publisherPatterns) {
    const match = trimmed.match(pattern)
    if (match) {
      publisher = match[1].trim()
      break
    }
  }

  return {
    id: `ref-${index}-${Date.now()}`,
    raw: trimmed,
    title: title || 'Unknown Title',
    authors: authors || 'Unknown Author',
    year,
    url,
    publisher,
    format,
  }
}

/**
 * Find and extract the works cited section from content
 */
function extractWorksCited(content: string): { body: string; references: ParsedReference[] } {
  const lines = content.split('\n')
  let worksCitedIndex = -1

  // Find works cited section header - MUST be a standalone header line (short, mostly just the header text)
  for (let i = 0; i < lines.length; i++) {
    const lineLower = lines[i].toLowerCase().trim()
    const lineClean = lineLower.replace(/[:#\-_*]+/g, '').trim()

    // Only match if it's a SHORT line that's basically just the header
    // This prevents matching "According to various sources, the data shows..."
    if (lineClean.length > 30) continue

    for (const header of WORKS_CITED_HEADERS) {
      // Must be exact match or very close (header with minimal extra chars)
      if (lineClean === header ||
          (lineClean.startsWith(header) && lineClean.length <= header.length + 5)) {
        worksCitedIndex = i
        break
      }
    }
    if (worksCitedIndex !== -1) break
  }

  // No works cited section found
  if (worksCitedIndex === -1) {
    return { body: content, references: [] }
  }

  // Split content into body and references
  const bodyLines = lines.slice(0, worksCitedIndex)
  const refLines = lines.slice(worksCitedIndex + 1)

  // Parse references - SIMPLE APPROACH: each non-empty line/block is a reference
  const references: ParsedReference[] = []
  let currentRef = ''

  // First, check if refs have URLs - if so, we'll use URL-based splitting
  const linesWithUrls = refLines.filter(l => /https?:\/\/|www\./i.test(l))

  if (linesWithUrls.length >= 2) {
    // Multiple lines have URLs - each URL-containing line (with surrounding context) is a reference
    let inRef = false

    for (let i = 0; i < refLines.length; i++) {
      const line = refLines[i]
      const trimmed = line.trim()
      const hasUrl = /https?:\/\/|www\./i.test(trimmed)

      if (!trimmed) {
        // Empty line - save current ref
        if (currentRef) {
          references.push(parseCitation(currentRef, references.length))
          currentRef = ''
        }
        inRef = false
        continue
      }

      // If this line has a URL, or previous line started a ref
      if (hasUrl || inRef) {
        if (currentRef && hasUrl && !inRef) {
          // Starting new ref with URL, save previous
          references.push(parseCitation(currentRef, references.length))
          currentRef = trimmed
        } else {
          currentRef += (currentRef ? ' ' : '') + trimmed
        }
        inRef = true

        // If this line has URL, it might be end of this ref
        if (hasUrl) {
          references.push(parseCitation(currentRef, references.length))
          currentRef = ''
          inRef = false
        }
      } else {
        // No URL, start accumulating
        currentRef += (currentRef ? ' ' : '') + trimmed
      }
    }
  } else {
    // Simple: split by blank lines or detect new refs by author patterns
    for (let i = 0; i < refLines.length; i++) {
      const line = refLines[i]
      const trimmed = line.trim()

      if (!trimmed) {
        if (currentRef) {
          references.push(parseCitation(currentRef, references.length))
          currentRef = ''
        }
        continue
      }

      // Check if this looks like a new reference start
      const isNewRef = !currentRef ||
        /^[A-Z][a-z]+,/.test(trimmed) ||  // Author, ...
        /^\d+[\.\)]/.test(trimmed) ||      // 1. or 1)
        /^\[/.test(trimmed) ||             // [1] or ["Title"]
        /^"/.test(trimmed)                 // "Title...

      if (isNewRef && currentRef) {
        references.push(parseCitation(currentRef, references.length))
        currentRef = trimmed
      } else {
        currentRef += (currentRef ? ' ' : '') + trimmed
      }
    }
  }

  // Don't forget the last reference
  if (currentRef) {
    references.push(parseCitation(currentRef, references.length))
  }

  return {
    body: bodyLines.join('\n').trim(),
    references,
  }
}

/**
 * Extract title from content - SIMPLE VERSION
 * Title = first non-empty line, Body = everything after
 */
function extractTitle(content: string): { title: string; bodyWithoutTitle: string } {
  const lines = content.split('\n')

  // Find first non-empty line - that's the title
  let titleIndex = -1
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim()
    if (line && !PICTURE_MARKER.test(line)) {
      titleIndex = i
      break
    }
  }

  if (titleIndex === -1) {
    return { title: 'Untitled', bodyWithoutTitle: content }
  }

  let title = lines[titleIndex].trim()

  // Remove common title markers
  title = title
    .replace(/^#\s*/, '')
    .replace(/^Title:\s*/i, '')
    .replace(/^<h1>|<\/h1>$/gi, '')
    .trim()

  // If title is too long, truncate
  if (title.length > 200) {
    title = title.slice(0, 100) + '...'
  }

  // Body = everything but the title line (a picture above the title stays)
  const bodyWithoutTitle = [...lines.slice(0, titleIndex), ...lines.slice(titleIndex + 1)].join('\n').trim()

  return { title, bodyWithoutTitle }
}

/**
 * Generate excerpt from body content
 */
function generateExcerpt(body: string, maxLength: number = 200): string {
  // Strip HTML tags
  const plainText = body.replace(/<[^>]*>/g, '').trim()

  // Get first paragraph or first N characters
  const firstParagraph = plainText.split('\n\n')[0]

  if (firstParagraph.length <= maxLength) {
    return firstParagraph
  }

  // Truncate at word boundary
  const truncated = firstParagraph.slice(0, maxLength)
  const lastSpace = truncated.lastIndexOf(' ')

  return truncated.slice(0, lastSpace) + '...'
}

/**
 * Suggest category based on content keywords
 */
function suggestCategory(content: string): string | undefined {
  const lowerContent = content.toLowerCase()
  let bestMatch = ''
  let bestScore = 0

  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    let score = 0
    for (const keyword of keywords) {
      const regex = new RegExp(`\\b${keyword}\\b`, 'gi')
      const matches = lowerContent.match(regex)
      if (matches) {
        score += matches.length
      }
    }

    if (score > bestScore) {
      bestScore = score
      bestMatch = category
    }
  }

  return bestScore >= 3 ? bestMatch : undefined
}

/**
 * Normalize PDF-extracted text to restore paragraph structure.
 * PDF text extraction often collapses paragraph breaks to single newlines
 * and introduces artifacts like page numbers, headers/footers, and
 * inconsistent spacing.
 */
function normalizePdfText(text: string): string {
  let result = text

  // Remove common PDF artifacts: standalone page numbers
  result = result.replace(/^\s*\d{1,4}\s*$/gm, '')

  // Remove page boundary markers (e.g. "-- 1 of 10 --")
  result = result.replace(/^-{2,}\s*\d+\s*(?:of|\/)\s*\d+\s*-{2,}$/gm, '')

  // Detect if text uses single newlines between paragraphs (no double newlines at all)
  const hasDoubleNewlines = /\n\s*\n/.test(result)

  if (!hasDoubleNewlines) {
    // Heuristic: if a line ends with sentence-ending punctuation and the
    // next line starts with a capital letter or indent, treat it as a paragraph break.
    // Also treat short lines followed by longer lines as breaks (headings, etc).
    const lines = result.split('\n')
    const normalized: string[] = []

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i]
      const trimmed = line.trim()
      const nextLine = i + 1 < lines.length ? lines[i + 1]?.trim() : ''

      normalized.push(trimmed)

      if (!trimmed) continue

      // Insert paragraph break if:
      // 1. Line ends with sentence punctuation and next starts with uppercase
      const endsWithPunctuation = /[.!?:]\s*$/.test(trimmed)
      const nextStartsWithCap = /^[A-Z"'\u201C\u201D]/.test(nextLine)

      // 2. Short line (likely heading) followed by longer content
      const isShortLine = trimmed.length < 60 && !endsWithPunctuation
      const nextIsLonger = nextLine.length > 80

      // 3. Line is a likely section header (all caps, short, no punctuation)
      const isAllCaps = trimmed === trimmed.toUpperCase() && /[A-Z]/.test(trimmed) && trimmed.length < 80

      if (
        nextLine &&
        ((endsWithPunctuation && nextStartsWithCap) ||
         (isShortLine && nextIsLonger) ||
         isAllCaps)
      ) {
        normalized.push('') // Insert blank line = paragraph break
      }
    }

    result = normalized.join('\n')
  }

  // Clean up excessive blank lines (3+ → 2)
  result = result.replace(/\n{3,}/g, '\n\n')

  return result.trim()
}

/**
 * A picture kept from an uploaded PDF: the server puts the line
 *   [[Picture: https://res.cloudinary.com/...]]
 * where the picture sat between paragraphs (lib/article/pdfFigures.ts).
 * It becomes a centered <figure>; a caption line right after it
 * ("Figure 2: ...") becomes the figure's caption.
 */
export const PICTURE_MARKER = /^\[\[(?:Picture|Figure):\s*(https:\/\/res\.cloudinary\.com\/[A-Za-z0-9_\-./%~]+)\s*\]\]$/i
const PICTURE_MARKER_LINE = /^\[\[(?:Picture|Figure):\s*https:\/\/res\.cloudinary\.com\/[^\]\s]*\s*\]\]$/gim
const CAPTION_LINE = /^(?:Figure|Fig\.|Image|Photo|Photograph|Picture|Chart|Graph|Map|Diagram|Exhibit|Plate|Illustration|Source)\b/i

/** Text with picture markers removed, for word counts and excerpts. */
export function stripPictureMarkers(text: string): string {
  return text.replace(PICTURE_MARKER_LINE, '').replace(/\n{3,}/g, '\n\n')
}

/**
 * Convert plain text to basic HTML
 */
const KNOWN_HTML_TAG = /<\/?(?:p|div|span|br|hr|h[1-6]|ul|ol|li|table|thead|tbody|tr|td|th|sup|sub|a|strong|em|b|i|u|blockquote|img|figure|figcaption|pre|code)\b[^<>]*>/i

function textToHtml(text: string): string {
  // Already has HTML? Return as-is. Only real tags count: the old test
  // (any "<" followed later by any ">") fired on prose like "rents rose
  // <5% while costs rose >20%", returned the whole essay unformatted, and
  // the text between the two signs then vanished when tags were stripped.
  if (KNOWN_HTML_TAG.test(text)) {
    return text
  }

  // Plain text: a "<" here is always prose, so escape it before it is
  // wrapped in HTML, or browsers and sanitizers read it as a tag opening.
  text = text.replace(/&(?![a-zA-Z]+;|#\d+;|#x[0-9a-fA-F]+;)/g, '&amp;').replace(/</g, '&lt;')

  // Convert line breaks to paragraphs
  const paragraphs = text.split(/\n\s*\n/)
  const captionTaken = new Set<number>()

  return paragraphs
    .map((p, index) => {
      if (captionTaken.has(index)) return ''
      const trimmed = p.trim()
      if (!trimmed) return ''

      // A picture from the original document, centered between paragraphs
      const picture = trimmed.match(PICTURE_MARKER)
      if (picture) {
        const next = (paragraphs[index + 1] || '').trim()
        let caption = ''
        if (next && CAPTION_LINE.test(next) && !next.includes('\n') && next.length <= 300 && !PICTURE_MARKER.test(next)) {
          caption = `<figcaption>${next}</figcaption>`
          captionTaken.add(index + 1)
        }
        const alt = caption ? next.replace(/"/g, '&quot;').slice(0, 200) : 'Picture from the original document'
        return `<figure><img src="${picture[1]}" alt="${alt}">${caption}</figure>`
      }

      // Only treat as heading if it looks like an actual heading:
      // - Single line (no line breaks within the block)
      // - Short (under 80 chars)
      // - No ending punctuation (., ?, !, :, ;)
      // - Not a number-only line
      // - Starts with a capital letter or markdown heading marker
      const isSingleLine = !trimmed.includes('\n')
      const isShort = trimmed.length < 80
      const hasNoPunctuation = !/[.?!;:,]$/.test(trimmed)
      const startsWithCapOrMarker = /^(?:#{1,3}\s+)?[A-Z]/.test(trimmed)
      const isNotNumberOnly = !/^\d+\.?\s*$/.test(trimmed)
      const hasMultipleWords = trimmed.split(/\s+/).length >= 2
      // Known single-word section labels that should still be promoted
      // to an <h2> even though they're only one word — without this
      // "Footnotes" / "Notes" never become headings, and the footnotes
      // extractor never finds the section in the published body.
      const isKnownSectionLabel = /^(?:Footnotes?|Endnotes?|Notes?|References|Bibliography|Sources|Citations?|Acknowledg(?:e?)ments?|Appendix|Glossary|Introduction|Conclusion|Abstract|Summary)$/i.test(trimmed)

      // Handle markdown-style headings explicitly
      const markdownHeading = trimmed.match(/^(#{1,3})\s+(.+)$/)
      if (markdownHeading) {
        const level = markdownHeading[1].length
        return `<h${level + 1}>${markdownHeading[2]}</h${level + 1}>`
      }

      if (isSingleLine && isShort && hasNoPunctuation && startsWithCapOrMarker && isNotNumberOnly && (hasMultipleWords || isKnownSectionLabel)) {
        return `<h2>${trimmed}</h2>`
      }

      // Regular paragraph. PDFs (and most plain-text sources) use a
      // single \n for visual line wraps, NOT for author-intended
      // breaks. Treating them as <br> made every wrap-line look like
      // its own paragraph. We now join wrapped lines with a space
      // (and stitch end-of-line hyphenation), while still respecting
      // Markdown's two-trailing-spaces hard-break convention so
      // hand-authored line breaks survive.
      const withBreaks = trimmed
        .replace(/([A-Za-z])-\n([A-Za-z])/g, '$1$2')   // de-hyphenate
        .replace(/  +\n/g, '<br>')                       // Markdown hard break
        .replace(/\n/g, ' ')                             // wrap -> space
        .replace(/[ \t]+/g, ' ')                         // collapse runs
      return `<p>${withBreaks}</p>`
    })
    .filter(Boolean)
    .join('\n')
}

/**
 * Main parsing function - takes raw pasted content and extracts all parts
 */
export function parseContent(rawContent: string): ParsedContent {
  // Normalize line endings
  let normalized = rawContent.replace(/\r\n/g, '\n').replace(/\r/g, '\n')

  // Detect rich HTML sources (mammoth's DOCX output, hand-pasted HTML).
  // We need a different pipeline for these — running normalizePdfText
  // on HTML would mangle the tags, and we want to preserve the
  // structural markup that the source carefully encoded (headers,
  // footnotes, lists, links, sup/sub, bold/italic).
  const looksLikeHtml = /<(p|h[1-6]|ul|ol|li|table|tr|td|sup|sub|a|strong|em|b|i|blockquote)\b[^>]*>/i.test(normalized)

  if (looksLikeHtml) {
    return parseHtmlContent(normalized)
  }

  // Normalize PDF-extracted text (restores paragraph breaks, removes artifacts)
  normalized = normalizePdfText(normalized)

  // Extract works cited section
  const { body: bodyWithRefs, references } = extractWorksCited(normalized)

  // Extract title
  const { title, bodyWithoutTitle } = extractTitle(bodyWithRefs)

  // Convert to HTML if needed
  const htmlBody = textToHtml(bodyWithoutTitle)

  // Generate excerpt
  const bodyText = stripPictureMarkers(bodyWithoutTitle).trim()
  const excerpt = generateExcerpt(bodyText)

  // Calculate word count
  const plainText = KNOWN_HTML_TAG.test(bodyText)
    ? bodyText.replace(/<[^>]*>/g, ' ')
    : bodyText
  const wordCount = plainText.split(/\s+/).filter(Boolean).length

  // Estimate read time (average 200 words per minute)
  const estimatedReadTime = Math.max(1, Math.ceil(wordCount / 200))

  // Suggest category
  const suggestedCategory = suggestCategory(normalized)

  return {
    title,
    body: htmlBody,
    excerpt,
    references,
    suggestedCategory,
    wordCount,
    estimatedReadTime,
  }
}

/**
 * Parse already-structured HTML (e.g. mammoth's DOCX output). Preserves
 * the original markup wholesale — headers, lists, footnotes (mammoth
 * emits <sup><a href="#..."> markers + an <ol class="footnotes"> block),
 * tables, bold / italic, links — and just pulls out title + excerpt
 * for the form fields.
 */
function parseHtmlContent(html: string): ParsedContent {
  // Title: prefer the first <h1>, then <h2>, then the first paragraph.
  const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)
  const h2Match = html.match(/<h2[^>]*>([\s\S]*?)<\/h2>/i)
  const firstPara = html.match(/<p[^>]*>([\s\S]*?)<\/p>/i)
  const titleHtml = h1Match?.[1] || h2Match?.[1] || firstPara?.[1] || 'Untitled'
  const title = stripTags(titleHtml).trim().slice(0, 200) || 'Untitled'

  // Body: keep the HTML, but drop the title element so it doesn't
  // appear twice (once as the form title, once inside the body).
  let body = html
  if (h1Match) {
    body = body.replace(h1Match[0], '')
  } else if (h2Match) {
    body = body.replace(h2Match[0], '')
  }
  body = body.trim()

  // For excerpt + word count we want one giant string with no markup.
  const plainBody = stripTags(body).replace(/\s+/g, ' ').trim()
  const excerpt = plainBody.slice(0, 200) + (plainBody.length > 200 ? '...' : '')

  // For reference detection we need the OPPOSITE: line-structured plain
  // text where block elements become newlines and <a href> URLs survive
  // (extractWorksCited splits on \n to find the header line, and
  // parseCitation needs the URL string to fill the reference's url
  // field). Collapsing whitespace like plainBody above would erase the
  // line breaks that extractWorksCited depends on.
  const refText = htmlToBlockedText(body)
  const { references } = extractWorksCited(refText)

  const wordCount = plainBody.split(/\s+/).filter(Boolean).length
  const estimatedReadTime = Math.max(1, Math.ceil(wordCount / 200))
  const suggestedCategory = suggestCategory(plainBody)

  return {
    title,
    body,
    excerpt,
    references,
    suggestedCategory,
    wordCount,
    estimatedReadTime,
  }
}

function stripTags(html: string): string {
  return html
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
}

/**
 * HTML -> plain text that preserves line structure (block elements
 * become newlines) and keeps <a> link URLs inline so downstream
 * reference detection can pick them up. Specifically built for the
 * reference / works-cited detection path; not a general-purpose
 * formatter.
 */
function htmlToBlockedText(html: string): string {
  return html
    // Preserve link URLs: <a href="X">label</a> -> "label (X)"
    .replace(/<a\b[^>]*?\bhref=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi, '$2 ($1)')
    // Treat block-level tags (open or close) as newlines so each
    // paragraph / heading / list item becomes its own line.
    .replace(/<\s*\/?\s*(?:p|div|h[1-6]|li|tr|br|hr|blockquote|article|section)\b[^>]*>/gi, '\n')
    // Drop any remaining tags
    .replace(/<[^>]+>/g, '')
    // Decode common entities
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    // Tidy whitespace: collapse runs of spaces, cap blank lines.
    .replace(/[ \t]+/g, ' ')
    .replace(/[ \t]*\n[ \t]*/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

/**
 * Re-export for backwards compatibility with existing code
 */
export { parseCitation as parseSingleCitation }
