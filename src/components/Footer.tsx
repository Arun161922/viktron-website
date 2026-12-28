import { Link } from 'react-router-dom';
import { Mail, MessageCircle, Phone, ArrowUpRight } from 'lucide-react';
import { Fragment } from 'react';
import { ViktronLogo } from './ViktronLogo';
import { ScrollVelocityContainer, ScrollVelocityRow } from './ui/scroll-based-velocity';
import { useSiteData } from '../context/SiteDataContext';
import { buildWhatsAppUrl, defaultWhatsAppEnquiryMessage } from '../lib/whatsapp';

export function Footer() {
  const { company, services } = useSiteData();
  const whatsappUrl = buildWhatsAppUrl(
    company.contact.whatsappNumber,
    defaultWhatsAppEnquiryMessage,
  );

  const hasLinkedIn = Boolean(company.social.linkedin);
  const hasInstagram = Boolean(company.social.instagram);

  return (
    <footer className="text-white border-t border-white/10">
      {/* Decorative marquee that speeds up with scroll velocity; every word is also a real link below */}
      <ScrollVelocityContainer
        aria-hidden="true"
        className="border-b border-white/10 py-7 font-display font-bold tracking-[-0.03em] sm:py-9"
      >
        <ScrollVelocityRow baseVelocity={3} className="text-[32px] leading-[1.2] text-white sm:text-[48px]">
          {services.map((service) => (
            <Fragment key={service.slug}>
              <span className="px-5 sm:px-7">{service.shortTitle}</span>
              <span className="font-sans text-[0.4em] text-[#C6F432]">✦</span>
            </Fragment>
          ))}
        </ScrollVelocityRow>
        <ScrollVelocityRow
          baseVelocity={3}
          direction={-1}
          className="mt-1 text-[32px] leading-[1.2] italic text-[#C6F432] sm:text-[48px]"
        >
          <span className="px-5 sm:px-7">Engineering Digital Solutions</span>
          <span className="font-sans text-[0.4em] not-italic text-white/60">✦</span>
          <span className="px-5 sm:px-7">Empowering Tomorrow</span>
          <span className="font-sans text-[0.4em] not-italic text-white/60">✦</span>
        </ScrollVelocityRow>
      </ScrollVelocityContainer>
      <div className="container-viktron pt-16 pb-20 lg:pt-20 sm:pb-28">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4">
            <Link to="/" aria-label="VIKTRON Home">
              <ViktronLogo variant="light" sizeClassName="h-[46px]" />
            </Link>
            <p className="mt-5 max-w-xs text-[14.5px] leading-relaxed text-white/70">
              {company.tagline}
            </p>
            {company.contact.location && (
              <p className="mt-4 text-[13.5px] text-white/55">{company.contact.location}</p>
            )}
          </div>

          {/* Column 2: Company */}
          <div className="lg:col-span-2">
            <h3 className="text-[14px] font-semibold text-white">Company</h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-white/70">
              <li>
                <Link to="/about" className="transition-colors hover:text-[#C6F432]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-[#C6F432]">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="transition-colors hover:text-[#C6F432]">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link to="/careers" className="transition-colors hover:text-[#C6F432]">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#C6F432]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3">
            <h3 className="text-[14px] font-semibold text-white">Services</h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-white/70">
              <li>
                <Link
                  to="/services/website-development"
                  className="transition-colors hover:text-[#C6F432]"
                >
                  Website Development
                </Link>
              </li>
              <li>
                <Link
                  to="/services/software-development"
                  className="transition-colors hover:text-[#C6F432]"
                >
                  Software Development
                </Link>
              </li>
              <li>
                <Link
                  to="/services/ai-automation-solutions"
                  className="transition-colors hover:text-[#C6F432]"
                >
                  AI &amp; Automation
                </Link>
              </li>
              <li>
                <Link
                  to="/services/cybersecurity-solutions"
                  className="transition-colors hover:text-[#C6F432]"
                >
                  Cybersecurity
                </Link>
              </li>
              <li>
                <Link
                  to="/services/ecommerce-solutions"
                  className="transition-colors hover:text-[#C6F432]"
                >
                  E-commerce
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div className="lg:col-span-3">
            <h3 className="text-[14px] font-semibold text-white">Connect</h3>
            <ul className="mt-4 space-y-3 text-[14px] text-white/75">
              <li>
                <a
                  href={`mailto:${company.contact.email}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#C6F432] break-all"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#C6F432]" />
                  <span>{company.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${company.contact.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#C6F432]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#C6F432]" />
                  <span>{company.contact.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#C6F432]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#C6F432]" />
                  <span>WhatsApp Chat</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </a>
              </li>
              <li className="pt-2 flex flex-wrap gap-4 text-[13.5px]">
                {hasLinkedIn ? (
                  <a
                    href={company.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/70 hover:text-[#C6F432] transition-colors"
                  >
                    LinkedIn
                  </a>
                ) : (
                  <Link
                    to="/contact"
                    className="text-white/45 hover:text-white/75 transition-colors"
                    title="Configure LinkedIn URL in src/config/company.ts"
                  >
                    LinkedIn
                  </Link>
                )}
                {hasInstagram ? (
                  <a
                    href={company.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/70 hover:text-[#C6F432] transition-colors"
                  >
                    Instagram
                  </a>
                ) : (
                  <Link
                    to="/contact"
                    className="text-white/45 hover:text-white/75 transition-colors"
                    title="Configure Instagram URL in src/config/company.ts"
                  >
                    Instagram
                  </Link>
                )}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between text-[13px] text-white/55">
          <p>Copyright © 2026 {company.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="transition-colors hover:text-white">
              Terms &amp; Conditions
            </Link>
            <Link to="/admin" className="transition-colors hover:text-white/80">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

