import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Cpu, PenTool, ShieldCheck } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { WordRotate } from '../components/ui/word-rotate';
import { Reveal } from '../components/Reveal';
import { companyImages } from '../data/media';
import { ThemedImage } from '../components/ThemedImage';
import { useSiteData } from '../context/SiteDataContext';
import { usePageMeta } from '../lib/seo';

const disciplines = [
  {
    icon: Code2,
    title: 'Full-Stack Engineering',
    description:
      'React, TypeScript, Node.js, relational databases, and API architecture built for clarity and maintainability.',
  },
  {
    icon: PenTool,
    title: 'UI/UX & Product Design',
    description:
      'Clean visual hierarchy, responsive design systems, accessible interfaces, and thoughtful interaction polish.',
  },
  {
    icon: Cpu,
    title: 'AI & Workflow Automation',
    description:
      'Practical automation systems, API integrations, and responsible AI-assisted business tools.',
  },
  {
    icon: ShieldCheck,
    title: 'Cybersecurity & Cloud',
    description:
      'Secure coding practices, vulnerability reviews, hardened servers, and reliable deployment pipelines.',
  },
];

export function CareersPage() {
  const { company } = useSiteData();

  usePageMeta({
    title: 'Careers',
    description:
      'Explore working with VIKTRON Technology & Solutions. Connect with us if you are a developer, designer, automation builder, or security specialist.',
    path: '/careers',
  });

  return (
    <>
      <PageHero
        title={
          <>
            Build With a Team That Values{' '}
            <WordRotate className="accent-italic pr-[0.08em]" words={['Craft.', 'Security.', 'Clarity.']} />
          </>
        }
        description="We welcome conversations with thoughtful engineers, designers, and technologists interested in building reliable digital systems."
        kicker="Careers"
      />

      <section className="py-20 lg:py-26 border-b border-white/10">
        <div className="container-viktron">
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
              <div className="max-w-2xl">
                <h2 className="font-display text-[28px] font-bold text-white sm:text-[36px]">
                  Disciplines we collaborate with
                </h2>
                <p className="mt-4 text-[16px] leading-relaxed text-white/60">
                  Whether for full-time opportunities, project collaborations, or future
                  openings, we keep an active network across four core areas.
                </p>
              </div>
              <ThemedImage
                image={companyImages.careers}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="aspect-[16/10] rounded-[14px] border border-white/10"
              />
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {disciplines.map((role, idx) => (
              <Reveal key={role.title} delay={idx * 0.05}>
                <div className="h-full rounded-[10px] border border-white/10 bg-white/4 p-6">
                  <role.icon className="h-5 w-5 text-[#C6F432]" />
                  <h3 className="mt-4 font-display text-[18px] font-semibold text-white">
                    {role.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.65] text-white/60">
                    {role.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white/[0.018] py-20 lg:py-24">
        <div className="container-viktron">
          <div className="rounded-[12px] border border-white/10 bg-[#151517] p-8 sm:p-12">
            <div className="max-w-2xl">
              <h2 className="font-display text-[26px] font-bold text-white sm:text-[32px]">
                Send an open introduction
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.7] text-white/60">
                We do not list placeholder job openings. If you would like to share your
                portfolio, GitHub profile, or resume for upcoming engineering, design, or
                security roles, reach out directly with a brief note about what you build.
              </p>
              <div className="mt-8 flex flex-wrap gap-3.5">
                <a
                  href={`mailto:${company.contact.email}?subject=${encodeURIComponent('Career Introduction — VIKTRON')}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[14.5px] font-semibold text-[#0B0B0C] transition-colors hover:bg-[#C6F432]"
                >
                  Email Your Profile
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-[14.5px] font-semibold text-white/85 transition-colors hover:border-[#C6F432]"
                >
                  Contact Form
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

