import { useEffect, useId, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  BRAND_ORANGE,
  BRAND_SQUARE,
  LOGO_HEIGHT,
  LOGO_WIDTH,
  TAGLINE_GLYPHS,
  WORDMARK_HEIGHT,
  WORDMARK_LETTERS,
} from '../lib/brand-logo';
import { cn } from '../lib/utils';

export type LogoTone = 'onDark' | 'onLight';

const INK: Record<LogoTone, string> = { onDark: '#FFFFFF', onLight: '#0B0B0C' };
const CARET = '#C6F432';
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/** Right edge of each tagline glyph, so the typing caret can follow the text. */
const GLYPH_RIGHT = TAGLINE_GLYPHS.map((glyph) =>
  Math.max(...(glyph.d.match(/-?\d*\.?\d+/g) ?? []).filter((_, i) => i % 2 === 0).map(Number)),
);
const TAGLINE_TOP = 192;
const TAGLINE_TEXT = 'TECHNOLOGY & SOLUTIONS';

export interface LogoTiming {
  /** Wait before the first letter rises (ms). */
  delay: number;
  /** Gap between wordmark letters (ms). */
  letterMs: number;
  /** Pause for the orange square to land before the tagline types (ms). */
  squareMs: number;
  /** Gap between tagline characters, spaces included (ms). */
  taglineCharMs: number;
}

export const DEFAULT_LOGO_TIMING: LogoTiming = { delay: 0, letterMs: 90, squareMs: 420, taglineCharMs: 32 };

interface BrandLogoProps {
  tone?: LogoTone;
  /** Include the TECHNOLOGY & SOLUTIONS line under the wordmark. */
  tagline?: boolean;
  className?: string;
  title?: string;
  /** Build the logo up letter by letter instead of showing it at once. */
  animate?: boolean;
  timing?: LogoTiming;
  /** Called as each letter / character appears (the square reports a space). */
  onGlyph?: (char: string) => void;
  /** Called once the whole logo is on screen. */
  onDrawn?: () => void;
}

/**
 * The VIKTRON logo: the wordmark with its orange square full stop, and
 * optionally the tagline. White on dark backgrounds, midnight on light ones.
 */
export function BrandLogo({
  tone = 'onDark',
  tagline = true,
  className,
  title = 'VIKTRON Technology & Solutions',
  animate = false,
  timing = DEFAULT_LOGO_TIMING,
  onGlyph,
  onDrawn,
}: BrandLogoProps) {
  const height = tagline ? LOGO_HEIGHT : WORDMARK_HEIGHT;
  const ink = INK[tone];
  const svgProps = {
    viewBox: `0 0 ${LOGO_WIDTH} ${height}`,
    role: 'img' as const,
    'aria-label': title,
    // Size it with one dimension (e.g. h-[36px] or w-full); aspect-ratio sets the other
    className: cn('block shrink-0 overflow-visible', className),
    style: { aspectRatio: `${LOGO_WIDTH} / ${height}` },
  };

  if (animate) {
    return (
      <AnimatedLogo
        svgProps={svgProps}
        ink={ink}
        tagline={tagline}
        timing={timing}
        onGlyph={onGlyph}
        onDrawn={onDrawn}
      />
    );
  }

  return (
    <svg {...svgProps}>
      <g fill={ink} fillRule="evenodd">
        {WORDMARK_LETTERS.map((letter) => (
          <path key={letter.char} d={letter.d} />
        ))}
      </g>
      <rect x={BRAND_SQUARE.x} y={BRAND_SQUARE.y} width={BRAND_SQUARE.size} height={BRAND_SQUARE.size} fill={BRAND_ORANGE} />
      {tagline && (
        <g fill={ink} fillRule="evenodd">
          {TAGLINE_GLYPHS.map((glyph, i) => (
            <path key={i} d={glyph.d} />
          ))}
        </g>
      )}
    </svg>
  );
}

interface AnimatedLogoProps {
  svgProps: React.SVGProps<SVGSVGElement>;
  ink: string;
  tagline: boolean;
  timing: LogoTiming;
  onGlyph?: (char: string) => void;
  onDrawn?: () => void;
}

/**
 * Letters rise out of a slot one after another (each one a key click), the
 * orange square drops into place, then the tagline types out behind a caret.
 */
function AnimatedLogo({ svgProps, ink, tagline, timing, onGlyph, onDrawn }: AnimatedLogoProps) {
  const reduceMotion = useReducedMotion();
  const clipId = `${useId().replace(/[^a-zA-Z0-9_-]/g, '')}-slot`;
  const letters = WORDMARK_LETTERS.length;
  const tagChars = tagline ? TAGLINE_TEXT.length : 0;
  const totalSteps = letters + 1 + tagChars;
  const [step, setStep] = useState(reduceMotion ? totalSteps : 0);

  const onGlyphRef = useRef(onGlyph);
  const onDrawnRef = useRef(onDrawn);
  onGlyphRef.current = onGlyph;
  onDrawnRef.current = onDrawn;

  const { delay, letterMs, squareMs, taglineCharMs } = timing;
  useEffect(() => {
    if (reduceMotion) {
      setStep(totalSteps);
      onDrawnRef.current?.();
      return undefined;
    }
    const timers: number[] = [];
    const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
    let t = delay;
    WORDMARK_LETTERS.forEach((letter, i) => {
      at(t, () => {
        setStep(i + 1);
        onGlyphRef.current?.(letter.char);
      });
      t += letterMs;
    });
    t += letterMs; // let the N settle before the full stop lands
    at(t, () => {
      setStep(letters + 1);
      onGlyphRef.current?.(' ');
    });
    t += squareMs;
    for (let i = 0; i < tagChars; i++) {
      const char = TAGLINE_TEXT[i];
      at(t, () => {
        setStep(letters + 2 + i);
        onGlyphRef.current?.(char);
      });
      t += taglineCharMs;
    }
    at(t + 220, () => onDrawnRef.current?.());
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [reduceMotion, delay, letterMs, squareMs, taglineCharMs, letters, tagChars, totalSteps]);

  const lettersShown = Math.min(step, letters);
  const squareShown = step > letters;
  const typedChars = Math.max(0, step - letters - 1);
  const glyphsShown = TAGLINE_TEXT.slice(0, typedChars).replace(/ /g, '').length;
  const typing = tagline && squareShown && typedChars < tagChars;
  const caretX = glyphsShown > 0 ? GLYPH_RIGHT[glyphsShown - 1] + 8 : 0;
  const instant = reduceMotion ? { duration: 0 } : undefined;

  return (
    <svg {...svgProps}>
      <defs>
        {/* The slot the letters rise out of: nothing shows below the baseline */}
        <clipPath id={clipId}>
          <rect x={-40} y={-60} width={LOGO_WIDTH + 80} height={WORDMARK_HEIGHT + 60} />
        </clipPath>
      </defs>

      <g clipPath={`url(#${clipId})`} fill={ink} fillRule="evenodd">
        {WORDMARK_LETTERS.map((letter, i) => (
          <motion.path
            key={letter.char}
            d={letter.d}
            initial={{ y: WORDMARK_HEIGHT + 20, opacity: 0 }}
            animate={i < lettersShown ? { y: 0, opacity: 1 } : { y: WORDMARK_HEIGHT + 20, opacity: 0 }}
            transition={instant ?? { duration: 0.5, ease: EASE_OUT }}
          />
        ))}
      </g>

      {/* Orange full stop: a soft flash, then the square snaps in */}
      <motion.rect
        x={BRAND_SQUARE.x}
        y={BRAND_SQUARE.y}
        width={BRAND_SQUARE.size}
        height={BRAND_SQUARE.size}
        fill={BRAND_ORANGE}
        style={{ transformBox: 'fill-box', transformOrigin: 'center', filter: 'blur(14px)' }}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={squareShown && !reduceMotion ? { opacity: [0, 0.9, 0], scale: [0.6, 2.4, 3] } : { opacity: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      />
      <motion.rect
        x={BRAND_SQUARE.x}
        y={BRAND_SQUARE.y}
        width={BRAND_SQUARE.size}
        height={BRAND_SQUARE.size}
        fill={BRAND_ORANGE}
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        initial={{ opacity: 0, scale: 0, rotate: -90 }}
        animate={squareShown ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0, rotate: -90 }}
        transition={instant ?? { type: 'spring', stiffness: 380, damping: 15 }}
      />

      {tagline && (
        <g fill={ink} fillRule="evenodd">
          {TAGLINE_GLYPHS.map((glyph, i) => (
            <motion.path
              key={i}
              d={glyph.d}
              initial={{ opacity: 0 }}
              animate={{ opacity: i < glyphsShown ? 1 : 0 }}
              transition={instant ?? { duration: 0.1 }}
            />
          ))}
        </g>
      )}

      {typing && <rect x={caretX} y={TAGLINE_TOP} width={5} height={LOGO_HEIGHT - TAGLINE_TOP + 2} fill={CARET} />}
    </svg>
  );
}
