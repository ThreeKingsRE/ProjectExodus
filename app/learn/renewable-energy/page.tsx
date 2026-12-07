import { Card, CardContent } from '@/components/ui/Card'
import { ACCREDITATION_ENABLED } from '@/lib/learning/accreditation'
import { Button } from '@/components/ui/Button'
import { Citation } from '@/components/learn/Citation'
import { BackButton } from '@/components/navigation/BackButton'
import { Zap, Sun, Wind, Battery, TrendingUp, DollarSign, Leaf, Home, Factory, CheckCircle, GraduationCap, BookOpen, Award, Clock, Target, FileText, Users, Shield } from 'lucide-react'
import Link from 'next/link'
import { SHOP_PAGES_LIVE } from '@/lib/features'

export default function RenewableEnergyPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-32 bg-gradient-to-br from-[color-mix(in_srgb,var(--primary)_20%,var(--background))] via-[var(--background)] to-[color-mix(in_srgb,var(--accent)_20%,var(--background))] relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <BackButton label="Back to Learn" fallbackUrl="/learn" />
          </div>
          <div className="max-w-5xl mx-auto text-center space-y-8">
            <div className="text-7xl mb-6">⚡</div>
            <h1 className="text-[var(--foreground)]" style={{
              fontSize: 'clamp(2rem, 9vw, 6rem)',
              fontWeight: 900,
              lineHeight: 1
            }}>
              RENEWABLE ENERGY
            </h1>
            <p className="text-2xl font-bold text-theme-muted max-w-3xl mx-auto">
              How solar, wind, storage and other low-carbon sources work, what they cost, and where they fit on a <span style={{
                background: 'linear-gradient(135deg, var(--primary), var(--accent))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontWeight: 900
              }}>modern power grid</span>
            </p>
          </div>
        </div>
      </section>

      {/* Overview Stats */}
      <section className="py-20 bg-[var(--background)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="border-4 border-theme-primary bg-gradient-to-br from-[color-mix(in_srgb,var(--primary)_10%,var(--background))] to-[var(--background)]">
              <CardContent className="p-8 text-center">
                <TrendingUp className="w-12 h-12 text-theme-primary mx-auto mb-4" />
                <div className="text-5xl font-black text-theme-primary mb-2">~30%</div>
                <p className="font-bold text-[var(--foreground)] mb-2">Global Electricity from Renewables (2023)</p>
                <p className="text-sm text-theme-muted">Up from about 20% in 2011</p>
              </CardContent>
            </Card>
            <Card className="border-4 border-theme-accent bg-gradient-to-br from-[color-mix(in_srgb,var(--accent)_10%,var(--background))] to-[var(--background)]">
              <CardContent className="p-8 text-center">
                <DollarSign className="w-12 h-12 text-theme-accent mx-auto mb-4" />
                <div className="text-5xl font-black text-theme-accent mb-2">~$1.8T</div>
                <p className="font-bold text-[var(--foreground)] mb-2">Global Clean Energy Investment (2023, IEA estimate)</p>
                <p className="text-sm text-theme-muted">The highest on record at the time</p>
              </CardContent>
            </Card>
            <Card className="border-4 border-theme-secondary bg-gradient-to-br from-[color-mix(in_srgb,var(--secondary)_10%,var(--background))] to-[var(--background)]">
              <CardContent className="p-8 text-center">
                <Leaf className="w-12 h-12 text-theme-secondary mx-auto mb-4" />
                <div className="text-5xl font-black text-theme-secondary mb-2">Cheapest</div>
                <p className="font-bold text-[var(--foreground)] mb-2">New Power in Many Countries</p>
                <p className="text-sm text-theme-muted">New solar and onshore wind often cost less than new fossil plants (IRENA)</p>
              </CardContent>
            </Card>
          </div>
          <Citation
            statistic="Global renewable energy statistics"
            sources={[
              {
                title: "Renewable Energy Statistics 2024",
                author: "International Renewable Energy Agency (IRENA)",
                organization: "IRENA",
                year: 2024,
                url: "https://www.irena.org/Publications/2024/Jul/Renewable-energy-statistics-2024"
              },
              {
                title: "World Energy Investment 2024",
                author: "International Energy Agency",
                organization: "IEA",
                year: 2024,
                url: "https://www.iea.org/reports/world-energy-investment-2024"
              },
              {
                title: "Global Status Report 2024",
                author: "REN21",
                organization: "Renewable Energy Policy Network for the 21st Century",
                year: 2024,
                url: "https://www.ren21.net/gsr-2024/"
              }
            ]}
          />
        </div>
      </section>

      {/* ACE Accreditation & Course Information — paused until accreditation is finalized (see lib/learning/accreditation.ts) */}
      {ACCREDITATION_ENABLED && (
      <section className="py-20 bg-gradient-to-br from-[color-mix(in_srgb,var(--secondary)_8%,var(--background))] to-[var(--background)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[color-mix(in_srgb,var(--primary)_15%,var(--background))] border-2 border-theme-primary mb-6">
                <GraduationCap className="w-5 h-5 text-theme-primary" />
                <span className="text-sm font-bold text-theme-primary uppercase tracking-wider">ACE Credit Recommended Course</span>
              </div>
              <h2 className="text-4xl font-black text-[var(--foreground)] mb-4">
                Renewable Energy Systems: Technology, Policy, and Integration
              </h2>
              <p className="text-lg text-theme-muted max-w-3xl mx-auto">
                A comprehensive upper-division course designed for ACE (American Council on Education) credit recommendation in partnership with the Golisano Institute for Sustainability at Rochester Institute of Technology.
              </p>
            </div>

            {/* Course Metadata Cards */}
            <div className="grid md:grid-cols-4 gap-4 mb-10">
              <Card className="border-2 border-theme-primary">
                <CardContent className="p-5 text-center">
                  <Award className="w-8 h-8 text-theme-primary mx-auto mb-2" />
                  <div className="text-3xl font-black text-theme-primary">3</div>
                  <p className="text-sm font-bold text-[var(--foreground)]">Credit Hours</p>
                  <p className="text-xs text-theme-muted">ACE Recommended</p>
                </CardContent>
              </Card>
              <Card className="border-2 border-theme-accent">
                <CardContent className="p-5 text-center">
                  <Clock className="w-8 h-8 text-theme-accent mx-auto mb-2" />
                  <div className="text-3xl font-black text-theme-accent">45</div>
                  <p className="text-sm font-bold text-[var(--foreground)]">Learning Hours</p>
                  <p className="text-xs text-theme-muted">Contact + Independent Study</p>
                </CardContent>
              </Card>
              <Card className="border-2 border-theme-secondary">
                <CardContent className="p-5 text-center">
                  <BookOpen className="w-8 h-8 text-theme-secondary mx-auto mb-2" />
                  <div className="text-3xl font-black text-theme-secondary">30</div>
                  <p className="text-sm font-bold text-[var(--foreground)]">Modules</p>
                  <p className="text-xs text-theme-muted">6 Thematic Units</p>
                </CardContent>
              </Card>
              <Card className="border-2 border-theme-primary">
                <CardContent className="p-5 text-center">
                  <Target className="w-8 h-8 text-theme-primary mx-auto mb-2" />
                  <div className="text-3xl font-black text-theme-primary">70%</div>
                  <p className="text-sm font-bold text-[var(--foreground)]">Pass Threshold</p>
                  <p className="text-xs text-theme-muted">For Credit Recommendation</p>
                </CardContent>
              </Card>
            </div>

            {/* Course Description */}
            <Card className="border-4 border-theme-primary mb-8">
              <CardContent className="p-10">
                <div className="flex items-center gap-3 mb-6">
                  <FileText className="w-8 h-8 text-theme-primary" />
                  <h3 className="text-2xl font-black text-theme-primary">Course Description</h3>
                </div>
                <div className="prose prose-lg max-w-none">
                  <p className="text-[var(--foreground)] leading-relaxed mb-4">
                    A comprehensive examination of renewable energy technologies, grid integration strategies, and the socioeconomic forces driving the global energy transition. Students analyze photovoltaic and concentrated solar systems, onshore and offshore wind engineering, hydropower modernization, geothermal resource development, and advanced energy storage architectures.
                  </p>
                  <p className="text-[var(--foreground)] leading-relaxed mb-4">
                    The course emphasizes quantitative analysis of system performance metrics including levelized cost of energy (LCOE), capacity factors, and grid reliability contributions. Students evaluate policy frameworks such as renewable portfolio standards, carbon pricing mechanisms, and federal tax incentives that shape deployment trajectories.
                  </p>
                  <p className="text-[var(--foreground)] leading-relaxed">
                    Through applied projects, learners design renewable energy systems for real-world scenarios, conduct resource assessments, and model grid integration challenges at high penetration levels. The course integrates environmental justice perspectives, examining equitable access to clean energy and community ownership models.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Learning Outcomes */}
            <Card className="border-4 border-theme-accent mb-8">
              <CardContent className="p-10">
                <div className="flex items-center gap-3 mb-6">
                  <Target className="w-8 h-8 text-theme-accent" />
                  <h3 className="text-2xl font-black text-theme-accent">Program Learning Outcomes</h3>
                </div>
                <p className="text-sm text-theme-muted mb-6 italic">
                  Upon successful completion of this course, students will be able to:
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    'Analyze the physics, engineering principles, and performance characteristics of solar, wind, hydro, geothermal, and storage technologies',
                    'Evaluate the economic viability of renewable energy projects using LCOE, net present value, and internal rate of return methodologies',
                    'Apply quantitative methods to conduct site-specific renewable energy resource assessments',
                    'Synthesize grid integration challenges and solutions for high-penetration renewable energy scenarios',
                    'Assess the environmental, social, and equity dimensions of energy transition policies',
                    'Design a renewable energy system proposal incorporating technical, economic, and regulatory constraints',
                    'Critically evaluate emerging technologies and their potential to disrupt current energy paradigms',
                    'Communicate technical findings through professional reports and data-driven presentations'
                  ].map((outcome, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-[color-mix(in_srgb,var(--accent)_8%,var(--background))]">
                      <div className="w-7 h-7 rounded-full bg-[var(--accent)] flex items-center justify-center text-white text-xs font-bold shrink-0 mt-0.5">
                        {idx + 1}
                      </div>
                      <p className="text-sm text-[var(--foreground)] leading-relaxed">{outcome}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Course Structure & Assessment */}
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <Card className="border-4 border-theme-secondary">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <BookOpen className="w-8 h-8 text-theme-secondary" />
                    <h3 className="text-xl font-black text-theme-secondary">Course Structure</h3>
                  </div>
                  <div className="space-y-4">
                    {[
                      { unit: 'Unit 1', title: 'Solar Energy Systems', weeks: 'Weeks 1-3' },
                      { unit: 'Unit 2', title: 'Wind Energy Engineering', weeks: 'Weeks 4-6' },
                      { unit: 'Unit 3', title: 'Hydropower & Geothermal', weeks: 'Weeks 7-9' },
                      { unit: 'Unit 4', title: 'Energy Storage & Grid Integration', weeks: 'Weeks 10-11' },
                      { unit: 'Unit 5', title: 'Policy, Markets & Energy Justice', weeks: 'Weeks 12-13' },
                      { unit: 'Unit 6', title: 'Capstone & Comprehensive Assessment', weeks: 'Weeks 14-15' }
                    ].map((unit, idx) => (
                      <div key={idx} className="flex items-center gap-3 py-2 border-b border-[var(--border)]/30 last:border-0">
                        <div className="w-8 h-8 rounded-full bg-[var(--secondary)] flex items-center justify-center text-white text-xs font-bold shrink-0">
                          {idx + 1}
                        </div>
                        <div className="flex-1">
                          <p className="font-bold text-sm text-[var(--foreground)]">{unit.title}</p>
                          <p className="text-xs text-theme-muted">{unit.weeks}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-4 border-theme-primary">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <Shield className="w-8 h-8 text-theme-primary" />
                    <h3 className="text-xl font-black text-theme-primary">Assessment & Grading</h3>
                  </div>
                  <div className="space-y-4 mb-6">
                    {[
                      { component: 'Module Assessments (10 per module)', weight: '25%' },
                      { component: 'Reflection & Scenario Exercises', weight: '10%' },
                      { component: 'Applied Mini-Projects', weight: '10%' },
                      { component: 'Comprehensive Final Exam (Proctored)', weight: '25%' },
                      { component: 'Capstone Project', weight: '30%' }
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between py-2 border-b border-[var(--border)]/30 last:border-0">
                        <p className="text-sm text-[var(--foreground)]">{item.component}</p>
                        <span className="text-sm font-black text-theme-primary">{item.weight}</span>
                      </div>
                    ))}
                  </div>
                  <div className="bg-[color-mix(in_srgb,var(--primary)_10%,var(--background))] p-4 rounded-lg">
                    <p className="text-xs font-bold text-theme-primary mb-2">Grading Scale</p>
                    <div className="grid grid-cols-5 gap-2 text-center text-xs">
                      <div><span className="font-black">A</span><br/><span className="text-theme-muted">90-100%</span></div>
                      <div><span className="font-black">B</span><br/><span className="text-theme-muted">80-89%</span></div>
                      <div><span className="font-black">C</span><br/><span className="text-theme-muted">70-79%</span></div>
                      <div><span className="font-black">D</span><br/><span className="text-theme-muted">60-69%</span></div>
                      <div><span className="font-black">F</span><br/><span className="text-theme-muted">&lt;60%</span></div>
                    </div>
                    <p className="text-[10px] text-theme-muted mt-2 italic">Minimum C (70%) required for ACE credit recommendation</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Capstone Project & Institutional Partner */}
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-4 border-theme-accent">
                <CardContent className="p-8">
                  <h3 className="text-xl font-black text-theme-accent mb-4">Capstone Project</h3>
                  <p className="font-bold text-lg text-[var(--foreground)] mb-3">Community Renewable Energy Transition Plan</p>
                  <p className="text-sm text-theme-muted mb-4">
                    Develop a comprehensive renewable energy transition plan for a real or simulated community integrating resource assessment, technology selection, system sizing, economic analysis, and equity considerations.
                  </p>
                  <p className="text-xs font-bold text-theme-accent mb-2">Deliverables:</p>
                  <ul className="space-y-1">
                    {[
                      'Executive summary for municipal decision-makers',
                      'Technical resource assessment with site analysis',
                      'System design with equipment specifications',
                      'Financial pro forma (LCOE, NPV, IRR)',
                      'Grid integration and storage plan',
                      'Environmental and social impact assessment',
                      'Professional presentation with data visualizations'
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-[var(--foreground)]">
                        <CheckCircle className="w-3 h-3 text-theme-accent mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-4 border-theme-secondary bg-gradient-to-br from-[color-mix(in_srgb,var(--secondary)_5%,var(--background))] to-[var(--background)]">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <Users className="w-8 h-8 text-theme-secondary" />
                    <h3 className="text-xl font-black text-theme-secondary">Accreditation & Partnership</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="p-4 rounded-lg bg-[var(--background)] border-2 border-theme-secondary">
                      <p className="text-sm font-black text-[var(--foreground)] mb-1">Institutional Partner</p>
                      <p className="text-sm text-theme-muted">Golisano Institute for Sustainability</p>
                      <p className="text-sm text-theme-muted">Rochester Institute of Technology</p>
                    </div>
                    <div className="p-4 rounded-lg bg-[var(--background)] border-2 border-theme-primary">
                      <p className="text-sm font-black text-[var(--foreground)] mb-1">Credit Recommendation</p>
                      <p className="text-sm text-theme-muted">ACE (American Council on Education)</p>
                      <p className="text-xs text-theme-muted mt-1">3 semester hours, upper-division baccalaureate</p>
                    </div>
                    <div className="p-4 rounded-lg bg-[var(--background)] border-2 border-theme-accent">
                      <p className="text-sm font-black text-[var(--foreground)] mb-1">Quality Assurance</p>
                      <ul className="text-xs text-theme-muted space-y-1 mt-1">
                        <li>• Identity-verified proctored assessments</li>
                        <li>• SME-reviewed content and rubrics</li>
                        <li>• Regular substantive interaction (RSI)</li>
                        <li>• Bloom&apos;s taxonomy-aligned outcomes</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Citation
              statistic="Accreditation framework and standards"
              sources={[
                {
                  title: "ACE Credit Recommendation Service",
                  author: "American Council on Education",
                  organization: "ACE",
                  year: 2024,
                  url: "https://www.acenet.edu/Programs-Services/Pages/Credit-Transcripts/Credit-Recommendation.aspx"
                },
                {
                  title: "Golisano Institute for Sustainability",
                  author: "Rochester Institute of Technology",
                  organization: "RIT",
                  year: 2024,
                  url: "https://www.rit.edu/sustainabilityinstitute/"
                }
              ]}
            />
          </div>
        </div>
      </section>
      )}

      {/* Solar Energy */}
      <section className="py-20 bg-[var(--muted)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-4 mb-12">
              <Sun className="w-16 h-16 text-theme-primary" />
              <h2 className="text-5xl font-black text-[var(--foreground)]">SOLAR ENERGY</h2>
            </div>

            <div className="space-y-8">
              <Card className="border-4 border-theme-primary">
                <CardContent className="p-10">
                  <h3 className="text-3xl font-black text-theme-primary mb-6">Solar Growth</h3>
                  <div className="prose prose-lg max-w-none">
                    <p className="text-lg text-[var(--foreground)] leading-relaxed mb-6">
                      Solar photovoltaic (PV) technology has grown very quickly and is now the <span className="font-bold text-theme-primary">fastest-growing renewable energy source globally</span>. In 2023 the world added <span className="font-black text-2xl text-theme-primary">more solar capacity than ever before</span>, though agencies give different totals for the year (roughly 350 to 450 GW).
                    </p>

                    <div className="grid md:grid-cols-2 gap-6 my-8">
                      <div className="bg-[var(--background)] p-6 rounded-xl border-2 border-theme-primary">
                        <h4 className="text-xl font-black text-theme-primary mb-4">Cost Reduction</h4>
                        <ul className="space-y-3">
                          <li className="flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-theme-primary mt-1 flex-shrink-0" />
                            <span className="text-[var(--foreground)]"><span className="font-black">89% cost decline</span> since 2010</span>
                          </li>
                          <li className="flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-theme-primary mt-1 flex-shrink-0" />
                            <span className="text-[var(--foreground)]">Now <span className="font-black">cheapest source</span> of electricity in most regions</span>
                          </li>
                          <li className="flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-theme-primary mt-1 flex-shrink-0" />
                            <span className="text-[var(--foreground)]">Residential solar payback: <span className="font-black">6-8 years</span> average</span>
                          </li>
                        </ul>
                      </div>

                      <div className="bg-[var(--background)] p-6 rounded-xl border-2 border-theme-accent">
                        <h4 className="text-xl font-black text-theme-accent mb-4">Efficiency Gains</h4>
                        <ul className="space-y-3">
                          <li className="flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-theme-accent mt-1 flex-shrink-0" />
                            <span className="text-[var(--foreground)]">Commercial panels: <span className="font-black">22-24% efficiency</span></span>
                          </li>
                          <li className="flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-theme-accent mt-1 flex-shrink-0" />
                            <span className="text-[var(--foreground)]">Perovskite cells: <span className="font-black">26.1% lab efficiency</span></span>
                          </li>
                          <li className="flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-theme-accent mt-1 flex-shrink-0" />
                            <span className="text-[var(--foreground)]">Bifacial panels: <span className="font-black">+10-30% output</span></span>
                          </li>
                        </ul>
                      </div>
                    </div>

                    <p className="text-lg text-[var(--foreground)] leading-relaxed mb-6">
                      In some International Energy Agency scenarios, solar PV becomes the world's largest source of electricity by around <span className="font-black text-theme-primary">2035</span>. These are projections that depend on policy and prices, not forecasts of certainty.
                    </p>
                  </div>

                  <Citation
                    statistic="Solar PV growth and cost reduction data"
                    sources={[
                      {
                        title: "Renewable Capacity Statistics 2024",
                        author: "International Renewable Energy Agency",
                        organization: "IRENA",
                        year: 2024,
                        url: "https://www.irena.org/Publications/2024/Mar/Renewable-Capacity-Statistics-2024"
                      },
                      {
                        title: "Solar PV Global Supply Chain Report",
                        author: "International Energy Agency",
                        organization: "IEA",
                        year: 2024,
                        url: "https://www.iea.org/reports/solar-pv-global-supply-chains"
                      },
                      {
                        title: "Solar Market Insight Report 2024",
                        author: "Wood Mackenzie & SEIA",
                        organization: "Solar Energy Industries Association",
                        year: 2024,
                        url: "https://www.seia.org/solar-market-insight-report"
                      },
                      {
                        title: "Best Research-Cell Efficiency Chart",
                        author: "National Renewable Energy Laboratory",
                        organization: "NREL",
                        year: 2024,
                        url: "https://www.nrel.gov/pv/cell-efficiency.html"
                      }
                    ]}
                  />
                </CardContent>
              </Card>

              <Card className="border-4 border-theme-secondary">
                <CardContent className="p-10">
                  <h3 className="text-3xl font-black text-theme-secondary mb-6">Solar Technologies Overview</h3>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-2xl font-black text-theme-primary mb-4">Photovoltaic (PV) Systems</h4>
                      <ul className="space-y-4">
                        <li>
                          <p className="font-bold text-lg text-[var(--foreground)] mb-2">Monocrystalline Silicon</p>
                          <p className="text-theme-muted">Highest efficiency (20-24%), best for limited space, premium cost</p>
                        </li>
                        <li>
                          <p className="font-bold text-lg text-[var(--foreground)] mb-2">Polycrystalline Silicon</p>
                          <p className="text-theme-muted">Good efficiency (15-20%), lower cost, widely available</p>
                        </li>
                        <li>
                          <p className="font-bold text-lg text-[var(--foreground)] mb-2">Thin-Film (CIGS, CdTe)</p>
                          <p className="text-theme-muted">Flexible, lightweight, performs well in low light</p>
                        </li>
                        <li>
                          <p className="font-bold text-lg text-[var(--foreground)] mb-2">Perovskite (Emerging)</p>
                          <p className="text-theme-muted">High lab efficiency and potentially cheap to make, but long-term durability is still being tested</p>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-2xl font-black text-theme-accent mb-4">Concentrated Solar Power (CSP)</h4>
                      <ul className="space-y-4">
                        <li>
                          <p className="font-bold text-lg text-[var(--foreground)] mb-2">Parabolic Trough</p>
                          <p className="text-theme-muted">Most mature CSP technology, thermal energy storage capable</p>
                        </li>
                        <li>
                          <p className="font-bold text-lg text-[var(--foreground)] mb-2">Solar Tower</p>
                          <p className="text-theme-muted">Higher temperatures, better efficiency, molten salt storage</p>
                        </li>
                        <li>
                          <p className="font-bold text-lg text-[var(--foreground)] mb-2">Linear Fresnel</p>
                          <p className="text-theme-muted">Lower cost, simpler design, good for industrial heat</p>
                        </li>
                        <li>
                          <p className="font-bold text-lg text-[var(--foreground)] mb-2">Dish Stirling</p>
                          <p className="text-theme-muted">Highest solar-to-electric efficiency (up to 31.25%)</p>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <Citation
                    statistic="Solar technology types and efficiency"
                    sources={[
                      {
                        title: "Technology Roadmap: Solar Photovoltaic Energy",
                        author: "International Energy Agency",
                        organization: "IEA",
                        year: 2024,
                        url: "https://www.iea.org/reports/technology-roadmap-solar-photovoltaic-energy"
                      },
                      {
                        title: "Concentrating Solar Power Best Practices Study",
                        author: "National Renewable Energy Laboratory",
                        organization: "NREL",
                        year: 2024,
                        url: "https://www.nrel.gov/csp/"
                      },
                      {
                        title: "Photovoltaics Report",
                        author: "Fraunhofer Institute for Solar Energy Systems",
                        organization: "Fraunhofer ISE",
                        year: 2024,
                        url: "https://www.ise.fraunhofer.de/en/publications/studies/photovoltaics-report.html"
                      }
                    ]}
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Wind Energy */}
      <section className="py-20 bg-[var(--background)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-4 mb-12">
              <Wind className="w-16 h-16 text-theme-accent" />
              <h2 className="text-5xl font-black text-[var(--foreground)]">WIND ENERGY</h2>
            </div>

            <Card className="border-4 border-theme-accent">
              <CardContent className="p-10">
                <h3 className="text-3xl font-black text-theme-accent mb-6">Wind Power Today</h3>

                <p className="text-lg text-[var(--foreground)] leading-relaxed mb-6">
                  Wind is one of the two largest sources of new renewable power, alongside solar. In 2023, global wind capacity reached <span className="font-black text-2xl text-theme-accent">1,021 GW</span>, with <span className="font-bold text-theme-accent">117 GW</span> of new installations added during the year. Wind now provides approximately <span className="font-black">7.6% of global electricity</span>.
                </p>

                <div className="grid md:grid-cols-3 gap-6 my-8">
                  <div className="bg-[var(--muted)] p-6 rounded-xl border-2 border-theme-accent">
                    <h4 className="text-xl font-black text-theme-accent mb-3">Onshore Wind</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-theme-accent mt-0.5 flex-shrink-0" />
                        <span className="text-[var(--foreground)]"><span className="font-bold">969 GW</span> installed globally</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-theme-accent mt-0.5 flex-shrink-0" />
                        <span className="text-[var(--foreground)]">LCOE: <span className="font-bold">$24-75/MWh</span></span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-theme-accent mt-0.5 flex-shrink-0" />
                        <span className="text-[var(--foreground)]">Capacity factor: <span className="font-bold">35-45%</span></span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-theme-accent mt-0.5 flex-shrink-0" />
                        <span className="text-[var(--foreground)]">Modern turbines: <span className="font-bold">5-7 MW</span></span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-[var(--muted)] p-6 rounded-xl border-2 border-theme-primary">
                    <h4 className="text-xl font-black text-theme-primary mb-3">Offshore Wind</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-theme-primary mt-0.5 flex-shrink-0" />
                        <span className="text-[var(--foreground)]"><span className="font-bold">75 GW</span> installed globally</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-theme-primary mt-0.5 flex-shrink-0" />
                        <span className="text-[var(--foreground)]">Higher wind speeds: <span className="font-bold">+40% output</span></span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-theme-primary mt-0.5 flex-shrink-0" />
                        <span className="text-[var(--foreground)]">Capacity factor: <span className="font-bold">45-55%</span></span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-theme-primary mt-0.5 flex-shrink-0" />
                        <span className="text-[var(--foreground)]">Latest turbines: <span className="font-bold">15-18 MW</span></span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-[var(--muted)] p-6 rounded-xl border-2 border-theme-secondary">
                    <h4 className="text-xl font-black text-theme-secondary mb-3">Floating Offshore</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-theme-secondary mt-0.5 flex-shrink-0" />
                        <span className="text-[var(--foreground)]">A few hundred MW <span className="font-bold">operating (2023)</span></span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-theme-secondary mt-0.5 flex-shrink-0" />
                        <span className="text-[var(--foreground)]">Can reach <span className="font-bold">deep-water sites</span> where most offshore wind is</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-theme-secondary mt-0.5 flex-shrink-0" />
                        <span className="text-[var(--foreground)]">Depths: <span className="font-bold">&gt;60 meters</span></span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-theme-secondary mt-0.5 flex-shrink-0" />
                        <span className="text-[var(--foreground)]">Status: <span className="font-bold">still early and costly</span></span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="bg-[color-mix(in_srgb,var(--accent)_10%,var(--background))] p-8 rounded-xl border-2 border-theme-accent my-8">
                  <h4 className="text-2xl font-black text-theme-accent mb-4">Bigger Turbines</h4>
                  <p className="text-[var(--foreground)] leading-relaxed mb-4">
                    Offshore turbines keep getting larger. The <span className="font-bold">Vestas V236-15.0 MW</span> and <span className="font-bold">GE Haliade-X 14 MW</span> turbines have rotors more than 220 meters across. GE has said one turn of the Haliade-X rotor can power a UK home for about two days.
                  </p>
                  <p className="text-[var(--foreground)] leading-relaxed">
                    Turbines rated at <span className="font-black">18 MW and above</span> have since been announced. Larger turbines mean fewer foundations per megawatt, which helps bring down costs, although offshore wind costs rose in 2022 and 2023 with interest rates and material prices.
                  </p>
                </div>

                <Citation
                  statistic="Wind energy capacity and technology specifications"
                  sources={[
                    {
                      title: "Global Wind Report 2024",
                      author: "Global Wind Energy Council",
                      organization: "GWEC",
                      year: 2024,
                      url: "https://gwec.net/global-wind-report-2024/"
                    },
                    {
                      title: "Offshore Wind Outlook 2024",
                      author: "International Energy Agency",
                      organization: "IEA",
                      year: 2024,
                      url: "https://www.iea.org/reports/offshore-wind-outlook-2024"
                    },
                    {
                      title: "Renewable Power Generation Costs in 2023",
                      author: "International Renewable Energy Agency",
                      organization: "IRENA",
                      year: 2024,
                      url: "https://www.irena.org/publications/2024/Aug/Renewable-Power-Generation-Costs-in-2023"
                    },
                    {
                      title: "Floating Offshore Wind Vision",
                      author: "National Renewable Energy Laboratory",
                      organization: "NREL",
                      year: 2024,
                      url: "https://www.nrel.gov/wind/floating-offshore-wind.html"
                    }
                  ]}
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Energy Storage */}
      <section className="py-20 bg-[var(--muted)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-4 mb-12">
              <Battery className="w-16 h-16 text-theme-secondary" />
              <h2 className="text-5xl font-black text-[var(--foreground)]">ENERGY STORAGE</h2>
            </div>

            <Card className="border-4 border-theme-secondary">
              <CardContent className="p-10">
                <h3 className="text-3xl font-black text-theme-secondary mb-6">Why Storage Matters</h3>

                <p className="text-lg text-[var(--foreground)] leading-relaxed mb-6">
                  Solar and wind rise and fall with the weather, so storage helps keep the grid stable and moves power to the hours it is needed. <span className="font-black text-2xl text-theme-secondary">Battery storage</span> is now being installed <span className="font-bold text-theme-secondary">faster each year</span>, mostly lithium-ion.
                </p>

                <div className="grid md:grid-cols-2 gap-8 my-8">
                  <div>
                    <h4 className="text-2xl font-black text-theme-primary mb-4">Battery Technologies</h4>
                    <div className="space-y-4">
                      <div className="bg-[var(--background)] p-5 rounded-lg border-2 border-theme-primary">
                        <h5 className="font-black text-lg text-theme-primary mb-2">Lithium-Ion Batteries</h5>
                        <ul className="space-y-2 text-sm text-theme-muted">
                          <li>• <span className="font-bold">Most new grid batteries</span> are lithium-ion</li>
                          <li>• Cost declined <span className="font-bold">90% since 2010</span></li>
                          <li>• Now <span className="font-bold">$139/kWh</span> per kWh for battery packs (2023, BloombergNEF)</li>
                          <li>• Round-trip efficiency: <span className="font-bold">85-95%</span></li>
                        </ul>
                      </div>

                      <div className="bg-[var(--background)] p-5 rounded-lg border-2 border-theme-accent">
                        <h5 className="font-black text-lg text-theme-accent mb-2">Sodium-Ion Batteries (Emerging)</h5>
                        <ul className="space-y-2 text-sm text-theme-muted">
                          <li>• <span className="font-bold">Cheaper, more common materials</span></li>
                          <li>• No cobalt or lithium required</li>
                          <li>• Better safety characteristics</li>
                          <li>• Commercial production began 2023</li>
                        </ul>
                      </div>

                      <div className="bg-[var(--background)] p-5 rounded-lg border-2 border-theme-secondary">
                        <h5 className="font-black text-lg text-theme-secondary mb-2">Flow Batteries</h5>
                        <ul className="space-y-2 text-sm text-theme-muted">
                          <li>• <span className="font-bold">10-20 hour</span> duration capability</li>
                          <li>• <span className="font-bold">25+ year lifespan</span></li>
                          <li>• Very long cycle life</li>
                          <li>• Ideal for grid-scale storage</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-2xl font-black text-theme-accent mb-4">Alternative Storage Methods</h4>
                    <div className="space-y-4">
                      <div className="bg-[var(--background)] p-5 rounded-lg border-2 border-theme-primary">
                        <h5 className="font-black text-lg text-theme-primary mb-2">Pumped Hydro Storage</h5>
                        <ul className="space-y-2 text-sm text-theme-muted">
                          <li>• <span className="font-bold">Most of the world&apos;s</span> grid storage capacity</li>
                          <li>• <span className="font-bold">About 180 GW</span> installed worldwide (IHA)</li>
                          <li>• 70-85% round-trip efficiency</li>
                          <li>• 50-100 year operational life</li>
                        </ul>
                      </div>

                      <div className="bg-[var(--background)] p-5 rounded-lg border-2 border-theme-accent">
                        <h5 className="font-black text-lg text-theme-accent mb-2">Compressed Air Energy Storage</h5>
                        <ul className="space-y-2 text-sm text-theme-muted">
                          <li>• Long duration: <span className="font-bold">8-24 hours</span></li>
                          <li>• <span className="font-bold">42-54% efficiency</span> (improving)</li>
                          <li>• Lower environmental impact</li>
                          <li>• Scalable to GW-scale</li>
                        </ul>
                      </div>

                      <div className="bg-[var(--background)] p-5 rounded-lg border-2 border-theme-secondary">
                        <h5 className="font-black text-lg text-theme-secondary mb-2">Thermal Energy Storage</h5>
                        <ul className="space-y-2 text-sm text-theme-muted">
                          <li>• Molten salt keeps heat for hours with <span className="font-bold">small losses</span></li>
                          <li>• Storage duration: <span className="font-bold">6-15 hours</span></li>
                                                    <li>• Pairs well with concentrated solar power</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-[color-mix(in_srgb,var(--secondary)_10%,var(--background))] p-8 rounded-xl border-2 border-theme-secondary my-8">
                  <h4 className="text-2xl font-black text-theme-secondary mb-4">Newer Storage Technologies</h4>
                  <p className="text-[var(--foreground)] leading-relaxed mb-4">
                    Solid-state batteries replace the flammable liquid inside lithium-ion cells with a solid. Developers hope they will <span className="font-bold">store more energy per kilogram</span> and <span className="font-bold">charge faster</span>, but they are not yet made at large scale.
                  </p>
                  <p className="text-[var(--foreground)] leading-relaxed">
                    Companies such as QuantumScape, Solid Power and Toyota are working on them. For long-duration storage, Form Energy is building iron-air batteries designed to discharge for <span className="font-bold">about 100 hours</span>, with a cost target of under $20/kWh.
                  </p>
                </div>

                <Citation
                  statistic="Energy storage capacity, costs, and technology data"
                  sources={[
                    {
                      title: "Energy Storage Market Report 2024",
                      author: "BloombergNEF",
                      organization: "Bloomberg New Energy Finance",
                      year: 2024,
                      url: "https://about.bnef.com/blog/global-energy-storage-market-set-to-hit-one-terawatt-hour-by-2030/"
                    },
                    {
                      title: "Battery Pack Prices Fall to Record Low",
                      author: "BloombergNEF",
                      organization: "Bloomberg New Energy Finance",
                      year: 2024,
                      url: "https://about.bnef.com/blog/battery-pack-prices-fall-to-139-kwh-record-low/"
                    },
                    {
                      title: "Electricity Storage and Renewables: Costs and Markets to 2030",
                      author: "International Renewable Energy Agency",
                      organization: "IRENA",
                      year: 2024,
                      url: "https://www.irena.org/publications/2024/electricity-storage-and-renewables-costs-and-markets"
                    },
                    {
                      title: "Grid-Scale Battery Storage Technical Report",
                      author: "National Renewable Energy Laboratory",
                      organization: "NREL",
                      year: 2024,
                      url: "https://www.nrel.gov/docs/fy24osti/grid-battery-storage.pdf"
                    }
                  ]}
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Implementation Guide */}
      <section className="py-20 bg-[var(--background)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-5xl font-black text-[var(--foreground)] mb-12 text-center">IMPLEMENTATION ROADMAP</h2>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="border-4 border-theme-primary">
                <CardContent className="p-8">
                  <Home className="w-12 h-12 text-theme-primary mb-4" />
                  <h3 className="text-2xl font-black text-theme-primary mb-4">RESIDENTIAL</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-theme-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-bold text-[var(--foreground)]">Rooftop Solar + Battery</p>
                        <p className="text-sm text-theme-muted">5-10 kW solar, 10-15 kWh storage</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-theme-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-bold text-[var(--foreground)]">Average Cost</p>
                        <p className="text-sm text-theme-muted">$15,000-$30,000 after incentives</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-theme-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-bold text-[var(--foreground)]">Payback Period</p>
                        <p className="text-sm text-theme-muted">Often 6-10 years, depending on location and incentives</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-theme-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-bold text-[var(--foreground)]">Energy Independence</p>
                        <p className="text-sm text-theme-muted">Can cover much of a home&apos;s daytime use; batteries extend it into the evening</p>
                      </div>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-4 border-theme-accent">
                <CardContent className="p-8">
                  <Factory className="w-12 h-12 text-theme-accent mb-4" />
                  <h3 className="text-2xl font-black text-theme-accent mb-4">COMMERCIAL</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-theme-accent mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-bold text-[var(--foreground)]">Large-Scale Solar</p>
                        <p className="text-sm text-theme-muted">100 kW - 5 MW systems</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-theme-accent mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-bold text-[var(--foreground)]">Cost per Watt</p>
                        <p className="text-sm text-theme-muted">$1.50-$2.50/W installed</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-theme-accent mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-bold text-[var(--foreground)]">Tax Benefits</p>
                        <p className="text-sm text-theme-muted">In the US: 30% federal investment tax credit plus faster depreciation (rules change, check current law)</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-theme-accent mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-bold text-[var(--foreground)]">Payback Period</p>
                        <p className="text-sm text-theme-muted">Often 4-7 years in the US</p>
                      </div>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-4 border-theme-secondary">
                <CardContent className="p-8">
                  <Zap className="w-12 h-12 text-theme-secondary mb-4" />
                  <h3 className="text-2xl font-black text-theme-secondary mb-4">UTILITY-SCALE</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-theme-secondary mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-bold text-[var(--foreground)]">Project Size</p>
                        <p className="text-sm text-theme-muted">10 MW - 2+ GW solar/wind farms</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-theme-secondary mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-bold text-[var(--foreground)]">LCOE</p>
                        <p className="text-sm text-theme-muted">Often cheaper than new coal or gas plants (Lazard)</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-theme-secondary mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-bold text-[var(--foreground)]">Grid Integration</p>
                        <p className="text-sm text-theme-muted">+ Storage for baseload capability</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-theme-secondary mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-bold text-[var(--foreground)]">Development Time</p>
                        <p className="text-sm text-theme-muted">2-4 years planning to operation</p>
                      </div>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <Citation
              statistic="Renewable energy implementation costs and ROI"
              sources={[
                {
                  title: "Solar Market Insight Report 2024",
                  author: "Wood Mackenzie & SEIA",
                  organization: "Solar Energy Industries Association",
                  year: 2024,
                  url: "https://www.seia.org/solar-market-insight-report"
                },
                {
                  title: "Levelized Cost of Energy Analysis",
                  author: "Lazard",
                  organization: "Lazard",
                  year: 2024,
                  url: "https://www.lazard.com/research-insights/levelized-cost-of-energyplus/"
                },
                {
                  title: "Renewable Energy Cost Analysis",
                  author: "International Renewable Energy Agency",
                  organization: "IRENA",
                  year: 2024,
                  url: "https://www.irena.org/costs"
                }
              ]}
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-gradient-to-br from-[var(--primary)] via-[var(--accent)] to-[var(--secondary)] text-[var(--primary-foreground)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-6xl font-black">WHERE TO GO NEXT</h2>
            <p className="text-2xl font-semibold">
              Read the renewable energy textbook for more detail at your reading level.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              {SHOP_PAGES_LIVE && (
                <Link href="/products?category=renewable-energy">
                  <Button size="lg" className="text-xl px-12 py-8 bg-[var(--primary-foreground)] text-[var(--primary)] hover:opacity-90 font-black shadow-2xl">
                    EXPLORE SOLAR PRODUCTS
                  </Button>
                </Link>
              )}
              <Link href="/learn">
                <Button size="lg" variant="outline" className="text-xl px-12 py-8 border-4 border-[var(--primary-foreground)] text-[var(--primary-foreground)] hover:bg-[var(--primary-foreground)] hover:text-[var(--primary)] font-black">
                  MORE LEARNING RESOURCES
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
