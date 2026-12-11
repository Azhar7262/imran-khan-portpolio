import { Link } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { FEATURED_PROJECTS, KEY_STATS, CORE_SKILLS, PERSONAL_DETAILS } from '../data';

const heroButtonPrimary = 'btn btn-primary px-8 py-4 text-body-lg';
const heroButtonSecondary = 'btn btn-secondary px-8 py-4 text-body-lg';
const ctaButtonSecondary = 'btn btn-secondary px-8 py-4 text-body-lg bg-white text-steel-blue hover:bg-blue-50';
const ctaButtonGhost = 'btn btn-ghost px-8 py-4 text-body-lg text-white border-white/20 hover:bg-white/10';
const sectionButtonSecondary = 'btn btn-secondary px-6 py-3 text-body';

export function Home() {
  return (
    <>
      <section className="relative section pt-24 lg:pt-32 overflow-hidden bg-mesh-hero" aria-labelledby="hero-heading">
        <div className="absolute inset-0 bg-grid opacity-50" aria-hidden="true" />
        <div className="absolute inset-0 animate-gradient opacity-20" 
          style={{ background: 'linear-gradient(135deg, #1E3A8A 0%, #B45309 100%)' }} 
          aria-hidden="true" />
        <div className="container-custom relative">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-steel-blue/10 text-steel-blue text-body-sm font-medium mb-6 animate-slide-up">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-steel-blue opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-steel-blue"></span>
                </span>
                Available for opportunities
              </div>
              <h1 id="hero-heading" className="heading-display mb-6 animate-slide-up delay-100">
                Construction Civil Engineer
                <br />
                <span className="gradient-text">Building Tomorrow's Infrastructure</span>
              </h1>
              <p className="body-lg text-slate-medium mb-8 animate-slide-up delay-200 max-w-xl">
                {PERSONAL_DETAILS.experienceYears}+ years delivering large-scale construction projects across Qatar and Pakistan. 
                Specialized in healthcare facilities, oil &amp; gas infrastructure, tower fit-outs, and UNDP community infrastructure.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 animate-slide-up delay-300">
                <Link to="/projects" className={heroButtonPrimary}>
                  Explore Projects
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
                <Link to="/contact" className={heroButtonSecondary}>
                  Contact Imran
                </Link>
              </div>
            </div>

            <div className="relative animate-slide-up delay-400">
              <div className="aspect-square max-w-md mx-auto relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-steel-blue/20 via-transparent to-amber-warm/20 rounded-3xl blur-3xl animate-pulse-slow" aria-hidden="true" />
                <div className="absolute -inset-8 bg-gradient-to-r from-steel-blue/10 via-transparent to-amber-warm/10 rounded-3xl blur-3xl animate-spin-slow" aria-hidden="true" />
                
                <div className="relative h-full w-full bg-white/80 glass rounded-3xl border border-slate-200/50 shadow-2xl p-8 lg:p-12 flex flex-col justify-center items-center text-center animate-float">
                  <div className="relative mb-10">
                    <div className="w-56 h-56 mx-auto rounded-2xl bg-gradient-to-br from-steel-blue via-blue-600 to-amber-warm flex items-center justify-center shadow-xl relative overflow-hidden">
                      <div className="absolute inset-0 bg-white/10" />
                      <img 
                        src="/profile.jpg" 
                        alt="Imran Khan - Construction Civil Engineer" 
                        className="w-full h-full object-cover rounded-2xl"
                        onError={(e) => { const target = e.target as HTMLImageElement; target.style.display = 'none'; const svg = target.nextElementSibling as HTMLElement; if (svg) svg.style.display = 'flex'; }}
                      />
                      <svg className="w-28 h-28 text-white relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" style={{ display: 'none' }}>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 w-24 h-24 rounded-full bg-white border-4 border-steel-blue shadow-lg animate-float" style={{ animationDelay: '1s' }} aria-hidden="true">
                      <div className="w-full h-full bg-gradient-to-br from-steel-blue to-amber-warm rounded-full flex items-center justify-center">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <h3 className="heading-2 mb-3">Imran Khan</h3>
                  <p className="body text-steel-blue font-medium mb-2">Construction Civil Engineer</p>
                  <p className="body-sm text-slate-base">{PERSONAL_DETAILS.location}</p>
                  <div className="mt-8 flex items-center justify-center gap-4 text-center">
                    <Badge variant="primary" className="animate-slide-up delay-500">QatarEnergy Approved CV</Badge>
                    <Badge variant="accent" className="animate-slide-up delay-600">9+ Years Experience</Badge>
                    <Badge variant="success" className="animate-slide-up delay-700">Qatar &amp; Pakistan</Badge>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-canvas-light to-transparent pointer-events-none" aria-hidden="true" />
      </section>

      <section className="relative section-sm bg-white border-y border-slate-200" aria-labelledby="stats-heading">
        <div className="absolute inset-0 bg-dots opacity-50" aria-hidden="true" />
        <div className="container-custom relative">
          <h2 id="stats-heading" className="sr-only">Key Statistics</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {KEY_STATS.map((stat, index) => (
              <div key={stat.label} className="text-center p-6 animate-slide-up relative" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="relative">
                  <div className="text-4xl lg:text-5xl font-semibold text-steel-blue tabular-nums font-mono mb-2 animate-float" style={{ animationDelay: `${index * 200 + 500}ms`, animationDuration: `${4 + index * 0.5}s` }}>
                    {stat.value}
                  </div>
                  <div className="absolute top-0 right-0 w-8 h-8 bg-gradient-to-br from-steel-blue/10 to-amber-warm/10 rounded-full blur-lg animate-pulse-slow" style={{ animationDelay: `${index * 300}ms` }} aria-hidden="true" />
                </div>
                <div className="body-sm text-slate-base font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative section" aria-labelledby="featured-projects-heading">
        <div className="absolute inset-0 bg-mesh opacity-50" aria-hidden="true" />
        <div className="container-custom relative">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div className="animate-slide-up">
              <h2 id="featured-projects-heading" className="heading-2 mb-2">Featured Projects</h2>
              <p className="body text-slate-medium">Highlighted projects demonstrating expertise across sectors</p>
            </div>
            <Link to="/projects" className={`${sectionButtonSecondary} animate-slide-up delay-200`}>
              View All Projects
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURED_PROJECTS.map((project, index) => (
              <article key={project.id} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                <Card variant="elevated" className="h-full group">
                  <CardContent className="p-6 h-full flex flex-col">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <Badge variant={project.category === 'oil-gas' ? 'primary' : project.category === 'healthcare' ? 'accent' : 'success'} size="sm">
                        {project.category === 'oil-gas' ? 'Oil &amp; Gas' : project.category === 'healthcare' ? 'Healthcare' : 'UNDP'}
                      </Badge>
                      {project.isClientApproved && (
                        <Badge variant="success" size="sm" className="animate-float" style={{ animationDuration: '3s', animationDelay: '1s' }}>Client Approved</Badge>
                      )}
                    </div>
                    <h3 className="heading-3 mb-2 line-clamp-2 group-hover:text-steel-blue transition-colors">{project.title}</h3>
                    <p className="body-sm text-slate-base mb-4 flex-1">{project.client}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.medgulfRef && (
                        <span className="text-mono text-caption px-2 py-1 bg-slate-50 rounded border border-slate-200">Ref: {project.medgulfRef}</span>
                      )}
                      {project.contractNo && (
                        <span className="text-mono text-caption px-2 py-1 bg-slate-50 rounded border border-slate-200">Contract: {project.contractNo}</span>
                      )}
                    </div>
                    <Link
                      to={`/projects#${project.id}`}
                      className="link text-body-sm font-medium mt-auto inline-flex items-center gap-1 group-hover:gap-2 transition-all"
                    >
                      View Details
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </CardContent>
                </Card>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative section bg-white border-y border-slate-200" aria-labelledby="core-skills-heading">
        <div className="absolute inset-0 bg-grid opacity-30" aria-hidden="true" />
        <div className="container-custom relative">
          <div className="text-center max-w-2xl mx-auto mb-12 animate-slide-up">
            <h2 id="core-skills-heading" className="heading-2 mb-4">Core Skills</h2>
            <p className="body-lg text-slate-medium">
              Comprehensive expertise across construction disciplines and project types
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {CORE_SKILLS.map((skill, index) => (
              <div
                key={skill.name}
                className="animate-slide-up p-5 bg-white/80 glass rounded-xl border border-slate-200/50 hover:bg-steel-blue/5 hover:border-steel-blue/20 hover:shadow-lg transition-all duration-300 group"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-steel-blue/10 to-amber-warm/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <svg className="w-5 h-5 text-steel-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="body-sm text-slate-deep font-medium text-balance">{skill.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative section" aria-labelledby="cta-heading">
        <div className="absolute inset-0 bg-mesh-hero opacity-60" aria-hidden="true" />
        <div className="absolute inset-0 animate-gradient opacity-20" 
          style={{ background: 'linear-gradient(135deg, #1E3A8A 0%, #B45309 100%)' }} 
          aria-hidden="true" />
        <div className="container-custom relative">
          <Card variant="elevated" className="relative bg-gradient-to-r from-steel-blue via-blue-700 to-blue-900 p-8 lg:p-16 text-center overflow-hidden">
            <div className="absolute inset-0 bg-grid opacity-10" aria-hidden="true" />
            <div className="absolute top-0 right-0 w-72 h-72 bg-amber-warm/20 rounded-full blur-3xl animate-float" style={{ animationDuration: '8s' }} aria-hidden="true" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-steel-blue/20 rounded-full blur-3xl animate-float" style={{ animationDuration: '10s', animationDelay: '2s' }} aria-hidden="true" />
            <CardContent className="max-w-2xl mx-auto relative z-10">
              <h2 id="cta-heading" className="heading-1 text-white mb-4 animate-slide-up">Ready to Discuss Your Next Project?</h2>
              <p className="body-lg text-blue-100 mb-8 animate-slide-up delay-100">
                Let&apos;s connect and explore how my experience in oil &amp; gas, healthcare, commercial, and community infrastructure can add value to your projects.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up delay-200">
                <Link to="/contact" className={ctaButtonSecondary}>
                  Get in Touch
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
                <Link to="/projects" className={ctaButtonGhost}>
                  View Portfolio
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}