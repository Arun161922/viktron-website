import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { TypingAnimation } from './ui/typing-animation';
import {
  INTRO_BRAND,
  INTRO_BRAND_CHAR_MS,
  INTRO_BRAND_DELAY_MS,
  INTRO_CHAR_MS,
  INTRO_GREETING,
  INTRO_HOLD_MS,
  INTRO_START_MS,
  INTRO_TAGLINE,
  INTRO_TAGLINE_CHAR_MS,
  INTRO_VISIBLE_MS,
  isIntroPending,
  markIntroDone,
} from '../lib/intro';
import {
  enableTypingSound,
  isTypingSoundMuted,
  playKeyClick,
  setTypingSoundMuted,
} from '../lib/typing-sound';
import { cn } from '../lib/utils';

/** Safety net: the overlay always leaves, even on a slow first load that delays the animation. */
const INTRO_MAX_MS = INTRO_VISIBLE_MS + 4000;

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
  const [brandTyped, setBrandTyped] = useState(false);
  const [taglineTyped, setTaglineTyped] = useState(false);
  const [markDrawn, setMarkDrawn] = useState(false);
  const [soundOn, setSoundOn] = useState(false);

  // Typing sound starts by itself where the browser allows it; otherwise the
  // "Tap for sound" button unlocks it with the visitor's tap.
  useEffect(() => {
    if (!visible || isTypingSoundMuted()) return;
    let cancelled = false;
    void enableTypingSound().then((on) => {
      if (!cancelled) setSoundOn(on);
    });
    return () => {
      cancelled = true;
    };
  }, [visible]);

  const toggleSound = () => {
    if (soundOn) {
      setTypingSoundMuted(true);
      setSoundOn(false);
      return;
    }
    setTypingSoundMuted(false);
    void enableTypingSound().then(setSoundOn);
  };

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => setVisible(false), INTRO_MAX_MS);
    // The website waits behind the black screen: no scrolling until it lifts,
    // and since it plays on every visit, a click (or Esc / Enter / Space) skips
    // it. The sound button is the exception: using it never skips the intro.
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    const onSoundButton = (target: EventTarget | null) =>
      target instanceof Element && target.closest('[data-intro-sound]') !== null;
    const onPointerDown = (event: PointerEvent) => {
      if (!onSoundButton(event.target)) setVisible(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (onSoundButton(event.target)) return;
      if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') setVisible(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.clearTimeout(timer);
      root.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [visible]);

  useEffect(() => {
    if (!visible) markIntroDone();
  }, [visible]);

  // Fade out once the logo has drawn and its text is typed, after a moment to read it
  useEffect(() => {
    if (!visible || !taglineTyped || !markDrawn) return;
    const timer = window.setTimeout(() => setVisible(false), prefersReducedMotion ? 900 : INTRO_HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [visible, taglineTyped, markDrawn, prefersReducedMotion]);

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

            {/* Logo lockup: shield draws itself while the wordmark types beside it */}
            <div className="flex items-center gap-4 sm:gap-6">
              <span className="flex h-[84px] w-[73px] items-center justify-center sm:h-[128px] sm:w-[111px]">
                {greetingTyped && (
                  <BrandMark animate className="h-full" onDrawn={() => setMarkDrawn(true)} />
                )}
              </span>
              <span className="flex flex-col">
                <TypedLine
                  text={INTRO_BRAND}
                  speed={INTRO_BRAND_CHAR_MS}
                  delay={INTRO_BRAND_DELAY_MS}
                  start={greetingTyped}
                  onComplete={() => setBrandTyped(true)}
                  className="font-display text-[46px] font-extrabold leading-none tracking-[0.01em] text-white sm:text-[72px]"
                />
                <TypedLine
                  text={INTRO_TAGLINE}
                  speed={INTRO_TAGLINE_CHAR_MS}
                  start={brandTyped}
                  onComplete={() => setTaglineTyped(true)}
                  className="mt-2 font-display text-[19px] font-medium leading-none text-[#C6F432] sm:mt-3 sm:text-[29.5px]"
                />
              </span>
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

          {!prefersReducedMotion && (
            <button
              type="button"
              data-intro-sound
              onClick={toggleSound}
              aria-pressed={soundOn}
              aria-label={soundOn ? 'Mute typing sound' : 'Turn on typing sound'}
              className="absolute bottom-6 right-6 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 font-display text-[12px] font-semibold text-white/70 transition-colors hover:border-white/30 hover:text-white sm:bottom-8 sm:right-8"
            >
              {soundOn ? (
                <Volume2 aria-hidden="true" className="h-4 w-4 text-[#C6F432]" />
              ) : (
                <VolumeX aria-hidden="true" className="h-4 w-4" />
              )}
              {soundOn ? 'Sound on' : 'Tap for sound'}
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
