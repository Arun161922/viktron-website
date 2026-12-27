import type { CompanySettings } from '../types/site';

/**
 * CENTRALIZED COMPANY CONFIGURATION
 * ---------------------------------
 * Edit this single file to update contact info, social links, logo asset paths,
 * WhatsApp number, and business location across the entire website.
 *
 * NOTE: Placeholder values are clearly marked because official company contact
 * details and the uploaded logo image were not attached in the workspace.
 * Never invent commercial claims, certifications, or client details here.
 */
export const companyConfig: CompanySettings = {
  name: 'VIKTRON Technology & Solutions',
  shortName: 'VIKTRON',
  tagline: 'Building innovative technology solutions for a smarter digital future.',
  siteUrl: 'https://viktron.example.com',

  logo: {
    // Drop your official unmodified VIKTRON logo into /public/brand/ and set the path below
    // e.g. primarySrc: '/brand/viktron-logo.png', lightSrc: '/brand/viktron-logo-light.png'
    // Left empty until supplied so the clean geometric fallback renders with zero 404s.
    primarySrc: '',
    lightSrc: '',
    alt: 'VIKTRON Technology & Solutions',
  },

  contact: {
    email: 'hello@viktron-placeholder.example',
    phone: '+00 000 000 0000',
    // Digits only with country code (no + or spaces) for wa.me links
    whatsappNumber: '000000000000',
    whatsappDisplay: '+00 000 000 0000',
    // Only shown as an actual office address once replaced with your real location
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
};

export const budgetRanges = [
  'Under $2,500',
  '$2,500 – $7,500',
  '$7,500 – $15,000',
  '$15,000 – $35,000',
  '$35,000+',
  'To be discussed',
];

export const enquiryServiceOptions = [
  'Website Development',
  'Software Development',
  'Mobile App Development',
  'AI & Automation',
  'Cybersecurity',
  'E-commerce',
  'UI/UX Design',
  'Cloud & IT Solutions',
  'Other',
];

