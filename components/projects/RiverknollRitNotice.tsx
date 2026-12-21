import { ExternalLink } from 'lucide-react'

const RIT_PAGE = 'https://www.rit.edu/housing/riverknoll'
const RIT_FAQ = 'https://help.rit.edu/sp?id=kb_article&sysparm_article=KB0046252'

const link = 'font-semibold underline underline-offset-4 hover:text-[var(--init-accink)]'

/**
 * What RIT has publicly announced about Riverknoll, next to what this plan proposes.
 * Every RIT fact is quoted from RIT's page and dated; the plan's dates are labeled as a proposal.
 */
export function RiverknollRitNotice() {
  const steps = [
    { when: 'Spring 2027', what: 'RIT closes Riverknoll', note: 'Announced by RIT', tone: 'rit' },
    { when: '2027 to 2029', what: 'Where do residents live?', note: 'The question this plan starts with', tone: 'gap' },
    { when: 'Fall 2029', what: 'First new homes open', note: 'Our proposed pilot', tone: 'plan' },
    { when: 'Fall 2031', what: 'Last new homes open', note: 'Our proposal', tone: 'plan' },
  ] as const
  return (
    <section id="rit-announcement" aria-labelledby="rit-announcement-title" className="scroll-mt-24 rounded-2xl border border-[var(--init-line)] bg-[var(--init-tint)] p-4 sm:p-6">
      <h2 id="rit-announcement-title" className="mb-2">What RIT has announced</h2>
      <blockquote className="border-l-4 border-[var(--init-acc)] pl-3 text-base font-semibold leading-7 text-[var(--init-ink)] sm:text-lg">
        “Riverknoll will permanently close at the end of the spring 2027 semester.”
      </blockquote>
      <p className="mt-2 text-xs text-[var(--init-mut)] sm:text-sm">
        From <a href={RIT_PAGE} target="_blank" rel="noopener noreferrer" title="RIT Housing's Riverknoll page (opens in a new tab)" className={link}>RIT Housing’s Riverknoll page<ExternalLink size={12} className="ml-1 inline" aria-hidden="true" /></a>, read December 21, 2026. RIT says it is “thoughtfully evaluating alternative housing opportunities” for current residents, and points to its{' '}
        <a href={RIT_FAQ} target="_blank" rel="noopener noreferrer" title="RIT's Riverknoll closure FAQ (opens in a new tab)" className={link}>Riverknoll FAQ<ExternalLink size={12} className="ml-1 inline" aria-hidden="true" /></a>. RIT can change its page, so check it for the latest.
      </p>

      <ol aria-label="Timeline: RIT's announced closure and this plan's proposed dates" className="mt-4 grid gap-2 sm:grid-cols-4">
        {steps.map(step => (
          <li key={step.when} className={`rounded-xl border p-3 ${step.tone === 'gap' ? 'border-dashed border-[var(--init-acc)] bg-[var(--init-bg)]' : 'border-[var(--init-line)] bg-[var(--init-bg)]'}`}>
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--init-accink)]">{step.when}</p>
            <p className="mt-0.5 text-sm font-semibold text-[var(--init-ink)]">{step.what}</p>
            <p className="mt-0.5 text-xs text-[var(--init-mut)]">{step.note}</p>
          </li>
        ))}
      </ol>

      <p className="mt-4 text-sm leading-6 text-[var(--init-ink)] sm:text-base sm:leading-7">
        That leaves about two years between the closure and the first new homes. If you live at Riverknoll, we want to hear what you need during that time.
      </p>
      <p className="mt-2 text-xs leading-5 text-[var(--init-mut)] sm:text-sm">
        Our dates are a proposal, not a promise. This is an independent student plan that needs RIT’s approval and funding, and RIT’s replies below say it has no plans to build more student housing right now.
      </p>
    </section>
  )
}
