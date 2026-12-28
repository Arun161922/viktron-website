import { useState } from 'react';
import { useSiteData } from '../context/SiteDataContext';
import { BrandMark } from './BrandMark';
import { withBase } from '../lib/base-path';

interface ViktronLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

/**
 * Renders the official uploaded VIKTRON logo from /public/brand/ when present
 * without altering its proportions or design.
 *
 * Otherwise draws the vector VIKTRON shield mark with the wordmark, in the
 * reversed (white) colours on dark backgrounds or the original navy on light ones.
 */
export function ViktronLogo({
  variant = 'dark',
  compact = false,
  className = '',
}: ViktronLogoProps) {
  const { company } = useSiteData();
  const [imageFailed, setImageFailed] = useState(false);

  const src = variant === 'light' ? company.logo.lightSrc : company.logo.primarySrc;
  const resolvedSrc = src || (variant === 'light' ? company.logo.primarySrc : '');

  if (resolvedSrc && !imageFailed) {
    return (
      <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
        <img
          src={withBase(resolvedSrc)}
          alt={company.logo.alt}
          onError={() => setImageFailed(true)}
          className={compact ? 'h-8 w-auto object-contain' : 'h-9 w-auto max-w-[180px] object-contain'}
          loading="eager"
          decoding="async"
        />
      </span>
    );
  }

  const isLight = variant === 'light';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <BrandMark tone={isLight ? 'onDark' : 'onLight'} className={compact ? 'h-8' : 'h-[34px]'} />
      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display text-[21px] font-extrabold tracking-[0.07em] ${
              isLight ? 'text-white' : 'text-[#12294A]'
            }`}
          >
            {company.shortName}
          </span>
          <span
            className={`mt-[3px] font-display text-[9.5px] font-medium tracking-[0.02em] ${
              isLight ? 'text-[#C6F432]' : 'text-[#5A6A7E]'
            }`}
          >
            Technology &amp; Solutions
          </span>
        </span>
      )}
    </span>
  );
}
