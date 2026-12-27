import type { TeamMember } from '../data/team';
import {
  BRAND_MARK_SPLIT_X,
  BRAND_MARK_VIEWBOX,
  BRAND_TONES,
  SHIELD_BOTTOM_PATH,
  SHIELD_PULSE_PATH,
  SHIELD_TOP_PATH,
} from './brand-mark';

/**
 * Paints the VIKTRON team ID cards (front, back) and the lanyard strap on a
 * canvas, in the site's midnight / white / lime theme, and returns PNG data URLs
 * for the Lanyard component. Results are cached per member.
 */

const W = 1024;
const H = 1440; // matches the 1.6 x 2.25 portrait card
const MIDNIGHT = '#0B0B0C';
const SURFACE = '#151517';
const LIME = '#C6F432';

const MONO = '"JetBrains Mono", ui-monospace, monospace';
const DISPLAY = '"Montserrat", Inter, system-ui, sans-serif';

const SHIELD = [SHIELD_TOP_PATH, SHIELD_PULSE_PATH, SHIELD_BOTTOM_PATH].map((d) => new Path2D(d));

let fontsReady: Promise<unknown> | null = null;

function loadFonts() {
  if (!fontsReady) {
    fontsReady = Promise.allSettled([
      document.fonts.load(`500 30px ${MONO}`),
      document.fonts.load(`800 40px ${DISPLAY}`),
      document.fonts.load(`700 96px ${DISPLAY}`),
      document.fonts.load(`600 34px ${DISPLAY}`),
      document.fonts.load(`italic 700 52px ${DISPLAY}`),
    ]);
  }
  return fontsReady;
}

function createCanvas(width: number, height: number) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2D canvas unavailable');
  return { canvas, ctx };
}

/** Draws the two-tone VIKTRON shield centred on (x, y), `height` px tall. */
function drawMark(ctx: CanvasRenderingContext2D, x: number, y: number, height: number, left: string, right: string) {
  const { x: vx, y: vy, width: vw, height: vh } = BRAND_MARK_VIEWBOX;
  const scale = height / vh;
  ctx.save();
  ctx.translate(x - (vw / 2) * scale, y - height / 2);
  ctx.scale(scale, scale);
  ctx.translate(-vx, -vy);
  for (const [color, from, to] of [
    [left, vx, BRAND_MARK_SPLIT_X],
    [right, BRAND_MARK_SPLIT_X, vx + vw],
  ] as const) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(from, vy, to - from, vh);
    ctx.clip();
    ctx.fillStyle = color;
    for (const path of SHIELD) ctx.fill(path);
    ctx.restore();
  }
  ctx.restore();
}

function roundedRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function drawGrid(ctx: CanvasRenderingContext2D, color: string, step = 64) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  for (let x = step; x < W; x += step) {
    ctx.beginPath();
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, H);
    ctx.stroke();
  }
  for (let y = step; y < H; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(W, y + 0.5);
    ctx.stroke();
  }
}

function fitFont(ctx: CanvasRenderingContext2D, text: string, template: (px: number) => string, start: number, maxWidth: number) {
  let px = start;
  ctx.font = template(px);
  while (px > 40 && ctx.measureText(text).width > maxWidth) {
    px -= 4;
    ctx.font = template(px);
  }
  return px;
}

function loadPhoto(src: string) {
  return new Promise<HTMLImageElement | null>((resolve) => {
    const image = new Image();
    image.decoding = 'async';
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = src;
  });
}

function hashSeed(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

async function paintFront(member: TeamMember) {
  const { canvas, ctx } = createCanvas(W, H);

  ctx.fillStyle = SURFACE;
  ctx.fillRect(0, 0, W, H);
  drawGrid(ctx, 'rgba(255, 255, 255, 0.035)');

  // Lime header band (the card's lanyard slot is punched through it)
  ctx.fillStyle = LIME;
  ctx.fillRect(0, 0, W, 230);
  drawMark(ctx, 106, 166, 70, BRAND_TONES.onLime.left, BRAND_TONES.onLime.right);
  ctx.fillStyle = MIDNIGHT;
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.font = `800 40px ${DISPLAY}`;
  ctx.letterSpacing = '4px';
  ctx.fillText('VIKTRON', 150, 187);
  ctx.textAlign = 'right';
  ctx.font = `500 24px ${MONO}`;
  ctx.letterSpacing = '4px';
  ctx.fillStyle = 'rgba(11, 11, 12, 0.72)';
  ctx.fillText('TEAM PASS', W - 80, 185);

  // Portrait frame
  const size = 440;
  const fx = (W - size) / 2;
  const fy = 300;
  roundedRect(ctx, fx, fy, size, size, 36);
  ctx.fillStyle = MIDNIGHT;
  ctx.fill();
  ctx.save();
  roundedRect(ctx, fx, fy, size, size, 36);
  ctx.clip();
  const photo = member.photo ? await loadPhoto(member.photo) : null;
  if (photo) {
    const scale = Math.max(size / photo.width, size / photo.height);
    const pw = photo.width * scale;
    const ph = photo.height * scale;
    ctx.drawImage(photo, fx + (size - pw) / 2, fy + (size - ph) / 2, pw, ph);
  } else {
    const glow = ctx.createRadialGradient(W / 2, fy + size * 0.55, 10, W / 2, fy + size * 0.55, size * 0.7);
    glow.addColorStop(0, 'rgba(198, 244, 50, 0.16)');
    glow.addColorStop(1, 'rgba(198, 244, 50, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(fx, fy, size, size);
    ctx.fillStyle = '#2A2A2E';
    ctx.beginPath();
    ctx.arc(W / 2, fy + 178, 86, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(W / 2, fy + size + 30, 176, 190, 0, Math.PI, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  roundedRect(ctx, fx, fy, size, size, 36);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Lime viewfinder corners
  ctx.strokeStyle = LIME;
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  const o = 22;
  const l = 48;
  const corners: Array<[number, number, number, number]> = [
    [fx - o, fy - o, 1, 1],
    [fx + size + o, fy - o, -1, 1],
    [fx - o, fy + size + o, 1, -1],
    [fx + size + o, fy + size + o, -1, -1],
  ];
  for (const [cx, cy, dx, dy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx, cy + dy * l);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx + dx * l, cy);
    ctx.stroke();
  }

  // Name and role
  ctx.textAlign = 'center';
  ctx.letterSpacing = '0px';
  ctx.fillStyle = '#FFFFFF';
  fitFont(ctx, member.name, (px) => `700 ${px}px ${DISPLAY}`, 84, W - 160);
  ctx.fillText(member.name, W / 2, 892);
  ctx.fillStyle = LIME;
  ctx.font = `500 30px ${MONO}`;
  ctx.letterSpacing = '6px';
  ctx.fillText(member.role.toUpperCase(), W / 2, 958);

  // Details
  ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.fillRect(80, 1028, W - 160, 2);
  ctx.textAlign = 'left';
  ctx.font = `500 20px ${MONO}`;
  ctx.letterSpacing = '4px';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.fillText('MEMBER ID', 80, 1092);
  ctx.fillText('DEPARTMENT', 560, 1092);
  ctx.letterSpacing = '0px';
  ctx.font = `600 36px ${DISPLAY}`;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText(member.id, 80, 1142);
  ctx.fillText(member.department, 560, 1142);

  // Barcode
  let seed = hashSeed(member.id + member.name);
  const random = () => {
    seed = (seed + 0x6d2b79f5) >>> 0;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  for (let x = 80; x < W - 80; ) {
    const bar = 3 + Math.floor(random() * 3) * 3;
    if (x + bar > W - 80) break;
    ctx.fillRect(x, 1200, bar, 96);
    x += bar + 4 + Math.floor(random() * 3) * 4;
  }

  ctx.font = `500 19px ${MONO}`;
  ctx.letterSpacing = '4px';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
  ctx.fillText('TECHNOLOGY & SOLUTIONS', 80, 1350);
  ctx.textAlign = 'right';
  ctx.fillStyle = LIME;
  ctx.fillText('ACTIVE', W - 80, 1350);
  ctx.beginPath();
  ctx.arc(W - 80 - ctx.measureText('ACTIVE').width - 18, 1343, 7, 0, Math.PI * 2);
  ctx.fill();

  return canvas.toDataURL('image/png');
}

function paintBack() {
  const { canvas, ctx } = createCanvas(W, H);
  ctx.fillStyle = LIME;
  ctx.fillRect(0, 0, W, H);
  drawGrid(ctx, 'rgba(11, 11, 12, 0.07)');

  drawMark(ctx, W / 2, 560, 460, BRAND_TONES.onLime.left, BRAND_TONES.onLime.right);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = MIDNIGHT;
  ctx.font = `800 104px ${DISPLAY}`;
  ctx.letterSpacing = '10px';
  ctx.fillText('VIKTRON', W / 2 + 5, 960);
  ctx.font = `500 28px ${MONO}`;
  ctx.letterSpacing = '8px';
  ctx.fillStyle = 'rgba(11, 11, 12, 0.7)';
  ctx.fillText('TECHNOLOGY & SOLUTIONS', W / 2 + 4, 1024);
  ctx.letterSpacing = '0px';
  ctx.font = `italic 700 50px ${DISPLAY}`;
  ctx.fillStyle = MIDNIGHT;
  ctx.fillText('Engineering Digital Solutions.', W / 2, 1250);
  return canvas.toDataURL('image/png');
}

function paintStrap() {
  const height = 192;
  const probe = createCanvas(8, 8).ctx;
  const font = `500 68px ${MONO}`;
  const segment = 'VIKTRON  •  TECHNOLOGY & SOLUTIONS  •  ';
  probe.font = font;
  probe.letterSpacing = '6px';
  const segmentWidth = Math.ceil(probe.measureText(segment).width);
  const { canvas, ctx } = createCanvas(segmentWidth, height);
  ctx.fillStyle = LIME;
  ctx.fillRect(0, 0, segmentWidth, height);
  ctx.fillStyle = 'rgba(11, 11, 12, 0.22)';
  ctx.fillRect(0, 10, segmentWidth, 4);
  ctx.fillRect(0, height - 14, segmentWidth, 4);
  ctx.font = font;
  ctx.letterSpacing = '6px';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = MIDNIGHT;
  ctx.fillText(segment, 0, height / 2 + 4);
  return canvas.toDataURL('image/png');
}

export interface TeamCardImages {
  front: string;
  back: string;
  strap: string;
}

const cache = new Map<string, Promise<TeamCardImages>>();
let sharedBack: string | null = null;
let sharedStrap: string | null = null;

export function getTeamCardImages(member: TeamMember): Promise<TeamCardImages> {
  const key = `${member.id}|${member.name}|${member.role}|${member.department}|${member.photo ?? ''}`;
  let images = cache.get(key);
  if (!images) {
    images = loadFonts().then(async () => {
      sharedBack ??= paintBack();
      sharedStrap ??= paintStrap();
      return { front: await paintFront(member), back: sharedBack, strap: sharedStrap };
    });
    cache.set(key, images);
  }
  return images;
}
