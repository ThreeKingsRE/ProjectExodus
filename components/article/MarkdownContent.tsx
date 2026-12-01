'use client'

import { sanitizeHtml } from '@/lib/utils/sanitize'
import { convertMarkdownToHTML } from '@/lib/article/markdown'

interface MarkdownContentProps {
  content: string
  /** The same body already converted and sanitized on the server; used as is when given */
  html?: string
}

export function MarkdownContent({ content, html }: MarkdownContentProps) {
  return (
    <div
      className="article-content text-[var(--foreground)] text-lg"
      dangerouslySetInnerHTML={{ __html: html ?? sanitizeHtml(convertMarkdownToHTML(content)) }}
    />
  )
}
