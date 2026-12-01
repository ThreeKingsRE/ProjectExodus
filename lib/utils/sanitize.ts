'use client';

import DOMPurify from 'dompurify';
import { SANITIZE_CONFIG } from './sanitize-config';

/**
 * Sanitizes HTML content to prevent XSS attacks while allowing safe formatting tags
 *
 * @param html - The HTML string to sanitize
 * @returns Sanitized HTML string safe for rendering
 */
export function sanitizeHtml(html: string): string {
  if (typeof window === 'undefined') {
    // Return empty string on server-side since DOMPurify requires DOM
    return '';
  }

  return DOMPurify.sanitize(html, SANITIZE_CONFIG);
}
