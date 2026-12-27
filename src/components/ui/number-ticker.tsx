import { useEffect, useRef, type ComponentPropsWithoutRef } from 'react';
import { useInView, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { cn } from '../../lib/utils';

interface NumberTickerProps extends ComponentPropsWithoutRef<'span'> {
  /** The value to count to. */
  value: number;
  /** The value to start counting from. */
  startValue?: number;
  /** The direction to count in. */
  direction?: 'up' | 'down';
  /** The delay before counting, in seconds. */
  delay?: number;
  /** The number of decimal places to show. */
  decimalPlaces?: number;
}

function formatNumber(value: number, decimalPlaces: number) {
  return Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimalPlaces,
    maximumFractionDigits: decimalPlaces,
  }).format(Number(value.toFixed(decimalPlaces)));
}

/** Counts up (or down) to `value` once it scrolls into view. Shows the final value with reduced motion. */
export function NumberTicker({
  value,
  startValue = 0,
  direction = 'up',
  delay = 0,
  className,
  decimalPlaces = 0,
  ...props
}: NumberTickerProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const targetValue = direction === 'down' ? startValue : value;
  const initialValue = direction === 'down' ? value : startValue;
  const motionValue = useMotionValue(initialValue);
  const springValue = useSpring(motionValue, {
    damping: 60,
    stiffness: 100,
  });
  const isInView = useInView(ref, { once: true, margin: '0px' });

  useEffect(() => {
    if (prefersReducedMotion) {
      if (ref.current) ref.current.textContent = formatNumber(targetValue, decimalPlaces);
      return;
    }

    let timer: ReturnType<typeof setTimeout> | null = null;
    if (isInView) {
      timer = setTimeout(() => motionValue.set(targetValue), delay * 1000);
    }
    return () => {
      if (timer !== null) clearTimeout(timer);
    };
  }, [motionValue, isInView, delay, targetValue, decimalPlaces, prefersReducedMotion]);

  useEffect(
    () =>
      springValue.on('change', (latest) => {
        if (ref.current) {
          ref.current.textContent = formatNumber(latest, decimalPlaces);
        }
      }),
    [springValue, decimalPlaces],
  );

  return (
    <span
      ref={ref}
      className={cn('inline-block', className)}
      {...props}
    >
      {formatNumber(prefersReducedMotion ? targetValue : initialValue, decimalPlaces)}
    </span>
  );
}
