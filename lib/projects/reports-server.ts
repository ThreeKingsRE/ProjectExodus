import { after } from 'next/server'
import { prisma } from '@/lib/db'
import { createNotification } from '@/lib/notifications'
import { sendEmail, siteUrl } from '@/lib/email/send'
import { DEFAULT_ROLE_PERMISSIONS } from '@/lib/permissions'
import { pusherServer } from '@/lib/pusher'
import { accountEmailOn } from './email-prefs'
import { involvementContext } from './involvement-server'
import { moderatorNotice, reportedThing, reporterEmail, reporterNotice, type ReportOutcome, type ReportReasonKey } from './reports'

type Reported = { contentType: string; contentId: string }
type Initiative = { id: string; name: string; slug: string }

const initiativeFields = { id: true, name: true, slug: true } as const

/** Whether what was reported is still there, and which initiative it belongs to. Other kinds count as still there. */
export async function lookUpReported(items: Reported[]): Promise<Map<string, { stillThere: boolean; initiative: Initiative | null; replies: number }>> {
  const ids = (type: string) => [...new Set(items.filter(i => i.contentType === type).map(i => i.contentId))]
  const [comments, initiatives]: [{ id: string; project: Initiative; _count: { replies: number } }[], Initiative[]] = await Promise.all([
    ids('initiative_comment').length ? prisma.projectSectionComment.findMany({ where: { id: { in: ids('initiative_comment') } }, select: { id: true, project: { select: initiativeFields }, _count: { select: { replies: true } } } }) : [],
    ids('initiative').length ? prisma.project.findMany({ where: { id: { in: ids('initiative') } }, select: initiativeFields }) : [],
  ])
  const comment = new Map(comments.map(c => [c.id, c]))
  const initiative = new Map(initiatives.map(p => [p.id, p]))
  return new Map(items.map(i => {
    if (i.contentType === 'initiative_comment') return [i.contentId, { stillThere: comment.has(i.contentId), initiative: comment.get(i.contentId)?.project ?? null, replies: comment.get(i.contentId)?._count.replies ?? 0 }]
    if (i.contentType === 'initiative') return [i.contentId, { stillThere: initiative.has(i.contentId), initiative: initiative.get(i.contentId) ?? null, replies: 0 }]
    return [i.contentId, { stillThere: true, initiative: null, replies: 0 }]
  }))
}

/** Tell moderators a report came in, in the bell they see on every page. Runs after the response. */
export function tellModerators(input: { reportId: string; reporterId: string; reason: ReportReasonKey; priority: string; contentType: string; initiative: string }): void {
  after(async () => {
    try {
      const roles = Object.entries(DEFAULT_ROLE_PERMISSIONS).filter(([, can]) => can.includes('reports.resolve')).map(([role]) => role)
      const moderators: { id: string }[] = await prisma.user.findMany({ where: { role: { in: roles as never }, id: { not: input.reporterId } }, select: { id: true }, take: 25 })
      const notice = moderatorNotice(input.reason, reportedThing(input.contentType, input.initiative))
      await Promise.all(moderators.map(m => createNotification({ userId: m.id, type: 'SYSTEM', ...notice, link: '/admin/moderation' })))
      // A moderation queue that is already open refreshes itself
      await pusherServer.trigger('private-admin', 'new-report', { id: input.reportId, type: input.contentType, priority: input.priority, description: notice.title })
    } catch (error) {
      console.error('Could not tell moderators about a report:', error)
    }
  })
}

/** Tell the people who reported something what was decided: a note in their bell, and an email unless they turned emails off. */
export function tellReporters(input: { reporterIds: string[]; deciderId: string; contentType: string; outcome: ReportOutcome; initiative: Initiative | null }): void {
  const ids = [...new Set(input.reporterIds)].filter(id => id !== input.deciderId)
  if (ids.length === 0) return
  after(async () => {
    try {
      const people: { id: string; email: string | null; notificationPreferences: unknown }[] = await prisma.user.findMany({ where: { id: { in: ids } }, select: { id: true, email: true, notificationPreferences: true } })
      for (const person of people) {
        // The initiative may have been made private since: then its name and address stay out of the note
        const visible = input.initiative && (await involvementContext(input.initiative.id, person.id))?.canSee ? input.initiative : null
        const notice = reporterNotice(input.outcome, reportedThing(input.contentType, visible?.name))
        await createNotification({ userId: person.id, type: 'SYSTEM', ...notice, link: visible ? `/initiatives/${encodeURIComponent(visible.slug)}` : '/terms' })
        if (person.email && accountEmailOn(person.notificationPreferences)) await sendEmail({ to: person.email, ...reporterEmail(notice, siteUrl()) })
      }
    } catch (error) {
      console.error('Could not tell a reporter what was decided:', error)
    }
  })
}
