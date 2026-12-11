import { Card, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { CORE_SKILLS, OPERATIONAL_PILLARS } from '../data';

export function Capabilities() {
  return (
    <section className="section pt-20" aria-labelledby="capabilities-heading">
      <div className="container-custom">
        <header className="text-center max-w-3xl mx-auto mb-16">
          <h1 id="capabilities-heading" className="heading-display mb-6">Capabilities</h1>
          <p className="body-lg text-slate-medium">
            Comprehensive breakdown of all core skills and operational duty pillars from 9+ years of hands-on construction engineering experience.
          </p>
        </header>

        <section aria-labelledby="core-skills-heading" className="mb-20">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <h2 id="core-skills-heading" className="heading-2 mb-2">Core Skills</h2>
              <p className="body text-slate-medium">11 specialized competency areas across construction disciplines</p>
            </div>
            <Badge variant="primary" className="text-body-sm">
              {CORE_SKILLS.length} Skills
            </Badge>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_SKILLS.map((skill, index) => (
              <article key={skill.name} className="animate-slide-up" style={{ animationDelay: `${index * 80}ms` }}>
                <Card variant="outlined" className="h-full hover:border-steel-blue/50 hover:bg-steel-blue/5 transition-all duration-300">
                  <CardContent className="p-6 h-full flex flex-col">
                    <div className="w-12 h-12 rounded-xl bg-steel-blue/10 flex items-center justify-center mb-4">
                      <svg className="w-6 h-6 text-steel-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h3 className="heading-3 text-slate-deep mb-2">{skill.name}</h3>
                    <Badge variant="primary" className="mt-auto self-start">Core Skill</Badge>
                  </CardContent>
                </Card>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="operational-pillars-heading">
          <h2 id="operational-pillars-heading" className="heading-display text-center mb-10">Operational Duty Pillars</h2>
          <p className="body-lg text-slate-medium text-center max-w-2xl mx-auto mb-16">
            Four comprehensive operational frameworks covering the full project lifecycle from site execution to stakeholder coordination.
          </p>

          <div className="space-y-8">
            {OPERATIONAL_PILLARS.map((pillar, index) => (
              <article key={pillar.id} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                <Card variant="elevated" className="overflow-hidden">
                  <div className="bg-gradient-to-r from-slate-50 to-white px-8 py-6 border-b border-slate-200">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-xl bg-steel-blue/10 flex items-center justify-center flex-shrink-0">
                          <svg className="w-7 h-7 text-steel-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            {pillar.id === 'site-execution' && (
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                            )}
                            {pillar.id === 'quality-safety' && (
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            )}
                            {pillar.id === 'planning-cost' && (
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                            )}
                            {pillar.id === 'coordination-leadership' && (
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            )}
                          </svg>
                        </div>
                        <div>
                          <h3 className="heading-2">{pillar.title}</h3>
                          <p className="body text-slate-medium mt-1 max-w-2xl">{pillar.description}</p>
                        </div>
                      </div>
                      <Badge variant="primary" className="self-start mt-2">{pillar.duties.length} Duties</Badge>
                    </div>
                  </div>
                  <CardContent className="p-8">
                    <ul className="space-y-3" role="list">
                      {pillar.duties.map((duty, dIndex) => (
                        <li key={dIndex} className="body text-slate-medium flex items-start gap-3 group">
                          <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-steel-blue/10 group-hover:text-steel-blue flex items-center justify-center transition-colors flex-shrink-0">
                            <svg className="w-4 h-4 text-slate-400 group-hover:text-steel-blue transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <span>{duty}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}