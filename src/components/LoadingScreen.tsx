import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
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
import {
  enableTypingSound,
  isTypingSoundMuted,
  playKeyClick,
  setTypingSoundMuted,
} from '../lib/typing-sound';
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

/**
 * - checking: silently asks the browser whether sound may play yet
 * - gate: it may not, so a "Click to enter" screen waits for the visitor's
 *   click, which unlocks the typing sound
 * - playing: the greeting types and the logo builds, with key clicks
 */
type IntroPhase = 'checking' | 'gate' | 'playing';

const prefersReducedMotionNow = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export function LoadingScreen() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(isIntroPending);
  // No gate when there is nothing to hear: reduced motion (no typing) or a visitor who muted it
  const [phase, setPhase] = useState<IntroPhase>(() =>
    prefersReducedMotionNow() || isTypingSoundMuted() ? 'playing' : 'checking',
  );
  const [greetingTyped, setGreetingTyped] = useState(false);
  const [logoDrawn, setLogoDrawn] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const playing = phase === 'playing';

  // Where the browser already allows sound the intro starts straight away;
  // otherwise it waits behind the "Click to enter" gate.
  useEffect(() => {
    if (!visible || phase !== 'checking') return;
    let cancelled = false;
    void enableTypingSound().then((on) => {
      if (cancelled) return;
      setSoundOn(on);
      setPhase(on ? 'playing' : 'gate');
    });
    return () => {
      cancelled = true;
    };
  }, [visible, phase]);

  /** The visitor's click: unlock audio inside the gesture, then start the intro. */
  const enter = () => {
    void enableTypingSound().then(setSoundOn);
    setPhase('playing');
  };

  const toggleSound = () => {
    if (soundOn) {
      setTypingSoundMuted(true);
      setSoundOn(false);
      return;
    }
    setTypingSoundMuted(false);
    void enableTypingSound().then(setSoundOn);
  };

  // The website waits behind the black screen: no scrolling until it lifts.
  // Esc (or the Skip button) skips the intro; clicks elsewhere never do.
  useEffect(() => {
    if (!visible) return;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setVisible(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      root.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [visible]);

  // Safety net once the intro runs: the overlay always leaves, even if a slow load stalls the animation
  useEffect(() => {
    if (!visible || !playing) return;
    const timer = window.setTimeout(() => setVisible(false), INTRO_MAX_MS);
    return () => window.clearTimeout(timer);
  }, [visible, playing]);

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
          <AnimatePresence mode="wait">
            {phase === 'gate' && <EnterGate key="gate" onEnter={enter} />}

            {playing && (
              <motion.div
                key="intro"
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
            )}
          </AnimatePresence>

          {phase !== 'checking' && (
            <button
              type="button"
              onClick={() => setVisible(false)}
              className="absolute bottom-6 left-6 cursor-pointer rounded-full px-3 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/40 transition-colors hover:text-white sm:bottom-8 sm:left-8"
            >
              Skip intro
            </button>
          )}

          {playing && !prefersReducedMotion && (
            <button
              type="button"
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
              {soundOn ? 'Sound on' : 'Sound off'}
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Full-screen "Click to enter" prompt. The click is what lets the browser play
 * the typing sound, so the intro behind it is heard every time.
 */
function EnterGate({ onEnter }: { onEnter: () => void }) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    buttonRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <motion.button
      ref={buttonRef}
      type="button"
      onClick={onEnter}
      aria-label="Enter the VIKTRON website with sound"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group absolute inset-0 flex cursor-pointer flex-col items-center justify-center gap-7 outline-none"
    >
      <span className="relative flex h-24 w-24 items-center justify-center">
        {[0, 1].map((ring) => (
          <motion.span
            key={ring}
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-[#C6F432]/70"
            initial={{ scale: 1, opacity: 0.7 }}
            animate={{ scale: 1.9, opacity: 0 }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut', delay: ring * 1.1 }}
          />
        ))}
        <span className="relative flex h-24 w-24 items-center justify-center rounded-full border border-[#C6F432] bg-[#C6F432]/10 text-[#C6F432] shadow-[0_0_40px_rgba(198,244,50,0.25)] transition-colors group-hover:bg-[#C6F432] group-hover:text-[#0B0B0C] group-focus-visible:bg-[#C6F432] group-focus-visible:text-[#0B0B0C]">
          <Volume2 aria-hidden="true" className="h-9 w-9" />
        </span>
      </span>
      <span className="flex flex-col items-center gap-2.5">
        <span className="font-display text-[22px] font-semibold tracking-[-0.01em] text-white sm:text-[26px]">
          Click to enter
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
          Turn your sound on
        </span>
      </span>
    </motion.button>
  );
}
