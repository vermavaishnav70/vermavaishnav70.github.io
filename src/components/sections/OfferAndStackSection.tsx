import { useState } from 'react';
import { OFFERINGS, STACK_GROUPS, type StackFilterKey } from '@/data/portfolio';
import { playClickSfx } from '@/lib/audio';
import { FadeIn } from '@/components/motion';
import { Badge, Button } from '@/components/ui';
import { StripeDivider } from './StripeDivider';

const STACK_FILTERS: Array<{ key: StackFilterKey; flag: string }> = [
  { key: 'all', flag: '--ALL' },
  { key: 'languages', flag: '--LANG' },
  { key: 'ai', flag: '--AI' },
  { key: 'backend', flag: '--BACKEND' },
  { key: 'infra', flag: '--INFRA' },
];

export function OfferAndStackSection() {
  const [activeFilter, setActiveFilter] = useState<StackFilterKey>('all');

  const visibleGroups =
    activeFilter === 'all'
      ? STACK_GROUPS
      : STACK_GROUPS.filter((group) => group.filterKey === activeFilter);

  return (
    <>
      {/* Tech Stack (chanhdai numbered rows × gaureshart CLI filter) */}
      <section id="stack" className="border-x border-line">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
          <h2 className="text-2xl font-medium tracking-tight text-foreground sm:text-[26px]">
            Tech Stack
          </h2>

          <div
            role="tablist"
            aria-label="Filter tech stack by category"
            className="flex flex-wrap items-center gap-1 font-mono text-[11px]"
          >
            <span className="mr-1 hidden text-muted-foreground/60 sm:inline" aria-hidden="true">
              $ stack
            </span>
            {STACK_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.key;
              return (
                <Button
                  key={filter.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  variant={isSelected ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => {
                    playClickSfx(500);
                    setActiveFilter(filter.key);
                  }}
                  className={`h-6 rounded-sm px-2 font-mono text-[11px] font-normal ${
                    isSelected
                      ? 'border border-foreground'
                      : 'border border-transparent hover:border-line'
                  }`}
                >
                  {filter.flag}
                </Button>
              );
            })}
          </div>
        </div>

        <div className="divide-y divide-line">
          {visibleGroups.map((group) => (
            <FadeIn key={group.id}>
              <div className="grid grid-cols-1 items-baseline gap-2.5 px-4 py-4 sm:grid-cols-[180px_1fr] sm:gap-4">
                <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
                  <span className="mr-2 text-muted-foreground/50">{group.num}</span>
                  <span>{group.label}</span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="px-2.5 py-1 text-xs hover:border-[var(--border-strong)]"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <StripeDivider />

      {/* Focus & Offerings (gaureshart quiet 3-row hairline list) */}
      <section id="offer" className="border-x border-line">
        <div className="flex items-baseline justify-between gap-3 border-b border-line px-4 py-3">
          <h2 className="text-2xl font-medium tracking-tight text-foreground sm:text-[26px]">
            What I Offer
          </h2>
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
            0{OFFERINGS.length} Areas
          </span>
        </div>

        <div className="divide-y divide-line">
          {OFFERINGS.map((item, idx) => (
            <FadeIn key={item.id} delay={idx * 0.04}>
              <div className="px-4 py-4">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-muted-foreground">{item.num}</span>
                  <h3 className="text-[15px] font-medium text-foreground sm:text-base">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-1 pl-7 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>
    </>
  );
}
