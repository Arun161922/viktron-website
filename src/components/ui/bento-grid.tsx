import { type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface BentoGridProps extends ComponentPropsWithoutRef<'div'> {
  /** The `BentoCard` elements rendered inside the grid. */
  children: ReactNode;
  /** Additional CSS classes for the grid container. */
  className?: string;
}

export interface BentoCardProps extends ComponentPropsWithoutRef<'div'> {
  /** The heading title of the card. */
  name: string;
  /** Additional CSS classes for sizing and placement. */
  className?: string;
  /** Background visual rendered behind the card content. */
  background: ReactNode;
  /** Icon component rendered above the title. */
  Icon: React.ElementType;
  /** Supporting copy displayed below the title. */
  description: string;
  /** Destination URL for the call-to-action link. */
  href: string;
  /** Label for the call-to-action link. */
  cta: string;
  /** Optional dark surface variant for navy accent cards. */
  tone?: 'light' | 'dark';
}

export const BentoGrid = ({ children, className, ...props }: BentoGridProps) => {
  return (
    <div
      className={cn(
        'grid w-full auto-rows-[20rem] sm:auto-rows-[21rem] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export const BentoCard = ({
  name,
  className,
  background,
  Icon,
  description,
  href,
  cta,
  tone = 'light',
  ...props
}: BentoCardProps) => {
  const isDark = tone === 'dark';

  return (
    <div
      className={cn(
        'group relative flex flex-col justify-between overflow-hidden rounded-[12px] transform-gpu transition-all duration-300 motion-reduce:transition-none',
        isDark
          ? 'bg-[#0B0B0C] border border-white/11 text-white shadow-[0_14px_38px_rgba(0,0,0,0.60)] hover:border-[#C6F432]/45'
          : 'bg-[#151517] border border-white/10 text-white shadow-[0_2px_10px_rgba(0,0,0,0.12)] hover:border-[#C6F432]/45 hover:shadow-[0_16px_38px_rgba(0,0,0,0.32)]',
        className,
      )}
      {...props}
    >
      {/* Background visual layer */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {background}
      </div>

      {/* Bottom readability scrim */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-x-0 bottom-0 h-[72%]',
          isDark
            ? 'bg-gradient-to-t from-[#0B0B0C] via-[#0B0B0C]/94 to-transparent'
            : 'bg-gradient-to-t from-[#0B0B0C] via-[#0B0B0C]/95 to-transparent',
        )}
      />

      {/* Content */}
      <div className="relative z-10 mt-auto p-6 sm:p-7">
        <div className="pointer-events-none flex transform-gpu flex-col gap-2 transition-transform duration-300 motion-reduce:transition-none lg:group-focus-within:-translate-y-9 lg:group-hover:-translate-y-9">
          <span
            className={cn(
              'inline-flex h-10 w-10 origin-left items-center justify-center rounded-[8px] border transform-gpu transition-all duration-300 ease-in-out motion-reduce:transition-none',
              isDark
                ? 'border-white/16 bg-[#1C1C1F] text-[#C6F432] group-focus-within:scale-90 group-hover:scale-90'
                : 'border-white/10 bg-white/4 text-white group-focus-within:scale-90 group-hover:scale-90 group-hover:border-[#C6F432]/40 group-hover:text-[#C6F432]',
            )}
          >
            <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
          </span>

          <h3
            className={cn(
              'font-display text-[20px] font-semibold leading-snug sm:text-[21px]',
              isDark ? 'text-white' : 'text-white',
            )}
          >
            {name}
          </h3>
          <p
            className={cn(
              'max-w-lg text-[14px] leading-[1.6]',
              isDark ? 'text-white/75' : 'text-white/60',
            )}
          >
            {description}
          </p>
        </div>

        {/* Hover/focus reveal CTA on desktop; always visible on mobile/tablet */}
        <div className="mt-4 flex w-full items-center lg:absolute lg:bottom-0 lg:left-0 lg:mt-0 lg:px-7 lg:pb-6 lg:translate-y-4 lg:opacity-0 lg:transition-all lg:duration-300 motion-reduce:transition-none lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
          <Link
            to={href}
            className={cn(
              'inline-flex items-center gap-1.5 text-[14px] font-semibold transition-colors',
              isDark
                ? 'text-[#C6F432] hover:text-white'
                : 'text-[#C6F432] hover:text-white',
            )}
          >
            {cta}
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>

      {/* Subtle hover wash */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 transition-colors duration-300 motion-reduce:transition-none',
          isDark
            ? 'group-hover:bg-[#C6F432]/5'
            : 'group-hover:bg-white/3',
        )}
      />
    </div>
  );
};

