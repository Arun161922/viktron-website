import { cn } from '../lib/utils';

export type ServiceVisualTone = 'light' | 'dark';

/** Surface tone each service's mini-mockup was designed for. */
export const serviceVisualTone: Record<string, ServiceVisualTone> = {
  'website-development': 'light',
  'cybersecurity-solutions': 'dark',
  'mobile-application-development': 'light',
  'software-development': 'dark',
  'ai-automation-solutions': 'light',
  'ui-ux-creative-design': 'light',
  'ecommerce-solutions': 'light',
  'cloud-it-solutions': 'dark',
};

interface ServiceVisualProps {
  slug: string;
  tone?: ServiceVisualTone;
  /** `corner`: tucked top-right (bento cards). `center`: centred in its box (preview panels). */
  placement?: 'corner' | 'center';
}

// Centres an absolutely positioned box without transforms, so hover translate/scale still work.
const CENTER = 'inset-0 m-auto h-fit';

/**
 * Coded mini interface mockups, one per service. Rendered absolutely inside a
 * `relative` parent that also carries Tailwind's `group` class for hover motion.
 */
export function ServiceVisual({
  slug,
  tone = serviceVisualTone[slug] ?? 'light',
  placement = 'corner',
}: ServiceVisualProps) {
  const isDark = tone === 'dark';
  const centered = placement === 'center';
  const stroke = isDark ? 'border-white/11 bg-white/6' : 'border-white/10 bg-white/4';
  const bar = isDark ? 'bg-white/15' : 'bg-white/10';
  const accent = isDark ? 'bg-[#C6F432]/65' : 'bg-[#C6F432]/60';

  if (slug === 'website-development') {
    return (
      <div
        className={cn(
          'absolute rounded-[8px] border border-white/10 bg-white/4 p-3 opacity-85 transition-transform duration-500 group-hover:translate-y-[-4px] group-hover:scale-[1.02]',
          centered ? `${CENTER} w-[80%] max-w-[380px]` : 'right-5 top-5 w-[72%] max-w-[380px]',
        )}
      >
        <div className="flex items-center gap-1.5 border-b border-white/10 pb-2">
          <span className="h-2 w-2 rounded-full bg-[#C6F432]/60" />
          <span className="h-2 w-2 rounded-full bg-white/12" />
          <span className="h-2 w-2 rounded-full bg-white/12" />
          <div className="ml-2 h-2 w-28 rounded-full bg-white/8" />
        </div>
        <div className="mt-3 grid grid-cols-12 gap-2.5">
          <div className="col-span-7 space-y-2">
            <div className="h-2.5 w-4/5 rounded bg-white/20" />
            <div className="h-2 w-full rounded bg-white/8" />
            <div className="h-2 w-2/3 rounded bg-white/8" />
            <div className="mt-2 h-5 w-18 rounded-[4px] bg-[#C6F432]/75" />
          </div>
          <div className="col-span-5 h-20 rounded-[6px] border border-white/10 bg-[#151517]" />
        </div>
      </div>
    );
  }

  if (slug === 'cybersecurity-solutions') {
    return (
      <div
        className={cn(
          'absolute space-y-2 opacity-80 transition-transform duration-500 group-hover:-translate-y-1',
          centered ? `${CENTER} w-[82%] max-w-[360px]` : 'inset-x-5 top-5',
        )}
      >
        {['CSP & Headers', 'Zod Validation', 'Rate Limiting'].map((item, i) => (
          <div
            key={item}
            className="flex items-center justify-between rounded-full border border-white/11 bg-white/7 px-3 py-2 text-[11px] font-medium text-white/75"
          >
            <span>{item}</span>
            <span className={`h-2 w-2 rounded-full ${i === 1 ? 'bg-[#C6F432]' : 'bg-[#C6F432]/80'}`} />
          </div>
        ))}
      </div>
    );
  }

  if (slug === 'software-development') {
    return (
      <div
        className={cn(
          'absolute grid grid-cols-3 gap-2.5 opacity-85 transition-transform duration-500 group-hover:scale-[1.02]',
          centered ? `${CENTER} w-[86%] max-w-[400px]` : 'right-5 top-5 w-[76%] max-w-[400px]',
        )}
      >
        {['ERP', 'CRM', 'Billing'].map((label, idx) => (
          <div key={label} className={`rounded-[7px] border p-3 ${stroke}`}>
            <span className="text-[10px] font-semibold text-[#C6F432]">{label}</span>
            <div className="mt-2.5 space-y-1.5">
              <div className={`h-2 w-full rounded ${idx === 0 ? accent : bar}`} />
              <div className={`h-1.5 w-3/4 rounded ${bar}`} />
              <div className={`h-1.5 w-4/5 rounded ${bar}`} />
            </div>
          </div>
        ))}
        <div className={`col-span-3 flex items-center justify-between rounded-[7px] border px-3 py-2.5 ${stroke}`}>
          <div className={`h-2 w-24 rounded ${bar}`} />
          <div className="flex gap-1.5">
            <div className={`h-2 w-8 rounded ${accent}`} />
            <div className={`h-2 w-12 rounded ${bar}`} />
          </div>
        </div>
      </div>
    );
  }

  if (slug === 'ai-automation-solutions') {
    return (
      <div
        className={cn(
          'absolute flex items-center justify-between gap-2 opacity-90 transition-transform duration-500 group-hover:-translate-y-1',
          centered ? `${CENTER} w-[88%] max-w-[390px]` : 'right-5 top-6 w-[76%] max-w-[390px]',
        )}
      >
        <div className={`flex-1 rounded-[7px] border p-3 ${stroke}`}>
          <div className="text-[10px] font-semibold text-white/70">Trigger</div>
          <div className={`mt-2 h-2 w-4/5 rounded ${bar}`} />
        </div>
        <div className="h-[2px] w-5 bg-[#C6F432]/65" />
        <div className="flex-1 rounded-[7px] border border-[#C6F432]/45 bg-[#C6F432]/10 p-3">
          <div className="text-[10px] font-semibold text-[#C6F432]">AI / API</div>
          <div className={`mt-2 h-2 w-full rounded ${accent}`} />
        </div>
        <div className="h-[2px] w-5 bg-[#C6F432]/65" />
        <div className={`flex-1 rounded-[7px] border p-3 ${stroke}`}>
          <div className="text-[10px] font-semibold text-white/70">Action</div>
          <div className={`mt-2 h-2 w-3/4 rounded ${bar}`} />
        </div>
      </div>
    );
  }

  if (slug === 'cloud-it-solutions') {
    return (
      <div
        className={cn(
          'absolute space-y-2 opacity-85 transition-transform duration-500 group-hover:-translate-y-1',
          centered ? `${CENTER} w-[84%] max-w-[380px]` : 'right-5 top-5 w-[72%] max-w-[380px]',
        )}
      >
        {[
          { label: 'Edge / HTTPS', width: 'w-4/5' },
          { label: 'API Services', width: 'w-3/5' },
          { label: 'PostgreSQL DB', width: 'w-11/12' },
        ].map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between gap-4 rounded-[6px] border border-white/11 bg-white/7 px-3.5 py-2.5"
          >
            <span className="shrink-0 text-[11px] font-medium text-[#C6F432]">{row.label}</span>
            <div className="h-2 flex-1 rounded-full bg-white/10">
              <div className={`h-full rounded-full bg-[#C6F432]/80 ${row.width}`} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (slug === 'mobile-application-development') {
    return (
      <div
        className={cn(
          'absolute h-36 w-24 rounded-[14px] border-2 border-white/12 bg-white/4 p-2 transition-transform duration-500 group-hover:-translate-y-1',
          centered ? 'inset-0 m-auto' : 'right-6 top-4',
        )}
      >
        <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-white/12" />
        <div className="space-y-1.5">
          <div className="h-8 rounded-[5px] bg-[#C6F432]/18" />
          <div className="h-2 w-4/5 rounded bg-white/12" />
          <div className="h-2 w-3/5 rounded bg-white/8" />
          <div className="mt-2 h-5 rounded-[4px] bg-white/7" />
        </div>
      </div>
    );
  }

  if (slug === 'ui-ux-creative-design') {
    return (
      <div
        className={cn(
          'absolute grid w-44 grid-cols-2 gap-2 opacity-85 transition-transform duration-500 group-hover:-translate-y-1',
          centered ? CENTER : 'right-5 top-5',
        )}
      >
        <div className="h-14 rounded-[6px] border border-white/10 bg-[#0B0B0C]" />
        <div className="h-14 rounded-[6px] border border-white/10 bg-[#C6F432]/85" />
        <div className="col-span-2 flex items-center justify-between rounded-[6px] border border-white/10 bg-white/4 px-3 py-2">
          <span className="text-[11px] font-bold text-white">Aa</span>
          <div className="flex gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-[#C6F432]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#2A2A2E]" />
          </div>
        </div>
      </div>
    );
  }

  // e-commerce (default)
  return (
    <div
      className={cn(
        'absolute grid w-48 grid-cols-2 gap-2 opacity-85 transition-transform duration-500 group-hover:-translate-y-1',
        centered ? CENTER : 'right-5 top-5',
      )}
    >
      <div className="rounded-[6px] border border-white/10 bg-white/4 p-2">
        <div className="h-9 rounded-[4px] bg-[#C6F432]/18" />
        <div className="mt-2 h-1.5 w-3/4 rounded bg-white/12" />
      </div>
      <div className="rounded-[6px] border border-white/10 bg-white/4 p-2">
        <div className="h-9 rounded-[4px] bg-white/10" />
        <div className="mt-2 h-1.5 w-2/3 rounded bg-[#C6F432]/55" />
      </div>
    </div>
  );
}
