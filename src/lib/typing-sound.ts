/**
 * Synthesised keyboard clicks for typed text (Web Audio API, no audio files).
 *
 * Browsers only let a page make sound after the visitor has interacted with it,
 * so `enableTypingSound()` tries to start audio and reports whether it may play;
 * call it again from a click or key press to unlock it for certain.
 */

const MUTED_KEY = 'viktron_typing_sound_muted';

let context: AudioContext | null = null;
let noise: AudioBuffer | null = null;
let muted = readMuted();

function readMuted() {
  try {
    return typeof window !== 'undefined' && window.localStorage.getItem(MUTED_KEY) === '1';
  } catch {
    return false;
  }
}

function getContext(): AudioContext | null {
  if (context) return context;
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  context = new Ctor();
  // A short burst of white noise is the body of every click
  const length = Math.floor(context.sampleRate * 0.06);
  noise = context.createBuffer(1, length, context.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
  return context;
}

/** True when clicks will actually be heard. */
export function isTypingSoundOn() {
  return !muted && context?.state === 'running';
}

/** True when the visitor has switched the sound off. */
export function isTypingSoundMuted() {
  return muted;
}

/**
 * Starts (or unlocks) audio. Resolves to whether sound can now play: false while
 * the browser still waits for a gesture, or when the visitor has muted it.
 */
export async function enableTypingSound(): Promise<boolean> {
  const ctx = getContext();
  if (!ctx) return false;
  if (ctx.state !== 'running') {
    // iOS Safari only fully unlocks audio once something plays inside the tap itself
    const silent = ctx.createBufferSource();
    silent.buffer = ctx.createBuffer(1, 1, ctx.sampleRate);
    silent.connect(ctx.destination);
    silent.start();
    try {
      // Settles once audio may play; a browser that is still waiting for a click
      // may leave it pending, so do not wait on it for long.
      await Promise.race([ctx.resume(), new Promise((resolve) => window.setTimeout(resolve, 250))]);
    } catch {
      return false;
    }
  }
  return isTypingSoundOn();
}

export function setTypingSoundMuted(value: boolean) {
  muted = value;
  try {
    window.localStorage.setItem(MUTED_KEY, value ? '1' : '0');
  } catch {
    // Storage unavailable: the choice lasts for this visit only
  }
}

/** Plays one key click; spaces get the deeper thock of a space bar. */
export function playKeyClick(char = 'a') {
  if (muted || !context || context.state !== 'running' || !noise) return;
  const ctx = context;
  const now = ctx.currentTime;
  const space = char === ' ';
  const level = (space ? 0.2 : 0.16) * (0.8 + Math.random() * 0.4);

  // Click: band-passed noise with a very fast decay
  const source = ctx.createBufferSource();
  source.buffer = noise;
  source.playbackRate.value = 0.9 + Math.random() * 0.25;
  const band = ctx.createBiquadFilter();
  band.type = 'bandpass';
  band.frequency.value = (space ? 1300 : 2400) + Math.random() * 900;
  band.Q.value = 1.1;
  const clickGain = ctx.createGain();
  clickGain.gain.setValueAtTime(0.0001, now);
  clickGain.gain.exponentialRampToValueAtTime(level, now + 0.002);
  clickGain.gain.exponentialRampToValueAtTime(0.0001, now + (space ? 0.06 : 0.035));
  source.connect(band).connect(clickGain).connect(ctx.destination);
  source.start(now);
  source.stop(now + 0.07);

  // Thock: a short low body under the click, like the key bottoming out
  const body = ctx.createOscillator();
  body.type = 'triangle';
  body.frequency.setValueAtTime((space ? 150 : 210) + Math.random() * 40, now);
  body.frequency.exponentialRampToValueAtTime(90, now + 0.03);
  const bodyGain = ctx.createGain();
  bodyGain.gain.setValueAtTime(0.0001, now);
  bodyGain.gain.exponentialRampToValueAtTime(level * 0.6, now + 0.003);
  bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
  body.connect(bodyGain).connect(ctx.destination);
  body.start(now);
  body.stop(now + 0.05);
}
