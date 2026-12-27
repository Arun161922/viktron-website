import type { ReactNode } from 'react';
import React, {
  createContext,
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
} from 'react';
import confetti from 'canvas-confetti';
import type {
  CreateTypes as ConfettiInstance,
  GlobalOptions as ConfettiGlobalOptions,
  Options as ConfettiOptions,
} from 'canvas-confetti';

/**
 * NOTE: `useWorker` defaults to false everywhere in this file. canvas-confetti's
 * worker is created from a blob: URL, which the server's Content-Security-Policy
 * (`script-src 'self'`) blocks in production.
 */

export const VIKTRON_CONFETTI_COLORS = ['#C6F432', '#FFFFFF', '#E2FA8C', '#9BC21E', '#F4FFD6'];

export type ConfettiRef = {
  /** Imperatively triggers a confetti burst on the canvas. */
  fire: (options?: ConfettiOptions) => Promise<void> | void;
};

type Props = React.ComponentPropsWithRef<'canvas'> & {
  /** Default options for automatic or imperative confetti triggers. */
  options?: ConfettiOptions;
  /** Global options passed to `canvas-confetti.create()`. */
  globalOptions?: ConfettiGlobalOptions;
  /** Prevents automatic confetti firing on component mount. */
  manualstart?: boolean;
  /** Content to render inside the component. */
  children?: ReactNode;
};

const ConfettiContext = createContext<ConfettiRef | null>(null);

const ConfettiComponent = forwardRef<ConfettiRef, Props>((props, ref) => {
  const {
    options,
    globalOptions = { resize: true, useWorker: false },
    manualstart = false,
    children,
    className,
    ...rest
  } = props;

  const canvasNodeRef = useRef<HTMLCanvasElement | null>(null);
  const instanceRef = useRef<ConfettiInstance | null>(null);
  const optionsRef = useRef(options);
  const globalOptionsRef = useRef(globalOptions);

  useEffect(() => {
    optionsRef.current = options;
  }, [options]);

  useEffect(() => {
    globalOptionsRef.current = globalOptions;
  }, [globalOptions]);

  useEffect(() => {
    if (canvasNodeRef.current && !instanceRef.current) {
      instanceRef.current = confetti.create(canvasNodeRef.current, {
        resize: true,
        useWorker: false,
        ...globalOptionsRef.current,
      });
    }
    return () => {
      instanceRef.current?.reset();
      instanceRef.current = null;
    };
  }, []);

  const fire = useCallback(async (opts: ConfettiOptions = {}) => {
    try {
      await instanceRef.current?.({ ...optionsRef.current, ...opts });
    } catch (error) {
      console.error('Confetti error:', error);
    }
  }, []);

  const api = useMemo<ConfettiRef>(() => ({ fire }), [fire]);

  useImperativeHandle(ref, () => api, [api]);

  useEffect(() => {
    if (!manualstart) void fire();
  }, [manualstart, fire]);

  return (
    <ConfettiContext.Provider value={api}>
      <canvas ref={canvasNodeRef} className={className} {...rest} />
      {children}
    </ConfettiContext.Provider>
  );
});

ConfettiComponent.displayName = 'Confetti';

export const Confetti = ConfettiComponent;

// ---------------------------------------------------------------------------
// Full-screen celebration helper (library-managed canvas, no worker)
// ---------------------------------------------------------------------------

let screenInstance: ConfettiInstance | null = null;

function getScreenConfetti(): ConfettiInstance {
  if (!screenInstance) {
    screenInstance = confetti.create(undefined, { resize: true, useWorker: false });
  }
  return screenInstance;
}

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Fills the screen with brand-coloured confetti: a burst from `originEl`
 * (e.g. the submit button) plus two side cannons. Skipped for reduced motion.
 */
export function celebrate(originEl?: Element | null, durationMs = 1400) {
  if (typeof window === 'undefined' || prefersReducedMotion()) return;

  const fire = getScreenConfetti();
  const shared: ConfettiOptions = {
    colors: VIKTRON_CONFETTI_COLORS,
    zIndex: 9999,
    disableForReducedMotion: true,
  };

  let origin = { x: 0.5, y: 0.6 };
  if (originEl) {
    const rect = originEl.getBoundingClientRect();
    origin = {
      x: (rect.left + rect.width / 2) / window.innerWidth,
      y: (rect.top + rect.height / 2) / window.innerHeight,
    };
  }

  void fire({ ...shared, particleCount: 110, spread: 80, startVelocity: 45, origin });

  const end = Date.now() + durationMs;
  const frame = () => {
    if (Date.now() > end) return;
    void fire({ ...shared, particleCount: 3, angle: 60, spread: 55, startVelocity: 60, origin: { x: 0, y: 0.65 } });
    void fire({ ...shared, particleCount: 3, angle: 120, spread: 55, startVelocity: 60, origin: { x: 1, y: 0.65 } });
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
