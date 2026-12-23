/**
 * Content Security Module for Article Uploads
 *
 * Validates, sanitizes, and secures user-submitted content
 * to prevent XSS, injection attacks, and abuse.
 */

// =============================================================================
// CONFIGURATION
// =============================================================================

export const CONTENT_LIMITS = {
  // Word count limits
  MIN_WORDS: 50,           // Minimum words for an article
  MAX_WORDS: Infinity,     // No upper word limit - accept papers of any length

  // Character limits
  MAX_TITLE_LENGTH: 200,
  MAX_EXCERPT_LENGTH: 500,
  // ~4 million characters, about 600,000 words. Kept under Vercel's 4.5MB
  // request-body cap so a saved article always fits in one request.
  MAX_CONTENT_LENGTH: 4_000_000,
  // Largest JSON body the browser sends when saving (Vercel rejects > 4.5MB).
  MAX_SAVE_REQUEST_BYTES: 4_300_000,
  MAX_REFERENCE_TITLE: 300,
  MAX_REFERENCE_URL: 2000,
  // Long papers easily carry 100+ footnotes plus a works-cited list
  MAX_REFERENCES: 500,

  // File upload limits
  MAX_TEXT_FILE_SIZE: 10 * 1024 * 1024,   // 10MB for .txt/.md/.rtf/.html/.tex
  MAX_PDF_FILE_SIZE: 20 * 1024 * 1024,    // 20MB for .pdf
  MAX_DOCX_FILE_SIZE: 20 * 1024 * 1024,   // 20MB for .docx

  // Files above this size are sent in pieces. Vercel rejects any single
  // request over 4.5MB, so both the threshold and the piece size stay
  // safely under that (multipart form overhead included).
  CHUNKED_UPLOAD_THRESHOLD: 3.5 * 1024 * 1024,
  UPLOAD_CHUNK_SIZE: 3.5 * 1024 * 1024,

  // Rate limiting hints (implement in API)
  MAX_ARTICLES_PER_DAY: 10,
  MAX_DRAFTS: 20,
} as const

// =============================================================================
// DANGEROUS PATTERNS - Block these outright
// =============================================================================

const DANGEROUS_PATTERNS = [
  // Script injection
  /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
  /javascript:/gi,
  /vbscript:/gi,
  /data:text\/html/gi,

  // Event handlers
  /\bon\w+\s*=/gi,  // onclick=, onerror=, onload=, etc.

  // Expression injection
  /expression\s*\(/gi,
  /url\s*\(\s*['"]?\s*javascript:/gi,

  // Import/include attacks (CSS)
  /@import\s+url/gi,

  // PHP/Server-side injection
  /<\?php/gi,
  /<\?=/gi,
  /<%/gi,

  // Null bytes
  /\x00/g,
]

const SUSPICIOUS_PATTERNS = [
  // Excessive special characters (potential obfuscation)
  /&#x?[0-9a-f]+;/gi,  // HTML entities used excessively

  // Base64 encoded content (could hide malicious code)
  /base64,/gi,

  // Iframe embedding
  /<iframe/gi,

  // Object/embed tags
  /<object/gi,
  /<embed/gi,

  // Form elements (phishing risk)
  /<form/gi,
  /<input/gi,

  // Meta refresh (redirects)
  /<meta[^>]+http-equiv\s*=\s*['"]?refresh/gi,
]

// =============================================================================
// CODE LANGUAGE DETECTION - Block programming code submissions
// =============================================================================

const CODE_PATTERNS = [
  /\bfunction\s+\w+\s*\(/g,
  /\b(?:const|let|var)\s+\w+\s*=\s*(?:function|\(|require|new\b|\[|\{)/g,
  /\bimport\s+(?:\{[^}]+\}|\w+)\s+from\s+['"]/g,
  /\brequire\s*\(\s*['"]/g,
  /\bclass\s+\w+\s*(?:extends\s+\w+\s*)?\{/g,
  /\bdef\s+\w+\s*\(.*\)\s*:/g,
  /\b(?:public|private|protected)\s+(?:static\s+)?(?:void|int|string|boolean|float|double)\s+\w+/gi,
  /\b#include\s*<\w+/g,
  /\bpackage\s+\w+\.\w+;/g,
  /\busing\s+namespace\s+\w+/g,
  /\bfrom\s+\w+\s+import\s+/g,
  /=>\s*\{/g,
  /\bcatch\s*\(\s*\w+\s*\)\s*\{/g,
  /\bthrow\s+new\s+\w+/g,
  /\b(?:console|System|std)\.(?:log|out|err|cout|cerr)\b/g,
  /\breturn\s+(?:new\s+\w+|null|undefined|false|true)\s*;/g,
  /\b(?:async|await)\s+(?:function|\w+\s*\()/g,
  /\b(?:elif|elsif|elseif)\b/g,
  /\b(?:println!|fmt\.Print|printf)\b/g,
]

/**
 * Detect if content is primarily programming code
 * Returns true if content appears to be a code file rather than an article
 */
export function containsCodeLanguage(content: string): { isCode: boolean; score: number; detail?: string } {
  const plainText = content.replace(/<[^>]*>/g, ' ')
  const words = plainText.split(/\s+/).filter(Boolean)
  if (words.length < 20) return { isCode: false, score: 0 }

  let codeHits = 0
  for (const pattern of CODE_PATTERNS) {
    pattern.lastIndex = 0
    const matches = plainText.match(pattern)
    if (matches) codeHits += matches.length
  }

  // Count semicolons at end of lines (common in code, rare in prose)
  const semicolonLines = (plainText.match(/;\s*$/gm) || []).length
  // Count curly brace pairs
  const braces = (plainText.match(/[{}]/g) || []).length

  const totalSignals = codeHits + Math.floor(semicolonLines / 2) + Math.floor(braces / 4)
  // Score: signals per 100 words
  const score = (totalSignals / words.length) * 100

  // Threshold: if more than 8 code signals per 100 words, it's likely code
  if (score > 8) {
    return {
      isCode: true,
      score,
      detail: `Content appears to be programming code (${codeHits} code patterns detected). Articles about code topics are fine, please write about the topic rather than pasting raw source code.`,
    }
  }

  return { isCode: false, score }
}

// =============================================================================
// SAFE CSS STYLE SANITIZATION - Preserve formatting while blocking attacks
// =============================================================================

const SAFE_CSS_PROPERTIES = new Set([
  'text-align', 'text-indent', 'text-decoration', 'text-transform',
  'margin-left', 'margin-right', 'margin-top', 'margin-bottom',
  'padding-left', 'padding-right', 'padding-top', 'padding-bottom',
  'font-size', 'font-weight', 'font-style', 'font-family',
  'line-height', 'letter-spacing', 'word-spacing',
  'color', 'background-color',
  'border-left', 'border-right', 'border-bottom', 'border-top',
  'list-style-type',
])

const DANGEROUS_CSS_VALUES = /expression|javascript|url\s*\(|import|eval|behavior|binding|-moz-binding/i

/**
 * Sanitize a CSS style attribute value, keeping only safe properties
 */
function sanitizeStyleAttribute(style: string): string {
  const declarations = style.split(';').filter(s => s.trim())
  const safe: string[] = []

  for (const decl of declarations) {
    const colonIndex = decl.indexOf(':')
    if (colonIndex === -1) continue

    const prop = decl.slice(0, colonIndex).trim().toLowerCase()
    const value = decl.slice(colonIndex + 1).trim()

    if (!SAFE_CSS_PROPERTIES.has(prop)) continue
    if (DANGEROUS_CSS_VALUES.test(value)) continue
    safe.push(`${prop}: ${value}`)
  }

  return safe.join('; ')
}

// =============================================================================
// ALLOWED HTML TAGS (whitelist approach)
// =============================================================================

const ALLOWED_TAGS = new Set([
  // Structure
  'p', 'div', 'span', 'br', 'hr',

  // Headings
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6',

  // Text formatting
  'strong', 'b', 'em', 'i', 'u', 's', 'strike', 'del', 'ins',
  'sub', 'sup', 'mark', 'small', 'big',

  // Lists
  'ul', 'ol', 'li', 'dl', 'dt', 'dd',

  // Links (href will be validated)
  'a',

  // Quotes
  'blockquote', 'q', 'cite',

  // Code
  'pre', 'code', 'kbd', 'samp', 'var',

  // Tables
  'table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td', 'caption',

  // Media (src will be validated)
  'img', 'figure', 'figcaption',

  // Semantic
  'article', 'section', 'aside', 'header', 'footer', 'main', 'nav',
  'address', 'time', 'abbr', 'dfn', 'details', 'summary',
])

const ALLOWED_ATTRIBUTES: Record<string, Set<string>> = {
  'a': new Set(['href', 'title', 'target', 'rel']),
  'img': new Set(['src', 'alt', 'title', 'width', 'height']),
  'td': new Set(['colspan', 'rowspan']),
  'th': new Set(['colspan', 'rowspan', 'scope']),
  'time': new Set(['datetime']),
  'abbr': new Set(['title']),
  'blockquote': new Set(['cite']),
  'q': new Set(['cite']),
  // Global attributes allowed on all elements
  '*': new Set(['class', 'id', 'lang', 'dir']),
}

// =============================================================================
// VALIDATION RESULT TYPE
// =============================================================================

export interface ValidationResult {
  isValid: boolean
  errors: string[]
  warnings: string[]
  sanitizedContent?: string
  stats: {
    wordCount: number
    characterCount: number
    referenceCount: number
    suspiciousPatternsFound: number
  }
}

// =============================================================================
// CORE SECURITY FUNCTIONS
// =============================================================================

/**
 * Check for dangerous patterns that indicate malicious intent
 */
function containsDangerousPatterns(content: string): string[] {
  const found: string[] = []

  // Script can only run from markup (a tag or one of its attributes), so
  // only markup is checked. Checking the prose too blocked whole essays
  // for ordinary sentences such as "the expression (a + b)" or a paper
  // that mentions "javascript:" links.
  const markup = extractMarkup(content)

  for (const pattern of DANGEROUS_PATTERNS) {
    pattern.lastIndex = 0
    const target = pattern.source === '\\x00' ? content : markup
    if (pattern.test(target)) {
      found.push(`Dangerous pattern detected: ${pattern.source.slice(0, 30)}...`)
    }
    pattern.lastIndex = 0
  }

  return found
}

/**
 * Every tag-like piece of markup in the content: real tags (<a ...>,
 * </p>), processing instructions (<?php), server templates (<% %>) and
 * comments. A "<" that is followed by a digit or a space ("rose <5%",
 * "a < b") is prose, not markup, and is left out.
 */
function extractMarkup(content: string): string {
  const pieces = content.match(/<(?:[a-zA-Z/!?%])[^>]*>?/g)
  return pieces ? pieces.join('\n') : ''
}

/**
 * Check for suspicious patterns that may need review
 */
function containsSuspiciousPatterns(content: string): string[] {
  const found: string[] = []

  for (const pattern of SUSPICIOUS_PATTERNS) {
    const matches = content.match(pattern)
    if (matches && matches.length > 0) {
      found.push(`Suspicious pattern: ${pattern.source.slice(0, 20)}... (${matches.length} occurrences)`)
    }
  }

  return found
}

/**
 * Validate URL for safe protocols
 */
export function isValidUrl(url: string): boolean {
  try {
    const parsed = new URL(url)
    // Only allow safe protocols
    return ['http:', 'https:', 'mailto:'].includes(parsed.protocol)
  } catch {
    // Relative URLs are OK
    return url.startsWith('/') || url.startsWith('#') || url.startsWith('.')
  }
}

/**
 * Sanitize HTML content - remove dangerous tags and attributes
 */
export function sanitizeHtml(html: string): string {
  if (!html) return ''

  // First, remove all script tags and their contents
  let cleaned = html.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')

  // Remove event handlers
  cleaned = cleaned.replace(/\s+on\w+\s*=\s*["'][^"']*["']/gi, '')
  cleaned = cleaned.replace(/\s+on\w+\s*=\s*[^\s>]+/gi, '')

  // Remove javascript: and other dangerous protocols from href/src
  cleaned = cleaned.replace(/href\s*=\s*["']?\s*javascript:[^"'\s>]*/gi, 'href="#blocked"')
  cleaned = cleaned.replace(/src\s*=\s*["']?\s*javascript:[^"'\s>]*/gi, 'src=""')
  cleaned = cleaned.replace(/src\s*=\s*["']?\s*data:text\/html[^"'\s>]*/gi, 'src=""')

  // Sanitize style attributes - keep safe formatting, strip dangerous CSS
  cleaned = cleaned.replace(/\s+style\s*=\s*"([^"]*)"/gi, (_match, styles) => {
    const sanitized = sanitizeStyleAttribute(styles)
    return sanitized ? ` style="${sanitized}"` : ''
  })
  cleaned = cleaned.replace(/\s+style\s*=\s*'([^']*)'/gi, (_match, styles) => {
    const sanitized = sanitizeStyleAttribute(styles)
    return sanitized ? ` style="${sanitized}"` : ''
  })

  // Remove dangerous tags entirely
  const dangerousTags = ['script', 'iframe', 'object', 'embed', 'form', 'input', 'button', 'select', 'textarea', 'meta', 'link', 'base']
  for (const tag of dangerousTags) {
    const regex = new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'gi')
    cleaned = cleaned.replace(regex, '')
    // Also remove self-closing versions
    cleaned = cleaned.replace(new RegExp(`<${tag}\\b[^>]*\\/?>`, 'gi'), '')
  }

  return cleaned
}

/**
 * Strip HTML tags from a plain-text field (titles, excerpts, tags). Only real tags: a "<" followed by a
 * letter, "/" or "!", so prose such as "rents rose <5% while costs rose >20%" survives intact. Runs until
 * nothing changes, so nested input like "<</b>/script>" can't reassemble into a tag after one pass.
 */
export function stripTags(text: string): string {
  let out = text
  for (let i = 0; i < 20; i++) {
    const next = out.replace(/<\/?[a-zA-Z!][^>]*>/g, '')
    if (next === out) break
    out = next
  }
  return out.trim()
}

/**
 * Escape HTML entities for safe display
 */
export function escapeHtml(text: string): string {
  const entities: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
    '/': '&#x2F;',
    '`': '&#x60;',
    '=': '&#x3D;',
  }

  return text.replace(/[&<>"'`=/]/g, (char) => entities[char] || char)
}

/**
 * Validate title
 */
function validateTitle(title: string): string[] {
  const errors: string[] = []

  if (!title || title.trim().length === 0) {
    errors.push('Title is required')
  } else if (title.length > CONTENT_LIMITS.MAX_TITLE_LENGTH) {
    errors.push(`Title exceeds maximum length of ${CONTENT_LIMITS.MAX_TITLE_LENGTH} characters`)
  }

  // Check for HTML in title
  if (/<[^>]+>/.test(title)) {
    errors.push('Title cannot contain HTML tags')
  }

  return errors
}

/**
 * Validate excerpt
 */
function validateExcerpt(excerpt: string): string[] {
  const errors: string[] = []

  if (excerpt && excerpt.length > CONTENT_LIMITS.MAX_EXCERPT_LENGTH) {
    errors.push(`Excerpt exceeds maximum length of ${CONTENT_LIMITS.MAX_EXCERPT_LENGTH} characters`)
  }

  // Check for HTML in excerpt
  if (/<[^>]+>/.test(excerpt)) {
    errors.push('Excerpt cannot contain HTML tags')
  }

  return errors
}

/**
 * Validate content body
 */
function validateContent(content: string): { errors: string[]; warnings: string[]; wordCount: number } {
  const errors: string[] = []
  const warnings: string[] = []

  if (!content || content.trim().length === 0) {
    errors.push('Content is required')
    return { errors, warnings, wordCount: 0 }
  }

  if (content.length > CONTENT_LIMITS.MAX_CONTENT_LENGTH) {
    errors.push(`Content exceeds maximum length of ${CONTENT_LIMITS.MAX_CONTENT_LENGTH} characters`)
  }

  // Calculate word count (strip HTML first)
  const plainText = content.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
  const wordCount = plainText.split(/\s+/).filter(Boolean).length

  if (wordCount < CONTENT_LIMITS.MIN_WORDS) {
    errors.push(`Article must have at least ${CONTENT_LIMITS.MIN_WORDS} words (currently ${wordCount})`)
  }

  // No max word limit - accept papers of any length

  // Check for dangerous patterns
  const dangerous = containsDangerousPatterns(content)
  if (dangerous.length > 0) {
    errors.push(...dangerous.map(d => `Security violation: ${d}`))
  }

  // Check for programming code content
  const codeCheck = containsCodeLanguage(content)
  if (codeCheck.isCode) {
    errors.push(`Security violation: ${codeCheck.detail}`)
  }

  // Check for suspicious patterns (warnings only)
  const suspicious = containsSuspiciousPatterns(content)
  if (suspicious.length > 0) {
    warnings.push(...suspicious)
  }

  return { errors, warnings, wordCount }
}

/**
 * Validate references
 */
function validateReferences(references: Array<{ title?: string; url?: string }>): string[] {
  const errors: string[] = []

  if (references.length > CONTENT_LIMITS.MAX_REFERENCES) {
    errors.push(`Too many references (maximum ${CONTENT_LIMITS.MAX_REFERENCES})`)
  }

  for (let i = 0; i < references.length; i++) {
    const ref = references[i]

    if (ref.title && ref.title.length > CONTENT_LIMITS.MAX_REFERENCE_TITLE) {
      errors.push(`Reference #${i + 1} title is too long`)
    }

    if (ref.url) {
      if (ref.url.length > CONTENT_LIMITS.MAX_REFERENCE_URL) {
        errors.push(`Reference #${i + 1} URL is too long`)
      }

      if (!isValidUrl(ref.url)) {
        errors.push(`Reference #${i + 1} has an invalid or unsafe URL`)
      }
    }
  }

  return errors
}

// =============================================================================
// MAIN VALIDATION FUNCTION
// =============================================================================

/**
 * Comprehensive validation of article content
 */
export function validateArticleContent(data: {
  title: string
  excerpt?: string
  content: string
  references?: Array<{ title?: string; url?: string }>
}): ValidationResult {
  const errors: string[] = []
  const warnings: string[] = []

  // Validate title
  errors.push(...validateTitle(data.title))

  // Validate excerpt
  if (data.excerpt) {
    errors.push(...validateExcerpt(data.excerpt))
  }

  // Validate content
  const contentValidation = validateContent(data.content)
  errors.push(...contentValidation.errors)
  warnings.push(...contentValidation.warnings)

  // Validate references
  if (data.references) {
    errors.push(...validateReferences(data.references))
  }

  // Sanitize content if no critical errors
  let sanitizedContent: string | undefined
  if (errors.filter(e => e.includes('Security violation')).length === 0) {
    sanitizedContent = sanitizeHtml(data.content)
  }

  // Count suspicious patterns
  const suspiciousPatternsFound = warnings.filter(w => w.includes('Suspicious')).length

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
    sanitizedContent,
    stats: {
      wordCount: contentValidation.wordCount,
      characterCount: data.content.length,
      referenceCount: data.references?.length || 0,
      suspiciousPatternsFound,
    },
  }
}

/**
 * Quick validation for pasted content (before full processing)
 */
export function quickValidatePastedContent(content: string): {
  isValid: boolean
  error?: string
} {
  if (!content || content.trim().length === 0) {
    return { isValid: false, error: 'No content provided' }
  }

  if (content.length > CONTENT_LIMITS.MAX_CONTENT_LENGTH) {
    return { isValid: false, error: 'Content is too large. Please reduce the size and try again.' }
  }

  // Check for obvious malicious patterns
  const dangerous = containsDangerousPatterns(content)
  if (dangerous.length > 0) {
    return { isValid: false, error: 'Content contains potentially harmful code and cannot be processed.' }
  }

  return { isValid: true }
}

/**
 * Sanitize filename for uploads
 */
export function sanitizeFilename(filename: string): string {
  // Remove path components
  const basename = filename.split(/[/\\]/).pop() || 'file'

  // Remove dangerous characters
  const sanitized = basename
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .replace(/\.{2,}/g, '.')
    .replace(/^\.+|\.+$/g, '')
    .slice(0, 100)  // Limit length

  return sanitized || 'file'
}

/**
 * Recognized file type categories for article uploads
 */
export type ArticleFileType = 'pdf' | 'docx' | 'rtf' | 'html' | 'text' | 'latex'

/**
 * Validate file upload — supports a wide range of document formats
 */
export function validateFileUpload(file: {
  name: string
  size: number
  type: string
}): { isValid: boolean; error?: string; fileType?: ArticleFileType } {
  const lowerName = file.name.toLowerCase()

  // Map extensions to file types and their size limits.
  // .doc (legacy binary Word) and .odt (OpenDocument) are intentionally
  // excluded — mammoth only handles .docx, and silently routing them
  // to it produces confusing "not a valid .docx document" errors.
  // Users with those formats are told to re-save as .docx.
  const extensionMap: Record<string, { type: ArticleFileType; maxSize: number }> = {
    '.pdf':   { type: 'pdf',   maxSize: CONTENT_LIMITS.MAX_PDF_FILE_SIZE },
    '.docx':  { type: 'docx',  maxSize: CONTENT_LIMITS.MAX_DOCX_FILE_SIZE },
    '.rtf':   { type: 'rtf',   maxSize: CONTENT_LIMITS.MAX_TEXT_FILE_SIZE },
    '.html':  { type: 'html',  maxSize: CONTENT_LIMITS.MAX_TEXT_FILE_SIZE },
    '.htm':   { type: 'html',  maxSize: CONTENT_LIMITS.MAX_TEXT_FILE_SIZE },
    '.txt':   { type: 'text',  maxSize: CONTENT_LIMITS.MAX_TEXT_FILE_SIZE },
    '.md':    { type: 'text',  maxSize: CONTENT_LIMITS.MAX_TEXT_FILE_SIZE },
    '.tex':   { type: 'latex', maxSize: CONTENT_LIMITS.MAX_TEXT_FILE_SIZE },
    '.latex': { type: 'latex', maxSize: CONTENT_LIMITS.MAX_TEXT_FILE_SIZE },
  }

  // Find matching extension
  const matchedExt = Object.keys(extensionMap).find(ext => lowerName.endsWith(ext))

  if (!matchedExt) {
    const supported = Object.keys(extensionMap).join(', ')
    return {
      isValid: false,
      error: `This file type isn't supported yet. Supported formats: ${supported}. You can also copy and paste your content directly.`,
    }
  }

  const { type, maxSize } = extensionMap[matchedExt]
  const maxMB = Math.round(maxSize / (1024 * 1024))

  if (file.size > maxSize) {
    return {
      isValid: false,
      error: `File is too large (${Math.round(file.size / (1024 * 1024))}MB, max ${maxMB}MB). Try a shorter document or paste your content directly.`,
    }
  }

  if (file.size === 0) {
    return {
      isValid: false,
      error: 'File appears to be empty. Please check and try again.',
    }
  }

  return { isValid: true, fileType: type }
}
