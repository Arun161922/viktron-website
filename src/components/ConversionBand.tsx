import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { GlareHover } from './ui/glare-hover';
import { WordRotate } from './ui/word-rotate';
import { buildWhatsAppUrl, defaultWhatsAppEnquiryMessage } from '../lib/whatsapp';

interface ConversionBandProps {
  title?: React.ReactNode;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
}

export function ConversionBand({
  title = (
    <>
      Together, Let&apos;s Build Something{' '}
      <WordRotate
        className="accent-italic pr-[0.08em]"
        words={['Reliable.', 'Scalable.', 'Secure.', 'Remarkable.']}
      />
    </>
  ),
  description = 'Share your goals, timeline, or technical challenge. We will respond with a clear, practical next step.',
  primaryLabel = "Let's Build Your Solution",
  primaryTo = '/contact?intent=quote',
}: ConversionBandProps) {
  const { company } = useSiteData();
  const whatsappUrl = buildWhatsAppUrl(
    company.contact.whatsappNumber,
    defaultWhatsAppEnquiryMessage,
  );

  return (
    <section className="relative overflow-hidden py-20 lg:py-24 text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-arch-grid-dark opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-10 h-72 w-72 rounded-full bg-[#C6F432]/20 blur-3xl"
      />
      <div className="container-viktron relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 className="font-display text-[30px] font-bold leading-[1.15] text-white sm:text-[38px]">
            {title}
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-white/75 sm:text-[17px]">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3.5">
          <GlareHover className="rounded-full" opacity={0.45}>
            <Link
              to={primaryTo}
              className="inline-flex items-center gap-2 rounded-full bg-[#C6F432] px-6 py-3.5 text-[15px] font-semibold text-[#0B0B0C] transition-colors hover:bg-white hover:text-[#0B0B0C]"
            >
              {primaryLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </GlareHover>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:border-[#C6F432] hover:bg-white/8"
          >
            <MessageCircle className="h-4 w-4 text-[#C6F432]" />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

