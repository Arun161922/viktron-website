import { useState } from 'react';
import { useSiteData } from '../context/SiteDataContext';
import { BrandLogo } from './BrandLogo';
import { withBase } from '../lib/base-path';
import { cn } from '../lib/utils';

interface ViktronLogoProps {
  variant?: 'light' | 'dark';
  /** Wordmark only, without the TECHNOLOGY & SOLUTIONS line, for tight spots. */
  compact?: boolean;
  /** Height of the logo, e.g. "h-[38px]". */
  sizeClassName?: string;
  className?: string;
}

/**
 * Renders an uploaded logo file from /public/brand/ when one is configured.
 * Otherwise draws the vector VIKTRON logo: white on dark backgrounds
 * (`variant="light"`) or midnight on light ones, with its orange square.
 */
export function ViktronLogo({
  variant = 'dark',
  compact = false,
  sizeClassName,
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

  return (
    <span className={cn('inline-flex items-center select-none', className)}>
      <BrandLogo
        tone={variant === 'light' ? 'onDark' : 'onLight'}
        tagline={!compact}
        title={company.name}
        className={sizeClassName ?? (compact ? 'h-[18px]' : 'h-[36px]')}
      />
    </span>
  );
}
