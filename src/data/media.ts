/**
 * Photography used across the site (Unsplash License, see public/images/CREDITS.md).
 * `src` is the path without its width suffix: each image exists as `-800.webp`
 * and `-1400.webp`, served responsively by ThemedImage.
 */
export interface SiteImage {
  src: string;
  alt: string;
}

/** One photo per industry, keyed by industry id. */
export const industryImages: Record<string, SiteImage> = {
  healthcare: { src: '/images/industries/healthcare', alt: 'Laptop and stethoscope on a clinic desk' },
  education: { src: '/images/industries/education', alt: 'Students working together on laptops' },
  'retail-ecommerce': { src: '/images/industries/retail-ecommerce', alt: 'Shop assistant using a tablet point-of-sale' },
  'finance-fintech': { src: '/images/industries/finance-fintech', alt: 'Trading charts on a laptop and a phone' },
  manufacturing: { src: '/images/industries/manufacturing', alt: 'Robotic arms on a car assembly line' },
  logistics: { src: '/images/industries/logistics', alt: 'Long warehouse aisle stacked with stock' },
  startups: { src: '/images/industries/startups', alt: 'Small team building software around a table' },
  'professional-services': { src: '/images/industries/professional-services', alt: 'Presentation to a team in an office' },
};

/** One photo per service, keyed by service slug. */
export const serviceImages: Record<string, SiteImage> = {
  'website-development': { src: '/images/services/website-development', alt: 'Website code next to a landing page design' },
  'software-development': { src: '/images/services/software-development', alt: 'Source code in an editor on a laptop' },
  'mobile-application-development': { src: '/images/services/mobile-application-development', alt: 'Hand holding a phone running a dashboard app' },
  'ai-automation-solutions': { src: '/images/services/ai-automation-solutions', alt: 'Abstract render of the letters AI' },
  'cybersecurity-solutions': { src: '/images/services/cybersecurity-solutions', alt: 'Padlock resting on a lit keyboard' },
  'ecommerce-solutions': { src: '/images/services/ecommerce-solutions', alt: 'Paying online with a card on a laptop' },
  'ui-ux-creative-design': { src: '/images/services/ui-ux-creative-design', alt: 'Wireframe sketch on a tablet' },
  'cloud-it-solutions': { src: '/images/services/cloud-it-solutions', alt: 'Server racks with network cabling' },
};

export const companyImages = {
  about: { src: '/images/company/about-team', alt: 'Developers reviewing code together' },
  careers: { src: '/images/company/careers-team', alt: 'Team planning a project with sticky notes' },
} satisfies Record<string, SiteImage>;
