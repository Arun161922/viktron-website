import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePageMeta } from '../lib/seo';

export function NotFoundPage() {
  usePageMeta({
    title: 'Page Not Found',
    description: 'The requested page could not be found on VIKTRON Technology & Solutions.',
  });

  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-white/[0.018] pt-24 pb-20 text-center">
      <div className="container-viktron max-w-lg">
        <p className="font-display text-[15px] font-semibold text-[#C6F432]">Error 404</p>
        <h1 className="mt-3 font-display text-[36px] font-bold text-white sm:text-[44px]">
          Page not found
        </h1>
        <p className="mt-4 text-[16px] leading-relaxed text-white/60">
          The URL you visited does not exist or may have moved. Head back home or explore
          our services.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[14.5px] font-semibold text-[#0B0B0C] hover:bg-[#C6F432]"
          >
            <ArrowLeft className="h-4 w-4" />
            Return Home
          </Link>
          <Link
            to="/services"
            className="rounded-full border border-white/10 bg-[#151517] px-6 py-3 text-[14.5px] font-semibold text-white/85 hover:border-[#C6F432]"
          >
            Explore Services
          </Link>
        </div>
      </div>
    </section>
  );
}

