import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BrandLogo, type LogoTiming } from './BrandLogo';
import { LOGO_HEIGHT, LOGO_WIDTH } from '../lib/brand-logo';
import { TypingAnimation } from './ui/typing-animation';
import {
  INTRO_BRAND,
  INTRO_BRAND_CHAR_MS,
  INTRO_BRAND_DELAY_MS,
  INTRO_CHAR_MS,
  INTRO_GREETING,
  INTRO_HOLD_MS,
  INTRO_SQUARE_MS,
  INTRO_START_MS,
  INTRO_TAGLINE,
  INTRO_TAGLINE_CHAR_MS,
  INTRO_VISIBLE_MS,
  isIntroPending,
  markIntroDone,
} from '../lib/intro';
import { enableTypingSound, playKeyClick } from '../lib/typing-sound';
import { cn } from '../lib/utils';

/** Safety net: the overlay always leaves, even on a slow first load that delays the animation. */
const INTRO_MAX_MS = INTRO_VISIBLE_MS + 4000;

const LOGO_TIMING: LogoTiming = {
  delay: INTRO_BRAND_DELAY_MS,
  letterMs: INTRO_BRAND_CHAR_MS,
  squareMs: INTRO_SQUARE_MS,
  taglineCharMs: INTRO_TAGLINE_CHAR_MS,
};

/** One typed line that reserves its final width, so typing never shifts the layout. */
function TypedLine({
  text,
  speed,
  delay = 0,
  start,
  onComplete,
  className,
}: {
  text: string;
  speed: number;
  delay?: number;
  start: boolean;
  onComplete?: () => void;
  className?: string;
}) {
  // Every typed character makes a key click (when sound is on)
  return (
    <span className={cn('grid', className)}>
      <span className="invisible col-start-1 row-start-1 whitespace-nowrap">{text}</span>
      {start && (
        <TypingAnimation
          startOnView={false}
          delay={delay}
          duration={speed}
          cursorClassName="text-[#C6F432] font-normal"
          onComplete={onComplete}
          onType={playKeyClick}
          className="col-start-1 row-start-1 whitespace-nowrap text-left"
        >
          {text}
        </TypingAnimation>
      )}
    </span>
  );
}

export function LoadingScreen() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(isIntroPending);
  const [greetingTyped, setGreetingTyped] = useState(false);
  const [logoDrawn, setLogoDrawn] = useState(false);

  // The intro starts straight away. Typing sound plays wherever the browser
  // already allows it; where it waits for a gesture, the visitor's first tap,
  // click or key press during the intro switches it on (without skipping).
  // Esc or the Skip button skips the intro.
  useEffect(() => {
    if (!visible) return;
    void enableTypingSound();
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    const unlockSound = () => void enableTypingSound();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setVisible(false);
      else unlockSound();
    };
    const safety = window.setTimeout(() => setVisible(false), INTRO_MAX_MS);
    window.addEventListener('pointerdown', unlockSound);
    window.addEventListener('touchend', unlockSound);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(safety);
      root.style.overflow = previousOverflow;
      window.removeEventListener('pointerdown', unlockSound);
      window.removeEventListener('touchend', unlockSound);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [visible]);

  useEffect(() => {
    if (!visible) markIntroDone();
  }, [visible]);

  // Fade out once the logo has built and its tagline is typed, after a moment to read it
  useEffect(() => {
    if (!visible || !logoDrawn) return;
    const timer = window.setTimeout(() => setVisible(false), prefersReducedMotion ? 900 : INTRO_HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [visible, logoDrawn, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label={`${INTRO_GREETING} ${INTRO_BRAND} ${INTRO_TAGLINE}`}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[90] flex cursor-default flex-col items-center justify-center overflow-hidden bg-black px-6 text-white"
        >
          <motion.div
            aria-hidden="true"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center gap-8 sm:gap-10"
          >
            <TypedLine
              text={INTRO_GREETING}
              speed={INTRO_CHAR_MS}
              delay={INTRO_START_MS}
              start
              onComplete={() => setGreetingTyped(true)}
              className="font-display text-[22px] font-semibold tracking-[-0.01em] text-white/80 sm:text-[30px]"
            />

            {/* The logo builds itself: letters rise in, the square lands, the tagline types */}
            <div
              className="w-[min(84vw,340px)] sm:w-[600px]"
              style={{ aspectRatio: `${LOGO_WIDTH} / ${LOGO_HEIGHT}` }}
            >
              {greetingTyped && (
                <BrandLogo
                  animate
                  tone="onDark"
                  timing={LOGO_TIMING}
                  onGlyph={playKeyClick}
                  onDrawn={() => setLogoDrawn(true)}
                  className="w-full"
                />
              )}
            </div>

            <div className="h-[2px] w-44 overflow-hidden bg-white/15">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0.1 : (INTRO_VISIBLE_MS - INTRO_HOLD_MS) / 1000,
                  ease: [0.4, 0, 0.2, 1],
                }}
                className="h-full origin-left bg-[#C6F432]"
              />
            </div>
          </motion.div>

          <button
            type="button"
            onClick={() => setVisible(false)}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 cursor-pointer rounded-full px-3 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/35 transition-colors hover:text-white sm:bottom-8"
          >
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
