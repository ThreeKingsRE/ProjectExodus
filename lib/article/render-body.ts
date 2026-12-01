import DOMPurify from 'isomorphic-dompurify'
import { convertMarkdownToHTML } from '@/lib/article/markdown'
import { SANITIZE_CONFIG } from '@/lib/utils/sanitize-config'

// Turns an article body into the same safe HTML that MarkdownContent builds in the
// browser, so the cached article page carries the full text for readers and search
// engines instead of an empty body that only fills in after scripts run.
export function renderArticleBodyHtml(markdown: string): string {
  return String(DOMPurify.sanitize(convertMarkdownToHTML(markdown), SANITIZE_CONFIG))
}
