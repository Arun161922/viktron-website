import type { IndustryItem } from '../types/site';

export const industriesData: IndustryItem[] = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    headline: 'Connected patient portals and streamlined clinic operations.',
    description:
      'Digital scheduling, secure enquiry handling, intake automation, and internal reporting systems help clinics and wellness organizations reduce administrative overload while protecting sensitive records.',
    challenges: ['Fragmented appointment booking', 'Manual patient follow-up reminders', 'Strict privacy and access expectations'],
    solutions: ['Secure web portals with role-based access', 'Automated appointment confirmations and WhatsApp reminders', 'Structured digital intake and billing tools'],
    relevantServices: ['software-development', 'cybersecurity-solutions', 'ai-automation-solutions'],
  },
  {
    id: 'education',
    name: 'Education',
    headline: 'Accessible learning platforms and campus management workflows.',
    description:
      'From admissions portals and course websites to fee tracking and automated student communication, modern web tools keep institutions organized across desktop and mobile devices.',
    challenges: ['Disconnected admissions and fee records', 'Heavy manual enquiry response volume', 'Outdated mobile web experiences'],
    solutions: ['Responsive institutional websites and portals', 'Automated enquiry capture and routing', 'Centralized student, batch, and billing dashboards'],
    relevantServices: ['website-development', 'software-development', 'mobile-application-development'],
  },
  {
    id: 'retail-ecommerce',
    name: 'Retail & E-commerce',
    headline: 'Frictionless online storefronts paired with unified inventory control.',
    description:
      'Fast product browsing, reliable payment gateways, real-time stock visibility, and WhatsApp ordering help retailers convert visitors cleanly and keep fulfillment moving accurately.',
    challenges: ['Slow mobile checkout experiences', 'Stock mismatches across channels', 'Repetitive order status enquiries'],
    solutions: ['Custom e-commerce storefronts and order hubs', 'Integrated inventory and catalog management', 'WhatsApp ordering and automated updates'],
    relevantServices: ['ecommerce-solutions', 'website-development', 'ai-automation-solutions'],
  },
  {
    id: 'finance-fintech',
    name: 'Finance & FinTech',
    headline: 'High-trust web interfaces and security-focused engineering.',
    description:
      'Financial platforms require crystal-clear UI hierarchy, strict validation, audit-friendly architectures, and disciplined security practices from initial specification through deployment.',
    challenges: ['Complex data workflows needing clarity', 'High security and compliance expectations', 'Zero tolerance for fragile form handling'],
    solutions: ['Hardened web applications and API layers', 'Structured dashboard UI/UX systems', 'Vulnerability assessments and secure coding reviews'],
    relevantServices: ['cybersecurity-solutions', 'software-development', 'ui-ux-creative-design'],
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    headline: 'Operational visibility across inventory, procurement, and billing.',
    description:
      'Custom ERP modules, vendor portals, dispatch tracking, and automated reporting reduce reliance on scattered spreadsheets and give decision-makers reliable operational clarity.',
    challenges: ['Manual stock and work-order tracking', 'Delayed billing and dispatch reconciliation', 'Disconnected factory-to-office reporting'],
    solutions: ['Tailored ERP and inventory management systems', 'Automated document and status workflows', 'Reliable database and cloud infrastructure'],
    relevantServices: ['software-development', 'cloud-it-solutions', 'ai-automation-solutions'],
  },
  {
    id: 'logistics',
    name: 'Logistics',
    headline: 'Real-time dispatch coordination and mobile field tools.',
    description:
      'Lightweight mobile apps, shipment portals, automated customer notifications, and integrated billing help logistics operators move goods with fewer phone calls and clearer accountability.',
    challenges: ['Limited visibility into delivery updates', 'Manual coordination between dispatch and clients', 'Paper-heavy proof of delivery'],
    solutions: ['Cross-platform mobile apps for field teams', 'Client-facing tracking and enquiry portals', 'Automated dispatch alerts via API and WhatsApp'],
    relevantServices: ['mobile-application-development', 'software-development', 'ai-automation-solutions'],
  },
  {
    id: 'startups',
    name: 'Startups',
    headline: 'Focused MVPs engineered to launch cleanly and scale responsibly.',
    description:
      'Early-stage teams need sharp product positioning, cohesive UI/UX, and reliable technical foundations that avoid painful rewrites when traction grows.',
    challenges: ['Validating quickly without accumulating brittle code', 'Communicating product value clearly online', 'Integrating payments, auth, and APIs cleanly'],
    solutions: ['Brand-aligned product websites and landing pages', 'Modular MVP web and mobile applications', 'Cloud deployment and security baselines'],
    relevantServices: ['website-development', 'ui-ux-creative-design', 'mobile-application-development'],
  },
  {
    id: 'professional-services',
    name: 'Professional Services',
    headline: 'Credible digital presence and streamlined client intake.',
    description:
      'Consultancies, agencies, legal practices, and advisory firms depend on polished presentation, effortless booking or enquiry capture, and disciplined internal CRM workflows.',
    challenges: ['Generic websites failing to reflect expertise', 'Unstructured lead intake across email and chat', 'Time lost on repetitive scheduling'],
    solutions: ['Premium corporate websites and service hubs', 'Integrated CRM and enquiry routing', 'Automated onboarding and document workflows'],
    relevantServices: ['website-development', 'ui-ux-creative-design', 'ai-automation-solutions'],
  },
];

