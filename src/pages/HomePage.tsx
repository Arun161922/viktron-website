import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, Layers, Lock, MessageSquare, Rocket, ShieldCheck, Sparkles, TrendingUp } from 'lucide-react';
import { HeroDashboard } from '../components/HeroDashboard';
import { HeroHeadline, type HeadlineSegment } from '../components/HeroHeadline';
import { NumberTicker } from '../components/ui/number-ticker';
import { Reveal } from '../components/Reveal';
import { ServiceIcon } from '../components/ServiceIcon';
import { ProjectMockup } from '../components/ProjectMockup';
import { ConversionBand } from '../components/ConversionBand';
import { Marquee } from '../components/ui/marquee';
import { AnimatedSpan, Terminal, TypingAnimation } from '../components/ui/terminal';
import { BentoCard, BentoGrid } from '../components/ui/bento-grid';
import { EcosystemBeamDiagram } from '../components/EcosystemBeamDiagram';
import { ServiceVisual, serviceVisualTone } from '../components/ServiceVisual';
import { ProjectStats } from '../components/ProjectStats';
import { Lightfall } from '../components/ui/lightfall';
import { GlareHover } from '../components/ui/glare-hover';
import { useIntroDone } from '../lib/intro';
import { useSiteData } from '../context/SiteDataContext';
import { industriesData } from '../data/industries';
import { developmentProcess } from '../data/process';
import { projectCategories } from '../data/portfolio';
import { usePageMeta } from '../lib/seo';
import { cn } from '../lib/utils';
import type { ProjectCategory, ServiceIconKey } from '../types/site';

const valuePillars = [
  {
    icon: Sparkles,
    title: 'Innovation',
    description:
      'Modern frameworks, intelligent automation, and forward-looking engineering choices tailored to real business needs.',
  },
  {
    icon: ShieldCheck,
    title: 'Reliability',
    description:
      'Structured delivery, clean maintainable codebases, and disciplined testing so your systems keep working smoothly.',
  },
  {
    icon: Lock,
    title: 'Security',
    description:
      'Security-first habits integrated into validation, access control, headers, and infrastructure from day one.',
  },
  {
    icon: TrendingUp,
    title: 'Scalable Solutions',
    description:
      'Modular architectures ready to grow smoothly alongside new users, products, locations, and integrations.',
  },
];

const whyChooseItems = [
  'Customized Solutions',
  'Modern Technologies',
  'Security-Focused Development',
  'Scalable Architecture',
  'Transparent Communication',
  'Client-Focused Approach',
  'Ongoing Technical Support',
];

const techRowA = [
  'React',
  'TypeScript',
  'Next.js',
  'Node.js',
  'Express.js',
  'PostgreSQL',
  'Tailwind CSS',
  'REST APIs',
];

const techRowB = [
  'React Native',
  'Flutter',
  'Supabase',
  'WhatsApp Business API',
  'OWASP Standards',
  'Docker',
  'Figma',
  'TLS / HTTPS',
];

const bentoLayoutBySlug: Record<string, { span: string; tone?: 'light' | 'dark' }> = {
  'website-development': { span: 'lg:col-span-2', tone: 'light' },
  'cybersecurity-solutions': { span: 'lg:col-span-1', tone: 'dark' },
  'mobile-application-development': { span: 'lg:col-span-1', tone: 'light' },
  'software-development': { span: 'lg:col-span-2', tone: 'dark' },
  'ai-automation-solutions': { span: 'lg:col-span-2', tone: 'light' },
  'ui-ux-creative-design': { span: 'lg:col-span-1', tone: 'light' },
  'ecommerce-solutions': { span: 'lg:col-span-1', tone: 'light' },
  'cloud-it-solutions': { span: 'lg:col-span-2', tone: 'dark' },
};

const bentoOrder = [
  'website-development',
  'cybersecurity-solutions',
  'mobile-application-development',
  'software-development',
  'ai-automation-solutions',
  'ui-ux-creative-design',
  'ecommerce-solutions',
  'cloud-it-solutions',
];

// "Engineering *digital* / *solutions for tomorrow.*" (italic lime accent, then an italic line)
const HERO_HEADLINE: HeadlineSegment[][] = [
  [{ text: 'Engineering ' }, { text: 'digital', className: 'accent-italic pr-[0.04em]' }],
  [{ text: 'solutions for tomorrow.' }],
];
const SERVICES_FALL_COLORS = ['#C6F432', '#FFFFFF', '#E1FA8E'];

function makeServiceIcon(iconKey: ServiceIconKey) {
  return function IconAdapter({ className, strokeWidth }: { className?: string; strokeWidth?: number }) {
    return <ServiceIcon name={iconKey} className={className} strokeWidth={strokeWidth} />;
  };
}

function HeroStat({
  value,
  label,
  align = 'left',
}: {
  value: number;
  label: string;
  align?: 'left' | 'right' | 'center';
}) {
  return (
    // dt first for valid <dl> semantics; flex-col-reverse shows the number on top
    <div
      className={cn(
        'flex flex-col-reverse justify-end gap-2',
        align === 'right' && 'items-end text-right',
        align === 'center' && 'items-center text-center',
      )}
    >
      <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-white/45">{label}</dt>
      <dd className="font-display text-[38px] font-semibold leading-none tracking-[-0.03em] text-white">
        <NumberTicker value={value} />
      </dd>
    </div>
  );
}

export function HomePage() {
  const { services, projects } = useSiteData();
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [activeIndustryId, setActiveIndustryId] = useState(industriesData[0].id);
  // On first visit the branded intro covers the hero, so start typing once it lifts.
  const introDone = useIntroDone();

  // Live portfolio figures (never hard-coded) shown beside the headline
  const heroStats = useMemo(
    () => [
      { value: projects.length, label: 'Projects showcased' },
      { value: new Set(projects.map((p) => p.category)).size, label: 'Solution categories' },
      { value: new Set(projects.map((p) => p.industry)).size, label: 'Industries represented' },
      { value: new Set(projects.flatMap((p) => p.technologies)).size, label: 'Technologies applied' },
    ],
    [projects],
  );

  usePageMeta({
    title: 'VIKTRON Technology & Solutions | Engineering Digital Solutions',
    description:
      'VIKTRON Technology & Solutions helps businesses transform ideas into powerful digital experiences through custom software development, intelligent automation, cybersecurity, and scalable web solutions.',
    path: '/',
  });

  const filteredProjects =
    selectedCategory === 'All'
      ? projects.slice(0, 6)
      : projects.filter((p) => p.category === selectedCategory);

  const activeIndustry =
    industriesData.find((item) => item.id === activeIndustryId) ?? industriesData[0];

  return (
    <>
      {/* 1. HERO SECTION: centred headline, side stats, dashboard cards (page-wide light rays rise behind) */}
      <section className="relative overflow-hidden pt-32 pb-16 text-white sm:pt-36 lg:pt-40 lg:pb-20">
        <div className="container-viktron relative z-10">
          <div className="grid grid-cols-1 items-start lg:grid-cols-[140px_minmax(0,1fr)_140px] lg:gap-6 xl:grid-cols-[170px_minmax(0,1fr)_170px]">
            <dl className="hidden flex-col gap-12 pt-[72px] lg:flex">
              {heroStats.slice(0, 2).map((stat) => (
                <HeroStat key={stat.label} {...stat} />
              ))}
            </dl>

            <div>
              <HeroHeadline
                lines={HERO_HEADLINE}
                start={introDone}
                className="text-[34px] leading-[1.1] text-white sm:text-[48px] md:text-[56px] lg:text-[50px] xl:text-[60px]"
              />

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="mx-auto mt-6 max-w-[540px] text-center text-[15.5px] leading-[1.65] text-white/70 sm:text-[17px]">
                  Websites, custom software, AI automation and security,
                  engineered as one reliable system for your business.
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <GlareHover className="rounded-full" opacity={0.45}>
                    <Link
                      to="/contact?intent=quote"
                      className="inline-flex items-center rounded-full bg-[#C6F432] px-5 py-2.5 text-[14px] font-semibold text-[#0B0B0C] shadow-[0_0_30px_rgba(198,244,50,0.25)] transition-colors duration-200 hover:bg-white"
                    >
                      Let&apos;s Build Your Solution
                    </Link>
                  </GlareHover>
                  <Link
                    to="/services"
                    className="inline-flex items-center rounded-full border border-white/20 bg-white/[0.04] px-5 py-2.5 text-[14px] font-semibold text-white/90 backdrop-blur-sm transition-colors duration-200 hover:border-white/40 hover:text-white"
                  >
                    Explore Our Services
                  </Link>
                </div>
              </motion.div>

              {/* Stats move under the buttons on smaller screens */}
              <dl className="mx-auto mt-12 grid max-w-md grid-cols-2 gap-x-8 gap-y-8 text-center lg:hidden">
                {heroStats.map((stat) => (
                  <HeroStat key={stat.label} {...stat} align="center" />
                ))}
              </dl>
            </div>

            <dl className="hidden flex-col items-end gap-12 pt-[72px] lg:flex">
              {heroStats.slice(2).map((stat) => (
                <HeroStat key={stat.label} {...stat} align="right" />
              ))}
            </dl>
          </div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <HeroDashboard className="mt-16 sm:mt-20" />
          </motion.div>
        </div>
      </section>

      {/* 2. TRUST / VALUE BAND */}
      <section className="border-b border-white/10 py-20 lg:py-24">
        <div className="container-viktron">
          <Reveal>
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <h2 className="font-display text-[28px] font-bold leading-[1.15] text-white sm:text-[36px]">
                  Technology That Moves Your Business Forward
                </h2>
              </div>
              <p className="max-w-md text-[15.5px] leading-relaxed text-white/60">
                Built for startups, small and medium businesses, and growing enterprises
                seeking dependable digital execution without unnecessary complexity.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {valuePillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 0.06}>
                <div className="border-t-2 border-white/25 pt-6">
                  <pillar.icon className="h-5 w-5 text-[#C6F432]" strokeWidth={1.8} />
                  <h3 className="mt-4 font-display text-[19px] font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.65] text-white/60">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 2B. TECHNOLOGIES & STANDARDS MARQUEE */}
      <section
        aria-label="Core technologies and engineering standards"
        className="border-b border-white/10 py-10"
      >
        <div className="container-viktron mb-5 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] font-semibold text-white">
            Technologies &amp; Engineering Standards
          </p>
          <p className="text-[12.5px] text-white/50">
            Hover or focus to pause
          </p>
        </div>
        <div className="relative mx-auto max-w-[1440px] overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0B0B0C] to-transparent sm:w-28"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0B0B0C] to-transparent sm:w-28"
          />
          <Marquee pauseOnHover className="[--duration:34s] [--gap:0.75rem]">
            {techRowA.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/4 px-4 py-2 text-[13.5px] font-medium text-white/85 transition-colors hover:border-[#C6F432]/45 hover:text-[#C6F432]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#C6F432]" aria-hidden="true" />
                {item}
              </span>
            ))}
          </Marquee>
          <Marquee reverse pauseOnHover className="mt-1 [--duration:38s] [--gap:0.75rem]">
            {techRowB.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#151517] px-4 py-2 text-[13.5px] font-medium text-white/70 transition-colors hover:border-[#C6F432]/45 hover:text-white"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#C6F432]" aria-hidden="true" />
                {item}
              </span>
            ))}
          </Marquee>
        </div>
      </section>

      {/* 3. CORE SERVICES */}
      <section className="relative overflow-hidden bg-white/[0.018] py-22 lg:py-28">
        {/* Falling light behind the service listing (React Bits Lightfall) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-80">
          <Lightfall
            colors={SERVICES_FALL_COLORS}
            backgroundColor="#C6F432"
            speed={0.3}
            streakCount={3}
            streakWidth={0.8}
            twinkle={0.3}
            backgroundGlow={0.12}
            headGlow={0.6}
            bloom={0.35}
            fade={0.35}
            mouseInteraction
            holdToWarp
            intro
          />
        </div>
        <div className="container-viktron relative z-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <h2 className="font-display text-[30px] font-bold leading-[1.14] text-white sm:text-[40px]">
                  Comprehensive Technology Services
                </h2>
                <p className="mt-4 text-[16px] leading-relaxed text-white/60">
                  From corporate websites and custom business software to AI automation
                  and security hardening—engineered as cohesive systems.
                </p>
              </div>
              <Link
                to="/services"
                className="inline-flex shrink-0 items-center gap-1.5 text-[14.5px] font-semibold text-white hover:text-[#C6F432]"
              >
                Explore all services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <BentoGrid className="mt-14">
            {[...services]
              .sort((a, b) => {
                const ia = bentoOrder.indexOf(a.slug);
                const ib = bentoOrder.indexOf(b.slug);
                return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
              })
              .map((service) => {
                const layout = bentoLayoutBySlug[service.slug] ?? {
                  span: 'lg:col-span-1',
                  tone: 'light' as const,
                };
                return (
                  <BentoCard
                    key={service.slug}
                    name={service.title}
                    description={service.summary}
                    href={`/services/${service.slug}`}
                    cta="Learn More"
                    Icon={makeServiceIcon(service.icon)}
                    tone={layout.tone}
                    className={layout.span}
                    background={
                      <ServiceVisual
                        slug={service.slug}
                        tone={layout.tone ?? serviceVisualTone[service.slug]}
                      />
                    }
                  />
                );
              })}
          </BentoGrid>
        </div>
      </section>

      {/* 3B. CONNECTED ECOSYSTEM (AnimatedBeam) */}
      <section className="relative overflow-hidden py-20 lg:py-26 text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-arch-grid-dark opacity-50" />
        <div className="container-viktron relative z-10">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-display text-[28px] font-bold leading-[1.15] text-white sm:text-[38px]">
                Connected Systems, Not Isolated Tools.
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-white/74">
                Websites, mobile apps, WhatsApp workflows, AI automation, security
                controls, and cloud databases engineered to operate as one cohesive
                architecture.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="mt-12">
            <EcosystemBeamDiagram />
          </Reveal>
        </div>
      </section>

      {/* 4. WHY CHOOSE VIKTRON */}
      <section className="border-t border-white/10 py-22 lg:py-28">
        <div className="container-viktron grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <h2 className="font-display text-[30px] font-bold leading-[1.12] text-white sm:text-[42px]">
              Your Vision. Our Technology. Shared Success.
            </h2>
            <p className="mt-5 max-w-xl text-[16px] leading-[1.7] text-white/60">
              We approach every project as an engineering partner—aligning technical
              decisions with practical business priorities, clear communication, and
              long-term maintainability rather than quick shortcuts.
            </p>

            <ul className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {whyChooseItems.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-[15px] font-medium text-white/85"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[5px] bg-[#C6F432]/12 text-[#C6F432]">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[14.5px] font-semibold text-[#0B0B0C] transition-colors hover:bg-[#C6F432]"
              >
                About Our Approach
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 space-y-5">
            <Terminal title="viktron-release-check — illustrative">
              <TypingAnimation className="text-[#C6F432]" duration={36}>
                $ viktron verify --scope=production
              </TypingAnimation>
              <AnimatedSpan className="text-white/80">
                <span>
                  <span className="text-[#C6F432]">✔</span> Architecture &amp; modular API boundaries reviewed
                </span>
              </AnimatedSpan>
              <AnimatedSpan className="text-white/80">
                <span>
                  <span className="text-[#C6F432]">✔</span> Input validation, sanitization &amp; rate limits active
                </span>
              </AnimatedSpan>
              <AnimatedSpan className="text-white/80">
                <span>
                  <span className="text-[#C6F432]">✔</span> Security headers (CSP, referrer, nosniff) verified
                </span>
              </AnimatedSpan>
              <AnimatedSpan className="text-white/80">
                <span>
                  <span className="text-[#C6F432]">✔</span> Responsive &amp; reduced-motion checks completed
                </span>
              </AnimatedSpan>
              <AnimatedSpan className="text-white/80">
                <span>
                  <span className="text-[#C6F432]">✔</span> SEO metadata, sitemap &amp; structured data ready
                </span>
              </AnimatedSpan>
              <TypingAnimation className="pt-1 text-[#C6F432]" duration={28}>
                Ready for deployment and agreed ongoing support.
              </TypingAnimation>
            </Terminal>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div className="rounded-[8px] border border-white/10 bg-white/4 p-4">
                <div className="flex items-center gap-2.5">
                  <Layers className="h-4 w-4 text-[#C6F432]" />
                  <h3 className="font-display text-[15px] font-semibold text-white">
                    Modular Architecture
                  </h3>
                </div>
                <p className="mt-1.5 text-[13px] leading-relaxed text-white/60">
                  Clean separation between UI, API, and database keeps updates predictable.
                </p>
              </div>
              <div className="rounded-[8px] border border-white/10 bg-white/4 p-4">
                <div className="flex items-center gap-2.5">
                  <MessageSquare className="h-4 w-4 text-[#C6F432]" />
                  <h3 className="font-display text-[15px] font-semibold text-white">
                    Direct Communication
                  </h3>
                </div>
                <p className="mt-1.5 text-[13px] leading-relaxed text-white/60">
                  Clear milestones, honest trade-offs, and practical status updates.
                </p>
              </div>
              <div className="rounded-[8px] border border-white/10 bg-white/4 p-4">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-[#C6F432]" />
                  <h3 className="font-display text-[15px] font-semibold text-white">
                    Security Baseline
                  </h3>
                </div>
                <p className="mt-1.5 text-[13px] leading-relaxed text-white/60">
                  Safe secret handling, validation, and hardened defaults from day one.
                </p>
              </div>
              <div className="rounded-[8px] border border-white/10 bg-[#0B0B0C] p-4 text-white">
                <div className="flex items-center gap-2.5">
                  <Rocket className="h-4 w-4 text-[#C6F432]" />
                  <h3 className="font-display text-[15px] font-semibold text-white">
                    Launch &amp; Ongoing Care
                  </h3>
                </div>
                <p className="mt-1.5 text-[13px] leading-relaxed text-white/72">
                  Smooth handover, documentation, and agreed post-launch maintenance.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. SIX-STEP DEVELOPMENT PROCESS */}
      <section className="relative overflow-hidden py-22 lg:py-28 text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-arch-grid-dark opacity-60" />
        <div className="container-viktron relative z-10">
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="font-display text-[30px] font-bold leading-[1.14] text-white sm:text-[40px]">
                Our Six-Step Development Process
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-white/72">
                A structured delivery sequence that reduces surprises and turns business
                goals into dependable production software.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {developmentProcess.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.05}>
                <div className="relative h-full rounded-[10px] border border-white/10 bg-white/5 p-6 transition-colors duration-200 hover:border-[#C6F432]/45">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-[26px] font-bold text-[#C6F432]">
                      {step.number}
                    </span>
                    <span className="h-[1px] flex-1 mx-4 bg-[#C6F432]/20" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-[20px] font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.65] text-white/74">
                    {step.description}
                  </p>
                  <p className="mt-5 border-t border-white/10 pt-3.5 text-[12.5px] font-medium text-[#C6F432]">
                    {step.deliverable}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PORTFOLIO / DEMO PROJECTS */}
      <section className="bg-white/[0.018] py-22 lg:py-28">
        <div className="container-viktron">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <h2 className="font-display text-[30px] font-bold leading-[1.14] text-white sm:text-[40px]">
                  Selected Concept Builds &amp; Reference Work
                </h2>
                <p className="mt-4 text-[15.5px] leading-relaxed text-white/60">
                  The entries below are clearly identified concept demo architectures
                  illustrating our engineering capabilities across core domains. Replace
                  them anytime through the centralized data file or admin portal.
                </p>
              </div>
              <div className="flex shrink-0 flex-col items-start gap-6 lg:items-end">
                <ProjectStats tone="light" stats={['projects', 'categories']} />
                <Link
                  to="/portfolio"
                  className="inline-flex shrink-0 items-center gap-1.5 text-[14.5px] font-semibold text-white hover:text-[#C6F432]"
                >
                  View full portfolio
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Filter pills */}
          <div className="mt-9 flex flex-wrap gap-2">
            {projectCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-[6px] px-4 py-2 text-[13.5px] font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-white text-[#0B0B0C]'
                      : 'border border-white/10 bg-[#151517] text-white/60 hover:border-[#C6F432] hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-[10px] border border-white/10 bg-[#151517] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C6F432]/45 hover:shadow-[0_14px_34px_rgba(0,0,0,0.32)]"
              >
                <ProjectMockup variant={project.visualVariant} title={project.title} />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] font-medium">
                    <span className="text-[#C6F432]">{project.category}</span>
                    <span className="text-white/50">
                      {project.isDemo ? 'Concept Demo · ' : ''}
                      {project.industry}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-[19px] font-semibold leading-snug text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.65] text-white/60">
                    {project.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-white/4 px-2 py-1 text-[11.5px] font-medium text-white/70"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto pt-6">
                    <Link
                      to={`/portfolio?project=${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-white group-hover:text-[#C6F432]"
                    >
                      View Project
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. INDUSTRIES WE SERVE (Interactive Sector View) */}
      <section className="border-t border-white/10 py-22 lg:py-28">
        <div className="container-viktron">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <h2 className="font-display text-[30px] font-bold leading-[1.14] text-white sm:text-[40px]">
                  Industries We Serve
                </h2>
                <p className="mt-4 text-[16px] leading-relaxed text-white/60">
                  Practical software and automation aligned with the real operational
                  demands of diverse sectors.
                </p>
              </div>
              <Link
                to="/industries"
                className="inline-flex shrink-0 items-center gap-1.5 text-[14.5px] font-semibold text-white hover:text-[#C6F432]"
              >
                Explore all industries
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:col-span-5 lg:grid-cols-1 lg:gap-1.5">
              {industriesData.map((ind) => {
                const active = ind.id === activeIndustry.id;
                return (
                  <button
                    key={ind.id}
                    type="button"
                    onClick={() => setActiveIndustryId(ind.id)}
                    className={`flex items-center justify-between rounded-[6px] px-4 py-3 text-left text-[14.5px] font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-white text-[#0B0B0C]'
                        : 'bg-white/4 text-white/85 hover:bg-white/7'
                    }`}
                  >
                    <span>{ind.name}</span>
                    <ArrowRight
                      className={`hidden h-4 w-4 lg:block ${
                        active ? 'text-[#C6F432]' : 'text-white/25'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <div className="flex h-full flex-col justify-between rounded-[12px] border border-white/10 bg-white/4 p-7 sm:p-9">
                <div>
                  <p className="text-[13px] font-semibold text-[#C6F432]">
                    {activeIndustry.name}
                  </p>
                  <h3 className="mt-2 font-display text-[24px] font-bold leading-snug text-white sm:text-[28px]">
                    {activeIndustry.headline}
                  </h3>
                  <p className="mt-4 text-[15.5px] leading-[1.7] text-white/60">
                    {activeIndustry.description}
                  </p>

                  <div className="mt-7 grid grid-cols-1 gap-6 border-t border-white/10 pt-6 sm:grid-cols-2">
                    <div>
                      <h4 className="text-[13px] font-semibold text-white">
                        Common Operational Challenges
                      </h4>
                      <ul className="mt-3 space-y-2 text-[14px] text-white/60">
                        {activeIndustry.challenges.map((c) => (
                          <li key={c} className="flex items-start gap-2">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2A2A2E]" />
                            {c}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-[13px] font-semibold text-white">
                        How Technology Helps
                      </h4>
                      <ul className="mt-3 space-y-2 text-[14px] text-white/85">
                        {activeIndustry.solutions.map((s) => (
                          <li key={s} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C6F432]" />
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    to={`/contact?service=${encodeURIComponent(
                      services.find((s) => s.slug === activeIndustry.relevantServices[0])?.shortTitle ?? 'Other',
                    )}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#C6F432] px-5 py-2.5 text-[14px] font-semibold text-[#0B0B0C] transition-colors hover:bg-white"
                  >
                    Discuss a {activeIndustry.name} Solution
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CAREERS INVITE STRIP */}
      <section className="border-t border-white/10 bg-white/[0.018] py-16">
        <div className="container-viktron flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-[22px] font-bold text-white sm:text-[26px]">
              Interested in building with us?
            </h2>
            <p className="mt-2 max-w-xl text-[15px] text-white/60">
              We value thoughtful engineers, interface designers, and problem-solvers who
              care about quality, security, and craft.
            </p>
          </div>
          <Link
            to="/careers"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-white hover:text-[#0B0B0C]"
          >
            Explore Careers
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* 9. FINAL CONVERSION BAND */}
      <ConversionBand />
    </>
  );
}

