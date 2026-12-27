import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { ServiceIcon } from '../components/ServiceIcon';
import { Reveal } from '../components/Reveal';
import { ConversionBand } from '../components/ConversionBand';
import { ServiceVisual } from '../components/ServiceVisual';
import { AvatarCircles } from '../components/ui/avatar-circles';
import { Lens } from '../components/ui/lens';
import { Lightfall } from '../components/ui/lightfall';
import { useSiteData } from '../context/SiteDataContext';
import { usePageMeta } from '../lib/seo';

export function ServicesPage() {
  const { services } = useSiteData();

  usePageMeta({
    title: 'Our Services',
    description:
      'Explore VIKTRON Technology & Solutions services: website development, custom software, mobile apps, AI automation, cybersecurity, e-commerce, UI/UX design, and cloud IT solutions.',
    path: '/services',
  });

  return (
    <>
      <PageHero
        title="Digital Engineering Built Around Your Goals."
        description="Eight focused practices spanning software, web, mobile, AI automation, cybersecurity, e-commerce, design, and cloud infrastructure—delivered with security and scalability as baselines."
        kicker="Our Services"
        background={
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-90">
            <Lightfall
              colors={['#C6F432', '#FFFFFF', '#E1FA8E']}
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
        }
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-4">
          <AvatarCircles
            tone="dark"
            avatarUrls={services.map((service) => ({
              label: service.shortTitle,
              icon: <ServiceIcon name={service.icon} className="h-[18px] w-[18px]" />,
              href: `#${service.slug}`,
            }))}
          />
          <p className="text-[13.5px] text-white/65">Jump straight to a practice</p>
        </div>
      </PageHero>

      <section className="bg-white/[0.018] py-20 lg:py-26">
        <div className="container-viktron space-y-6">
          {services.map((service, idx) => (
            <Reveal key={service.slug} delay={Math.min(idx * 0.04, 0.2)}>
              <article
                id={service.slug}
                className="group scroll-mt-28 rounded-[10px] border border-white/10 bg-[#151517] p-7 transition-colors duration-200 hover:border-[#C6F432]/45 sm:p-9">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-5">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] bg-[#0B0B0C] text-[#C6F432]">
                      <ServiceIcon name={service.icon} className="h-5 w-5" />
                    </span>
                    <h2 className="mt-5 font-display text-[24px] font-bold text-white sm:text-[26px]">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-[15px] leading-[1.68] text-white/60">
                      {service.summary}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <Link
                        to={`/services/${service.slug}`}
                        className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[14px] font-semibold text-[#0B0B0C] transition-colors hover:bg-[#C6F432]"
                      >
                        Learn More
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <Link
                        to={`/contact?service=${encodeURIComponent(service.shortTitle)}`}
                        className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2.5 text-[14px] font-medium text-white/85 transition-colors hover:border-[#C6F432] hover:text-[#C6F432]"
                      >
                        Request Quote
                      </Link>
                    </div>

                    {/* Decorative interface preview with a hover magnifier */}
                    <div aria-hidden="true" className="mt-7">
                      <p className="mb-2 flex items-center justify-between text-[11.5px] font-medium text-white/50">
                        <span>Interface preview</span>
                        <span className="hidden [@media(hover:hover)]:inline">Hover to zoom</span>
                      </p>
                      <Lens
                        zoomFactor={1.6}
                        lensSize={150}
                        focusable={false}
                        className="rounded-[8px] border border-white/10"
                      >
                        {/* Opaque panel: the magnified copy must fully cover the original */}
                        <div className="relative h-48 w-full bg-[#0F0F11] bg-arch-grid-dark">
                          <ServiceVisual slug={service.slug} placement="center" />
                        </div>
                      </Lens>
                    </div>
                  </div>

                  <div className="lg:col-span-7 lg:border-l lg:border-white/10 lg:pl-8">
                    <h3 className="text-[13px] font-semibold text-white/50">
                      Key Capabilities
                    </h3>
                    <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {service.offerings.map((offering) => (
                        <li
                          key={offering}
                          className="flex items-start gap-2.5 text-[14.5px] font-medium text-white/85"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C6F432]" />
                          {offering}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/10 pt-5">
                      {service.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-white/4 px-2.5 py-1 text-[12px] font-medium text-white/70"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <ConversionBand
        title="Not Sure Which Service Fits Best?"
        description="Describe the outcome you want to achieve and we will recommend a clear, practical technical approach."
      />
    </>
  );
}

