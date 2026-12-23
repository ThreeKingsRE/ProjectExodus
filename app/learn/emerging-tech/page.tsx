import type { Metadata } from 'next'
import { Card, CardContent } from '@/components/ui/Card'
import { Citation } from '@/components/learn/Citation'
import { BackButton } from '@/components/navigation/BackButton'
import {
  Zap,
  Battery,
  Droplet,
  Sprout,
  Recycle,
  Brain,
  Leaf,
  Car,
  Factory,
  Wind,
  Sun,
  Rocket,
  TrendingUp,
  Award
} from 'lucide-react'
import Link from 'next/link'
import { SHOP_PAGES_LIVE } from '@/lib/features'

export const metadata: Metadata = { title: 'Emerging Technologies & Innovations | Project Exodus' }

export default function EmergingTechPage() {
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
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center shadow-theme-xl animate-pulse">
                <Rocket className="w-12 h-12 text-[var(--primary-foreground)]" />
              </div>
            </div>
            <h1 className="text-[var(--foreground)]" style={{
              fontSize: 'clamp(2rem, 8vw, 6rem)',
              fontWeight: 900,
              lineHeight: 1.1
            }}>
              EMERGING TECHNOLOGIES & INNOVATIONS
            </h1>
            <p className="text-2xl font-bold text-theme-muted max-w-3xl mx-auto">
              The <span style={{
                background: 'linear-gradient(135deg, var(--primary), var(--accent))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontWeight: 900
              }}>newer technologies</span> being developed to cut emissions, and how far along each one is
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
                <h2 className="text-4xl font-black mb-6 text-[var(--foreground)]">Overview</h2>
                <div className="space-y-6 text-lg font-medium text-theme-muted leading-relaxed">
                  <p>
                    This page covers five areas that get a lot of attention: carbon capture, batteries, green hydrogen, indoor farming and AI. Some are already in use. Others are still expensive or unproven at scale. Costs and project plans change quickly, so check the sources under each section before quoting a figure.
                  </p>
                  <p>
                    A 2018 report by the Global Commission on the Economy and Climate estimated that bold climate action could create <span className="font-bold text-[var(--foreground)]">over 65 million new low carbon jobs</span> in 2030 and deliver <span className="font-bold text-[var(--foreground)]">$26 trillion</span> in economic benefits through 2030. These are projections, not results.
                  </p>
                </div>

                <Citation
                  statistic="Jobs and economic estimates"
                  sources={[
                    {
                      title: "World Employment and Social Outlook 2018: Greening with Jobs",
                      author: "International Labour Organization",
                      organization: "ILO",
                      year: 2018,
                      url: "https://www.ilo.org/global/research/global-reports/weso/greening-with-jobs/lang--en/index.htm"
                    },
                    {
                      title: "Unlocking the Inclusive Growth Story of the 21st Century",
                      author: "Global Commission on the Economy and Climate",
                      organization: "New Climate Economy",
                      year: 2018,
                      url: "https://newclimateeconomy.report/"
                    }
                  ]}
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Carbon Capture & Storage */}
      <section className="py-24 bg-[var(--muted)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-6 mb-12">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[var(--primary)] to-[color-mix(in_srgb,var(--primary)_80%,black)] flex items-center justify-center shadow-theme-xl">
                <Factory className="w-10 h-10 text-[var(--primary-foreground)]" />
              </div>
              <div>
                <h2 className="text-5xl font-black text-[var(--foreground)]">CARBON CAPTURE & STORAGE (CCS)</h2>
                <p className="text-xl font-semibold text-theme-muted mt-2">Removing CO₂ directly from the atmosphere and industrial sources</p>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              <Card className="border-4 border-theme-primary">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-black mb-4 text-theme-primary">Direct Air Capture (DAC)</h3>
                  <div className="space-y-4 text-base font-medium text-theme-muted">
                    <p>
                      <span className="font-bold text-[var(--foreground)]">Climeworks&apos; Orca plant</span> in Iceland (2021) was designed to capture up to <span className="font-bold">4,000 tons of CO₂ a year</span>. The CO₂ is injected into basalt, where most of it turns to rock within about two years.
                    </p>
                    <p>
                      Its larger <span className="font-bold text-[var(--foreground)]">Mammoth plant</span> (2024) is designed for up to <span className="font-bold">36,000 tons a year</span>. The company aims for megaton scale capture by 2030.
                    </p>
                    <p className="text-theme-primary font-bold">
                      Direct air capture still costs several hundred dollars per ton. Many companies aim for about $100 per ton.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-4 border-theme-accent">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-black mb-4 text-theme-accent">Point Source Capture</h3>
                  <div className="space-y-4 text-base font-medium text-theme-muted">
                    <p>
                      <span className="font-bold text-[var(--foreground)]">Petra Nova</span> (Texas) captured CO₂ from part of a coal plant&apos;s exhaust starting in 2017. It was shut down in 2020 when oil prices fell and restarted in 2023, which shows how much these projects depend on economics.
                    </p>
                    <p>
                      <span className="font-bold text-[var(--foreground)]">Occidental</span>, which bought Carbon Engineering in 2023, is building a large direct air capture plant in Texas called Stratos.
                    </p>
                    <p className="text-theme-accent font-bold">
                      The IEA&apos;s net zero scenario relies on capturing billions of tons of CO₂ a year by 2050.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="mt-8">
              <Citation
                statistic="CCS costs and capacity projections"
                sources={[
                  {
                    title: "Direct Air Capture: A Key Technology for Net Zero",
                    author: "International Energy Agency",
                    organization: "IEA",
                    year: 2022,
                    url: "https://www.iea.org/reports/direct-air-capture"
                  },
                  {
                    title: "Climeworks Mammoth Plant Announcement",
                    author: "Climeworks AG",
                    organization: "Climeworks",
                    year: 2024,
                    url: "https://climeworks.com/news/mammoth-dac-plant"
                  },
                  {
                    title: "The Role of CCUS in Low Carbon Power Systems",
                    author: "International Energy Agency",
                    organization: "IEA CCUS Report",
                    year: 2020,
                    url: "https://www.iea.org/reports/ccus-in-clean-energy-transitions"
                  }
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Advanced Battery Technologies */}
      <section className="py-24 bg-[var(--background)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-6 mb-12">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[var(--accent)] to-[color-mix(in_srgb,var(--accent)_80%,black)] flex items-center justify-center shadow-theme-xl">
                <Battery className="w-10 h-10 text-[var(--primary-foreground)]" />
              </div>
              <div>
                <h2 className="text-5xl font-black text-[var(--foreground)]">ADVANCED BATTERY TECHNOLOGIES</h2>
                <p className="text-xl font-semibold text-theme-muted mt-2">Newer battery types being developed for cars and the grid</p>
              </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 mb-12">
              <Card className="border-4 border-theme-primary">
                <CardContent className="p-8">
                  <div className="text-4xl mb-4">🔋</div>
                  <h3 className="text-xl font-black mb-4 text-theme-primary">SOLID STATE BATTERIES</h3>
                  <div className="space-y-3 text-sm font-medium text-theme-muted">
                    <p>Companies such as <span className="font-bold text-[var(--foreground)]">QuantumScape</span> and Toyota are developing them</p>
                    <p>Could hold <span className="font-bold">more energy per kilogram</span> than today&apos;s lithium ion cells and charge faster</p>
                    <p className="text-theme-primary font-bold">Not yet in mass market cars as of 2024</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-4 border-theme-accent">
                <CardContent className="p-8">
                  <div className="text-4xl mb-4">🧂</div>
                  <h3 className="text-xl font-black mb-4 text-theme-accent">SODIUM ION BATTERIES</h3>
                  <div className="space-y-3 text-sm font-medium text-theme-muted">
                    <p><span className="font-bold text-[var(--foreground)]">CATL</span> launched commercial sodium ion cells: <span className="font-bold">160 Wh/kg energy density</span></p>
                    <p>Uses <span className="font-bold">cheaper, more common materials</span> than lithium ion, but stores less energy per kilogram</p>
                    <p className="text-theme-accent font-bold">Suited to grid storage and low cost cars</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-4 border-theme-secondary">
                <CardContent className="p-8">
                  <div className="text-4xl mb-4">🌊</div>
                  <h3 className="text-xl font-black mb-4 text-theme-secondary">FLOW BATTERIES</h3>
                  <div className="space-y-3 text-sm font-medium text-theme-muted">
                    <p><span className="font-bold text-[var(--foreground)]">ESS Inc.</span> says its iron flow batteries last for <span className="font-bold">tens of thousands of cycles</span></p>
                    <p>Bulky, so better for fixed sites than vehicles</p>
                    <p className="text-theme-secondary font-bold">Used for storing power over many hours</p>
                  </div>
                </CardContent>
              </Card>
            </div>


            <div className="mt-8">
              <Citation
                statistic="Battery technology advancements and market data"
                sources={[
                  {
                    title: "Battery Pack Prices Fall to an Average of $139/kWh",
                    author: "BloombergNEF",
                    organization: "Bloomberg New Energy Finance",
                    year: 2023,
                    url: "https://about.bnef.com/blog/battery-pack-prices-fall-to-an-average-of-139-kwh-but-rising-commodity-prices-start-to-bite/"
                  },
                  {
                    title: "QuantumScape Q4 2023 Results",
                    author: "QuantumScape Corporation",
                    organization: "QuantumScape",
                    year: 2024,
                    url: "https://ir.quantumscape.com/"
                  },
                  {
                    title: "Global EV Outlook 2023",
                    author: "International Energy Agency",
                    organization: "IEA",
                    year: 2023,
                    url: "https://www.iea.org/reports/global-ev-outlook-2023"
                  }
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Green Hydrogen */}
      <section className="py-24 bg-[var(--muted)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-6 mb-12">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[var(--secondary)] to-[color-mix(in_srgb,var(--secondary)_80%,black)] flex items-center justify-center shadow-theme-xl">
                <Droplet className="w-10 h-10 text-[var(--primary-foreground)]" />
              </div>
              <div>
                <h2 className="text-5xl font-black text-[var(--foreground)]">GREEN HYDROGEN</h2>
                <p className="text-xl font-semibold text-theme-muted mt-2">Clean fuel for heavy industry, aviation, and shipping</p>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 mb-8">
              <Card className="border-4 border-theme-primary">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-black mb-4 text-theme-primary">Why Green Hydrogen Matters</h3>
                  <div className="space-y-4 text-base font-medium text-theme-muted">
                    <p>
                      Sectors like steel, cement, aviation, and shipping account for <span className="font-bold text-[var(--foreground)]">a large share of global emissions</span> and are <span className="font-bold">hard to electrify</span>. Green hydrogen, made by splitting water with renewable electricity, could replace fossil fuels in some of them.
                    </p>
                    <p>
                      <span className="font-bold text-theme-primary">1 kg of H₂</span> holds <span className="font-bold">about 3 times more energy than gasoline</span> by weight, though it takes up far more space. Used in a fuel cell, its only exhaust is water.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-4 border-theme-accent">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-black mb-4 text-theme-accent">Large Planned Projects</h3>
                  <div className="space-y-4 text-base font-medium text-theme-muted">
                    <p>
                      <span className="font-bold text-[var(--foreground)]">NEOM Green Hydrogen</span> (Saudi Arabia): a plant under construction, planned to run on solar and wind power. It would be one of the largest of its kind.
                    </p>
                    <p>
                      <span className="font-bold text-[var(--foreground)]">Asian Renewable Energy Hub</span> (Australia): a proposed project that would use large wind and solar farms to make hydrogen for export. Plans have changed several times.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-4 border-theme-secondary bg-gradient-to-br from-[color-mix(in_srgb,var(--secondary)_10%,var(--background))] to-[var(--background)]">
              <CardContent className="p-10">
                <h3 className="text-3xl font-black mb-6 text-theme-secondary">Rough Costs</h3>
                <div className="space-y-4 text-lg font-medium text-theme-muted">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[var(--foreground)]">Today (2024):</span>
                    <span className="text-2xl font-black text-theme-secondary">$4 to 6/kg</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[var(--foreground)]">2030 Target:</span>
                    <span className="text-2xl font-black text-theme-primary">$1 to 2/kg</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[var(--foreground)]">Price Competitive with:</span>
                    <span className="font-bold">Grey hydrogen ($1 to 2/kg) + carbon tax</span>
                  </div>
                </div>
                <p className="mt-6 text-sm font-bold text-theme-muted">
                  These are rough ranges. Real costs depend heavily on the price of electricity and of electrolyzers.
                </p>
              </CardContent>
            </Card>

            <div className="mt-8">
              <Citation
                statistic="Green hydrogen costs and project data"
                sources={[
                  {
                    title: "The Future of Hydrogen",
                    author: "International Energy Agency",
                    organization: "IEA",
                    year: 2019,
                    url: "https://www.iea.org/reports/the-future-of-hydrogen"
                  },
                  {
                    title: "Global Hydrogen Review 2023",
                    author: "International Energy Agency",
                    organization: "IEA",
                    year: 2023,
                    url: "https://www.iea.org/reports/global-hydrogen-review-2023"
                  },
                  {
                    title: "Green Hydrogen Cost Reduction",
                    author: "International Renewable Energy Agency",
                    organization: "IRENA",
                    year: 2020,
                    url: "https://www.irena.org/publications/2020/Dec/Green-hydrogen-cost-reduction"
                  }
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vertical Farming & AgTech */}
      <section className="py-24 bg-[var(--background)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-6 mb-12">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[var(--primary)] to-[color-mix(in_srgb,var(--primary)_80%,black)] flex items-center justify-center shadow-theme-xl">
                <Sprout className="w-10 h-10 text-[var(--primary-foreground)]" />
              </div>
              <div>
                <h2 className="text-5xl font-black text-[var(--foreground)]">VERTICAL FARMING & AGTECH</h2>
                <p className="text-xl font-semibold text-theme-muted mt-2">Growing food indoors and using data to farm more precisely</p>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 mb-8">
              <Card className="border-4 border-theme-primary">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-black mb-4 text-theme-primary">Vertical Farming</h3>
                  <div className="space-y-4 text-base font-medium text-theme-muted">
                    <p>
                      Indoor farms such as <span className="font-bold text-[var(--foreground)]">AeroFarms</span> (New Jersey) grow leafy greens in stacked trays under LED light. They use <span className="font-bold">much less water and land</span> than field farms, by the companies&apos; own figures.
                    </p>
                    <p>
                      They can grow <span className="font-bold">year round near cities</span>, but electricity for lighting is expensive. AeroFarms filed for bankruptcy in 2023, and other indoor farm companies have struggled too.
                    </p>
                    <p className="text-theme-primary font-bold">
                      Best suited to fast growing greens and herbs, not staple crops.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-4 border-theme-accent">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-black mb-4 text-theme-accent">Precision Agriculture AI</h3>
                  <div className="space-y-4 text-base font-medium text-theme-muted">
                    <p>
                      <span className="font-bold text-[var(--foreground)]">John Deere's See & Spray</span> uses cameras to spray herbicide only where it sees weeds, which <span className="font-bold">cuts the amount of chemical used</span>.
                    </p>
                    <p>
                      Farm software such as <span className="font-bold text-[var(--foreground)]">Climate FieldView</span> combines satellite images and field data to help plan planting, watering and fertilizer.
                    </p>
                    <p className="text-theme-accent font-bold">
                      Self driving tractors are being tested to reduce labor needs.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>


            <div className="mt-8">
              <Citation
                statistic="Vertical farming and AgTech impact data"
                sources={[
                  {
                    title: "Vertical Farming Market Size Report 2030",
                    author: "Grand View Research",
                    organization: "Grand View Research",
                    year: 2023,
                    url: "https://www.grandviewresearch.com/industry-analysis/vertical-farming-market"
                  },
                  {
                    title: "AeroFarms Technology White Paper",
                    author: "AeroFarms",
                    organization: "AeroFarms Inc.",
                    year: 2023,
                    url: "https://www.aerofarms.com/technology/"
                  },
                  {
                    title: "Digital Agriculture and the Transformation of Food Systems",
                    author: "Food and Agriculture Organization",
                    organization: "FAO",
                    year: 2022,
                    url: "https://www.fao.org/digital-agriculture/en/"
                  }
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* AI for Climate */}
      <section className="py-24 bg-[var(--muted)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-6 mb-12">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[var(--accent)] to-[color-mix(in_srgb,var(--accent)_80%,black)] flex items-center justify-center shadow-theme-xl">
                <Brain className="w-10 h-10 text-[var(--primary-foreground)]" />
              </div>
              <div>
                <h2 className="text-5xl font-black text-[var(--foreground)]">AI & MACHINE LEARNING FOR CLIMATE</h2>
                <p className="text-xl font-semibold text-theme-muted mt-2">Artificial intelligence accelerating climate solutions across all sectors</p>
              </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 mb-8">
              <Card className="border-4 border-theme-primary">
                <CardContent className="p-8">
                  <div className="text-4xl mb-4">🔬</div>
                  <h3 className="text-xl font-black mb-4 text-theme-primary">Materials Discovery</h3>
                  <div className="space-y-3 text-sm font-medium text-theme-muted">
                    <p><span className="font-bold text-[var(--foreground)]">Google DeepMind&apos;s GNoME</span> (2023) predicted about <span className="font-bold">2.2 million new crystal structures</span>, of which roughly 380,000 were judged likely to be stable</p>
                    <p>Other labs have since made a few hundred of them. Whether they prove useful for batteries or solar cells is still being tested</p>
                    <p className="text-theme-primary font-bold">Can narrow down which materials are worth testing in a lab</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-4 border-theme-accent">
                <CardContent className="p-8">
                  <div className="text-4xl mb-4">🌐</div>
                  <h3 className="text-xl font-black mb-4 text-theme-accent">Grid Optimization</h3>
                  <div className="space-y-3 text-sm font-medium text-theme-muted">
                    <p><span className="font-bold text-[var(--foreground)]">Google DeepMind</span> AI reduced data center cooling energy by <span className="font-bold">40%</span></p>
                    <p>Grid operators use forecasting software to plan for changing wind and solar output</p>
                    <p className="text-theme-accent font-bold">Better forecasts mean less backup power is needed</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-4 border-theme-secondary">
                <CardContent className="p-8">
                  <div className="text-4xl mb-4">🌍</div>
                  <h3 className="text-xl font-black mb-4 text-theme-secondary">Climate Modeling</h3>
                  <div className="space-y-3 text-sm font-medium text-theme-muted">
                    <p><span className="font-bold text-[var(--foreground)]">Microsoft&apos;s AI for Earth</span> program (2017) committed $50 million over five years to AI projects on climate and nature</p>
                    <p>Machine learning weather models such as Google DeepMind&apos;s GraphCast (2023) have <span className="font-bold">matched or beaten</span> traditional forecasts on many measures</p>
                    <p className="text-theme-secondary font-bold">Satellite images and AI can flag new deforestation within days</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-4 border-theme-primary bg-gradient-to-br from-[color-mix(in_srgb,var(--primary)_10%,var(--background))] to-[var(--background)]">
              <CardContent className="p-10">
                <h3 className="text-3xl font-black mb-6 text-theme-primary">AI Climate Impact Projections</h3>
                <p className="text-lg font-medium text-theme-muted mb-6">
                  A 2019 report by PwC for Microsoft estimated that AI used for environmental purposes could cut global greenhouse gas emissions by <span className="font-black text-2xl text-[var(--foreground)]">up to 4% by 2030</span>, or about <span className="font-bold text-[var(--foreground)]">2.4 Gt CO₂e</span>. That is a modelled estimate, not a measured result.
                </p>
              </CardContent>
            </Card>

            <div className="mt-8">
              <Citation
                statistic="AI for climate applications and impact"
                sources={[
                  {
                    title: "How AI Can Enable a Sustainable Future",
                    author: "PwC UK",
                    organization: "PwC",
                    year: 2023,
                    url: "https://www.pwc.co.uk/services/sustainability-climate-change/insights/how-ai-future-can-enable-sustainable-future.html"
                  },
                  {
                    title: "GNoME: Scaling Deep Learning for Materials Discovery",
                    author: "Google DeepMind",
                    organization: "DeepMind",
                    year: 2023,
                    url: "https://deepmind.google/discover/blog/millions-of-new-materials-discovered-with-deep-learning/"
                  },
                  {
                    title: "AI for Earth: Empowering Conservation",
                    author: "Microsoft Corporation",
                    organization: "Microsoft",
                    year: 2023,
                    url: "https://www.microsoft.com/en-us/ai/ai-for-earth"
                  }
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links Grid */}
      <section className="py-24 bg-[var(--background)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-5xl font-black text-center mb-16 text-[var(--foreground)]">OTHER AREAS TO READ ABOUT</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Recycle, title: 'Circular Economy Tech', desc: 'Chemical recycling, bio plastics' },
                { icon: Car, title: 'Clean Transportation', desc: 'EVs, hydrogen trucks, SAF' },
                { icon: Sun, title: 'Next Gen Solar', desc: 'Perovskites, tandem cells' },
                { icon: Wind, title: 'Offshore Wind', desc: 'Floating turbines, 15+ MW units' },
              ].map((item, i) => (
                <Card key={i} className="border-4 border-theme-accent hover:scale-105 transition-transform cursor-pointer">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-[var(--accent)] to-[color-mix(in_srgb,var(--accent)_80%,black)] flex items-center justify-center">
                      <item.icon className="w-8 h-8 text-[var(--primary-foreground)]" />
                    </div>
                    <h3 className="text-lg font-black mb-2 text-[var(--foreground)]">{item.title}</h3>
                    <p className="text-sm font-medium text-theme-muted">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-gradient-to-br from-[var(--primary)] via-[var(--accent)] to-[var(--secondary)] text-[var(--primary-foreground)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-6xl font-black">WHERE TO GO NEXT</h2>
            <p className="text-2xl font-semibold">
              Most of these technologies are still early. Your own footprint is something you can measure today.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              {SHOP_PAGES_LIVE && (
                <Link href="/products">
                  <button className="text-xl px-12 py-8 bg-[var(--primary-foreground)] text-[var(--primary)] hover:opacity-90 font-black shadow-2xl rounded-xl">
                    EXPLORE SUSTAINABLE PRODUCTS
                  </button>
                </Link>
              )}
              <Link href="/tools/carbon-calculator">
                <button className="text-xl px-12 py-8 border-4 border-[var(--primary-foreground)] text-[var(--primary-foreground)] hover:bg-[var(--primary-foreground)] hover:text-[var(--primary)] font-black rounded-xl">
                  CARBON CALCULATOR
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
