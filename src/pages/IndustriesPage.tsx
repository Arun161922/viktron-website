import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { ConversionBand } from '../components/ConversionBand';
import { industriesData } from '../data/industries';
import { industryImages } from '../data/media';
import { ThemedImage } from '../components/ThemedImage';
import { useSiteData } from '../context/SiteDataContext';
import { usePageMeta } from '../lib/seo';

export function IndustriesPage() {
  const { services } = useSiteData();

  usePageMeta({
    title: 'Industries We Serve',
    description:
      'Discover how VIKTRON Technology & Solutions applies software development, web engineering, automation, and security across healthcare, education, retail, finance, manufacturing, logistics, startups, and professional services.',
    path: '/industries',
  });

  return (
    <>
      <PageHero
        title="Technology Tailored to Real Industry Workflows."
        description="Every sector carries distinct operational bottlenecks, privacy needs, and customer expectations. We design practical software systems aligned with how each industry works."
        kicker="Industries We Serve"
      />

      <section className="bg-white/[0.018] py-20 lg:py-26">
        <div className="container-viktron grid grid-cols-1 gap-7 md:grid-cols-2">
          {industriesData.map((industry, idx) => (
            <Reveal key={industry.id} delay={Math.min(idx * 0.04, 0.2)}>
              <article className="flex h-full flex-col justify-between overflow-hidden rounded-[10px] border border-white/10 bg-[#151517] p-7 sm:p-8">
                <div>
                  {industryImages[industry.id] && (
                    <ThemedImage
                      image={industryImages[industry.id]}
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="-mx-7 -mt-7 mb-7 aspect-[16/9] sm:-mx-8 sm:-mt-8 sm:mb-8"
                    />
                  )}
                  <h2 className="font-display text-[23px] font-bold text-white">
                    {industry.name}
                  </h2>
                  <p className="mt-2 text-[15px] font-medium text-[#C6F432]">
                    {industry.headline}
                  </p>
                  <p className="mt-4 text-[14.5px] leading-[1.7] text-white/60">
                    {industry.description}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-5 border-t border-white/10 pt-5 sm:grid-cols-2">
                    <div>
                      <h3 className="text-[12.5px] font-semibold text-white/50">
                        Key Challenges
                      </h3>
                      <ul className="mt-2.5 space-y-2 text-[13.5px] text-white/60">
                        {industry.challenges.map((c) => (
                          <li key={c} className="flex items-start gap-2">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2A2A2E]" />
                            {c}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-[12.5px] font-semibold text-white/50">
                        Applied Solutions
                      </h3>
                      <ul className="mt-2.5 space-y-2 text-[13.5px] text-white/85">
                        {industry.solutions.map((s) => (
                          <li key={s} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C6F432]" />
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {industry.relevantServices.map((slug) => {
                      const match = services.find((s) => s.slug === slug);
                      if (!match) return null;
                      return (
                        <Link
                          key={slug}
                          to={`/services/${slug}`}
                          className="rounded-full bg-white/4 px-2.5 py-1 text-[12px] font-medium text-white/70 hover:bg-[#C6F432]/12 hover:text-[#C6F432]"
                        >
                          {match.shortTitle}
                        </Link>
                      );
                    })}
                  </div>
                  <Link
                    to="/contact?intent=quote"
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-white hover:text-[#C6F432]"
                  >
                    Enquire
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <ConversionBand />
    </>
  );
}

