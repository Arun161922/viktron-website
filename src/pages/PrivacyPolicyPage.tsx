import { useSiteData } from '../context/SiteDataContext';
import { usePageMeta } from '../lib/seo';

export function PrivacyPolicyPage() {
  const { company } = useSiteData();

  usePageMeta({
    title: 'Privacy Policy',
    description:
      'Privacy Policy explaining how VIKTRON Technology & Solutions handles contact enquiries and website information.',
    path: '/privacy-policy',
  });

  return (
    <section className="pt-32 pb-24">
      <div className="container-viktron max-w-3xl">
        <p className="text-[13px] font-semibold text-[#C6F432]">Legal</p>
        <h1 className="mt-2 font-display text-[36px] font-bold text-white sm:text-[42px]">
          Privacy Policy
        </h1>
        <p className="mt-3 text-[14px] text-white/50">Last updated: December 2026</p>

        <div className="mt-10 space-y-8 text-[15.5px] leading-[1.78] text-white/60">
          <div>
            <h2 className="font-display text-[20px] font-semibold text-white">
              1. Information We Collect
            </h2>
            <p className="mt-2.5">
              When you submit the enquiry form on {company.name}&apos;s website, we collect
              the details you voluntarily provide: your name, business email address, phone
              number (if entered), company name, selected service, estimated budget, and
              project description.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[20px] font-semibold text-white">
              2. How We Use Information
            </h2>
            <p className="mt-2.5">
              Submitted contact information is used solely to review your requirements,
              communicate about potential projects or support requests, and prevent
              automated spam or abuse. We do not sell or rent personal contact details to
              third parties.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[20px] font-semibold text-white">
              3. Security Practices
            </h2>
            <p className="mt-2.5">
              We apply standard technical safeguards including HTTPS-ready hosting,
              server-side input validation, rate limiting, and restricted administrative
              access to protect submitted records from unauthorized access.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[20px] font-semibold text-white">
              4. Third-Party Links
            </h2>
            <p className="mt-2.5">
              Our website may include links to external platforms such as WhatsApp,
              LinkedIn, or Instagram. External services operate under their own privacy
              policies and terms.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[20px] font-semibold text-white">
              5. Your Choices &amp; Contact
            </h2>
            <p className="mt-2.5">
              To request correction or deletion of an enquiry you submitted, please email{' '}
              <a
                href={`mailto:${company.contact.email}`}
                className="font-medium text-[#C6F432] hover:underline"
              >
                {company.contact.email}
              </a>
              . Review and customize this document with legal counsel for your specific
              jurisdiction prior to commercial launch.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

