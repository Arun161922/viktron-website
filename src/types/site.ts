export type ServiceIconKey =
  | 'globe'
  | 'code'
  | 'smartphone'
  | 'cpu'
  | 'shield'
  | 'shopping-bag'
  | 'pen-tool'
  | 'cloud';

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  icon: ServiceIconKey;
  summary: string;
  overview: string;
  offerings: string[];
  outcomes: { label: string; description: string }[];
  technologies: string[];
  idealFor: string[];
  faq: { question: string; answer: string }[];
}

export interface IndustryItem {
  id: string;
  name: string;
  headline: string;
  description: string;
  challenges: string[];
  solutions: string[];
  relevantServices: string[];
}

export type ProjectCategory =
  | 'Web Development'
  | 'Software Development'
  | 'Automation'
  | 'E-commerce'
  | 'AI Solutions';

export type ProjectVisualVariant =
  | 'erp'
  | 'commerce'
  | 'ai-workflow'
  | 'analytics-web'
  | 'security-portal'
  | 'whatsapp-ops';

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  industry: string;
  isDemo: boolean;
  summary: string;
  description: string;
  challenge: string;
  solution: string;
  technologies: string[];
  highlights: string[];
  visualVariant: ProjectVisualVariant;
  liveUrl?: string;
}

export interface CompanySettings {
  name: string;
  shortName: string;
  tagline: string;
  siteUrl: string;
  logo: {
    primarySrc: string;
    lightSrc: string;
    alt: string;
  };
  contact: {
    email: string;
    phone: string;
    whatsappNumber: string; // digits only with country code, e.g. 15550100000
    whatsappDisplay: string;
    location: string; // Leave blank or clearly mark placeholder until supplied
    businessHours: string;
  };
  social: {
    linkedin: string;
    instagram: string;
    x: string;
    github: string;
  };
  placeholdersActive: boolean;
}

export interface EnquiryRecord {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  serviceRequired: string;
  projectBudget: string;
  description: string;
  status: 'new' | 'reviewed' | 'replied' | 'archived';
  createdAt: string;
}

