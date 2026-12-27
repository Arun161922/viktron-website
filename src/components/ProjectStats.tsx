import { useMemo } from 'react';
import { NumberTicker } from './ui/number-ticker';
import { useSiteData } from '../context/SiteDataContext';
import { cn } from '../lib/utils';

type StatKey = 'projects' | 'categories' | 'industries' | 'technologies';

const LABELS: Record<StatKey, string> = {
  projects: 'Projects Showcased',
  categories: 'Solution Categories',
  industries: 'Industries Represented',
  technologies: 'Technologies Applied',
};

interface ProjectStatsProps {
  stats?: StatKey[];
  tone?: 'dark' | 'light';
  className?: string;
}

/**
 * Animated counters derived live from the portfolio data (never hard-coded),
 * so the numbers always match what the portfolio actually lists.
 */
export function ProjectStats({
  stats = ['projects', 'categories', 'industries', 'technologies'],
  tone = 'dark',
  className,
}: ProjectStatsProps) {
  const { projects } = useSiteData();
  const isDark = tone === 'dark';

  const values = useMemo<Record<StatKey, number>>(
    () => ({
      projects: projects.length,
      categories: new Set(projects.map((p) => p.category)).size,
      industries: new Set(projects.map((p) => p.industry)).size,
      technologies: new Set(projects.flatMap((p) => p.technologies)).size,
    }),
    [projects],
  );

  return (
    <dl className={cn('grid grid-cols-2 gap-x-8 gap-y-6 sm:flex sm:flex-wrap sm:gap-x-10 sm:gap-y-5', className)}>
      {stats.map((key, i) => (
        // dt stays first for valid <dl> semantics; flex-col-reverse shows the number on top
        <div
          key={key}
          className={cn(
            'flex min-w-[7.5rem] flex-col-reverse justify-end gap-2 border-t pt-3',
            isDark ? 'border-white/20' : 'border-white/15',
          )}
        >
          <dt
            className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/55"
          >
            {LABELS[key]}
          </dt>
          <dd
            className="font-display text-[36px] font-semibold leading-none tracking-[-0.03em] text-white sm:text-[44px]"
          >
            <NumberTicker value={values[key]} delay={0.15 + i * 0.12} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
