import type { ServiceItem } from '../types/site';

export const defaultServices: ServiceItem[] = [
  {
    slug: 'website-development',
    title: 'Website Development',
    shortTitle: 'Web Development',
    icon: 'globe',
    summary:
      'High-speed corporate websites, landing pages, e-commerce storefronts, and custom web applications engineered for clarity and conversion.',
    overview:
      'Your website is the operational center of your digital presence. We design and engineer responsive, accessible, SEO-ready websites and browser applications built on modern TypeScript architectures that load quickly across desktop and mobile networks.',
    offerings: [
      'Business websites',
      'Corporate websites',
      'Portfolio websites',
      'Landing pages',
      'E-commerce websites',
      'Custom web applications',
    ],
    outcomes: [
      {
        label: 'Performance-first engineering',
        description: 'Clean bundles, image optimization, and Core Web Vitals awareness built into every template.',
      },
      {
        label: 'Search-ready architecture',
        description: 'Semantic HTML, clean URL structures, metadata controls, sitemap generation, and schema markup.',
      },
      {
        label: 'Maintainable codebase',
        description: 'Modular React and TypeScript components structured for long-term updates and future scaling.',
      },
    ],
    technologies: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    idealFor: [
      'Organizations modernizing an outdated corporate website',
      'Startups launching product marketing sites and conversion funnels',
      'Teams requiring browser-based portals and internal web tools',
    ],
    faq: [
      {
        question: 'Will our website work properly on phones and tablets?',
        answer:
          'Every layout is built responsively and tested across phone, tablet, laptop, and wide desktop viewports with touch-friendly navigation.',
      },
      {
        question: 'Can we update pages and content after launch?',
        answer:
          'Yes. We centralize editable copy, project listings, and contact details—and can pair sites with a lightweight admin interface or CMS.',
      },
    ],
  },
  {
    slug: 'software-development',
    title: 'Software Development',
    shortTitle: 'Software',
    icon: 'code',
    summary:
      'Custom business software, ERP systems, CRM platforms, billing tools, and inventory workflows tailored to how your team actually works.',
    overview:
      'Off-the-shelf software often forces teams into awkward spreadsheets and manual workarounds. We build secure, modular business applications designed around your real processes, reporting rules, permissions, and integrations.',
    offerings: [
      'Custom business software',
      'ERP solutions',
      'CRM systems',
      'Billing software',
      'Inventory management',
      'Business management platforms',
    ],
    outcomes: [
      {
        label: 'Workflow alignment',
        description: 'Role-based views, approvals, and dashboards modeled directly on your operational steps.',
      },
      {
        label: 'Clean data architecture',
        description: 'Structured relational databases designed for auditability, exports, and reliable backups.',
      },
      {
        label: 'Integration readiness',
        description: 'Documented REST APIs to connect accounting, payments, messaging, and legacy tools.',
      },
    ],
    technologies: ['TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Supabase', 'REST APIs'],
    idealFor: [
      'Operations teams outgrowing manual spreadsheets',
      'Growing SMEs needing unified billing, inventory, and CRM tools',
      'Businesses consolidating fragmented department workflows',
    ],
    faq: [
      {
        question: 'Can custom software connect with our existing tools?',
        answer:
          'Yes. During discovery we review available APIs, import/export requirements, and authentication standards before drafting the architecture.',
      },
      {
        question: 'How is data security handled?',
        answer:
          'Role-based authorization, server-side validation, parameterized queries, and encrypted transport are part of our baseline build standards.',
      },
    ],
  },
  {
    slug: 'mobile-application-development',
    title: 'Mobile Application Development',
    shortTitle: 'Mobile Apps',
    icon: 'smartphone',
    summary:
      'Reliable Android, iOS, and cross-platform mobile applications designed for smooth usability, offline resilience, and business utility.',
    overview:
      'Whether supporting field staff, customers, or logistics teams, mobile software needs to feel fast, legible, and dependable on real-world connections. We engineer intuitive Android, iOS, and cross-platform apps backed by secure APIs.',
    offerings: [
      'Android applications',
      'iOS applications',
      'Cross-platform applications',
      'Business applications',
    ],
    outcomes: [
      {
        label: 'Unified cross-platform velocity',
        description: 'Share core logic across iOS and Android while preserving native-feeling navigation and gestures.',
      },
      {
        label: 'Secure backend synchronization',
        description: 'Token-based authentication, structured API contracts, and graceful error recovery.',
      },
      {
        label: 'Release preparation',
        description: 'Build signing, store listing assets guidance, and post-launch maintenance planning.',
      },
    ],
    technologies: ['React Native', 'Flutter', 'TypeScript', 'REST / GraphQL', 'Firebase', 'PostgreSQL'],
    idealFor: [
      'Service companies equipping field technicians and sales teams',
      'Consumer and B2B products requiring mobile-first engagement',
      'E-commerce and ordering brands expanding into dedicated apps',
    ],
    faq: [
      {
        question: 'Should we choose cross-platform or native?',
        answer:
          'For most business apps, cross-platform delivers faster turnaround and consistent behavior across Android and iOS. Native builds are recommended when deep platform-specific APIs are essential.',
      },
      {
        question: 'Do you build the backend API alongside the app?',
        answer:
          'Yes. We design and deliver the backend APIs, database schema, admin panel, and mobile clients as one cohesive system.',
      },
    ],
  },
  {
    slug: 'ai-automation-solutions',
    title: 'AI & Automation Solutions',
    shortTitle: 'AI & Automation',
    icon: 'cpu',
    summary:
      'Practical AI-powered tools, workflow automation, chatbots, WhatsApp automation, and API integrations that reduce repetitive manual work.',
    overview:
      'Automation should remove friction reliably—not add fragile hype. We map high-effort repetitive tasks across customer support, lead capture, document handling, and operations, then implement practical AI and API-driven workflows with clear human oversight.',
    offerings: [
      'AI-powered applications',
      'Business workflow automation',
      'AI chatbots',
      'WhatsApp automation',
      'Intelligent business tools',
      'API integrations',
    ],
    outcomes: [
      {
        label: 'Faster enquiry response',
        description: 'Automated lead routing, structured intake, and WhatsApp notification flows.',
      },
      {
        label: 'Reduced manual handoffs',
        description: 'Sync CRM updates, invoices, alerts, and reporting pipelines via dependable webhooks.',
      },
      {
        label: 'Controlled AI deployment',
        description: 'Clear guardrails, prompt scoping, fallback handling, and privacy-conscious API handling.',
      },
    ],
    technologies: ['Node.js', 'Python', 'OpenAI / Gemini APIs', 'WhatsApp Business API', 'Webhooks', 'REST APIs'],
    idealFor: [
      'Sales and support teams handling repetitive customer enquiries',
      'Businesses moving orders and follow-ups through WhatsApp',
      'Operations leaders linking disconnected SaaS applications',
    ],
    faq: [
      {
        question: 'Is WhatsApp automation compliant with official policies?',
        answer:
          'We design workflows around official WhatsApp Business API channels and template messaging guidelines rather than unsupported workarounds.',
      },
      {
        question: 'Can we keep human approval in the loop?',
        answer:
          'Yes. Automated workflows can draft responses, tag enquiries, or route tickets while keeping final decisions with your team.',
      },
    ],
  },
  {
    slug: 'cybersecurity-solutions',
    title: 'Cybersecurity Solutions',
    shortTitle: 'Cybersecurity',
    icon: 'shield',
    summary:
      'Security-first engineering, vulnerability assessments, website hardening, and practical consulting to protect digital systems and customer data.',
    overview:
      'Security cannot be bolted onto software right before launch. We apply defensive engineering practices across websites, APIs, servers, and application workflows—identifying exposure early and implementing layered safeguards that fit your risk profile.',
    offerings: [
      'Website security',
      'Security assessments',
      'Vulnerability assessment',
      'Secure application development',
      'Security consulting',
      'Network security solutions',
    ],
    outcomes: [
      {
        label: 'Reduced attack surface',
        description: 'Hardened HTTP headers, rate limiting, input validation, and safe secret management.',
      },
      {
        label: 'Actionable remediation',
        description: 'Clear, prioritized findings explaining what was found, why it matters, and how to fix it.',
      },
      {
        label: 'Secure development lifecycle',
        description: 'Dependency checks, access control reviews, and authentication best practices baked into builds.',
      },
    ],
    technologies: ['OWASP Standards', 'TLS / HTTPS', 'Helmet & CSP', 'OAuth / JWT', 'RBAC', 'Linux Hardening'],
    idealFor: [
      'Businesses preparing public web apps or customer portals for launch',
      'Teams seeking practical security reviews of existing websites',
      'Organizations establishing safer API and credential practices',
    ],
    faq: [
      {
        question: 'What does a vulnerability assessment cover?',
        answer:
          'Depending on agreed scope, we inspect authentication flows, authorization rules, form handling, exposed headers, configuration gaps, and known dependency risks.',
      },
      {
        question: 'Do you support remediation after identifying issues?',
        answer:
          'Yes. Every review can be paired with guided remediation or direct implementation fixes verified through follow-up testing.',
      },
    ],
  },
  {
    slug: 'ecommerce-solutions',
    title: 'E-commerce Solutions',
    shortTitle: 'E-commerce',
    icon: 'shopping-bag',
    summary:
      'Conversion-focused online stores, catalog and order management, payment gateway integration, and streamlined WhatsApp ordering systems.',
    overview:
      'Modern commerce demands clarity from product discovery through checkout and fulfillment. We craft responsive online shopping platforms with clean inventory controls, reliable payment integrations, and mobile-first ordering experiences.',
    offerings: [
      'Online shopping platforms',
      'Product management',
      'Order management',
      'Payment gateway integration',
      'WhatsApp ordering systems',
    ],
    outcomes: [
      {
        label: 'Streamlined checkout',
        description: 'Fast, low-friction mobile carts and clear order confirmation flows.',
      },
      {
        label: 'Centralized catalog operations',
        description: 'Straightforward SKU, pricing, stock status, and fulfillment management.',
      },
      {
        label: 'Flexible sales channels',
        description: 'Support direct online payment gateways alongside assisted WhatsApp ordering.',
      },
    ],
    technologies: ['React', 'Next.js', 'Node.js', 'Stripe / Razorpay', 'PostgreSQL', 'WhatsApp API'],
    idealFor: [
      'Retail brands launching direct-to-consumer storefronts',
      'Local and regional businesses adopting WhatsApp-assisted ordering',
      'Wholesalers needing structured B2B catalogs and order tracking',
    ],
    faq: [
      {
        question: 'Which payment gateways can you integrate?',
        answer:
          'We integrate standard regional and international payment gateways suited to your country and merchant account setup, using secure server-side verification.',
      },
      {
        question: 'Can customers place orders via WhatsApp?',
        answer:
          'Yes. We build clean cart-to-WhatsApp ordering flows that format selected items, quantities, and customer details into a ready-to-send message.',
      },
    ],
  },
  {
    slug: 'ui-ux-creative-design',
    title: 'UI/UX and Creative Design',
    shortTitle: 'UI/UX Design',
    icon: 'pen-tool',
    summary:
      'Thoughtful website UI/UX, application interface design, brand systems, logo work, and cohesive digital product experiences.',
    overview:
      'Strong design removes confusion before a single line of production code is written. We turn complex requirements into clean visual hierarchies, intuitive user flows, scalable component systems, and consistent brand expressions.',
    offerings: [
      'Website UI/UX',
      'Application interface design',
      'Branding',
      'Logo design',
      'Digital experiences',
    ],
    outcomes: [
      {
        label: 'Clear user journeys',
        description: 'Wireframes and interactive flows focused on reducing friction and guiding key actions.',
      },
      {
        label: 'Reusable design systems',
        description: 'Cohesive color, typography, spacing, and component tokens ready for engineering handoff.',
      },
      {
        label: 'Accessible contrast & hierarchy',
        description: 'Legible type scales, clear focus indicators, and balanced light/dark visual restraint.',
      },
    ],
    technologies: ['Figma', 'Design Tokens', 'Component Systems', 'Prototyping', 'WCAG Accessibility'],
    idealFor: [
      'New ventures shaping a cohesive visual identity from scratch',
      'SaaS products simplifying complex dashboards and onboarding',
      'Companies redesigning legacy interfaces for modern usability',
    ],
    faq: [
      {
        question: 'Do you design and develop together?',
        answer:
          'Yes. Having design and engineering under one roof ensures spacing, typography, states, and responsive behavior translate accurately into production code.',
      },
      {
        question: 'Can we start with a UI/UX prototype first?',
        answer:
          'Yes. Many engagements begin with structured wireframes and clickable prototypes to validate workflows prior to full development.',
      },
    ],
  },
  {
    slug: 'cloud-it-solutions',
    title: 'Cloud & IT Solutions',
    shortTitle: 'Cloud & IT',
    icon: 'cloud',
    summary:
      'Cloud deployment, server configuration, database management, API development, technical maintenance, and ongoing infrastructure support.',
    overview:
      'Reliable software depends on well-configured infrastructure behind the scenes. We help teams deploy applications safely, configure servers and databases, establish backups and monitoring, and maintain systems smoothly after launch.',
    offerings: [
      'Cloud deployment',
      'Server configuration',
      'Database solutions',
      'API development',
      'Technical maintenance',
      'Infrastructure support',
    ],
    outcomes: [
      {
        label: 'Repeatable deployments',
        description: 'Environment separation, automated builds, and HTTPS-ready production setups.',
      },
      {
        label: 'Data reliability',
        description: 'Structured database provisioning, indexing awareness, and backup routines.',
      },
      {
        label: 'Ongoing stability',
        description: 'Dependency updates, error tracking, and responsive technical maintenance agreements.',
      },
    ],
    technologies: ['Linux', 'Docker', 'Vercel / Netlify', 'PostgreSQL', 'Supabase', 'Nginx / TLS'],
    idealFor: [
      'Teams moving web apps or internal software into production',
      'Businesses consolidating servers, domains, and database hosting',
      'Organizations wanting dependable ongoing technical upkeep',
    ],
    faq: [
      {
        question: 'Which hosting platforms do you work with?',
        answer:
          'We select practical hosting aligned with your workload and budget—from modern edge hosts like Vercel and Netlify to managed cloud servers and PostgreSQL platforms.',
      },
      {
        question: 'Do you provide maintenance after launch?',
        answer:
          'Yes. Agreed support retainers cover updates, monitoring checks, bug fixes, minor enhancements, and security patching.',
      },
    ],
  },
];

export const getServiceBySlug = (list: ServiceItem[], slug?: string) =>
  list.find((item) => item.slug === slug);

