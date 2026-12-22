import Link from 'next/link'
import { Briefcase, Hammer, Heart, Users, Zap, Globe, Leaf } from 'lucide-react'
import { auth } from '@/auth'
import { loadPublicRecent, loadRailViewer } from '@/lib/career/server'
import { CareerShell } from '@/components/career/CareerShell'
import { ExploreRail, FeedList, YouCard } from '@/components/career/CareerRails'
import '@/components/career/career-glass.css'

// Careers, in the same liquid glass as My Career: lit room, hazy panels,
// tinted tiles that glow, glass pill buttons.
export default async function CareersPage() {
  const session = await auth()
  const [viewer, recent] = await Promise.all([loadRailViewer(session?.user?.id), loadPublicRecent().catch(() => [])])
  const values = [
    { icon: Leaf, color: '#34d399', title: 'Unpaid, for now', description: 'There are no paid jobs. Everyone who works on the project is a volunteer.' },
    { icon: Users, color: '#60a5fa', title: 'Small group', description: 'A student runs the project with a few volunteer collaborators.' },
    { icon: Heart, color: '#f472b6', title: 'Real work', description: 'Code for the site, lesson writing, research for initiatives, and design.' },
    { icon: Zap, color: '#fbbf24', title: 'Your own pace', description: 'Help on one task or stay longer. Tell us how much time you have.' },
  ]

  return (
    <CareerShell me={viewer ? { id: 'me', name: viewer.name, image: viewer.image, handle: viewer.handle } : null} title="Volunteer" left={<YouCard viewer={viewer} />} right={<ExploreRail recent={recent} hideLatest />}>
        {/* Hero */}
        <section className="cg-panel px-5 py-10 text-center sm:px-10 sm:py-14">
          <span className="cg-orb mx-auto mb-5 h-16 w-16 sm:h-20 sm:w-20" style={{ '--c': 'var(--primary)' } as React.CSSProperties}>
            <Briefcase className="h-8 w-8 sm:h-10 sm:w-10" aria-hidden />
          </span>
          <h1 style={{ fontSize: 'clamp(1.75rem, 6vw, 3.5rem)', lineHeight: 1.05 }} className="font-black text-[var(--foreground)]">
            VOLUNTEER WITH PROJECT EXODUS
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base font-semibold text-[var(--muted-foreground)] sm:text-xl">
            There are no paid positions. If you want to help as a volunteer collaborator, this page explains what that looks like.
          </p>
        </section>

        {/* My Career */}
        <section className="cg-panel cg-tint flex flex-col items-start gap-4 p-5 sm:flex-row sm:items-center sm:p-6" style={{ '--c': '#34d399' } as React.CSSProperties}>
          <span className="cg-orb h-12 w-12"><Hammer className="h-6 w-6" aria-hidden /></span>
          <div className="flex-1">
            <h2 className="text-xl font-black text-[var(--foreground)] sm:text-2xl">Show the work you do</h2>
            <p className="mt-1 text-sm text-[var(--muted-foreground)] sm:text-base">
              My Career is a free portfolio for workers and businesses. Take a photo of a job, add a caption, and it lands
              on your page. Paste your website and socials and your profile fills itself in. Run your own page and your
              business page from one account.
            </p>
          </div>
          <Link href="/my/career" prefetch={false} className="cg-btn cg-go !min-h-12 !px-6 !text-base">Start my page</Link>
        </section>

        {/* The feed: newest work people posted on My Career */}
        <section className="space-y-3" aria-labelledby="careers-feed">
          <div className="flex items-center justify-between gap-2 px-1">
            <h2 id="careers-feed" className="!m-0 text-lg font-black text-[var(--foreground)]">Latest work on My Career</h2>
            <Link href="/my/career" prefetch={false} className="text-xs font-semibold text-[var(--primary)] underline">Post yours</Link>
          </div>
          <FeedList posts={recent.slice(0, 4)} signedIn={!!viewer} empty={<p className="cg-panel px-4 py-10 text-center text-sm text-[var(--muted-foreground)]">No public work yet. Be the first to post a job you&apos;re proud of.</p>} />
        </section>

        {/* Mission */}
        <section className="cg-panel p-6 text-center sm:p-10">
          <h2 className="mb-4 text-2xl font-black text-[var(--foreground)] sm:text-3xl">WHAT VOLUNTEERS DO</h2>
          <p className="mx-auto max-w-3xl text-base font-medium leading-relaxed text-[var(--muted-foreground)] sm:text-lg">
            The site is built and written by volunteers. Help is useful on the Next.js code,
            on sustainability and Exodology lessons, on research for initiatives such as the
            Riverknoll Renewal proposal, and on design. You can do this alongside school or work.
            There is no pay, no contract and no office.
          </p>
        </section>

        {/* Values */}
        <section className="space-y-4">
          <h2 className="text-center text-2xl font-black text-[var(--foreground)] sm:text-3xl">HOW IT WORKS</h2>
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
            {values.map((value) => (
              <div key={value.title} className="cg-panel cg-tint p-6 text-center" style={{ '--c': value.color } as React.CSSProperties}>
                <span className="cg-orb mx-auto mb-4 h-14 w-14"><value.icon className="h-7 w-7" aria-hidden /></span>
                <h3 className="mb-2 text-lg font-black text-[var(--foreground)]">{value.title}</h3>
                <p className="text-sm font-medium text-[var(--muted-foreground)]">{value.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Get in touch */}
        <section className="cg-panel px-5 py-10 text-center sm:py-14">
          <span className="cg-orb mx-auto mb-4 h-14 w-14" style={{ '--c': '#60a5fa' } as React.CSSProperties}><Globe className="h-7 w-7" aria-hidden /></span>
          <h2 className="text-3xl font-black text-[var(--foreground)] sm:text-4xl">WANT TO HELP?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-base font-semibold text-[var(--muted-foreground)] sm:text-xl">
            Send a short note through the contact page about what you would like to work on and how much time you have.
          </p>
          <div className="pt-6">
            <Link href="/contact" className="cg-btn cg-go !min-h-12 !px-8 !text-base font-black">GET IN TOUCH</Link>
          </div>
        </section>
    </CareerShell>
  )
}
