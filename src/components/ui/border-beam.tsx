import { motion, type MotionStyle, type Transition } from 'framer-motion';
import { cn } from '../../lib/utils';

export interface BorderBeamProps {
  /** Size of the travelling light segment in pixels. */
  size?: number;
  /** Seconds per full loop around the container border. */
  duration?: number;
  /** Phase delay offset in seconds. */
  delay?: number;
  /** Leading edge gradient color. */
  colorFrom?: string;
  /** Trailing gradient color. */
  colorTo?: string;
  /** Optional custom Framer Motion transition. */
  transition?: Transition;
  /** Extra classes for the travelling highlight element. */
  className?: string;
  /** Inline style overrides. */
  style?: React.CSSProperties;
  /** Reverse travel direction. */
  reverse?: boolean;
  /** Starting offset percentage (0–100). */
  initialOffset?: number;
  /** Border stroke width in pixels. */
  borderWidth?: number;
}

export const BorderBeam = ({
  className,
  size = 96,
  delay = 0,
  duration = 8,
  colorFrom = '#FFFFFF',
  colorTo = '#C6F432',
  transition,
  style,
  reverse = false,
  initialOffset = 0,
  borderWidth = 1.5,
}: BorderBeamProps) => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-[inherit] border-(length:--border-beam-width) border-transparent mask-[linear-gradient(transparent,transparent),linear-gradient(#000,#000)] mask-intersect [mask-clip:padding-box,border-box]"
      style={
        {
          '--border-beam-width': `${borderWidth}px`,
        } as React.CSSProperties
      }
    >
      <motion.div
        className={cn(
          'absolute aspect-square motion-reduce:hidden',
          'bg-linear-to-l from-(--color-from) via-(--color-to) to-transparent',
          className,
        )}
        style={
          {
            width: size,
            offsetPath: `rect(0 auto auto 0 round ${size}px)`,
            '--color-from': colorFrom,
            '--color-to': colorTo,
            ...style,
          } as MotionStyle
        }
        initial={{ offsetDistance: `${initialOffset}%` }}
        animate={{
          offsetDistance: reverse
            ? [`${100 - initialOffset}%`, `${-initialOffset}%`]
            : [`${initialOffset}%`, `${100 + initialOffset}%`],
        }}
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration,
          delay: -delay,
          ...transition,
        }}
      />
    </div>
  );
};

