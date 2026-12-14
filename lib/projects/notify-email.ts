// Plain-language emails about what is happening on an initiative. Pure: no database, no sending.

export type NotifyKind = 'MEETING' | 'POLL' | 'HELP_WANTED' | 'VOLUNTEER_SIGNUP'

export interface NotifyContent {
  kind: NotifyKind
  projectName: string
  /** The thing itself: the meeting title, the poll question, what help is wanted, or who signed up. */
  title: string
  detail?: string | null
  link: string
  unsubscribeUrl: string
}

const HEADLINE: Record<NotifyKind, string> = {
  MEETING: 'A public meeting was added',
  POLL: 'A new poll needs your vote',
  HELP_WANTED: 'Help wanted',
  VOLUNTEER_SIGNUP: 'Someone offered to help',
}
const ACTION: Record<NotifyKind, string> = {
  MEETING: 'See the meeting and RSVP',
  POLL: 'Vote',
  HELP_WANTED: 'See what is needed',
  VOLUNTEER_SIGNUP: 'Open the help board',
}

export const escapeHtml = (value: string) => value.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string))
/** Keeps header injection and runaway text out of subjects. */
export const cleanLine = (value: string, max = 120) => value.replace(/[\r\n\t]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max)

export function buildNotifyEmail(c: NotifyContent): { subject: string; html: string; text: string } {
  const project = cleanLine(c.projectName, 80)
  const title = cleanLine(c.title, 160)
  const detail = c.detail ? c.detail.replace(/\s+/g, ' ').trim().slice(0, 300) : ''
  const subject = `${project}: ${HEADLINE[c.kind]}`
  const text = [
    `${HEADLINE[c.kind]} on ${project}`,
    '',
    title,
    ...(detail ? [detail] : []),
    '',
    `${ACTION[c.kind]}: ${c.link}`,
    '',
    `Stop these emails for this initiative: ${c.unsubscribeUrl}`,
  ].join('\n')
  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.5; max-width: 520px;">
      <p style="font-size:13px;color:#555;margin:0 0 4px;">${escapeHtml(project)}</p>
      <h2 style="margin:0 0 8px;">${escapeHtml(HEADLINE[c.kind])}</h2>
      <p style="font-size:16px;font-weight:bold;margin:0 0 4px;">${escapeHtml(title)}</p>
      ${detail ? `<p style="margin:0 0 12px;">${escapeHtml(detail)}</p>` : ''}
      <p><a href="${escapeHtml(c.link)}" style="display:inline-block;padding:10px 16px;background:#2f6b3c;color:#fff;text-decoration:none;border-radius:6px;">${escapeHtml(ACTION[c.kind])}</a></p>
      <p style="font-size:12px;color:#555;">You get this because you follow or work on ${escapeHtml(project)}. <a href="${escapeHtml(c.unsubscribeUrl)}">Stop these emails for this initiative</a>.</p>
    </div>
  `
  return { subject, html, text }
}

export type Audience = 'followers_and_team' | 'team' | 'managers'

const TEAM = ['OWNER', 'ADMIN', 'MODERATOR', 'CONTRIBUTOR']
const MANAGERS = ['OWNER', 'ADMIN']

/** Whether someone with this role gets a notice meant for the audience. */
export function inAudience(audience: Audience, role: string): boolean {
  if (audience === 'managers') return MANAGERS.includes(role)
  if (audience === 'team') return TEAM.includes(role)
  return true
}
