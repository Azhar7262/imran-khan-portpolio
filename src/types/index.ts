export interface Project {
  id: string;
  title: string;
  client: string;
  category: ProjectCategory;
  medgulfRef: string;
  contractNo?: string;
  projectNo?: string;
  description: string;
  details: string[];
  location: string;
  period?: string;
  isClientApproved?: boolean;
  transmittal?: TransmittalData;
  featured?: boolean;
}

export type ProjectCategory = 'all' | 'oil-gas' | 'healthcare' | 'undp';

export interface TransmittalData {
  client: string;
  projectNo: string;
  contractNo: string;
  transmittalNo: string;
  documentNo: string;
  revision: string;
  yourRef: string;
  code: string;
  status: string;
  fao: string;
  documentController: string;
  nominatedDeputy: string;
  qatarEnergyRep: string;
  date: string;
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  description: string;
  projects?: string[];
}

export interface Education {
  degree: string;
  institution?: string;
  year?: string;
}

export interface Certification {
  name: string;
  issuer?: string;
  year?: string;
}

export interface Skill {
  name: string;
  category: 'core' | 'operational';
  pillar?: OperationalPillar;
}

export type OperationalPillar = 
  | 'site-execution' 
  | 'quality-safety' 
  | 'planning-cost' 
  | 'coordination-leadership';

export interface OperationalPillarData {
  id: OperationalPillar;
  title: string;
  description: string;
  duties: string[];
}

export interface ContactInfo {
  location: string;
  email: string;
  phone: string;
}

export interface NavItem {
  label: string;
  href: string;
}