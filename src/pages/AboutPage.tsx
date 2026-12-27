import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Compass,
  Eye,
  HeartHandshake,
  Lightbulb,
  RefreshCw,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { ConversionBand } from '../components/ConversionBand';
import { usePageMeta } from '../lib/seo';
import { teamMembers } from '../data/team';
import { companyImages } from '../data/media';
import { ThemedImage } from '../components/ThemedImage';

// three.js is heavy: load the hanging ID cards only when the About page needs them
const TeamLanyard = lazy(() => import('../components/TeamLanyard'));

const coreValues = [
  {
    icon: Lightbulb,
    title: 'Innovation',
    description:
      'We stay current with modern web, software, cloud, and AI practices—adopting technology that genuinely solves problems rather than chasing noise.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer Commitment',
    description:
      'Every project starts by listening carefully to operational goals, user needs, budget realities, and long-term ownership expectations.',
  },
  {
    icon: Eye,
    title: 'Transparency',
    description:
      'Clear project scopes, honest timelines, candid trade-offs, and straightforward communication from discovery through handover.',
  },
  {
    icon: ShieldCheck,
    title: 'Security First',
    description:
      'Input validation, safe authentication, least-privilege design, and secure deployment defaults are woven into every build.',
  },
  {
    icon: Check,
    title: 'Quality',
    description:
      'Clean typography, accessible interfaces, maintainable code, and thorough cross-device verification before launch.',
  },
  {
    icon: RefreshCw,
    title: 'Continuous Improvement',
    description:
      'Software evolves. We design modular foundations that remain straightforward to refine, optimize, and expand over time.',
  },
];

const philosophyStages = [
  {
    title: 'Clarity before code',
    description:
      'We map user journeys, data flows, and edge cases early so engineering time goes toward solving the right problem.',
  },
  {
    title: 'Architecture built to last',
    description:
      'Rather than brittle hacks, we prefer well-structured TypeScript systems, clean APIs, and documented relational schemas.',
  },
  {
    title: 'Security as a habit',
    description:
      'Validation, sanitization, rate limits, secure HTTP headers, and dependency hygiene are treated as core deliverables.',
  },
  {
    title: 'Measured handover & care',
    description:
      'Every engagement finishes with clean documentation, deployment readiness, and optional agreed ongoing maintenance.',
  },
];

export function AboutPage() {
  usePageMeta({
    title: 'About Us',
    description:
      'Learn about VIKTRON Technology & Solutions—our vision, mission, core values, and engineering philosophy for custom software, websites, automation, and security.',
    path: '/about',
  });

  return (
    <>
      <PageHero
        title="Technology With Purpose. Innovation Without Limits."
        description="VIKTRON Technology & Solutions helps businesses adopt modern technology through custom software, websites, intelligent automation, cybersecurity, and scalable digital solutions."
        kicker="About VIKTRON"
      />

      {/* Company Introduction */}
      <section className="py-20 lg:py-26 border-b border-white/10">
        <div className="container-viktron grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-5">
            <h2 className="font-display text-[28px] font-bold leading-[1.16] text-white sm:text-[36px]">
              Practical engineering for startups, growing businesses, and enterprises.
            </h2>
            <ThemedImage
              image={companyImages.about}
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="mt-9 aspect-[4/3] rounded-[14px] border border-white/10"
            />
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7 space-y-5 text-[16px] leading-[1.75] text-white/60">
            <p>
              Modern organizations depend on digital systems that are fast to use,
              straightforward to maintain, and secure by design. VIKTRON Technology &amp;
              Solutions exists to bridge business goals with reliable software
              engineering—turning complex requirements into clear, dependable digital
              products.
            </p>
            <p>
              Whether you need a flagship corporate website, custom internal software, a
              mobile application, practical AI workflow automation, an e-commerce
              platform, or focused security hardening, our work prioritizes substance,
              usability, and long-term adaptability.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-white/[0.018] py-20 lg:py-24">
        <div className="container-viktron grid grid-cols-1 gap-7 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-[10px] border border-white/10 bg-[#151517] p-8 sm:p-10">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] bg-[#0B0B0C] text-[#C6F432]">
                <Compass className="h-5 w-5" />
              </span>
              <h2 className="mt-6 font-display text-[26px] font-bold text-white">
                Our Vision
              </h2>
              <p className="mt-4 text-[16px] leading-[1.72] text-white/60">
                To be a trusted technology partner recognized for thoughtful engineering,
                dependable security standards, and digital solutions that empower
                organizations to operate smarter worldwide.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="h-full rounded-[10px] border border-white/10 bg-[#0B0B0C] p-8 sm:p-10 text-white">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] bg-[#C6F432]/20 text-[#C6F432]">
                <Target className="h-5 w-5" />
              </span>
              <h2 className="mt-6 font-display text-[26px] font-bold text-white">
                Our Mission
              </h2>
              <p className="mt-4 text-[16px] leading-[1.72] text-white/75">
                To design, build, secure, and support custom software, websites,
                automation systems, and cloud infrastructure with transparent
                communication and uncompromising attention to quality.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Leadership: founders and development head on hanging ID cards (React Bits Lanyard) */}
      <section
        aria-labelledby="leadership-heading"
        className="relative overflow-hidden border-t border-white/10 pt-20 pb-20 lg:pt-26 lg:pb-26"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[38%] h-[420px] w-[900px] max-w-full -translate-x-1/2 rounded-full bg-[#C6F432]/8 blur-[140px]"
        />
        <div className="container-viktron relative">
          <Reveal>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="mb-5 inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.16em] text-white/70">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#C6F432] shadow-[0_0_10px_rgba(198,244,50,0.8)]"
                  />
                  Leadership
                </p>
                <h2
                  id="leadership-heading"
                  className="font-display text-[32px] font-bold leading-[1.1] text-white sm:text-[44px]"
                >
                  The People Behind <span className="accent-italic pr-[0.06em]">VIKTRON.</span>
                </h2>
                <p className="mt-4 text-[16px] leading-[1.7] text-white/60">
                  Meet the founders and the head of development who shape how every
                  VIKTRON project is planned, built and supported.
                </p>
              </div>
              <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-white/45">
                Drag a card · click to flip
              </p>
            </div>
          </Reveal>

          <ul className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 border-t border-white/10 md:grid-cols-3">
            {teamMembers.map((member, idx) => (
              <li key={member.id} className="flex flex-col">
                <div aria-hidden="true" className="-mx-5 h-[440px] sm:mx-0 sm:h-[500px]">
                  <Suspense fallback={null}>
                    <TeamLanyard member={member} enterDelay={idx * 260} />
                  </Suspense>
                </div>
                <div className="mt-2 text-center">
                  <h3 className="font-display text-[22px] font-bold leading-tight tracking-[-0.02em] text-white">{member.name}</h3>
                  <p className="mt-1.5 font-mono text-[11.5px] uppercase tracking-[0.16em] text-[#C6F432]">
                    {member.role}
                  </p>
                  <p className="mx-auto mt-3 max-w-[300px] text-[14.5px] leading-[1.65] text-white/60">
                    {member.focus}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 lg:py-26 border-t border-white/10">
        <div className="container-viktron">
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="font-display text-[30px] font-bold leading-[1.15] text-white sm:text-[38px]">
                Core Values
              </h2>
              <p className="mt-3 text-[16px] leading-relaxed text-white/60">
                The six principles guiding how we plan, design, build, and support every
                engagement.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((value, idx) => (
              <Reveal key={value.title} delay={idx * 0.05}>
                <div className="border-t border-white/10 pt-6">
                  <value.icon className="h-5 w-5 text-[#C6F432]" strokeWidth={1.8} />
                  <h3 className="mt-4 font-display text-[20px] font-semibold text-white">
                    {value.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.68] text-white/60">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Development Philosophy (Storytelling timeline without fabricated historical dates) */}
      <section className="bg-white/[0.018] py-20 lg:py-26 border-t border-white/10">
        <div className="container-viktron grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 className="font-display text-[30px] font-bold leading-[1.15] text-white sm:text-[36px]">
              Our Development Philosophy
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.7] text-white/60">
              Great software feels effortless because the underlying engineering is
              disciplined. Rather than rushing straight into templates, we follow four
              enduring standards across every project.
            </p>
            <div className="mt-8">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-white hover:text-[#C6F432]"
              >
                Explore our services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="lg:col-span-7 space-y-5 border-l-2 border-[#C6F432]/30 pl-7">
            {philosophyStages.map((stage, idx) => (
              <Reveal key={stage.title} delay={idx * 0.06}>
                <div className="relative rounded-[8px] border border-white/10 bg-[#151517] p-6">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[35px] top-7 h-3 w-3 rounded-full border-2 border-[#C6F432] bg-[#151517]"
                  />
                  <h3 className="font-display text-[18px] font-semibold text-white">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.68] text-white/60">
                    {stage.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ConversionBand
        title="Partner With a Team Focused on Long-Term Quality."
        description="Tell us about your upcoming website, software platform, automation workflow, or security goal."
      />
    </>
  );
}

