import React, { useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowDown,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Inbox,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Video,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Globe } from '../components/ui/globe';
import { BorderBeam } from '../components/ui/border-beam';
import { WordRotate } from '../components/ui/word-rotate';
import { AvatarCircles } from '../components/ui/avatar-circles';
import { AnimatedList } from '../components/ui/animated-list';
import { GlareHover } from '../components/ui/glare-hover';
import { celebrate } from '../components/ui/confetti';
import { ServiceIcon } from '../components/ServiceIcon';
import { useSiteData } from '../context/SiteDataContext';
import { budgetRanges, enquiryServiceOptions } from '../config/company';
import { buildWhatsAppUrl, defaultWhatsAppEnquiryMessage } from '../lib/whatsapp';
import { usePageMeta } from '../lib/seo';

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  serviceRequired: string;
  projectBudget: string;
  description: string;
  website: string; // honeypot anti-spam field
}

interface FieldErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  serviceRequired?: string;
  description?: string;
}

const nextSteps = [
  {
    icon: Inbox,
    title: 'Enquiry received',
    text: 'Your details are validated and stored securely with a reference ID.',
  },
  {
    icon: ClipboardCheck,
    title: 'Requirements review',
    text: 'We read through your goals, scope, timeline and any existing systems.',
  },
  {
    icon: Mail,
    title: 'A clear next step',
    text: 'You get a practical reply by email: questions, an approach, or a quote outline.',
  },
  {
    icon: Video,
    title: 'Discovery call (optional)',
    text: 'A short call when it helps clarify scope before anything is agreed.',
  },
];

function resolveInitialService(param: string | null): string {
  if (!param) return enquiryServiceOptions[0];
  const lower = param.toLowerCase();
  const exact = enquiryServiceOptions.find((opt) => opt.toLowerCase() === lower);
  if (exact) return exact;
  if (lower.includes('web')) return 'Website Development';
  if (lower.includes('cloud') || lower.includes('hosting')) return 'Cloud & IT Solutions';
  if (lower.includes('software') || lower.includes('erp')) return 'Software Development';
  if (lower.includes('mobile') || lower.includes('app')) return 'Mobile App Development';
  if (lower.includes('ai') || lower.includes('automation')) return 'AI & Automation';
  if (lower.includes('cyber') || lower.includes('security')) return 'Cybersecurity';
  if (lower.includes('commerce') || lower.includes('shop')) return 'E-commerce';
  if (lower.includes('ui') || lower.includes('design')) return 'UI/UX Design';
  return 'Other';
}

export function ContactPage() {
  const { company, services } = useSiteData();
  const [searchParams] = useSearchParams();
  const formRenderedAt = useRef<number>(Date.now());
  const submitButtonRef = useRef<HTMLButtonElement>(null);

  usePageMeta({
    title: 'Contact Us',
    description:
      'Start a conversation with VIKTRON Technology & Solutions. Request a quote for website development, custom software, mobile apps, AI automation, cybersecurity, or e-commerce.',
    path: '/contact',
  });

  const initialService = useMemo(
    () => resolveInitialService(searchParams.get('service')),
    [searchParams],
  );

  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    serviceRequired: initialService,
    projectBudget: budgetRanges[budgetRanges.length - 1],
    description: '',
    website: '',
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState<string>('');
  const [referenceId, setReferenceId] = useState<string>('');

  const whatsappUrl = useMemo(() => {
    const customMsg = form.serviceRequired
      ? `Hello VIKTRON Technology & Solutions, I would like to enquire about ${form.serviceRequired}.`
      : defaultWhatsAppEnquiryMessage;
    return buildWhatsAppUrl(company.contact.whatsappNumber, customMsg);
  }, [company.contact.whatsappNumber, form.serviceRequired]);

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = 'Enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid business email address.';
    }
    if (form.phone.trim() && form.phone.replace(/[^\d+]/g, '').length < 7) {
      next.phone = 'Enter a valid phone number or leave blank.';
    }
    if (!form.serviceRequired) {
      next.serviceRequired = 'Select the service you are enquiring about.';
    }
    if (form.description.trim().length < 15) {
      next.description = 'Share a short project summary (at least 15 characters).';
    }
    return next;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FieldErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      setFeedback('Check the highlighted fields before submitting.');
      return;
    }

    setStatus('submitting');
    setFeedback('');
    setReferenceId('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          renderedAt: formRenderedAt.current,
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        id?: string;
        message?: string;
        error?: string;
        fieldErrors?: FieldErrors;
      } | null;

      if (!response.ok || !payload?.ok) {
        if (payload?.fieldErrors) {
          setErrors(payload.fieldErrors);
        }
        setStatus('error');
        setFeedback(
          payload?.error ||
            'Unable to send your enquiry right now. Please try again or reach us directly via email or WhatsApp.',
        );
        return;
      }

      setStatus('success');
      celebrate(submitButtonRef.current);
      setReferenceId(payload.id ?? '');
      setFeedback(
        payload.message ||
          'Your enquiry has been received by our backend server. We will review your requirements and respond shortly.',
      );
      setForm({
        fullName: '',
        email: '',
        phone: '',
        companyName: '',
        serviceRequired: initialService,
        projectBudget: budgetRanges[budgetRanges.length - 1],
        description: '',
        website: '',
      });
      formRenderedAt.current = Date.now();
    } catch {
      setStatus('error');
      setFeedback(
        'Could not reach the enquiry API server. Start the backend (`npm run dev` or `npm start`) or contact us directly via Email or WhatsApp.',
      );
    }
  };

  // Quick-pick circles: one per service that maps onto a form option
  const contactChannels: {
    label: string;
    value: string;
    icon: typeof Mail;
    href?: string;
    external?: boolean;
  }[] = [
    { label: 'Email', value: company.contact.email, icon: Mail, href: `mailto:${company.contact.email}` },
    {
      label: 'Phone',
      value: company.contact.phone,
      icon: Phone,
      href: `tel:${company.contact.phone.replace(/\s+/g, '')}`,
    },
    { label: 'WhatsApp', value: 'Chat with our team', icon: MessageCircle, href: whatsappUrl, external: true },
    ...(company.contact.location
      ? [{ label: 'Location', value: company.contact.location, icon: MapPin }]
      : []),
    { label: 'Hours', value: company.contact.businessHours, icon: Clock },
  ];

  const servicePicks = services
    .map((service) => ({ service, option: resolveInitialService(service.shortTitle) }))
    .filter(({ option }) => option !== 'Other');

  const selectService = (option: string) => {
    setForm((prev) => ({ ...prev, serviceRequired: option }));
    setErrors((prev) => ({ ...prev, serviceRequired: undefined }));
  };

  const inputBase =
    'mt-1.5 w-full rounded-[6px] border bg-[#151517] px-4 py-3 text-[14.5px] text-white/85 placeholder:text-white/35 transition-colors focus:border-[#C6F432] focus:outline-none focus:ring-2 focus:ring-[#C6F432]/30';

  return (
    <>
      <PageHero
        title={
          <>
            Let&apos;s Turn Your Ideas Into{' '}
            <WordRotate
              className="accent-italic pr-[0.08em]"
              words={['Reality.', 'Websites.', 'Software.', 'Mobile Apps.', 'Automation.']}
            />
          </>
        }
        description="Have a project in mind? Tell us what you're looking to build. Our team is ready to discuss your requirements."
        kicker="Contact Us"
      />

      <section className="bg-white/[0.018] py-18 lg:py-24">
        <div className="container-viktron grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Contact Details Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-[10px] border border-white/10 bg-[#151517] p-7">
              <h2 className="font-display text-[20px] font-bold text-white">
                Prefer a direct conversation?
              </h2>
              <p className="mt-2 text-[14px] leading-relaxed text-white/60">
                Message us on WhatsApp, or find every channel in the contact details below.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-[14.5px] font-semibold text-[#0B0B0C] transition-colors hover:bg-[#C6F432]"
              >
                <MessageCircle className="h-4 w-4" />
                Message on WhatsApp
              </a>
              <a
                href="#contact-details"
                className="mt-4 inline-flex w-full items-center justify-center gap-1.5 text-[13.5px] font-semibold text-[#C6F432] hover:text-white"
              >
                See all contact details
                <ArrowDown className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="rounded-[10px] border border-white/10 bg-[#151517] p-7">
              <h2 className="font-display text-[17px] font-semibold text-white">
                What Happens After You Hit Send
              </h2>
              <AnimatedList order="append" delay={700} className="mt-5 items-stretch gap-2.5">
                {nextSteps.map((step, index) => (
                  <div
                    key={step.title}
                    className="flex items-start gap-3.5 rounded-[8px] border border-white/10 bg-white/4 p-3.5"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1C1C1F] text-[#C6F432]">
                      <step.icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[13.5px] font-semibold text-white">
                        <span className="text-[#C6F432]">{index + 1}.</span> {step.title}
                      </p>
                      <p className="mt-0.5 text-[12.5px] leading-relaxed text-white/60">
                        {step.text}
                      </p>
                    </div>
                  </div>
                ))}
              </AnimatedList>
            </div>

            {company.placeholdersActive && (
              <div className="rounded-[8px] border border-[#C6F432]/25 bg-[#151517] p-5 text-[13px] leading-relaxed text-white/60">
                <strong className="text-white">Configuration note:</strong> Placeholder
                contact details are active. Update email, phone, WhatsApp number, social
                links, and optional address inside{' '}
                <code className="rounded bg-white/4 px-1 py-0.5 text-[12px] text-white">
                  src/config/company.ts
                </code>{' '}
                or via the Admin Dashboard.
              </div>
            )}
          </aside>

          {/* Enquiry Form */}
          <div className="relative overflow-hidden rounded-[10px] border border-white/10 bg-[#151517] p-7 sm:p-9 lg:col-span-8 shadow-[0_6px_28px_rgba(0,0,0,0.16)]">
            <BorderBeam size={220} duration={11} colorFrom="#C6F432" colorTo="#FFFFFF" borderWidth={1.5} />
            <h2 className="font-display text-[22px] font-bold text-white">
              Project Enquiry Form
            </h2>
            <p className="mt-1.5 text-[14.5px] text-white/60">
              Validated and processed through our secure Express backend with rate
              limiting and spam protection.
            </p>

            {servicePicks.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 rounded-[8px] border border-white/10 bg-white/4 px-4 pt-6 pb-3.5">
                <p className="text-[13px] font-semibold text-white/85">
                  Pick a service
                  <span className="block text-[12px] font-normal text-white/50">
                    or choose it in the form below
                  </span>
                </p>
                <AvatarCircles
                  tone="light"
                  avatarUrls={servicePicks.map(({ service, option }) => ({
                    label: service.shortTitle,
                    icon: <ServiceIcon name={service.icon} className="h-[18px] w-[18px]" />,
                    onClick: () => selectService(option),
                    active: form.serviceRequired === option,
                  }))}
                />
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
              {/* Honeypot field — hidden from humans */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={handleChange}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className="text-[13.5px] font-semibold text-white/85">
                    Full Name <span className="text-[#C6F432]">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={`${inputBase} ${errors.fullName ? 'border-red-400' : 'border-white/15'}`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-[12.5px] text-red-400">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="text-[13.5px] font-semibold text-white/85">
                    Business Email <span className="text-[#C6F432]">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="name@company.com"
                    className={`${inputBase} ${errors.email ? 'border-red-400' : 'border-white/15'}`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-[12.5px] text-red-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="phone" className="text-[13.5px] font-semibold text-white/85">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+1 555 000 0000"
                    className={`${inputBase} ${errors.phone ? 'border-red-400' : 'border-white/15'}`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-[12.5px] text-red-400">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="companyName" className="text-[13.5px] font-semibold text-white/85">
                    Company Name
                  </label>
                  <input
                    id="companyName"
                    name="companyName"
                    type="text"
                    value={form.companyName}
                    onChange={handleChange}
                    placeholder="Organization or startup name"
                    className={`${inputBase} border-white/15`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="serviceRequired"
                    className="text-[13.5px] font-semibold text-white/85"
                  >
                    Service Required <span className="text-[#C6F432]">*</span>
                  </label>
                  <select
                    id="serviceRequired"
                    name="serviceRequired"
                    required
                    value={form.serviceRequired}
                    onChange={handleChange}
                    className={`${inputBase} border-white/15`}
                  >
                    {enquiryServiceOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="projectBudget"
                    className="text-[13.5px] font-semibold text-white/85"
                  >
                    Project Budget
                  </label>
                  <select
                    id="projectBudget"
                    name="projectBudget"
                    value={form.projectBudget}
                    onChange={handleChange}
                    className={`${inputBase} border-white/15`}
                  >
                    {budgetRanges.map((budget) => (
                      <option key={budget} value={budget}>
                        {budget}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="description"
                  className="text-[13.5px] font-semibold text-white/85"
                >
                  Project Description <span className="text-[#C6F432]">*</span>
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={5}
                  required
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Share your goals, key features, timeline, or any existing systems we should know about..."
                  className={`${inputBase} resize-y ${
                    errors.description ? 'border-red-400' : 'border-white/15'
                  }`}
                />
                {errors.description && (
                  <p className="mt-1.5 text-[12.5px] text-red-400">{errors.description}</p>
                )}
              </div>

              {status === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-[8px] border border-[#C6F432]/35 bg-[#C6F432]/10 p-4 text-[14px] text-white"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#C6F432]" />
                  <div>
                    <p className="font-semibold">Enquiry submitted</p>
                    <p className="mt-0.5">{feedback}</p>
                    {referenceId && (
                      <p className="mt-1 text-[12.5px] text-[#C6F432]">
                        Reference ID: <code>{referenceId}</code>
                      </p>
                    )}
                  </div>
                </div>
              )}

              {status === 'error' && feedback && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-[8px] border border-red-400/35 bg-red-500/10 p-4 text-[14px] text-red-100"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                  <div>
                    <p className="font-semibold">Could not submit enquiry</p>
                    <p className="mt-0.5">{feedback}</p>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-[12.5px] text-white/50">
                  Your details are used solely to respond to your enquiry.
                </p>
                <GlareHover className="rounded-full" opacity={0.45}>
                  <button
                    ref={submitButtonRef}
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C6F432] px-7 py-3.5 text-[15px] font-semibold text-[#0B0B0C] transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-65 cursor-pointer"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending Enquiry...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Send Enquiry
                      </>
                    )}
                  </button>
                </GlareHover>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Contact details above a large Earth rising from the bottom of the page */}
      <section id="contact-details" className="relative scroll-mt-24 overflow-hidden border-t border-white/10 pt-20 lg:pt-28">
        <div className="container-viktron relative z-10 text-center">
          <p className="inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.16em] text-white/70">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#C6F432] shadow-[0_0_10px_rgba(198,244,50,0.8)]" />
            Contact details
          </p>
          <h2 className="mx-auto mt-5 max-w-3xl font-display text-[30px] font-bold leading-[1.12] text-white sm:text-[42px]">
            Wherever you are, <span className="accent-italic">we&apos;re close.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[15.5px] leading-relaxed text-white/60">
            We partner remotely with startups, SMEs and enterprises worldwide. Reach us on any of these channels.
          </p>

          <ul className="mx-auto mt-12 flex max-w-6xl flex-wrap justify-center gap-4 text-left">
            {contactChannels.map((channel) => {
              const body = (
                <>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#C6F432] transition-colors group-hover:border-[#C6F432] group-hover:bg-[#C6F432] group-hover:text-[#0B0B0C]">
                    <channel.icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/45">
                      {channel.label}
                    </span>
                    <span className="mt-1 block break-words font-display text-[14.5px] font-semibold text-white">
                      {channel.value}
                    </span>
                  </span>
                </>
              );
              const cardClass =
                'group flex h-full items-start gap-3.5 rounded-[14px] border border-white/10 bg-[#151517]/90 p-5 backdrop-blur-sm transition-colors lg:flex-col lg:gap-4 lg:p-6';
              return (
                <li key={channel.label} className="w-full sm:w-[calc(50%-8px)] lg:w-[calc(25%-12px)]">
                  {channel.href ? (
                    <a
                      href={channel.href}
                      {...(channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className={`${cardClass} hover:border-[#C6F432]/50`}
                    >
                      {body}
                    </a>
                  ) : (
                    <div className={cardClass}>{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {/* The Earth: only its upper half shows, rising behind the details */}
        <div className="relative -mt-6 h-[300px] sm:-mt-10 sm:h-[440px] lg:h-[540px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[8%] h-[70%] w-[90%] max-w-[1100px] -translate-x-1/2 rounded-full bg-[#C6F432]/12 blur-[110px]"
          />
          <div className="absolute left-1/2 top-0 w-[680px] -translate-x-1/2 sm:w-[960px] lg:w-[1180px]">
            <Globe />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B0B0C] to-transparent"
          />
          <p className="pointer-events-none absolute inset-x-0 bottom-6 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-white/45">
            Drag the globe to rotate
          </p>
        </div>
      </section>
    </>
  );
}

