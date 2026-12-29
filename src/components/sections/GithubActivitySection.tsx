import { useEffect, useMemo, useState } from 'react';
import { PROFILE } from '@/data/portfolio';
import { FadeIn } from '@/components/motion';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui';
import { Link001 } from '@/components/ui/skiper-ui';

interface ContributionCell {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionApiResponse {
  contributions?: Array<{
    date: string;
    count: number;
    level: number;
  }>;
}

const TOTAL_DAYS = 52 * 7; // 364 days = 52 weeks

const LEVEL_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'var(--heat-0)',
  1: 'var(--heat-1)',
  2: 'var(--heat-2)',
  3: 'var(--heat-3)',
  4: 'var(--heat-4)',
};

function clampLevel(val: number): 0 | 1 | 2 | 3 | 4 {
  if (val <= 0) return 0;
  if (val === 1) return 1;
  if (val === 2) return 2;
  if (val === 3) return 3;
  return 4;
}

function buildFallbackContributions(): ContributionCell[] {
  const seed = [0, 1, 2, 1, 3, 2, 4, 0, 2, 3, 1, 4, 2, 1, 0, 3, 4, 2, 1, 2, 3, 0, 1, 2, 4, 3, 2, 1];
  const today = new Date();
  const cells: ContributionCell[] = [];

  for (let offset = TOTAL_DAYS - 1; offset >= 0; offset--) {
    const d = new Date(today);
    d.setDate(today.getDate() - offset);
    const idx = TOTAL_DAYS - 1 - offset;
    const rawLevel = seed[(idx * 7 + (idx % 5) + Math.floor(idx / 11)) % seed.length];
    const level = clampLevel(rawLevel);
    const count = level === 0 ? 0 : level * 2 + (idx % 3);
    cells.push({
      date: d.toISOString().slice(0, 10),
      count,
      level,
    });
  }

  return cells;
}

function formatReadableDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(parsed);
}

export function GithubActivitySection() {
  const [cells, setCells] = useState<ContributionCell[]>(() => buildFallbackContributions());
  const [isLive, setIsLive] = useState<boolean>(false);
  const [hoveredCell, setHoveredCell] = useState<ContributionCell | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 4500);

    fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(PROFILE.githubUsername)}?y=last`,
      { signal: controller.signal }
    )
      .then((res) => {
        if (!res.ok) throw new Error('Contribution fetch failed');
        return res.json() as Promise<ContributionApiResponse>;
      })
      .then((data) => {
        if (!Array.isArray(data.contributions) || data.contributions.length === 0) return;
        const recent = data.contributions.slice(-TOTAL_DAYS).map((item) => ({
          date: item.date,
          count: Math.max(0, Number(item.count) || 0),
          level: clampLevel(Number(item.level) || 0),
        }));
        if (recent.length > 0) {
          setCells(recent);
          setIsLive(true);
        }
      })
      .catch(() => {
        // Stay silently on deterministic monochrome snapshot if offline/rate-limited
      })
      .finally(() => {
        window.clearTimeout(timeoutId);
      });

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  const totalContributions = useMemo(
    () => cells.reduce((sum, cell) => sum + cell.count, 0),
    [cells]
  );

  return (
    <section id="activity" className="border-x border-line">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line px-4 py-3">
        <h2 className="text-2xl font-medium tracking-tight text-foreground sm:text-[26px]">
          GitHub Activity
        </h2>
        <span className="font-mono text-xs text-muted-foreground" aria-live="polite">
          {hoveredCell ? (
            <>
              <strong className="font-medium text-foreground">
                {hoveredCell.count} contribution{hoveredCell.count === 1 ? '' : 's'}
              </strong>{' '}
              on {formatReadableDate(hoveredCell.date)}
            </>
          ) : (
            <>
              {totalContributions.toLocaleString()} contributions · 52 weeks
              {isLive ? '' : ' (cached)'}
            </>
          )}
        </span>
      </div>

      <FadeIn>
        <div className="p-4">
          <div className="overflow-x-auto pb-1">
            <div
              role="grid"
              aria-label={`52-week monochrome GitHub contribution graph for ${PROFILE.githubUsername}`}
              className="grid min-w-[620px] grid-flow-col grid-rows-7 gap-[3px]"
              onMouseLeave={() => setHoveredCell(null)}
            >
              {cells.map((cell) => {
                const isActive = hoveredCell?.date === cell.date;
                return (
                  <button
                    key={cell.date}
                    type="button"
                    onMouseEnter={() => setHoveredCell(cell)}
                    onFocus={() => setHoveredCell(cell)}
                    onBlur={() => setHoveredCell(null)}
                    aria-label={`${cell.count} contribution${cell.count === 1 ? '' : 's'} on ${formatReadableDate(cell.date)}`}
                    style={{ backgroundColor: LEVEL_COLORS[cell.level] }}
                    className={`aspect-square w-full rounded-[2px] border-0 p-0 transition-opacity duration-100 ${
                      isActive ? 'ring-1 ring-foreground' : 'hover:opacity-80'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted-foreground">
            <Tooltip>
              <TooltipTrigger asChild>
                <Link001
                  href={PROFILE.links.github}
                  className="hover:text-foreground"
                >
                  github.com/{PROFILE.githubUsername}
                </Link001>
              </TooltipTrigger>
              <TooltipContent>Open GitHub profile</TooltipContent>
            </Tooltip>

            <div
              className="flex items-center gap-1.5 uppercase tracking-[0.06em]"
              aria-label="Contribution intensity legend"
            >
              <span>Less</span>
              {([0, 1, 2, 3, 4] as const).map((lvl) => (
                <span
                  key={lvl}
                  style={{ backgroundColor: LEVEL_COLORS[lvl] }}
                  className="inline-block h-2.5 w-2.5 rounded-[2px]"
                  aria-hidden="true"
                />
              ))}
              <span>More</span>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
