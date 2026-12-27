/**
 * VIKTRON shield mark, traced from the official logo: a chevron-topped shield
 * cut by a heartbeat line whose centre dips into a "V".
 *
 * Coordinates are in the logo's own space; render with BRAND_MARK_VIEWBOX.
 * Shared by the SVG component (BrandMark) and the canvas team cards.
 */
export const BRAND_MARK_VIEWBOX = { x: 100, y: 433, width: 300, height: 345 } as const;

/** Vertical centre line the two-tone split runs along. */
export const BRAND_MARK_SPLIT_X = 250;

/** Upper band of the shield: chevron top and two short sides. */
export const SHIELD_TOP_PATH =
  'M112 583 L102 487 L250 435 L398 487 L388 583 L365 583 L373 505 L250 460 L127 505 L135 583 Z';

/** Heartbeat line crossing the shield, dipping into a V below the baseline. */
export const SHIELD_PULSE_PATH =
  'M117 599 L187 599 L212 518 L250 640 L288 518 L313 599 L383 599 L380 618 L300 618 L288 578 L250 702 L212 578 L200 618 L120 618 Z';

/** Lower arms of the shield, curving in to the point. */
export const SHIELD_BOTTOM_PATH =
  'M127 632 L154 632 Q176.3 698.8 250 748 Q323.7 698.8 346 632 L373 632 Q337.4 723.6 250 776 Q162.6 723.6 127 632 Z';

export type BrandTone = 'onDark' | 'onLight' | 'onLime';

/** Left/right colours of the two-tone mark for each background. */
export const BRAND_TONES: Record<BrandTone, { left: string; right: string }> = {
  // Reversed logo for the midnight site theme
  onDark: { left: '#FFFFFF', right: '#A9AFB8' },
  // Original logo colours (navy / slate) for white backgrounds
  onLight: { left: '#12294A', right: '#486A85' },
  // On lime surfaces, e.g. the team pass header
  onLime: { left: '#0B0B0C', right: 'rgba(11, 11, 12, 0.62)' },
};
