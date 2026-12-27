import { useEffect, useId, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  BRAND_MARK_SPLIT_X,
  BRAND_MARK_VIEWBOX,
  BRAND_TONES,
  SHIELD_BOTTOM_PATH,
  SHIELD_PULSE_PATH,
  SHIELD_TOP_PATH,
  type BrandTone,
} from '../lib/brand-mark';
import { cn } from '../lib/utils';

interface BrandMarkProps {
  tone?: BrandTone;
  /**
   * Draw the mark in: the shield outline traces itself, the fill settles,
   * then a lime pulse runs along the heartbeat line.
   */
  animate?: boolean;
  /** Seconds before the draw-in starts. */
  delay?: number;
  /** Size it with a height class; the width follows the logo's proportions. */
  className?: string;
  /** Accessible name. Without one the mark is decorative. */
  title?: string;
  /** Called once the draw-in has finished (right away when not animating). */
  onDrawn?: () => void;
}

const { x: VB_X, y: VB_Y, width: VB_W, height: VB_H } = BRAND_MARK_VIEWBOX;
const LIME = '#C6F432';
const EASE_DRAW = [0.65, 0, 0.35, 1] as const;

/** Durations of the draw-in, in seconds from `delay`. */
const OUTLINE_S = 0.75;
const FILL_AT = 0.55;
const PULSE_AT = 0.5;
const PULSE_S = 0.8;
const GLOW_AT = PULSE_AT + PULSE_S - 0.15;
const GLOW_S = 0.7;

export function BrandMark({ tone = 'onDark', animate = false, delay = 0, className, title, onDrawn }: BrandMarkProps) {
  const prefersReducedMotion = useReducedMotion();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const colors = BRAND_TONES[tone];
  const fillId = `bm-fill-${uid}`;
  const revealId = `bm-reveal-${uid}`;
  const pulseClipId = `bm-pulse-${uid}`;
  const scanId = `bm-scan-${uid}`;
  const glowId = `bm-glow-${uid}`;

  const drawIn = animate && !prefersReducedMotion;
  const fill = `url(#${fillId})`;

  const onDrawnRef = useRef(onDrawn);
  onDrawnRef.current = onDrawn;
  const drawnRef = useRef(false);
  const finishDraw = () => {
    if (drawnRef.current) return;
    drawnRef.current = true;
    onDrawnRef.current?.();
  };
  // A static mark is "drawn" as soon as it mounts
  useEffect(() => {
    if (!drawIn) finishDraw();
  }, [drawIn]);

  return (
    <svg
      viewBox={`${VB_X} ${VB_Y} ${VB_W} ${VB_H}`}
      xmlns="http://www.w3.org/2000/svg"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={cn('aspect-[300/345] w-auto shrink-0 overflow-visible', className)}
    >
      <defs>
        {/* Hard two-tone split down the centre, as in the logo */}
        <linearGradient id={fillId} gradientUnits="userSpaceOnUse" x1={VB_X} y1="0" x2={VB_X + VB_W} y2="0">
          <stop offset={(BRAND_MARK_SPLIT_X - VB_X) / VB_W} stopColor={colors.left} />
          <stop offset={(BRAND_MARK_SPLIT_X - VB_X) / VB_W} stopColor={colors.right} />
        </linearGradient>
        {drawIn && (
          <>
            <clipPath id={revealId}>
              <motion.rect
                x={VB_X}
                y={VB_Y}
                height={VB_H}
                initial={{ width: 0 }}
                animate={{ width: VB_W }}
                transition={{ delay: delay + PULSE_AT, duration: PULSE_S, ease: 'easeInOut' }}
              />
            </clipPath>
            <clipPath id={pulseClipId}>
              <path d={SHIELD_PULSE_PATH} />
            </clipPath>
            <linearGradient id={scanId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor={LIME} stopOpacity="0" />
              <stop offset="1" stopColor={LIME} stopOpacity="1" />
            </linearGradient>
            <filter id={glowId} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="9" />
            </filter>
          </>
        )}
      </defs>

      {drawIn ? (
        <>
          {/* Shield: the outline traces itself, then the fill settles in */}
          {[SHIELD_TOP_PATH, SHIELD_BOTTOM_PATH].map((d, i) => (
            <g key={d}>
              <motion.path
                d={d}
                fill="none"
                stroke={colors.left}
                strokeWidth={3.5}
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 1 }}
                animate={{ pathLength: [0, 1, 1], opacity: [1, 1, 0] }}
                transition={{
                  delay: delay + i * 0.12,
                  duration: OUTLINE_S + 0.45,
                  times: [0, OUTLINE_S / (OUTLINE_S + 0.45), 1],
                  ease: EASE_DRAW,
                }}
              />
              <motion.path
                d={d}
                fill={fill}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: delay + FILL_AT + i * 0.12, duration: 0.45, ease: 'easeOut' }}
              />
            </g>
          ))}

          {/* Heartbeat: revealed left to right behind a lime scan head */}
          <path d={SHIELD_PULSE_PATH} fill={fill} clipPath={`url(#${revealId})`} />
          <g clipPath={`url(#${pulseClipId})`}>
            <motion.rect
              y={VB_Y}
              width={70}
              height={VB_H}
              fill={`url(#${scanId})`}
              initial={{ x: VB_X - 70, opacity: 1 }}
              animate={{ x: VB_X + VB_W, opacity: [1, 1, 0] }}
              transition={{ delay: delay + PULSE_AT, duration: PULSE_S + 0.1, ease: 'easeInOut' }}
            />
          </g>
          <motion.path
            d={SHIELD_PULSE_PATH}
            fill={LIME}
            filter={`url(#${glowId})`}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.85, 0] }}
            transition={{ delay: delay + GLOW_AT, duration: GLOW_S, ease: 'easeOut' }}
            onAnimationComplete={finishDraw}
          />
        </>
      ) : (
        <>
          <path d={SHIELD_TOP_PATH} fill={fill} />
          <path d={SHIELD_PULSE_PATH} fill={fill} />
          <path d={SHIELD_BOTTOM_PATH} fill={fill} />
        </>
      )}
    </svg>
  );
}
