import type { SiteImage } from '../data/media';
import { cn } from '../lib/utils';
import { withBase } from '../lib/base-path';

interface ThemedImageProps {
  image: SiteImage;
  /** Size the frame (aspect ratio, rounding, border); the photo covers it. */
  className?: string;
  /** Rendered width hint for picking the 800 or 1400 px file. */
  sizes?: string;
  /** Load straight away instead of when scrolled near. */
  priority?: boolean;
}

/**
 * A photo graded to the site theme: mostly desaturated with a faint lime cast
 * and a dark fade at the bottom, easing into full colour on hover.
 */
const variant = (src: string, width: number) => withBase(`${src}-${width}.webp`);

export function ThemedImage({ image, className, sizes = '(min-width: 1024px) 50vw, 100vw', priority = false }: ThemedImageProps) {
  return (
    <div className={cn('group/img relative isolate overflow-hidden bg-[#151517]', className)}>
      <img
        src={variant(image.src, 800)}
        srcSet={`${variant(image.src, 800)} 800w, ${variant(image.src, 1400)} 1400w`}
        sizes={sizes}
        alt={image.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover brightness-[.8] contrast-[1.05] grayscale-[60%] transition-[filter,scale] duration-700 ease-out group-hover/img:scale-[1.03] group-hover/img:brightness-95 group-hover/img:grayscale-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#C6F432] opacity-[0.1] mix-blend-color transition-opacity duration-700 group-hover/img:opacity-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/75 via-[#0B0B0C]/5 to-transparent"
      />
    </div>
  );
}
