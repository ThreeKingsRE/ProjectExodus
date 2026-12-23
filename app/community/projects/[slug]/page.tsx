import type { Metadata } from 'next'
import { auth } from '@/auth'
import { redirect } from 'next/navigation'
import { getPreviewBuildProjectView, getPublicProject, getTeamProjectView } from '@/lib/projects/get-public-project'
import { getPreviewItems, isPublicSlug } from '@/lib/projects/public-previews'
import { PublicInitiativeOverview } from '@/components/projects/PublicInitiativeOverview'
import { showNewEldersden, showNewLayout } from '@/lib/projects/riverknoll-release'
import { showNewWorkspace } from '@/lib/projects/workspace-release'
import { getWorkspaceProject } from '@/lib/projects/workspace-project'
import { loadHome } from '@/lib/projects/home-server'
import ProjectWorkspace from './ProjectWorkspace'

type Props = { params: Promise<{ slug: string }>; searchParams?: Promise<{ preview?: string; view?: string; tab?: string; section?: string; edit?: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = await getPublicProject(slug).catch(() => null)
  if (!project) return { title: 'Community initiative', robots: { index: false, follow: false } }
  const url = `https://www.projxodus.com/community/projects/${encodeURIComponent(slug)}`
  const image = `${url}/opengraph-image`
  return {
    metadataBase: new URL('https://www.projxodus.com'),
    title: `${project.name} | Project Exodus`, description: project.description,
    alternates: { canonical: url },
    openGraph: { title: project.name, description: project.description, url, type: 'website', siteName: 'Project Exodus', images: [{ url: image, width: 1200, height: 630, alt: `${project.name} · Project Exodus initiative` }] },
    twitter: { card: 'summary_large_image', title: project.name, description: project.description, images: [image] },
    // The site wide keyword list (solar, water systems and so on) has nothing to do with a single initiative, so leave it off here.
    keywords: null,
  }
}

export default async function ProjectPage({ params, searchParams }: Props) {
  const { slug } = await params
  const session = await auth()
  if (session?.user?.id && (await searchParams)?.preview === 'public') {
    // Owners check the page as a signed-out visitor sees it (public data only)
    const publicView = await getPublicProject(slug, true)
    const href = `/community/projects/${encodeURIComponent(slug)}`
    return <>
      <div role="status" className="sticky top-0 z-40 flex flex-wrap items-center justify-center gap-3 bg-[#221e19] px-4 py-2 text-sm text-white">
        <span>{publicView ? 'Previewing as the public sees it. Nothing here is editable.' : 'This initiative is not public, so visitors must sign in to see it.'}</span>
        <a href={href} className="rounded-full bg-white px-3 py-1 font-semibold text-[#221e19]">Exit preview</a>
      </div>
      {publicView && <PublicInitiativeOverview project={publicView} previews={await getPreviewItems(slug)} />}
    </>
  }
  // Riverknoll Renewal (Stef, Dec 22): signed-in people see the same story page as everyone, with the
  // workspace one tap away. Links into the workspace (?view=workspace, ?tab=, ?section=, ?edit=) open it.
  const query: { view?: string; tab?: string; section?: string; edit?: string } = (await searchParams) ?? {}
  const wantsWorkspace = query.view === 'workspace' || !!query.tab || !!query.section || !!query.edit
  if (session?.user?.id && showNewLayout(slug) && !wantsWorkspace) {
    const project = await getPublicProject(slug)
    if (project) return <PublicInitiativeOverview project={project} previews={await getPreviewItems(slug)} signedIn />
    // A hidden initiative in the new layout (EldersDEN, Dec 22): its own team sees the page, flagged as
    // hidden; everyone else keeps the workspace below, which decides what they may see.
    const teamView = await getTeamProjectView(slug, session.user.id)
    if (teamView) return <PublicInitiativeOverview project={teamView} previews={[]} signedIn hiddenFromPublic />
  }
  if (session?.user?.id) {
    // Signed-in visitors see the same public previews as everyone else; team files stay in the Workspace.
    const publicPreviews = await isPublicSlug(slug) ? await getPreviewItems(slug) : []
    if (showNewWorkspace()) {
      // Everything the first screen needs comes with the page: no requests to the site afterwards.
      const opensHome = !query.tab && !query.edit
      const [project, home] = await Promise.all([getWorkspaceProject(slug, session.user.id), opensHome ? loadHome({ slug }, session.user.id).catch(() => null) : null])
      return <ProjectWorkspace key={slug} newWorkspace params={Promise.resolve({ slug })} publicPreviews={publicPreviews} initialProject={project} initialHome={home} />
    }
    return <ProjectWorkspace params={Promise.resolve({ slug })} publicPreviews={publicPreviews} />
  }
  const project = await getPublicProject(slug)
  if (!project && showNewEldersden(slug)) {
    // EldersDEN stays hidden on the live site; a preview build shows its new page to whoever has the preview link.
    const previewView = await getPreviewBuildProjectView(slug)
    if (previewView) return <PublicInitiativeOverview project={previewView} previews={[]} hiddenFromPublic />
  }
  if (!project) redirect(`/auth/signin?callbackUrl=${encodeURIComponent(`/community/projects/${slug}`)}`)
  const previews = await getPreviewItems(slug)
  return <PublicInitiativeOverview project={project} previews={previews} />
}
