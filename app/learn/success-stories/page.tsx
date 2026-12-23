import type { Metadata } from 'next'
import type { ComponentType } from 'react'
import { Card, CardContent } from '@/components/ui/Card'
import { Citation } from '@/components/learn/Citation'
import { BackButton } from '@/components/navigation/BackButton'
import {
  Building2,
  Factory,
  Sprout,
  Home,
  Globe,
  TrendingUp,
  Award,
  Target,
  Zap,
  Heart
} from 'lucide-react'
import Link from 'next/link'
import { BackLink } from '@/components/navigation/BackLink'

export const metadata: Metadata = { title: 'Case Studies | Project Exodus' }

type Tone = 'primary' | 'accent' | 'secondary'

interface Story {
  name: string
  summary: string
  points: { label: string; text: string }[]
  note?: string
  tone: Tone
  icon?: ComponentType<{ className?: string }>
}

const TONE = {
  primary: { border: 'border-theme-primary', text: 'text-theme-primary', bar: 'border-theme-primary', bg: 'from-[var(--primary)] to-[color-mix(in_srgb,var(--primary)_80%,black)]' },
  accent: { border: 'border-theme-accent', text: 'text-theme-accent', bar: 'border-theme-accent', bg: 'from-[var(--accent)] to-[color-mix(in_srgb,var(--accent)_80%,black)]' },
  secondary: { border: 'border-theme-secondary', text: 'text-theme-secondary', bar: 'border-theme-secondary', bg: 'from-[var(--secondary)] to-[color-mix(in_srgb,var(--secondary)_80%,black)]' },
} as const

const companies: Story[] = [
  {
    name: 'PATAGONIA',
    tone: 'primary',
    icon: Building2,
    summary: 'An outdoor clothing company that built environmental giving into how it runs.',
    points: [
      { label: 'Giving', text: 'Has given 1% of sales to environmental groups since 1985, and cofounded the 1% for the Planet network in 2002.' },
      { label: 'Materials', text: 'Switched all of its cotton to organic cotton in 1996.' },
      { label: 'Repair', text: 'Its Worn Wear program repairs, trades in and resells used Patagonia clothing.' },
      { label: 'Ownership', text: 'In 2022 the founding family moved ownership to a trust and a nonprofit, so profits not reinvested in the company go to environmental work.' },
    ],
    note: 'Mission statement since 2018: "We\'re in business to save our home planet."',
  },
  {
    name: 'INTERFACE',
    tone: 'accent',
    icon: Factory,
    summary: 'A carpet tile maker that set itself a public zero impact goal in the 1990s.',
    points: [
      { label: 'Mission Zero', text: 'Set a goal in 1994 to have no negative impact on the environment by 2020, then replaced it with a carbon focused goal called Climate Take Back.' },
      { label: 'Recycled nets', text: 'Through the Net Works program it bought discarded fishing nets from coastal communities and recycled them into carpet yarn.' },
      { label: 'Carbon', text: 'Built a prototype carpet tile designed to store more carbon than its production released.' },
    ],
    note: 'Figures on savings and emissions cuts come from the company\'s own reports. Read them as company claims.',
  },
  {
    name: 'ØRSTED',
    tone: 'secondary',
    icon: Zap,
    summary: 'A Danish energy company that moved from fossil fuels to wind power.',
    points: [
      { label: 'Change of business', text: 'Formerly DONG Energy (Danish Oil and Natural Gas). It sold its oil and gas business and renamed itself Ørsted in 2017.' },
      { label: 'Offshore wind', text: 'Now one of the largest builders and operators of offshore wind farms.' },
      { label: 'Coal', text: 'Set a target to stop using coal for power and heat, and has closed or converted most of its coal plants.' },
    ],
    note: 'Ranked first in the Corporate Knights Global 100 list of sustainable companies in 2020.',
  },
  {
    name: 'UNILEVER',
    tone: 'primary',
    icon: TrendingUp,
    summary: 'A consumer goods company that ran a ten year sustainability plan from 2010 to 2020.',
    points: [
      { label: 'Sustainable Living Plan', text: 'Set public targets on emissions, water, waste and sourcing for 2010 to 2020, and reported on them each year.' },
      { label: 'Brand growth', text: 'Unilever reported that in 2018 its "Sustainable Living Brands" grew 69% faster than the rest of the business.' },
      { label: 'Waste', text: 'Reports that its factories have sent no nonhazardous waste to landfill since 2015.' },
    ],
    note: 'These are the company\'s own figures, not independent audits.',
  },
]

const cities: Story[] = [
  {
    name: 'COPENHAGEN, DENMARK',
    tone: 'primary',
    summary: 'Set a goal in 2012 to become carbon neutral by 2025.',
    points: [
      { label: 'Cycling', text: 'Biking is the most common way to get to work or school in the city.' },
      { label: 'Heating', text: 'Almost every building is on the district heating network, fed partly by waste to energy and biomass plants.' },
      { label: 'Status', text: 'In 2022 the city said it would likely miss the 2025 date, mainly because a carbon capture project at its waste to energy plant was delayed.' },
    ],
  },
  {
    name: 'REYKJAVIK, ICELAND',
    tone: 'accent',
    summary: 'Runs on a power grid that is almost entirely hydro and geothermal.',
    points: [
      { label: 'Electricity', text: 'Nearly all of Iceland\'s electricity comes from hydropower and geothermal plants.' },
      { label: 'Heating', text: 'About nine in ten homes in Iceland are heated with geothermal hot water.' },
      { label: 'Carbon capture', text: 'Nearby, the Climeworks Orca plant (2021) captures CO₂ from the air and Carbfix injects it into basalt, where it turns to stone. Orca was designed for about 4,000 tonnes a year.' },
    ],
  },
  {
    name: 'VANCOUVER, CANADA',
    tone: 'secondary',
    summary: 'Set out to become the "greenest city in the world" with a 2011 action plan.',
    points: [
      { label: 'Plans', text: 'Followed the Greenest City Action Plan (2011) with a Climate Emergency Action Plan in 2020.' },
      { label: 'Buildings', text: 'Its Zero Emissions Building Plan tightens the rules for new buildings step by step.' },
      { label: 'Transport', text: 'Aims to shift more trips to walking, cycling and transit.' },
    ],
  },
  {
    name: 'SINGAPORE',
    tone: 'primary',
    summary: 'A dense city state with little land or fresh water of its own.',
    points: [
      { label: 'NEWater', text: 'Treats used water to drinking standard. The national water agency says NEWater can meet up to 40% of current demand.' },
      { label: 'Solar', text: 'The Singapore Green Plan 2030 targets at least 2 gigawatt peak of solar by 2030.' },
      { label: 'Buildings', text: 'Aims to have 80% of buildings (by floor area) certified under its Green Mark scheme by 2030.' },
    ],
  },
]

const farms: Story[] = [
  {
    name: 'WHITE OAK PASTURES (Georgia, USA)',
    tone: 'primary',
    summary: 'A family farm using rotational, multispecies grazing.',
    points: [
      { label: 'Study', text: 'A 2019 life cycle assessment by the consulting firm Quantis estimated that the farm\'s grass fed beef had net emissions of about -3.5 kg CO₂e per kg of meat, because carbon stored in the soil outweighed the herd\'s emissions.' },
      { label: 'Practices', text: 'Cattle, sheep, pigs and poultry rotate across pasture. No synthetic fertilizer.' },
      { label: 'Caveat', text: 'This is one farm and one study. Soil carbon gains can slow down as soils fill up, so the result may not hold over decades.' },
    ],
  },
  {
    name: 'BROWN\'S RANCH (North Dakota, USA)',
    tone: 'accent',
    summary: 'A ranch known for no till farming, cover crops and grazing.',
    points: [
      { label: 'Approach', text: 'Stopped tilling, planted diverse cover crops and grazed livestock on cropland.' },
      { label: 'Results', text: 'The rancher reports large gains in soil organic matter and in how fast rain soaks into the soil, along with lower fertilizer and pesticide costs.' },
      { label: 'Caveat', text: 'These are the farm\'s own measurements, described in the book Dirt to Soil.' },
    ],
  },
]

const buildings: Story[] = [
  {
    name: 'BULLITT CENTER (Seattle, USA)',
    tone: 'primary',
    summary: 'A six story office building opened in 2013 and certified under the Living Building Challenge in 2015.',
    points: [
      { label: 'Energy', text: 'A rooftop solar array is sized to produce at least as much electricity as the building uses over a year.' },
      { label: 'Water', text: 'Collects rainwater on site and uses composting toilets.' },
      { label: 'Materials', text: 'Built to avoid materials on the Living Building Challenge "Red List" of harmful chemicals.' },
    ],
  },
  {
    name: 'THE EDGE (Amsterdam, Netherlands)',
    tone: 'accent',
    summary: 'An office building that received one of the highest BREEAM scores on record when it was rated in 2016.',
    points: [
      { label: 'Energy', text: 'Solar panels on the roof and south facade, plus more panels off site.' },
      { label: 'Sensors', text: 'Thousands of sensors adjust lighting, heating and cooling to how the space is being used.' },
      { label: 'Storage', text: 'Stores warm and cold water in an aquifer deep underground for heating and cooling across the seasons.' },
    ],
  },
]

function StoryCard({ story }: { story: Story }) {
  const t = TONE[story.tone]
  const Icon = story.icon
  return (
    <Card className={`border-4 ${t.border}`}>
      <CardContent className="p-8">
        {Icon ? (
          <div className="flex items-center gap-4 mb-6">
            <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${t.bg} flex items-center justify-center`}>
              <Icon className="w-8 h-8 text-[var(--primary-foreground)]" />
            </div>
            <h3 className={`text-2xl font-black ${t.text}`}>{story.name}</h3>
          </div>
        ) : (
          <h3 className={`text-2xl font-black mb-4 ${t.text}`}>{story.name}</h3>
        )}
        <div className="space-y-4 text-base font-medium text-theme-muted">
          <p className="text-lg font-bold text-[var(--foreground)]">{story.summary}</p>
          {story.points.map((p) => (
            <p key={p.label}>
              <span className={`font-bold ${t.text}`}>{p.label}:</span> {p.text}
            </p>
          ))}
          {story.note && (
            <p className={`mt-4 p-4 bg-[var(--muted)] rounded-lg border-l-4 ${t.bar}`}>
              <span className="font-bold text-[var(--foreground)]">{story.note}</span>
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

function SectionHeader({ icon: Icon, tone, title, subtitle }: { icon: ComponentType<{ className?: string }>; tone: Tone; title: string; subtitle: string }) {
  return (
    <div className="flex items-center gap-6 mb-12">
      <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${TONE[tone].bg} flex items-center justify-center shadow-theme-xl`}>
        <Icon className="w-10 h-10 text-[var(--primary-foreground)]" />
      </div>
      <div>
        <h2 className="text-5xl font-black text-[var(--foreground)]">{title}</h2>
        <p className="text-xl font-semibold text-theme-muted mt-2">{subtitle}</p>
      </div>
    </div>
  )
}

export default function SuccessStoriesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-32 bg-gradient-to-br from-[color-mix(in_srgb,var(--primary)_15%,var(--background))] via-[color-mix(in_srgb,var(--accent)_15%,var(--background))] to-[color-mix(in_srgb,var(--secondary)_15%,var(--background))] relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <BackButton label="Back to Learn" fallbackUrl="/learn" />
          </div>
          <div className="max-w-5xl mx-auto text-center space-y-8">
            <div className="inline-block">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center shadow-theme-xl">
                <Award className="w-12 h-12 text-[var(--primary-foreground)]" />
              </div>
            </div>
            <h1 className="text-[var(--foreground)]" style={{
              fontSize: 'clamp(2rem, 8vw, 6rem)',
              fontWeight: 900,
              lineHeight: 1.1
            }}>
              CASE STUDIES
            </h1>
            <p className="text-2xl font-bold text-theme-muted max-w-3xl mx-auto">
              Short notes on companies, cities, farms and buildings that have tried to cut their environmental impact
            </p>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-24 bg-[var(--background)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card className="border-4 border-theme-primary">
              <CardContent className="p-12">
                <h2 className="text-4xl font-black mb-6 text-[var(--foreground)]">How to read these</h2>
                <div className="space-y-6 text-lg font-medium text-theme-muted leading-relaxed">
                  <p>
                    Each card sums up what an organization did and what it reports. Much of the data comes from the organizations themselves, so treat it as their claim, not as proof. Where a goal was missed or a result is disputed, we say so.
                  </p>
                  <p>
                    The sources are listed under each section. Check them before you quote a figure.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Companies */}
      <section className="py-24 bg-[var(--muted)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <SectionHeader icon={Factory} tone="primary" title="COMPANIES" subtitle="Businesses that made sustainability part of their strategy" />
            <div className="grid lg:grid-cols-2 gap-8">
              {companies.map((s) => <StoryCard key={s.name} story={s} />)}
            </div>
            <div className="mt-8">
              <Citation
                statistic="Company programs and reported results"
                sources={[
                  { title: 'Environmental & Social Footprint', author: 'Patagonia Inc.', organization: 'Patagonia', year: 2022, url: 'https://www.patagonia.com/our-footprint/' },
                  { title: 'Sustainability reports', author: 'Interface Inc.', organization: 'Interface', year: 2023, url: 'https://www.interface.com/' },
                  { title: 'Sustainability', author: 'Ørsted A/S', organization: 'Ørsted', year: 2023, url: 'https://orsted.com/en/sustainability' },
                  { title: 'Global 100 ranking', author: 'Corporate Knights', organization: 'Corporate Knights', year: 2020, url: 'https://www.corporateknights.com/' },
                  { title: 'Unilever Sustainable Living Plan', author: 'Unilever PLC', organization: 'Unilever', year: 2020, url: 'https://www.unilever.com/planet-and-society/' },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Cities */}
      <section className="py-24 bg-[var(--background)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <SectionHeader icon={Globe} tone="accent" title="CITIES" subtitle="City climate plans, including one that is running behind" />
            <div className="grid lg:grid-cols-2 gap-8">
              {cities.map((s) => <StoryCard key={s.name} story={s} />)}
            </div>
            <div className="mt-8">
              <Citation
                statistic="City climate plans"
                sources={[
                  { title: 'CPH 2025 Climate Plan', author: 'City of Copenhagen', organization: 'Copenhagen Municipality', year: 2012, url: 'https://www.kk.dk/' },
                  { title: 'Climate Emergency Action Plan', author: 'City of Vancouver', organization: 'City of Vancouver', year: 2020, url: 'https://vancouver.ca/green-vancouver/climate-action.aspx' },
                  { title: 'Singapore Green Plan 2030', author: 'Government of Singapore', organization: 'Singapore Government', year: 2021, url: 'https://www.greenplan.gov.sg/' },
                  { title: 'NEWater', author: 'PUB, Singapore\'s National Water Agency', organization: 'PUB', year: 2023, url: 'https://www.pub.gov.sg/' },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Farms */}
      <section className="py-24 bg-[var(--muted)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <SectionHeader icon={Sprout} tone="secondary" title="REGENERATIVE FARMS" subtitle="Two well known farms and what they report" />
            <div className="grid lg:grid-cols-2 gap-8">
              {farms.map((s) => <StoryCard key={s.name} story={s} />)}
            </div>
            <div className="mt-8">
              <Citation
                statistic="Farm carbon and soil data"
                sources={[
                  { title: 'Carbon Footprint Evaluation of Regenerative Grazing at White Oak Pastures', author: 'Quantis', organization: 'Quantis', year: 2019, url: 'https://whiteoakpastures.com/' },
                  { title: 'Dirt to Soil: One Family\'s Journey into Regenerative Agriculture', author: 'Gabe Brown', organization: 'Chelsea Green Publishing', year: 2018, url: 'https://www.chelseagreen.com/product/dirt-to-soil/' },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Buildings */}
      <section className="py-24 bg-[var(--background)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <SectionHeader icon={Home} tone="primary" title="LOW ENERGY BUILDINGS" subtitle="Two office buildings designed to use very little energy" />
            <div className="grid lg:grid-cols-2 gap-8">
              {buildings.map((s) => <StoryCard key={s.name} story={s} />)}
            </div>
            <div className="mt-8">
              <Citation
                statistic="Building design and performance"
                sources={[
                  { title: 'The Building', author: 'Bullitt Center', organization: 'Bullitt Foundation', year: 2023, url: 'https://bullittcenter.org/' },
                  { title: 'Living Building Challenge', author: 'International Living Future Institute', organization: 'ILFI', year: 2023, url: 'https://living-future.org/' },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Takeaways */}
      <section className="py-24 bg-[var(--muted)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card className="border-4 border-theme-primary">
              <CardContent className="p-12">
                <div className="flex items-center gap-4 mb-8">
                  <Target className="w-12 h-12 text-theme-primary" />
                  <h2 className="text-4xl font-black text-[var(--foreground)]">KEY TAKEAWAYS</h2>
                </div>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <Heart className="w-6 h-6 text-theme-primary flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-black text-lg mb-2 text-[var(--foreground)]">Long term goals matter</h3>
                      <p className="text-theme-muted font-medium">Most of these changes took a decade or more of steady work.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <TrendingUp className="w-6 h-6 text-theme-primary flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-black text-lg mb-2 text-[var(--foreground)]">Check who is reporting</h3>
                      <p className="text-theme-muted font-medium">Company and city figures are often self reported. Independent studies are rarer and worth looking for.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Globe className="w-6 h-6 text-theme-primary flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-black text-lg mb-2 text-[var(--foreground)]">Local conditions shape results</h3>
                      <p className="text-theme-muted font-medium">Iceland has geothermal heat and Singapore has almost no fresh water. What works in one place may not transfer.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Award className="w-6 h-6 text-theme-primary flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-black text-lg mb-2 text-[var(--foreground)]">Targets can slip</h3>
                      <p className="text-theme-muted font-medium">Copenhagen&apos;s 2025 goal shows that public targets are useful even when they are missed.</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-gradient-to-br from-[var(--primary)] via-[var(--accent)] to-[var(--secondary)] text-[var(--primary-foreground)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-6xl font-black">WHERE TO GO NEXT</h2>
            <p className="text-2xl font-semibold">
              Estimate your own footprint, or go back to the topic books.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link href="/tools/carbon-calculator">
                <button className="text-xl px-12 py-8 bg-[var(--primary-foreground)] text-[var(--primary)] hover:opacity-90 font-black shadow-2xl rounded-xl">
                  CARBON CALCULATOR
                </button>
              </Link>
              <BackLink href="/learn">
                <button className="text-xl px-12 py-8 border-4 border-[var(--primary-foreground)] text-[var(--primary-foreground)] hover:bg-[var(--primary-foreground)] hover:text-[var(--primary)] font-black rounded-xl">
                  BACK
                </button>
              </BackLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
