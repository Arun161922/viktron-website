import { cn } from '../lib/utils';

/**
 * Three dashboard cards under the hero headline (left and right tilted in
 * perspective, centre upright). Content is an illustrative view of how a
 * VIKTRON engagement moves through its six delivery steps, not client data.
 */

const cardBase =
  'rounded-[18px] border border-white/10 bg-[#131315]/92 p-5 shadow-[0_30px_80px_rgba(0,0,0,0.65)] backdrop-blur-md';

function CardTitle({ children }: { children: string }) {
  return (
    <p className="flex items-center gap-2 font-mono text-[11.5px] tracking-[0.04em] text-white/75">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#C6F432] shadow-[0_0_8px_rgba(198,244,50,0.8)]" />
      {children}
    </p>
  );
}

type Status = 'done' | 'active' | 'queued' | 'next';

const pipeline: Array<{ initials: string; label: string; status: Status }> = [
  { initials: 'DS', label: 'discover: scope & requirements', status: 'done' },
  { initials: 'ST', label: 'strategize: architecture plan', status: 'done' },
  { initials: 'DE', label: 'design: interface screens', status: 'active' },
  { initials: 'DV', label: 'develop: build & integrate', status: 'queued' },
];

const statusLabel: Record<Status, string> = {
  done: 'Done',
  active: 'Active',
  queued: 'Queued',
  next: 'Next',
};

const statusClass: Record<Status, string> = {
  done: 'bg-[#C6F432] text-[#0B0B0C]',
  active: 'border border-[#C6F432]/70 text-[#C6F432]',
  queued: 'bg-white/8 text-white/55',
  next: 'bg-white/6 text-white/45',
};

function PipelineCard() {
  return (
    <div className={cardBase}>
      <CardTitle>Delivery pipeline</CardTitle>
      <ul className="mt-4 space-y-2.5">
        {pipeline.map((row) => (
          <li
            key={row.initials}
            className="flex items-center gap-3 rounded-[12px] border border-white/8 bg-white/[0.035] px-3 py-2.5"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/12 font-mono text-[9.5px] font-medium text-white/85">
              {row.initials}
            </span>
            <span className="min-w-0 flex-1 truncate text-[12.5px] text-white/85">{row.label}</span>
            <span
              className={cn(
                'shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium',
                statusClass[row.status],
              )}
            >
              {statusLabel[row.status]}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Rising, jagged line like a weekly quality trend (illustrative)
const chartPoints = [8, 22, 18, 34, 28, 44, 40, 55, 50, 63, 58, 72, 80];

function QualityCard() {
  const w = 300;
  const h = 110;
  const step = w / (chartPoints.length - 1);
  const coords = chartPoints.map((v, i) => [i * step, h - (v / 90) * h] as const);
  const line = coords.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const area = `0,${h} ${line} ${w},${h}`;

  return (
    <div className={cn(cardBase, 'pb-4')}>
      <CardTitle>Performance score</CardTitle>
      <div className="mt-3 flex items-end justify-between gap-3">
        <p className="flex items-baseline gap-2">
          <span className="font-display text-[54px] font-semibold leading-none tracking-[-0.04em] text-white">95</span>
          <span className="whitespace-nowrap font-mono text-[13px] text-white/45">/ 100</span>
        </p>
        <span className="mb-2 shrink-0 rounded-full border border-[#C6F432]/70 px-3 py-1 font-mono text-[10.5px] text-[#C6F432]">
          Checks on
        </span>
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} className="mt-3 h-[110px] w-full overflow-visible" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="hero-quality-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C6F432" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#C6F432" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon points={area} fill="url(#hero-quality-fill)" />
        <polyline
          points={line}
          fill="none"
          stroke="#C6F432"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="mt-3 flex justify-between font-mono text-[9.5px] text-white/30">
        {['W1', 'W2', 'W3', 'W4', 'W5', 'W6'].map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
    </div>
  );
}

// [start, length] per row in timeline columns (0–5), lime = current work
const timelineRows: Array<Array<{ start: number; span: number; lime?: boolean }>> = [
  [{ start: 0, span: 1.3 }, { start: 2.1, span: 1.1, lime: true }, { start: 3.6, span: 1.2 }],
  [{ start: 0.6, span: 1.9, lime: true }, { start: 2.9, span: 1.4 }],
  [{ start: 0, span: 0.9 }, { start: 1.2, span: 1.0 }, { start: 2.6, span: 1.8, lime: true }],
  [{ start: 0.4, span: 1.6 }, { start: 2.3, span: 0.8 }, { start: 3.4, span: 1.3 }],
];

function TimelineCard() {
  const columns = 5;
  const marker = 2.35;
  return (
    <div className={cardBase}>
      <CardTitle>Delivery timeline</CardTitle>
      <div className="relative mt-4">
        <div className="flex justify-between border-b border-white/8 pb-2 font-mono text-[9.5px] text-white/35">
          {['W1', 'W2', 'W3', 'W4', 'W5'].map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
        <div className="relative mt-3 space-y-3">
          {timelineRows.map((row, i) => (
            <div key={i} className="relative h-[18px]">
              {row.map((bar, j) => (
                <span
                  key={j}
                  className={cn('absolute top-0 h-full rounded-[5px]', bar.lime ? 'bg-[#C6F432]' : 'bg-white/14')}
                  style={{ left: `${(bar.start / columns) * 100}%`, width: `${(bar.span / columns) * 100}%` }}
                />
              ))}
            </div>
          ))}
          {/* "Now" marker */}
          <span
            aria-hidden="true"
            className="absolute -top-3 bottom-0 w-[2px] bg-[#C6F432]/80"
            style={{ left: `${(marker / columns) * 100}%` }}
          >
            <span className="absolute -left-[5px] -top-1 h-3 w-3 rounded-[3px] bg-[#C6F432]" />
          </span>
        </div>
      </div>
    </div>
  );
}

export function HeroDashboard({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn('[perspective:1600px]', className)}>
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 items-start gap-5 md:grid-cols-[1fr_1.08fr_1fr]">
        <div className="hidden origin-right md:block md:translate-y-8 md:[transform:rotateY(16deg)_rotateZ(-2.5deg)]">
          <PipelineCard />
        </div>
        <div className="relative z-10">
          <QualityCard />
        </div>
        <div className="hidden origin-left md:block md:translate-y-8 md:[transform:rotateY(-16deg)_rotateZ(2.5deg)]">
          <TimelineCard />
        </div>
      </div>
    </div>
  );
}
