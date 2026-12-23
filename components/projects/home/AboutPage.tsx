'use client'

import { ChangeLog, Decisions } from '@/components/projects/transparency/Transparency'
import { Involvement } from '@/components/projects/involvement/Involvement'
import { StandingChip } from '@/components/projects/involvement/StandingChip'
import { UpcomingMeetings } from '@/components/projects/meetings/UpcomingMeetings'
import { FilePreviews, InitiativeStory } from '@/components/projects/PublicInitiativeOverview'
import { InitiativeShare } from '@/components/projects/InitiativeShare'
import { SocialLinkRow } from '@/components/projects/SocialLinks'
import { LinkedText } from '@/components/projects/LinkedText'
import { RiverknollCoverTrigger } from '@/components/projects/RiverknollCoverSlideshow'
import { readSocialLinks } from '@/lib/projects/social-links'
import type { PreviewItem } from '@/lib/projects/public-previews'

const button = 'inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-[var(--init-line)] bg-[var(--init-bg)] px-4 py-2 text-sm font-semibold'

/** What the initiative is, in reading order: the picture and pitch, the story, then what people can do and what was decided. */
export function AboutPage({ project, slug, cover, slides, previews, isMember, onEdit }: {
  project: any; slug: string; cover: string | null; slides: number; previews: PreviewItem[]; isMember: boolean; onEdit?: () => void
}) {
  const { tagline, mission, publicStory, surveyUrl } = project.layoutConfig ?? {}
  const isPublic = project.visibility === 'PUBLIC' && project.layoutConfig?.hideFromPublic !== true
  return <div className="space-y-8 sm:space-y-10">
    <section aria-label="About this initiative" className={`grid gap-5 sm:gap-8 ${cover ? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center' : ''}`}>
      <div className="min-w-0">
        {tagline && <p className="mb-2 text-lg font-semibold leading-snug sm:text-xl">{tagline}</p>}
        <p className="break-words text-[15px] leading-7 text-[var(--init-mut)]"><LinkedText text={project.description || ''} linkClassName="underline underline-offset-4 break-all" /></p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {surveyUrl && <a href={surveyUrl} target="_blank" rel="noreferrer" title="Opens the survey in a new tab" className={`${button} !border-[var(--init-acc)] !bg-[var(--init-acc)] !text-[var(--init-on-acc)]`}>Take the survey</a>}
          {isPublic && <InitiativeShare slug={project.slug} name={project.name} className={button} label="Share" />}
          {isMember && <StandingChip projectId={project.id} />}
        </div>
        <SocialLinkRow links={readSocialLinks(project.layoutConfig)} className="mt-4" />
        <p className="mt-4 text-[13px] text-[var(--init-mut)]">{isPublic ? 'Anyone can read this page, no account needed.' : 'Only signed-in people can read this page.'} Started {new Date(project.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })}.</p>
      </div>
      {cover && <figure className="min-w-0">{slug === 'riverknoll-renewal' ? <RiverknollCoverTrigger coverImage={cover} count={slides} plain /> : <img src={cover} alt={`${project.name} cover`} className="aspect-[3/2] w-full rounded-xl object-cover" />}</figure>}
    </section>
    {(mission || project.goal || onEdit) && <div className="grid gap-4 sm:grid-cols-2 sm:gap-8">
      {mission && <section className="border-t border-[var(--init-line)] pt-4"><h2 className="mb-2">Our mission</h2><p className="whitespace-pre-wrap text-[15px] leading-7">{mission}</p></section>}
      {(project.goal || onEdit) && <section className="border-t border-[var(--init-line)] pt-4"><h2 className="mb-2">Our goal</h2>{project.goal ? <p className="whitespace-pre-wrap text-[15px] leading-7">{project.goal}</p> : <button type="button" onClick={onEdit} title="Opens the details form" className="no-min-size min-h-9 text-sm font-medium text-[var(--init-accink)] underline-offset-4 hover:underline">Add a goal</button>}</section>}
    </div>}
    {publicStory && <section aria-label="Initiative story" className="border-t border-[var(--init-line)] pt-6"><InitiativeStory text={publicStory} projectId={project.id} canRefresh={isMember} slug={slug} layout="chapters" compact commentsProjectId={project.id} /></section>}
    {previews.length > 0 && <FilePreviews slug={slug} items={previews} />}
    <UpcomingMeetings projectId={project.id} />
    <Involvement projectId={project.id} />
    <Decisions projectId={project.id} />
    <ChangeLog projectId={project.id} />
  </div>
}
