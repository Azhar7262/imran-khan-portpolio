import type { Project, ProjectCategory, Experience, Education, Certification, Skill, OperationalPillarData, ContactInfo, NavItem } from '../types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Capabilities', href: '/capabilities' },
  { label: 'Contact', href: '/contact' },
];

export const CONTACT_INFO: ContactInfo = {
  location: 'Doha, Qatar',
  email: 'engrimrankhan94@gmail.com',
  phone: '+97433920848',
};

export const PERSONAL_DETAILS = {
  name: 'Imran Khan',
  title: 'Construction Civil Engineer',
  location: 'Doha, Qatar',
  experienceYears: '9+',
  dateOfBirth: '06 January 1994',
  nationality: 'Pakistani',
  languages: ['English', 'Arabic', 'Urdu', 'Pashto'],
};

export const LANGUAGES = PERSONAL_DETAILS.languages;

export const PROFESSIONAL_SUMMARY = `Dedicated and results-oriented Civil Engineer with 9+ years of hands-on experience in large-scale construction projects across Qatar and Pakistan; expertise in hospital construction, tower building fit-outs, oil and gas infrastructure development, building layout, site supervision, quality assurance of civil works, managing concrete works, screed installations, fitting premium materials (tiles and marble), project management, progress reporting, BOQ preparation, collaborating with multidisciplinary teams, managing client relationships, and delivering projects on time and within budget while adhering to the highest safety and quality standards.`;

export const EXPERIENCE: Experience[] = [
  {
    role: 'Construction Civil Engineer',
    company: 'Medgulf Construction Company W.L.L.',
    location: 'Doha, Qatar',
    period: 'November 2019 – Present',
    description: 'Leading civil construction operations for major infrastructure projects including healthcare facilities, oil & gas installations, and commercial towers. Responsible for site execution, quality control, project planning, and client coordination.',
    projects: [
      'QatarEnergy — EPIC for New Effluent Water Treatment Plant for NGL at Mesaieed',
      'Qatar Petroleum (QP) — Construction of Oil and Gas Data Centre Building in QPSFA Dukhan',
      'Aman Hospital — Construction Works (Nozul)',
      'ELM Qatar Projects — Site execution, building construction, and civil supervision',
    ],
  },
  {
    role: 'Junior Civil Engineer',
    company: 'Spectra Engineering Solutions (Pvt) Limited',
    location: 'Pakistan',
    period: 'December 2017 – October 2019',
    description: 'Executed UNDP community infrastructure projects across FATA agencies including school rehabilitation, solar drinking water supply, and street pavement facilities. Conducted field monitoring, material testing, and compliance verification.',
    projects: [
      'UNDP Rehabilitation & Infrastructure Projects — Schools, solar water, street pavement across Kurram, Khyber, Orakzai, North & South Waziristan',
    ],
  },
];

export const EDUCATION: Education[] = [
  { degree: 'Bachelor in Civil Engineering' },
  { degree: 'DAE — Diploma of Associate Engineer in Civil Engineering' },
  { degree: 'DIT — Diploma in Information & Technology' },
  { degree: 'SSC — Science' },
];

export const CERTIFICATIONS: Certification[] = [
  { name: 'Permit to Work (PTW) and Electronic Permit to Work (E-PTW)' },
  { name: 'Work at Height' },
  { name: 'Confined Space' },
  { name: 'First Aid (Basic)' },
  { name: 'MS Office: MS Excel, MS PowerPoint' },
  { name: 'Windows and Internet Installation' },
  { name: 'Hardware Networking and Software' },
  { name: 'Web Designing and Graphic Designing' },
];

export const CORE_SKILLS: Skill[] = [
  { name: 'Oil & Gas Construction Projects (Structural Integrity & Regulatory Compliance)', category: 'core' },
  { name: 'Site Supervision (Activities, Scheduling, Quality, Safety)', category: 'core' },
  { name: 'Water Tanks, Manholes & Drainage Lines', category: 'core' },
  { name: 'Shoring, Dewatering & Scaffolding Activities', category: 'core' },
  { name: 'Concrete, Screed, Tiles & Marble Works', category: 'core' },
  { name: 'Gabion Walls, Street Pavements & Roadworks', category: 'core' },
  { name: 'Project Management & BOQ Preparation', category: 'core' },
  { name: 'Hospital & Healthcare Facility Construction & Fit-Out', category: 'core' },
  { name: 'Tower Building Construction & High-End Finishes', category: 'core' },
  { name: 'Communication & Stakeholder Management', category: 'core' },
  { name: 'UNDP Tribal-Area Community Infrastructure Projects', category: 'core' },
];

export const OPERATIONAL_PILLARS: OperationalPillarData[] = [
  {
    id: 'site-execution',
    title: 'Site Execution & Supervision',
    description: 'Hands-on field leadership from project initiation to completion, encompassing all civil and fit-out operations.',
    duties: [
      'Setting out, levelling, and surveying',
      'Leading site construction team from initiation to completion',
      'Managing day-to-day site operations, labor force, and subcontractors',
      'Directing field operations via foremen/subcontractors',
      'Supervising/scheduling new construction and repair works',
      'Coordinating with mechanical, electrical, and instrumentation (MEI) disciplines',
      'Executing marble, tile, wallpaper, painting, waterproofing, ceiling work, drywall partitions, and all fit-out works',
      'Managing screed and all concrete works including proper preparation',
      'Executing structural strengthening works such as column jacketing and drop beams',
      'Checking and verifying floor works',
    ],
  },
  {
    id: 'quality-safety',
    title: 'Quality, Safety & Compliance',
    description: 'Rigorous quality assurance, safety enforcement, and regulatory compliance across all project phases.',
    duties: [
      'Verifying materials and workmanship against specifications',
      'Executing QC per procedures, method statements, quality plans, and Inspection & Test Plans (ITPs)',
      'Conducting site/QC inspections and tests and preparing compliance reports',
      'Implementing environmental and safety protocols',
      'Enforcing worker safety standards and promoting a safety-focused culture',
      'Liaising with local authorities for regulatory and by-law compliance',
      'Ensuring adherence to terminal construction standards',
    ],
  },
  {
    id: 'planning-cost',
    title: 'Planning, Cost & Contracts',
    description: 'Commercial and contractual management including BOQ, cost control, scheduling, and procurement coordination.',
    duties: [
      'Checking plans, drawings, and quantities for calculation accuracy and verifying work per drawing',
      'Reviewing BOQs, preparing cost estimates, and interpreting contracts',
      'Preparing rate analyses for extra work',
      'Preparing/reviewing engineering drawings, technical specifications, and cost estimates',
      'Billing all areas separately for client verification',
      'Planning work and organizing plant and site facilities',
      'Managing schedules, tracking progress, and implementing corrective actions',
      'Controlling costs and identifying cost-saving execution methods',
      'Managing manpower for schedule and productivity',
      'Preparing timesheets, records, and reports',
    ],
  },
  {
    id: 'coordination-leadership',
    title: 'Coordination, Leadership & UNDP Field Monitoring',
    description: 'Multi-stakeholder coordination, team leadership, and specialized UNDP project monitoring in challenging environments.',
    duties: [
      'Resolving technical issues with employer\'s representatives, suppliers, subcontractors, and statutory authorities',
      'Collaborating with architects, contractors, and subcontractors on design/construction issues',
      'Coordinating with procurement and logistics for material/equipment availability and selecting/requisitioning materials and plant',
      'Coordinating inter- and intra-department supervisors and contractors',
      'Planning/implementing civil designs with contractors',
      'Establishing optimum work schedules and efficiency methods',
      'Supervising and counselling junior and trainee engineers',
      'Supporting project stakeholders and presenting progress reports/recommendations',
      'Providing technical support/guidance to UNDP implementing partners per UNDP standards',
      'Ensuring timely completion of assigned CPI schemes through frequent field monitoring',
      'Conducting material tests',
      'Monitoring/verifying construction quantities and qualities against approved design parameters and budget',
      'Conducting regular field visits and submitting weekly/monthly progress reports',
      'Monitoring compliance with approved plans, specifications, and samples',
      'Resolving site situations, work procedure issues, complaints, and construction problems with the Senior Project Engineer',
      'Maintaining monitoring checklists and project documentation for each scheme',
      'Preparing and maintaining a monitoring database of infrastructure schemes with observations, improvement suggestions, and follow-up action plans',
      'Documenting and analyzing innovative strategies, new approaches, and lessons learnt to support corrective measures',
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'qatarenergy-mesaieed',
    title: 'QatarEnergy — EPIC for New Effluent Water Treatment Plant for NGL at Mesaieed',
    client: 'QatarEnergy (Onshore Projects – Mesaieed Projects)',
    category: 'oil-gas',
    medgulfRef: 'MJ-184',
    projectNo: '4391',
    contractNo: 'GC21107300',
    description: 'Engineering, Procurement, and Construction (EPIC) for a new effluent water treatment plant serving the NGL facility at Mesaieed Industrial City. This project received QatarEnergy client-approved CV credential.',
    details: [
      'Large-scale oil & gas infrastructure project',
      'Effluent water treatment for NGL facility',
      'Mesaieed Industrial City location',
      'QatarEnergy client-approved CV transmittal',
    ],
    location: 'Mesaieed, Qatar',
    isClientApproved: true,
    featured: true,
    transmittal: {
      client: 'QatarEnergy (Onshore Projects – Mesaieed Projects)',
      projectNo: '4391',
      contractNo: 'GC21107300',
      transmittalNo: 'PNM/GC21107300/EXT/TN/14925',
      documentNo: '4391-1-CV-0037',
      revision: 'Rev 2',
      yourRef: 'GC21107300/PNM/TN/14722',
      code: 'Code 10',
      status: 'Approved — Re-submission Not Required',
      fao: 'N. Pachiappan',
      documentController: 'Mohammed Sameerullah Kh',
      nominatedDeputy: 'Mian Umair Javaid',
      qatarEnergyRep: 'Jassim Ibrahim Khalil Al.',
      date: '23/08/2026',
    },
  },
  {
    id: 'qp-data-centre',
    title: 'Qatar Petroleum (QP) — Construction of Oil and Gas Data Centre Building in QPSFA Dukhan',
    client: 'Qatar Petroleum (QP)',
    category: 'oil-gas',
    medgulfRef: 'MJ-181',
    contractNo: 'GC19104100/3932C',
    description: 'Construction of a specialized oil and gas data centre building within the QPSFA Dukhan facility, requiring high-specification civil works for critical infrastructure.',
    details: [
      'Oil & gas data centre construction',
      'QPSFA Dukhan facility',
      'Critical infrastructure civil works',
      'High-specification building requirements',
    ],
    location: 'Dukhan, Qatar',
    featured: true,
  },
  {
    id: 'aman-hospital',
    title: 'Aman Hospital — Construction Works (Nozul)',
    client: 'Aman Hospital',
    category: 'healthcare',
    medgulfRef: 'MJ-180',
    description: 'Healthcare facility construction and critical-environment fit-out for Aman Hospital, involving specialized civil works for medical facility requirements.',
    details: [
      'Healthcare facility construction',
      'Critical-environment fit-out',
      'Medical facility civil works',
      'Specialized hospital construction',
    ],
    location: 'Doha, Qatar',
    featured: true,
  },
  {
    id: 'elm-qatar',
    title: 'ELM Qatar Projects (ELM) — Site Execution, Building Construction & Civil Supervision',
    client: 'ELM Qatar Projects',
    category: 'healthcare',
    medgulfRef: 'MJ-178',
    description: 'Comprehensive site execution, building construction, and civil supervision for ELM Qatar Projects, covering multiple construction phases and civil engineering disciplines.',
    details: [
      'Site execution and building construction',
      'Civil supervision across project phases',
      'Multi-disciplinary civil engineering',
      'Commercial construction project',
    ],
    location: 'Doha, Qatar',
    featured: false,
  },
  {
    id: 'undp-rehabilitation',
    title: 'UNDP Rehabilitation & Infrastructure Projects — Schools, Solar Water & Street Pavement',
    client: 'UNDP (United Nations Development Programme)',
    category: 'undp',
    medgulfRef: 'Spectra Engineering Solutions',
    description: 'Rehabilitation of schools (including partially damaged educational institutions), solar drinking water supply systems, and street pavement facilities across five FATA agencies in Pakistan. Executed under Spectra Engineering Solutions with extensive field monitoring and compliance verification.',
    details: [
      'School rehabilitation (including partially damaged institutions)',
      'Solar drinking water supply systems',
      'Street pavement facilities',
      'Five FATA agencies: Kurram, Khyber, Orakzai, North Waziristan, South Waziristan',
      'Direct community impact in tribal areas',
      'Field monitoring and compliance verification',
    ],
    location: 'FATA Agencies, Pakistan',
    period: 'December 2017 – October 2019',
    featured: true,
  },
];

export const PROJECT_CATEGORIES: { value: ProjectCategory; label: string; count: number }[] = [
  { value: 'all', label: 'All Projects', count: PROJECTS.length },
  { value: 'oil-gas', label: 'Oil & Gas & Industrial', count: PROJECTS.filter(p => p.category === 'oil-gas').length },
  { value: 'healthcare', label: 'Healthcare & Commercial', count: PROJECTS.filter(p => p.category === 'healthcare').length },
  { value: 'undp', label: 'UNDP Community Infrastructure', count: PROJECTS.filter(p => p.category === 'undp').length },
];

export const KEY_STATS = [
  { value: '9+', label: 'Years Experience' },
  { value: '2', label: 'Countries (Qatar & Pakistan)' },
  { value: '4', label: 'Major Sectors' },
  { value: '1', label: 'QatarEnergy Approved CV Credential' },
];

export const FEATURED_PROJECTS = PROJECTS.filter(p => p.featured);