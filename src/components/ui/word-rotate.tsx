import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, type MotionProps } from 'framer-motion';
import { cn } from '../../lib/utils';

interface WordRotateProps {
  /** An array of words to rotate through. The first word is what screen readers hear. */
  words: string[];
  /** Milliseconds each word stays on screen. */
  duration?: number;
  /** An object containing motion animation props. */
  motionProps?: MotionProps;
  /** The class name to be applied to the component. */
  className?: string;
}

/**
 * Vertically rotates through words inline (e.g. inside a heading).
 * Reserves the width of the longest word so surrounding text never jumps,
 * pauses while the tab is hidden, and stays on the first word for reduced motion.
 */
export function WordRotate({
  words,
  duration = 2500,
  motionProps = {
    initial: { opacity: 0, y: '-100%' },
    animate: { opacity: 1, y: '0%' },
    exit: { opacity: 0, y: '100%' },
    transition: { duration: 0.25, ease: 'easeOut' },
  },
  className,
}: WordRotateProps) {
  const prefersReducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [isDocumentVisible, setIsDocumentVisible] = useState(true);

  useEffect(() => {
    const handleVisibilityChange = () => setIsDocumentVisible(!document.hidden);
    handleVisibilityChange();
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  useEffect(() => {
    if (
      prefersReducedMotion ||
      !isDocumentVisible ||
      words.length <= 1 ||
      !Number.isFinite(duration) ||
      duration <= 0
    ) {
      return;
    }

    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, duration);

    return () => clearInterval(interval);
  }, [words.length, duration, isDocumentVisible, prefersReducedMotion]);

  if (words.length === 0) return null;

  const currentIndex = prefersReducedMotion ? 0 : index % words.length;

  return (
    <span
      className={cn(
        'relative -my-[0.12em] inline-grid overflow-hidden py-[0.12em] align-bottom',
        className,
      )}
    >
      <span className="sr-only">{words[0]}</span>
      {/* Invisible sizers keep the slot as wide as the longest word */}
      {words.map((word) => (
        <span
          key={`sizer-${word}`}
          aria-hidden="true"
          className="invisible col-start-1 row-start-1 whitespace-nowrap"
        >
          {word}
        </span>
      ))}
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[currentIndex]}
          aria-hidden="true"
          className="col-start-1 row-start-1 whitespace-nowrap"
          {...motionProps}
        >
          {words[currentIndex]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
