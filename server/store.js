import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, 'data');
const STORE_PATH = path.join(DATA_DIR, 'store.json');

const defaultStore = {
  settings: {
    name: 'VIKTRON Technology & Solutions',
    shortName: 'VIKTRON',
    tagline: 'Building innovative technology solutions for a smarter digital future.',
    siteUrl: 'https://viktron.example.com',
    logo: {
      primarySrc: '',
      lightSrc: '',
      alt: 'VIKTRON Technology & Solutions',
    },
    contact: {
      email: 'hello@viktron-placeholder.example',
      phone: '+00 000 000 0000',
      whatsappNumber: '000000000000',
      whatsappDisplay: '+00 000 000 0000',
      location: '',
      businessHours: 'Mon – Fri · Business Hours (Configure timezone in company.ts)',
    },
    social: {
      linkedin: '',
      instagram: '',
      x: '',
      github: '',
    },
    placeholdersActive: true,
  },
  projects: [
    {
      id: 'demo-opsgrid-erp',
      slug: 'opsgrid-business-operations-suite',
      title: 'OpsGrid — Modular Business Operations Suite',
      category: 'Software Development',
      industry: 'Manufacturing',
      isDemo: true,
      summary:
        'Concept ERP workspace uniting inventory stock alerts, supplier purchase orders, GST-ready billing, and role-based approval logs.',
      description:
        'A reference architecture demonstrating how growing operations teams can replace scattered spreadsheets with a unified, role-controlled web application covering inventory, vendor coordination, invoicing, and daily executive summaries.',
      challenge:
        'Operations managers often juggle separate tools for stock levels, purchase orders, and invoicing, leading to delayed reconciliation and duplicate data entry.',
      solution:
        'Designed a modular PostgreSQL-backed web workspace with clean role permissions, real-time stock status indicators, downloadable invoice templates, and audit-friendly status transitions.',
      technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Tailwind CSS'],
      highlights: [
        'Role-based dashboards for operations, finance, and warehouse teams',
        'Automated low-stock thresholds and reorder draft generation',
        'Structured invoice & purchase order lifecycle management',
      ],
      visualVariant: 'erp',
    },
    {
      id: 'demo-meridian-commerce',
      slug: 'meridian-commerce-whatsapp-checkout',
      title: 'Meridian Store — E-commerce & WhatsApp Ordering',
      category: 'E-commerce',
      industry: 'Retail & E-commerce',
      isDemo: true,
      summary:
        'Demo retail storefront pairing clean catalog filtering, mobile-first cart controls, payment gateway readiness, and instant WhatsApp order dispatch.',
      description:
        'Built as a blueprint for modern retail and D2C sellers who want both seamless online checkout and assisted conversational ordering for regional buyers.',
      challenge:
        'High-intent mobile visitors frequently abandon clunky checkouts or prefer confirming product details quickly via WhatsApp before completing an order.',
      solution:
        'Combined fast category filtering, clear product cards, persistent cart state, payment gateway hooks, and a structured one-tap WhatsApp order summary generator.',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'WhatsApp API'],
      highlights: [
        'Fast mobile-first catalog and SKU variant browsing',
        'Dual checkout: standard payment gateway or formatted WhatsApp order',
        'Centralized JSON/database catalog ready for admin updates',
      ],
      visualVariant: 'commerce',
    },
    {
      id: 'demo-deskflow-ai',
      slug: 'deskflow-ai-enquiry-triage',
      title: 'DeskFlow — AI Enquiry Triage & Routing Engine',
      category: 'AI Solutions',
      industry: 'Professional Services',
      isDemo: true,
      summary:
        'Concept intelligent intake assistant that classifies incoming web enquiries, drafts contextual summaries, and routes leads to the right team.',
      description:
        'A practical reference solution illustrating responsible AI integration for service businesses handling recurring customer questions and project scoping requests.',
      challenge:
        'Unstructured contact form messages slow down first response times and bury urgent commercial requests inside crowded inboxes.',
      solution:
        'Architected a validated API pipeline that sanitizes input, categorizes service intent and urgency, produces a structured team brief, and logs every message safely for human follow-up.',
      technologies: ['Node.js', 'TypeScript', 'LLM APIs', 'Zod', 'Webhooks'],
      highlights: [
        'Intent classification and structured enquiry briefing',
        'Human-in-the-loop review before external customer replies',
        'Rate-limited intake with strict input validation and spam filters',
      ],
      visualVariant: 'ai-workflow',
    },
    {
      id: 'demo-relay-automation',
      slug: 'relay-whatsapp-appointment-automation',
      title: 'Relay — Automated Follow-up & WhatsApp Workflow',
      category: 'Automation',
      industry: 'Healthcare',
      isDemo: true,
      summary:
        'Demo workflow orchestration linking web booking forms, reminder scheduling, official WhatsApp template triggers, and CRM status updates.',
      description:
        'Designed to show how clinics, training institutes, and service desks can eliminate manual reminder calls while maintaining clear audit visibility.',
      challenge:
        'Staff spend hours manually copying booking entries into spreadsheets and sending repetitive confirmation messages.',
      solution:
        'Created an event-driven automation blueprint connecting intake webhooks to timed reminder queues, template-compliant messaging triggers, and escalation alerts.',
      technologies: ['Node.js', 'Express', 'Webhooks', 'WhatsApp Business API', 'REST'],
      highlights: [
        'Automated confirmation and scheduled reminder pipeline',
        'Retry logic and failure logging for reliable message delivery',
        'Opt-in tracking aligned with messaging compliance practices',
      ],
      visualVariant: 'whatsapp-ops',
    },
    {
      id: 'demo-northstar-web',
      slug: 'northstar-corporate-digital-platform',
      title: 'Northstar — B2B Corporate Web Architecture',
      category: 'Web Development',
      industry: 'Startups',
      isDemo: true,
      summary:
        'Concept high-contrast corporate website showcasing structured service pages, SEO metadata automation, accessible navigation, and fast load performance.',
      description:
        'An architectural web template built to demonstrate how technology companies can present complex offerings with clarity, restraint, and strong enquiry conversion.',
      challenge:
        'Template-heavy corporate sites often sacrifice visual credibility, accessibility, and mobile readability under bloated scripts.',
      solution:
        'Engineered a lightweight React + Vite system featuring crisp typographic hierarchy, centralized config management, semantic SEO landmarks, and smooth reduced-motion-safe interactions.',
      technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion'],
      highlights: [
        'Responsive navigation with keyboard-accessible dropdowns',
        'Per-route SEO metadata, sitemap, and structured data',
        'Centralized configuration for effortless brand updates',
      ],
      visualVariant: 'analytics-web',
    },
    {
      id: 'demo-aegis-portal',
      slug: 'aegis-security-review-workspace',
      title: 'Aegis — Security Assessment Tracking Portal',
      category: 'Web Development',
      industry: 'Finance & FinTech',
      isDemo: true,
      summary:
        'Concept client workspace for organizing security checklists, header hardening audits, remediation status, and release readiness sign-offs.',
      description:
        'Illustrates VIKTRON’s structured approach to tracking technical audits, dependency checks, and secure deployment milestones without noisy dashboards.',
      challenge:
        'Security findings shared inside static email threads or scattered documents quickly fall out of date during active sprints.',
      solution:
        'Modeled a clean, high-contrast portal organizing findings by severity, verification status, owner, and remediation notes with strict authentication design.',
      technologies: ['React', 'TypeScript', 'Express', 'Helmet', 'JWT', 'RBAC'],
      highlights: [
        'Severity-grouped checklist with clear remediation guidance',
        'Authenticated workspace pattern with HttpOnly cookie sessions',
        'Clean print/export-ready audit summary views',
      ],
      visualVariant: 'security-portal',
    },
  ],
  enquiries: [],
};

async function ensureStore() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(STORE_PATH);
  } catch {
    await fs.writeFile(STORE_PATH, JSON.stringify(defaultStore, null, 2), 'utf8');
  }
}

export async function readStore() {
  await ensureStore();
  const raw = await fs.readFile(STORE_PATH, 'utf8');
  return JSON.parse(raw);
}

export async function writeStore(nextData) {
  await ensureStore();
  const tmpPath = `${STORE_PATH}.tmp`;
  await fs.writeFile(tmpPath, JSON.stringify(nextData, null, 2), 'utf8');
  await fs.rename(tmpPath, STORE_PATH);
}

