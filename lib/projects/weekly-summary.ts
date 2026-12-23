// The weekly summary email: one message on Monday with the week's news from every initiative
// someone follows that way. Pure: no database, no sending.

import { cleanLine, escapeHtml } from './notify-email'

const HOUR = 3600000
const WEEK = 7 * 24 * HOUR
/** Lines shown per heading; the rest are counted and linked. */
export const MAX_LINES = 5

export interface SummaryWindow { key: string; from: Date; to: Date }

/**
 * The week to send now, or null when it is not summary time. A week runs Monday noon to Monday noon (UTC),
 * which is when the daily job runs. Tuesday's run only catches people whose email failed on Monday.
 */
export function summaryWindow(now: Date): SummaryWindow | null {
  const to = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 12))
  to.setUTCDate(to.getUTCDate() - ((to.getUTCDay() + 6) % 7))
  if (to > now) to.setUTCDate(to.getUTCDate() - 7)
  if (now.getTime() - to.getTime() >= 36 * HOUR) return null
  return { key: to.toISOString().slice(0, 10), from: new Date(to.getTime() - WEEK), to }
}

export interface SummaryLine { title: string; detail?: string | null }
export interface SummarySection { heading: string; action: string; anchor: string; lines: SummaryLine[] }
export interface SummaryInitiative { name: string; url: string; sections: SummarySection[] }

export const hasNews = (initiative: SummaryInitiative) => initiative.sections.some(section => section.lines.length > 0)

const oneLine = (value: string, max: number) => { const t = value.replace(/\s+/g, ' ').trim(); return t.length > max ? t.slice(0, max - 1) + '…' : t }

export function buildWeeklyEmail({ initiatives, settingsUrl, stopUrl }: { initiatives: SummaryInitiative[]; settingsUrl: string; stopUrl: string }): { subject: string; html: string; text: string } | null {
  const withNews = initiatives.filter(hasNews)
  if (withNews.length === 0) return null
  const subject = withNews.length === 1 ? `Your week on ${cleanLine(withNews[0].name, 80)}` : `Your week: news from ${withNews.length} initiatives`
  const text: string[] = []
  const html: string[] = []
  for (const initiative of withNews) {
    const name = cleanLine(initiative.name, 80)
    text.push(name.toUpperCase(), initiative.url, '')
    html.push(`<div style="border-top:1px solid #ddd;padding:16px 0 18px;"><h2 style="font-size:18px;margin:0 0 8px;"><a href="${escapeHtml(initiative.url)}" style="color:#1d1d1d;text-decoration:none;">${escapeHtml(name)}</a></h2>`)
    for (const section of initiative.sections) {
      if (section.lines.length === 0) continue
      const link = `${initiative.url}${section.anchor}`
      const shown = section.lines.slice(0, MAX_LINES)
      const more = section.lines.length - shown.length
      text.push(section.heading)
      html.push(`<p style="font-size:13px;font-weight:bold;color:#2f6b3c;margin:12px 0 4px;">${escapeHtml(section.heading)}</p><ul style="margin:0;padding:0 0 0 18px;">`)
      for (const line of shown) {
        const title = oneLine(line.title, 160)
        const detail = line.detail ? oneLine(line.detail, 180) : ''
        text.push(`- ${title}${detail ? ` (${detail})` : ''}`)
        html.push(`<li style="margin:0 0 6px;">${escapeHtml(title)}${detail ? `<br><span style="font-size:13px;color:#555;">${escapeHtml(detail)}</span>` : ''}</li>`)
      }
      const action = more > 0 ? `${section.action} (${more} more)` : section.action
      text.push(`${action}: ${link}`, '')
      html.push(`</ul><p style="font-size:13px;margin:4px 0 0;"><a href="${escapeHtml(link)}" style="color:#2f6b3c;">${escapeHtml(action)}</a></p>`)
    }
    html.push('</div>')
  }
  text.push(`Change how often you hear from us: ${settingsUrl}`, `Stop the weekly summary: ${stopUrl}`)
  return {
    subject,
    text: ['Your week on Project Exodus', '', ...text].join('\n'),
    html: `
    <div style="font-family: Arial, sans-serif; line-height: 1.5; max-width: 520px; color:#1d1d1d;">
      <p style="font-size:13px;color:#555;margin:0 0 4px;">Project Exodus</p>
      <h1 style="font-size:22px;margin:0 0 14px;">Your week</h1>
      ${html.join('\n      ')}
      <p style="font-size:12px;color:#555;border-top:1px solid #ddd;margin:16px 0 0;padding-top:12px;">You get this on Mondays because you chose one email a week. <a href="${escapeHtml(settingsUrl)}">Change how often</a> or <a href="${escapeHtml(stopUrl)}">stop the weekly summary</a>.</p>
    </div>
  `,
  }
}
