import { useEffect, useState, type ReactNode } from 'react';
import { useReducedMotion } from 'framer-motion';
import { cn } from '../lib/utils';

export interface HeadlineSegment {
  text: string;
  className?: string;
}

interface HeroHeadlineProps {
  /** Each line is a list of styled segments, typed in order across lines. */
  lines: HeadlineSegment[][];
  /** Typing starts once this becomes true. */
  start: boolean;
  /** Milliseconds per character. */
  speed?: number;
  /** Pause before the first character (ms). */
  delay?: number;
  className?: string;
}

/** Zero-width lime caret, so showing it never nudges the text. */
function Caret() {
  return (
    <span className="visible relative inline-block h-[0.8em] w-0 align-[-0.06em]">
      <span className="absolute inset-y-0 left-[0.04em] w-[3px] animate-blink-cursor bg-[#C6F432]" />
    </span>
  );
}

/**
 * Centred hero headline whose styled words (e.g. an italic lime accent) type
 * out character by character. The full text is laid out from the start and
 * each character is revealed in place, so lines can wrap on small screens
 * without anything shifting while typing. Screen readers get the full text at once.
 */
export function HeroHeadline({ lines, start, speed = 48, delay = 250, className }: HeroHeadlineProps) {
  const prefersReducedMotion = useReducedMotion();
  const total = lines.reduce((sum, line) => sum + line.reduce((s, seg) => s + seg.text.length, 0), 0);
  const [count, setCount] = useState(0);
  const shown = prefersReducedMotion ? total : count;
  const typing = start && shown < total;

  useEffect(() => {
    if (!start || prefersReducedMotion || count >= total) return undefined;
    const timer = window.setTimeout(() => setCount((c) => c + 1), count === 0 ? delay : speed);
    return () => window.clearTimeout(timer);
  }, [start, prefersReducedMotion, count, total, speed, delay]);

  const fullText = lines.map((line) => line.map((seg) => seg.text).join('')).join(' ');

  let index = 0;
  const renderChars = (text: string): ReactNode[] =>
    Array.from(text).map((char) => {
      const i = index++;
      return (
        <span key={i} className={i < shown ? undefined : 'invisible'}>
          {typing && i === shown && <Caret />}
          {char}
        </span>
      );
    });

  return (
    <h1 className={cn('font-display text-center', className)}>
      <span className="sr-only">{fullText}</span>
      <span aria-hidden="true">
        {lines.map((line, lineIndex) => (
          <span key={lineIndex} className="block">
            {line.map((seg, segIndex) => (
              <span key={segIndex} className={seg.className}>
                {renderChars(seg.text)}
              </span>
            ))}
          </span>
        ))}
      </span>
    </h1>
  );
}
