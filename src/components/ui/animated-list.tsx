import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
} from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  type MotionProps,
} from 'framer-motion';
import { cn } from '../../lib/utils';

export function AnimatedListItem({
  children,
}: {
  /** Content to animate when the item enters or leaves the list. */
  children: React.ReactNode;
}) {
  const prefersReducedMotion = useReducedMotion();

  const animations: MotionProps = prefersReducedMotion
    ? { initial: { opacity: 1 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { scale: 0.92, opacity: 0, y: -8 },
        animate: { scale: 1, opacity: 1, y: 0, originY: 0 },
        exit: { scale: 0.92, opacity: 0 },
        transition: { type: 'spring', stiffness: 340, damping: 34 },
      };

  return (
    <motion.div {...animations} layout={!prefersReducedMotion} className="mx-auto w-full">
      {children}
    </motion.div>
  );
}

export interface AnimatedListProps extends ComponentPropsWithoutRef<'div'> {
  /** Items to reveal in sequence. */
  children: React.ReactNode;
  /** The delay between each item in ms. */
  delay?: number;
  /** Wait until scrolled into view before starting the sequence. */
  startOnView?: boolean;
  /**
   * `prepend` (default, notification feed): newest item appears on top.
   * `append` (timeline): items appear top-to-bottom in source order.
   */
  order?: 'prepend' | 'append';
}

export const AnimatedList = React.memo(
  ({
    children,
    className,
    delay = 1100,
    startOnView = true,
    order = 'prepend',
    ...props
  }: AnimatedListProps) => {
    const prefersReducedMotion = useReducedMotion();
    const containerRef = useRef<HTMLDivElement | null>(null);
    const isInView = useInView(containerRef, { amount: 0.2, once: true });

    const childrenArray = useMemo(() => React.Children.toArray(children), [children]);
    const [index, setIndex] = useState(prefersReducedMotion ? Math.max(0, childrenArray.length - 1) : 0);

    const active = !startOnView || isInView;

    useEffect(() => {
      if (prefersReducedMotion) {
        setIndex(Math.max(0, childrenArray.length - 1));
        return;
      }
      if (!active || childrenArray.length <= 1) return;

      let timeout: ReturnType<typeof setTimeout> | null = null;
      if (index < childrenArray.length - 1) {
        timeout = setTimeout(() => {
          setIndex((prevIndex) => prevIndex + 1);
        }, delay);
      }

      return () => {
        if (timeout !== null) clearTimeout(timeout);
      };
    }, [index, delay, childrenArray.length, active, prefersReducedMotion]);

    const itemsToShow = useMemo(() => {
      const visible = childrenArray.slice(0, index + 1);
      return order === 'append' ? visible : visible.reverse();
    }, [index, childrenArray, order]);

    return (
      <div
        ref={containerRef}
        className={cn('flex flex-col items-center gap-3', className)}
        {...props}
      >
        <AnimatePresence initial={false}>
          {itemsToShow.map((item, i) => {
            const key =
              React.isValidElement(item) && item.key !== null ? item.key : `item-${i}`;
            return <AnimatedListItem key={key}>{item}</AnimatedListItem>;
          })}
        </AnimatePresence>
      </div>
    );
  },
);

AnimatedList.displayName = 'AnimatedList';
