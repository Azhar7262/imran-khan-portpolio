import { useState, useEffect } from 'react';
import { Button } from '../components/ui/Button';
import { Card, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { PROJECTS, PROJECT_CATEGORIES } from '../data';
import type { ProjectCategory, TransmittalData } from '../types';

interface ProjectDetailModalProps {
  project: typeof PROJECTS[0];
  onClose: () => void;
}

function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fade-in" 
      role="dialog" 
      aria-modal="true" 
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-slide-up" onClick={(e) => e.stopPropagation()}>
        <div className="p-6 lg:p-8 border-b border-slate-200 sticky top-0 bg-white z-10 flex items-start justify-between gap-4">
          <div>
            <Badge variant={project.category === 'oil-gas' ? 'primary' : project.category === 'healthcare' ? 'accent' : 'success'} className="mb-2">
              {project.category === 'oil-gas' ? 'Oil & Gas & Industrial' : project.category === 'healthcare' ? 'Healthcare & Commercial' : 'UNDP Community Infrastructure'}
            </Badge>
            <h2 id="modal-title" className="heading-2">{project.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors flex-shrink-0"
            aria-label="Close project details"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6 lg:p-8 space-y-8">
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <h3 className="caption text-slate-500 uppercase tracking-wider mb-2">Client</h3>
              <p className="body text-slate-deep font-medium">{project.client}</p>
            </div>
            <div>
              <h3 className="caption text-slate-500 uppercase tracking-wider mb-2">Location</h3>
              <p className="body text-slate-deep">{project.location}</p>
            </div>
            <div>
              <h3 className="caption text-slate-500 uppercase tracking-wider mb-2">Medgulf Reference</h3>
              <p className="body text-slate-deep font-mono">{project.medgulfRef}</p>
            </div>
            {project.contractNo && (
              <div>
                <h3 className="caption text-slate-500 uppercase tracking-wider mb-2">Contract No.</h3>
                <p className="body text-slate-deep font-mono">{project.contractNo}</p>
              </div>
            )}
            {project.projectNo && (
              <div>
                <h3 className="caption text-slate-500 uppercase tracking-wider mb-2">Project No.</h3>
                <p className="body text-slate-deep font-mono">{project.projectNo}</p>
              </div>
            )}
            {project.period && (
              <div>
                <h3 className="caption text-slate-500 uppercase tracking-wider mb-2">Period</h3>
                <p className="body text-slate-deep">{project.period}</p>
              </div>
            )}
          </div>

          <div className="border-t border-slate-200 pt-6">
            <h3 className="heading-3 mb-4">Project Description</h3>
            <p className="body-lg text-slate-medium">{project.description}</p>
          </div>

          <div>
            <h3 className="heading-3 mb-4">Key Details</h3>
            <ul className="space-y-3" role="list">
              {project.details.map((detail, index) => (
                <li key={index} className="body text-slate-medium flex items-start gap-3">
                  <svg className="w-5 h-5 mt-0.5 flex-shrink-0 text-steel-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {detail}
                </li>
              ))}
            </ul>
          </div>

          {project.isClientApproved && project.transmittal && (
            <div className="bg-amber-warm/5 border border-amber-warm/20 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-amber-warm/10 flex items-center justify-center">
                  <svg className="w-5 h-5 text-amber-warm" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="heading-3 text-amber-warm">Client-Approved CV Credential</h3>
                  <p className="body-sm text-amber-warm/80">QatarEnergy External Transmittal Approval Record</p>
                </div>
              </div>
              <TransmittalDisplay transmittal={project.transmittal} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function TransmittalDisplay({ transmittal }: { transmittal: TransmittalData }) {
  const fields = [
    { label: 'Client', value: transmittal.client },
    { label: 'Project No.', value: transmittal.projectNo },
    { label: 'Contract No.', value: transmittal.contractNo },
    { label: 'Transmittal No.', value: transmittal.transmittalNo },
    { label: 'Document No.', value: transmittal.documentNo },
    { label: 'Revision', value: transmittal.revision },
    { label: 'Your Ref.', value: transmittal.yourRef },
    { label: 'Status Code', value: `${transmittal.code} — ${transmittal.status}` },
    { label: 'F.a.o.', value: transmittal.fao },
    { label: 'Document Controller', value: transmittal.documentController },
    { label: 'Nominated Deputy', value: transmittal.nominatedDeputy },
    { label: 'QatarEnergy Rep.', value: transmittal.qatarEnergyRep },
    { label: 'Date', value: transmittal.date },
  ];

  return (
    <dl className="grid sm:grid-cols-2 gap-4 text-sm">
      {fields.map((field, index) => (
        <div key={index} className="bg-white/50 rounded-lg p-3">
          <dt className="caption text-amber-warm/80 mb-1">{field.label}</dt>
          <dd className="body-sm text-slate-deep font-mono tabular-nums">{field.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<typeof PROJECTS[0] | null>(null);

  const filteredProjects = activeCategory === 'all' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeCategory);

  return (
    <section className="section pt-20" aria-labelledby="projects-heading">
      <div className="container-custom">
        <header className="mb-12">
          <h1 id="projects-heading" className="heading-display mb-4">Projects & Client Approvals</h1>
          <p className="body-lg text-slate-medium max-w-2xl">
            Filterable showcase of major projects across oil & gas, healthcare, commercial, and UNDP community infrastructure sectors.
          </p>
        </header>

        <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Project categories">
          {PROJECT_CATEGORIES.map((category) => (
            <button
              key={category.value}
              role="tab"
              aria-selected={activeCategory === category.value}
              aria-controls={`panel-${category.value}`}
              id={`tab-${category.value}`}
              onClick={() => setActiveCategory(category.value)}
              className={`px-5 py-2.5 rounded-full text-body-sm font-medium transition-all duration-200 ${
                activeCategory === category.value
                  ? 'bg-steel-blue text-white shadow-sm'
                  : 'bg-white text-slate-medium hover:bg-slate-50 hover:text-slate-deep border border-slate-200'
              }`}
            >
              {category.label}
              <span className="ml-2 px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-caption font-mono tabular-nums">
                {category.count}
              </span>
            </button>
          ))}
        </div>

        <div id="projects-panel" role="tabpanel" aria-labelledby={`tab-${activeCategory}`}>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <article key={project.id} className="animate-slide-up" style={{ animationDelay: `${index * 80}ms` }}>
                <Card variant="elevated" className="h-full" onClick={() => setSelectedProject(project)}>
                  <CardContent className="p-6 h-full flex flex-col">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <Badge 
                        variant={project.category === 'oil-gas' ? 'primary' : project.category === 'healthcare' ? 'accent' : 'success'} 
                        size="sm"
                      >
                        {project.category === 'oil-gas' ? 'Oil & Gas' : project.category === 'healthcare' ? 'Healthcare' : 'UNDP'}
                      </Badge>
                      {project.isClientApproved && (
                        <Badge variant="success" size="sm">Client Approved</Badge>
                      )}
                    </div>
                    <h3 className="heading-3 mb-2 line-clamp-2 cursor-pointer">{project.title}</h3>
                    <p className="body-sm text-slate-base mb-4 flex-1">{project.client}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.medgulfRef && (
                        <span className="text-mono text-caption px-2 py-1 bg-slate-50 rounded">Ref: {project.medgulfRef}</span>
                      )}
                      {project.contractNo && (
                        <span className="text-mono text-caption px-2 py-1 bg-slate-50 rounded">Contract: {project.contractNo}</span>
                      )}
                    </div>
                    <div className="mt-auto pt-4 border-t border-slate-100">
                      <Button variant="ghost" className="w-full justify-start gap-2 text-body-sm" onClick={(e) => { e.stopPropagation(); setSelectedProject(project); }}>
                        View Details
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </article>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
              <svg className="w-16 h-16 mx-auto text-slate-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="heading-3 mb-2">No projects found</h3>
              <p className="body text-slate-medium">Try selecting a different category.</p>
            </div>
          )}
        </div>
      </div>

      {selectedProject && (
        <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
}