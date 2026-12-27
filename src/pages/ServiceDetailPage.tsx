import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, ChevronDown } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { ServiceIcon } from '../components/ServiceIcon';
import { ConversionBand } from '../components/ConversionBand';
import { useSiteData } from '../context/SiteDataContext';
import { getServiceBySlug } from '../data/services';
import { serviceImages } from '../data/media';
import { ThemedImage } from '../components/ThemedImage';
import { usePageMeta } from '../lib/seo';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { services } = useSiteData();
  const service = getServiceBySlug(services, slug);
  const [openFaq, setOpenFaq] = useState<number>(0);

  usePageMeta({
    title: service ? service.title : 'Service Not Found',
    description: service
      ? service.summary
      : 'Explore technology and software engineering services offered by VIKTRON Technology & Solutions.',
    path: slug ? `/services/${slug}` : '/services',
  });

  if (!service) {
    return (
      <section className="bg-white/[0.018] pt-40 pb-28 text-center">
        <div className="container-viktron max-w-xl">
          <h1 className="font-display text-[32px] font-bold text-white">
            Service not found
          </h1>
          <p className="mt-4 text-[16px] text-white/60">
            The service page you requested does not exist or may have moved.
          </p>
          <Link
            to="/services"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[14.5px] font-semibold text-[#0B0B0C] hover:bg-[#C6F432]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to All Services
          </Link>
        </div>
      </section>
    );
  }

  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <PageHero
        title={service.title}
        description={service.summary}
        kicker="Service Details"
      >
        <div className="flex flex-wrap items-center gap-3.5">
          <Link
            to={`/contact?service=${encodeURIComponent(service.shortTitle)}`}
            className="inline-flex items-center gap-2 rounded-full bg-[#C6F432] px-6 py-3 text-[14.5px] font-semibold text-[#0B0B0C] transition-colors hover:bg-white hover:text-[#0B0B0C]"
          >
            Start a {service.shortTitle} Project
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-[14.5px] font-medium text-white transition-colors hover:bg-white/8"
          >
            <ArrowLeft className="h-4 w-4" />
            All Services
          </Link>
        </div>
      </PageHero>

      {/* Overview & Offerings */}
      <section className="py-20 lg:py-24 border-b border-white/10">
        {serviceImages[service.slug] && (
          <div className="container-viktron mb-14 lg:mb-16">
            <ThemedImage
              image={serviceImages[service.slug]}
              sizes="(min-width: 1240px) 1160px, 100vw"
              priority
              className="aspect-[16/9] rounded-[14px] border border-white/10 sm:aspect-[21/9]"
            />
          </div>
        )}
        <div className="container-viktron grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-[8px] bg-white/4 border border-white/10 text-[#C6F432]">
              <ServiceIcon name={service.icon} className="h-6 w-6" />
            </div>
            <h2 className="mt-6 font-display text-[28px] font-bold text-white sm:text-[32px]">
              How we deliver {service.title.toLowerCase()}
            </h2>
            <p className="mt-4 max-w-2xl text-[16px] leading-[1.75] text-white/60">
              {service.overview}
            </p>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {service.outcomes.map((outcome) => (
                <div
                  key={outcome.label}
                  className="rounded-[8px] border border-white/10 bg-white/4 p-5"
                >
                  <h3 className="font-display text-[16px] font-semibold text-white">
                    {outcome.label}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-white/60">
                    {outcome.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-[10px] border border-white/10 bg-white/4 p-7">
              <h3 className="font-display text-[18px] font-semibold text-white">
                What&apos;s Included
              </h3>
              <ul className="mt-4 space-y-3">
                {service.offerings.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[15px] text-white/85"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C6F432]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[10px] border border-white/10 bg-[#151517] p-7">
              <h3 className="font-display text-[16px] font-semibold text-white">
                Common Technologies &amp; Standards
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {service.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-[5px] border border-white/10 bg-white/4 px-3 py-1.5 text-[12.5px] font-medium text-white/70"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ideal For & FAQ */}
      <section className="bg-white/[0.018] py-20 lg:py-24">
        <div className="container-viktron grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-[26px] font-bold text-white">
              Best suited for
            </h2>
            <ul className="mt-5 space-y-3.5">
              {service.idealFor.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-[8px] border border-white/10 bg-[#151517] p-4 text-[14.5px] text-white/85"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C6F432]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-display text-[26px] font-bold text-white">
              Frequently asked questions
            </h2>
            <div className="mt-5 divide-y divide-white/10 overflow-hidden rounded-[10px] border border-white/10 bg-[#151517]">
              {service.faq.map((entry, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={entry.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-[15.5px] font-semibold text-white hover:bg-white/6 cursor-pointer"
                    >
                      <span>{entry.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#C6F432] transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-[14.5px] leading-[1.7] text-white/60">
                        {entry.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="border-t border-white/10 py-18">
        <div className="container-viktron">
          <h2 className="font-display text-[22px] font-bold text-white">
            Explore other services
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/services/${item.slug}`}
                className="group rounded-[8px] border border-white/10 bg-white/4 p-6 transition-colors hover:border-[#C6F432]/45 hover:bg-[#151517]"
              >
                <ServiceIcon name={item.icon} className="h-5 w-5 text-[#C6F432]" />
                <h3 className="mt-4 font-display text-[17px] font-semibold text-white group-hover:text-[#C6F432]">
                  {item.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-[13.5px] text-white/60">
                  {item.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ConversionBand
        title={`Ready to Scope Your ${service.shortTitle} Project?`}
        description="Share your requirements and our team will prepare a practical technical response."
      />
    </>
  );
}

