import { useEffect, useRef, useState } from 'react';
import createGlobe, { type COBEOptions } from 'cobe';
import { useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { cn } from '../../lib/utils';

const MOVEMENT_DAMPING = 1400;

export const VIKTRON_GLOBE_CONFIG: COBEOptions = {
  width: 800,
  height: 800,
  onRender: () => {},
  devicePixelRatio: 2,
  phi: 0.4,
  theta: 0.25,
  dark: 1,
  diffuse: 1.15,
  mapSamples: 14000,
  mapBrightness: 5.5,
  baseColor: [62 / 255, 62 / 255, 66 / 255],
  markerColor: [198 / 255, 244 / 255, 50 / 255],
  glowColor: [96 / 255, 120 / 255, 24 / 255],
  markers: [
    // Illustrative global connectivity regions (not physical office locations)
    { location: [40.7128, -74.006], size: 0.045 },
    { location: [51.5074, -0.1278], size: 0.045 },
    { location: [25.2048, 55.2708], size: 0.05 },
    { location: [19.076, 72.8777], size: 0.055 },
    { location: [1.3521, 103.8198], size: 0.045 },
    { location: [35.6762, 139.6503], size: 0.045 },
    { location: [-33.8688, 151.2093], size: 0.04 },
    { location: [-23.5505, -46.6333], size: 0.04 },
    { location: [52.52, 13.405], size: 0.04 },
    { location: [43.6532, -79.3832], size: 0.04 },
  ],
};

export interface GlobeProps {
  /** Additional CSS classes for the container. */
  className?: string;
  /** Cobe WebGL options. */
  config?: COBEOptions;
}

export function Globe({ className, config = VIKTRON_GLOBE_CONFIG }: GlobeProps) {
  const prefersReducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const phiRef = useRef(config.phi ?? 0);
  const widthRef = useRef(0);
  const pointerInteracting = useRef<number | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const r = useMotionValue(0);
  const rs = useSpring(r, {
    mass: 1,
    damping: 30,
    stiffness: 100,
  });

  const updatePointerInteraction = (value: number | null) => {
    pointerInteracting.current = value;
    if (canvasRef.current) {
      canvasRef.current.style.cursor = value !== null ? 'grabbing' : 'grab';
    }
  };

  const updateMovement = (clientX: number) => {
    if (pointerInteracting.current !== null) {
      const delta = clientX - pointerInteracting.current;
      r.set(r.get() + delta / MOVEMENT_DAMPING);
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');

    if (!gl) {
      setWebglUnavailable(true);
      return;
    }

    const onResize = () => {
      if (canvas) {
        widthRef.current = Math.max(200, canvas.offsetWidth);
      }
    };

    window.addEventListener('resize', onResize);
    onResize();

    const globe = createGlobe(canvas, {
      ...config,
      width: widthRef.current * 2,
      height: widthRef.current * 2,
      onRender: (state) => {
        if (!pointerInteracting.current && !prefersReducedMotion) {
          phiRef.current += 0.0045;
        }
        state.phi = phiRef.current + rs.get();
        config.onRender(state);
        state.width = widthRef.current * 2;
        state.height = widthRef.current * 2;
      },
    });

    const revealTimer = window.setTimeout(() => {
      if (canvas) canvas.style.opacity = '1';
    }, 0);

    return () => {
      window.clearTimeout(revealTimer);
      globe.destroy();
      window.removeEventListener('resize', onResize);
    };
  }, [rs, config, prefersReducedMotion]);

  if (webglUnavailable) {
    return (
      <div
        aria-label="Global digital reach illustration"
        className={cn(
          'relative mx-auto flex aspect-square w-full items-center justify-center rounded-full border border-white/14 bg-white/5 text-center text-[13px] text-[#C6F432]',
          className,
        )}
      >
        Serving clients worldwide
      </div>
    );
  }

  return (
    <div
      className={cn(
        'relative mx-auto aspect-square w-full select-none',
        className,
      )}
    >
      <canvas
        aria-label="Interactive 3D globe illustrating remote digital collaboration worldwide. Drag to rotate."
        role="img"
        className="size-full cursor-grab opacity-0 transition-opacity duration-500 contain-[layout_paint_size]"
        ref={canvasRef}
        onPointerDown={(e) => {
          pointerInteracting.current = e.clientX;
          updatePointerInteraction(e.clientX);
        }}
        onPointerUp={() => updatePointerInteraction(null)}
        onPointerOut={() => updatePointerInteraction(null)}
        onMouseMove={(e) => updateMovement(e.clientX)}
        onTouchMove={(e) => e.touches[0] && updateMovement(e.touches[0].clientX)}
      />
    </div>
  );
}
