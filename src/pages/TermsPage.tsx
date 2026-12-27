import { useSiteData } from '../context/SiteDataContext';
import { usePageMeta } from '../lib/seo';

export function TermsPage() {
  const { company } = useSiteData();

  usePageMeta({
    title: 'Terms and Conditions',
    description:
      'Terms and Conditions governing use of the VIKTRON Technology & Solutions website.',
    path: '/terms-and-conditions',
  });

  return (
    <section className="pt-32 pb-24">
      <div className="container-viktron max-w-3xl">
        <p className="text-[13px] font-semibold text-[#C6F432]">Legal</p>
        <h1 className="mt-2 font-display text-[36px] font-bold text-white sm:text-[42px]">
          Terms and Conditions
        </h1>
        <p className="mt-3 text-[14px] text-white/50">Last updated: December 2026</p>

        <div className="mt-10 space-y-8 text-[15.5px] leading-[1.78] text-white/60">
          <div>
            <h2 className="font-display text-[20px] font-semibold text-white">
              1. Acceptance of Terms
            </h2>
            <p className="mt-2.5">
              By accessing or using this website operated by {company.name}, you agree to
              comply with these terms. If you disagree with any section, please discontinue
              use of the site.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[20px] font-semibold text-white">
              2. Informational Purpose &amp; Concept Demos
            </h2>
            <p className="mt-2.5">
              Service descriptions, timelines, and portfolio items marked as concept demos
              are provided for informational illustration. Formal project scopes, pricing,
              intellectual property terms, and delivery schedules are established only
              through written agreements signed by both parties.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[20px] font-semibold text-white">
              3. Acceptable Use
            </h2>
            <p className="mt-2.5">
              You agree not to attempt unauthorized access, submit malicious payloads,
              scrape protected endpoints, or interfere with the availability or security of
              this website and its APIs.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[20px] font-semibold text-white">
              4. Intellectual Property
            </h2>
            <p className="mt-2.5">
              All brand assets, text, custom graphics, and source code presented on this
              website remain the property of {company.name} or their respective owners and
              may not be reproduced without permission.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[20px] font-semibold text-white">
              5. Contact &amp; Updates
            </h2>
            <p className="mt-2.5">
              These terms may be updated periodically. Questions regarding these terms may
              be directed to{' '}
              <a
                href={`mailto:${company.contact.email}`}
                className="font-medium text-[#C6F432] hover:underline"
              >
                {company.contact.email}
              </a>
              . Have legal counsel tailor governing law clauses for your jurisdiction.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

