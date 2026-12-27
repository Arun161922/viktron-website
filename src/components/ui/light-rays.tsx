import { useMemo, type CSSProperties, type HTMLAttributes, type Ref } from 'react';
import { cn } from '../../lib/utils';

interface LightRaysProps extends HTMLAttributes<HTMLDivElement> {
  /** Ref to the root element. */
  ref?: Ref<HTMLDivElement>;
  /** Total number of animated rays. */
  count?: number;
  /** Base colour of the light. */
  color?: string;
  /** Average seconds each ray takes to sway and breathe through one cycle. */
  speed?: number;
  /** CSS length for the ray height. */
  length?: string;
  /** Where the light comes from: `top` shines down, `bottom` rises up. */
  origin?: 'top' | 'bottom';
  /** Pin the rays to the viewport (a page-wide backdrop) instead of the parent. */
  fixed?: boolean;
  /** Seed for the ray layout, so it is stable between renders and visits. */
  seed?: number;
}

type LightRay = {
  left: number;
  width: number;
  rotate: number;
  swing: number;
  intensity: number;
  duration: number;
  delay: number;
};

/** Small deterministic PRNG (mulberry32). */
function random(seed: number) {
  let t = seed >>> 0;
  return () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function createRays(count: number, cycle: number, seed: number): LightRay[] {
  const rand = random(seed);
  return Array.from({ length: Math.max(0, count) }, (_, index) => {
    // Spread the feet evenly with a little jitter, so the fan has no gaps or clumps
    const slot = (index + 0.5) / count;
    const left = 6 + (slot + (rand() - 0.5) / count) * 88;
    // Rays lean away from the centre, fanning out like light from a source
    const rotate = (left - 50) * 0.55 + (rand() - 0.5) * 14;
    return {
      left,
      width: 5 + rand() * 10,
      rotate,
      swing: 2 + rand() * 3.5,
      intensity: 0.6 + rand() * 0.4,
      duration: cycle * (0.75 + rand() * 0.5),
      delay: rand() * cycle,
    };
  });
}

/**
 * Soft animated light rays (Magic UI Light Rays, rebuilt on CSS animations so
 * it stays cheap enough to run behind a whole page). Rays sway and breathe;
 * with reduced motion they stand still. Decorative: hidden from assistive tech
 * and click-through.
 */
export function LightRays({
  className,
  style,
  count = 7,
  color = 'rgba(198, 244, 50, 0.2)',
  speed = 14,
  length = '70vh',
  origin = 'top',
  fixed = false,
  seed = 7,
  ref,
  ...props
}: LightRaysProps) {
  const rays = useMemo(() => createRays(count, Math.max(speed, 0.1), seed), [count, speed, seed]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-origin={origin}
      className={cn(
        'light-rays pointer-events-none inset-0 isolate overflow-hidden',
        fixed ? 'fixed' : 'absolute rounded-[inherit]',
        className,
      )}
      style={
        {
          '--light-rays-color': color,
          '--light-rays-length': length,
          ...style,
        } as CSSProperties
      }
      {...props}
    >
      <div className="light-rays-glow" />
      {rays.map((ray, index) => (
        <span
          key={index}
          className="light-ray"
          style={
            {
              '--ray-left': `${ray.left}%`,
              '--ray-width': `${ray.width}%`,
              '--ray-rotate': `${ray.rotate}deg`,
              '--ray-swing': `${ray.swing}deg`,
              '--ray-intensity': ray.intensity,
              '--ray-duration': `${ray.duration}s`,
              '--ray-delay': `-${ray.delay}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
