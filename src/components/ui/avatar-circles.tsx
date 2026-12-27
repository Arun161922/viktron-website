import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils';

export interface AvatarCircleItem {
  /** Accessible name and hover label. */
  label: string;
  /** Image avatar (original Magic UI behaviour). */
  imageUrl?: string;
  /** Icon avatar, used instead of an image (e.g. a service icon). */
  icon?: ReactNode;
  /** Internal routes (`/…` or `#…`) use the router; anything else opens in a new tab. */
  href?: string;
  /** Renders a button instead of a link. */
  onClick?: () => void;
  /** Highlights the circle (e.g. the currently selected service). */
  active?: boolean;
}

interface AvatarCirclesProps {
  /** The class name to be applied to the component. */
  className?: string;
  /** Extra count shown in the trailing `+N` circle when greater than `0`. */
  numPeople?: number;
  /** Circles to render, in order. */
  avatarUrls: AvatarCircleItem[];
  /** Visual tone of the surface the circles sit on. */
  tone?: 'dark' | 'light';
}

/** Overlapping circles of avatars or icons, each linking somewhere or acting as a button. */
export const AvatarCircles = ({
  numPeople,
  className,
  avatarUrls,
  tone = 'dark',
}: AvatarCirclesProps) => {
  const isDark = tone === 'dark';

  // State classes are mutually exclusive: `cn` here does not dedupe Tailwind conflicts.
  const circleClass = (active?: boolean) =>
    cn(
      'group/avatar relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 transition-[translate,background-color,color] duration-200 hover:z-20 hover:-translate-y-1 focus-visible:z-20 focus-visible:-translate-y-1 motion-reduce:transition-none cursor-pointer',
      isDark ? 'border-[#0B0B0C]' : 'border-[#1C1C1F] shadow-[0_2px_8px_rgba(0,0,0,0.32)]',
      active
        ? 'z-10 -translate-y-1 bg-[#C6F432] text-[#0B0B0C] ring-2 ring-[#C6F432]/60'
        : isDark
          ? 'bg-[#1C1C1F] text-[#C6F432] hover:bg-[#C6F432] hover:text-[#0B0B0C]'
          : 'bg-[#26262A] text-white hover:bg-[#C6F432] hover:text-[#0B0B0C]',
    );

  const renderInner = (item: AvatarCircleItem) => (
    <>
      {item.imageUrl ? (
        <img
          className="h-full w-full rounded-full object-cover"
          src={item.imageUrl}
          width={44}
          height={44}
          alt=""
        />
      ) : (
        item.icon
      )}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-9 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-[5px] border border-white/14 bg-[#0B0B0C] px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover/avatar:opacity-100 group-focus-visible/avatar:opacity-100"
      >
        {item.label}
      </span>
    </>
  );

  return (
    <div className={cn('z-10 flex -space-x-3 rtl:space-x-reverse', className)}>
      {avatarUrls.map((item, index) => {
        const key = `${item.label}-${index}`;

        if (item.onClick) {
          return (
            <button
              key={key}
              type="button"
              onClick={item.onClick}
              aria-label={item.label}
              aria-pressed={item.active ?? undefined}
              className={circleClass(item.active)}
            >
              {renderInner(item)}
            </button>
          );
        }

        const href = item.href ?? '#';
        const isInternal = href.startsWith('/') || href.startsWith('#');

        return isInternal ? (
          <Link key={key} to={href} aria-label={item.label} className={circleClass(item.active)}>
            {renderInner(item)}
          </Link>
        ) : (
          <a
            key={key}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            className={circleClass(item.active)}
          >
            {renderInner(item)}
          </a>
        );
      })}
      {(numPeople ?? 0) > 0 && (
        <span
          className={cn(
            'flex h-11 w-11 items-center justify-center rounded-full border-2 text-center text-xs font-semibold',
            isDark ? 'border-[#0B0B0C] bg-white text-[#0B0B0C]' : 'border-[#1C1C1F] bg-[#0B0B0C] text-white',
          )}
        >
          +{numPeople}
        </span>
      )}
    </div>
  );
};
