import { useEffect, useState } from 'react';
import { appPathname } from './base-path';

/** Text typed on the intro screen: the greeting, then the logo wordmark and tagline. */
export const INTRO_GREETING = 'Hello, welcome to';
export const INTRO_BRAND = 'VIKTRON';
export const INTRO_TAGLINE = 'Technology & Solutions';

/** Pause before the first character appears (ms). */
export const INTRO_START_MS = 300;
/** Time to type each greeting character (ms). */
export const INTRO_CHAR_MS = 45;
/** Gap after the greeting while the shield starts drawing, before the wordmark types (ms). */
export const INTRO_BRAND_DELAY_MS = 450;
/** Time to type each wordmark / tagline character (ms). */
export const INTRO_BRAND_CHAR_MS = 75;
export const INTRO_TAGLINE_CHAR_MS = 32;
/** How long the finished logo stays readable before the overlay fades (ms). */
export const INTRO_HOLD_MS = 700;

/** How long the intro overlay stays up before fading (ms). */
export const INTRO_VISIBLE_MS =
  INTRO_START_MS +
  INTRO_GREETING.length * INTRO_CHAR_MS +
  INTRO_BRAND_DELAY_MS +
  INTRO_BRAND.length * INTRO_BRAND_CHAR_MS +
  INTRO_TAGLINE.length * INTRO_TAGLINE_CHAR_MS +
  INTRO_HOLD_MS;

const INTRO_DONE_EVENT = 'viktron:intro-done';
let introFinished = false;

/** Called by LoadingScreen as the overlay starts to lift (or right away when it is skipped). */
export function markIntroDone() {
  if (introFinished) return;
  introFinished = true;
  window.dispatchEvent(new Event(INTRO_DONE_EVENT));
}

/** True once the intro overlay has lifted, so content beneath can start animating. */
export function useIntroDone(): boolean {
  const [done, setDone] = useState(() => introFinished || !isIntroPending());
  useEffect(() => {
    if (done) return undefined;
    if (introFinished) {
      setDone(true);
      return undefined;
    }
    const onDone = () => setDone(true);
    window.addEventListener(INTRO_DONE_EVENT, onDone);
    return () => window.removeEventListener(INTRO_DONE_EVENT, onDone);
  }, [done]);
  return done;
}

/**
 * True while the intro overlay is (about to be) shown. It plays every time the
 * website is opened or reloaded (in-app navigation never reloads the page), but
 * not on the admin dashboard, which is a working tool.
 */
export function isIntroPending(): boolean {
  if (typeof window === 'undefined' || introFinished) return false;
  return !appPathname().startsWith('/admin');
}
