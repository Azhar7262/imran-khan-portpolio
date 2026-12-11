import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { 
  PROFESSIONAL_SUMMARY, 
  EXPERIENCE, 
  EDUCATION, 
  CERTIFICATIONS, 
  PERSONAL_DETAILS,
  LANGUAGES 
} from '../data';

export function About() {
  const quickActionButtonClasses = 'inline-flex items-center justify-center gap-2 w-full px-6 py-3 rounded-lg font-medium text-body transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2';

  return (
    <>
      <section className="section pt-20" aria-labelledby="about-heading">
        <div className="container-custom">
          <header className="max-w-3xl mb-12">
            <h1 id="about-heading" className="heading-display mb-6">About & Credentials</h1>
            <p className="body-lg text-slate-medium">
              Complete professional profile including experience timeline, education, certifications, and personal details.
            </p>
          </header>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <section aria-labelledby="summary-heading" className="animate-slide-up">
                <h2 id="summary-heading" className="heading-2 mb-4">Professional Summary</h2>
                <div className="prose prose-slate max-w-none">
                  <p className="body-lg text-slate-medium leading-relaxed">{PROFESSIONAL_SUMMARY}</p>
                </div>
              </section>

              <section aria-labelledby="experience-heading" className="animate-slide-up delay-100">
                <h2 id="experience-heading" className="heading-2 mb-6">Experience Timeline</h2>
                <div className="space-y-8">
                  {EXPERIENCE.map((exp) => (
                    <article key={exp.role} className="relative pl-8 pb-8 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-0.5 before:bg-slate-200 last:before:hidden">
                      <div className="absolute left-0 top-0 w-4 h-4 rounded-full bg-steel-blue border-4 border-white shadow-sm z-10" />
                      <div className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-lg transition-shadow">
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                          <div>
                            <h3 className="heading-3 text-steel-blue">{exp.role}</h3>
                            <p className="body text-slate-medium mt-1">{exp.company}</p>
                          </div>
                          <div className="flex items-center gap-4 text-body-sm text-slate-base shrink-0">
                            <span className="flex items-center gap-1.5">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                              </svg>
                              {exp.location}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              {exp.period}
                            </span>
                          </div>
                        </div>
                        <p className="body text-slate-medium mb-4">{exp.description}</p>
                        {exp.projects && exp.projects.length > 0 && (
                          <div>
                            <h4 className="body-sm font-medium text-slate-deep mb-3">Key Projects:</h4>
                            <ul className="space-y-2" role="list">
                              {exp.projects.map((project, pIndex) => (
                                <li key={pIndex} className="body-sm text-slate-medium flex items-start gap-2">
                                  <svg className="w-4 h-4 mt-0.5 flex-shrink-0 text-steel-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                  </svg>
                                  {project}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section aria-labelledby="education-heading" className="animate-slide-up delay-200">
                <h2 id="education-heading" className="heading-2 mb-6">Education</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {EDUCATION.map((edu, eduIndex) => (
                    <Card key={eduIndex} variant="outlined" className="p-4">
                      <CardContent>
                        <p className="body text-slate-deep font-medium">{edu.degree}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>

              <section aria-labelledby="certifications-heading" className="animate-slide-up delay-300">
                <h2 id="certifications-heading" className="heading-2 mb-6">Training & Certifications</h2>
                <div className="flex flex-wrap gap-3">
                  {CERTIFICATIONS.map((cert, certIndex) => (
                    <Badge key={certIndex} variant="outline" size="md" className="px-4 py-2">
                      {cert.name}
                    </Badge>
                  ))}
                </div>
              </section>
            </div>

            <div className="space-y-8">
              <Card variant="elevated" className="sticky top-24">
                <CardHeader>
                  <CardTitle>Personal Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <p className="caption text-slate-500 uppercase tracking-wider mb-1">Date of Birth</p>
                      <p className="body text-slate-deep">{PERSONAL_DETAILS.dateOfBirth}</p>
                    </div>
                    <div>
                      <p className="caption text-slate-500 uppercase tracking-wider mb-1">Nationality</p>
                      <p className="body text-slate-deep">{PERSONAL_DETAILS.nationality}</p>
                    </div>
                    <div>
                      <p className="caption text-slate-500 uppercase tracking-wider mb-1">Location</p>
                      <p className="body text-slate-deep">{PERSONAL_DETAILS.location}</p>
                    </div>
                  </div>
                  <div className="pt-6 border-t border-slate-100">
                    <p className="caption text-slate-500 uppercase tracking-wider mb-3">Languages</p>
                    <div className="flex flex-wrap gap-2">
                      {LANGUAGES.map((lang, langIndex) => (
                        <Badge key={langIndex} variant="primary" size="sm">{lang}</Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card variant="elevated">
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Link to="/projects" className={`${quickActionButtonClasses} bg-steel-blue text-white hover:bg-steel-blue/90 focus-visible:ring-steel-blue shadow-sm hover:shadow-md`}>
                    View Projects
                  </Link>
                  <Link to="/capabilities" className={`${quickActionButtonClasses} bg-white text-slate-deep border border-slate-300 hover:bg-slate-50 focus-visible:ring-slate-400`}>
                    View Capabilities
                  </Link>
                  <Link to="/contact" className={`${quickActionButtonClasses} bg-amber-warm text-white hover:bg-amber-warm/90 focus-visible:ring-amber-warm`}>
                    Contact Imran
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}