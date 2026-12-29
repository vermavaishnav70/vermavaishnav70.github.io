import { Award, Building2, ChevronsUpDown, GraduationCap, Trophy } from 'lucide-react';
import { JOURNEY } from '@/data/portfolio';
import { playClickSfx } from '@/lib/audio';
import { FadeIn } from '@/components/motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Badge,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui';

function getJourneyIcon(id: string) {
  if (id.includes('zoomcar')) return Building2;
  if (id.includes('amazon')) return Trophy;
  if (id.includes('rag')) return Award;
  return GraduationCap;
}

export function JourneySection() {
  const defaultOpen = JOURNEY[0] ? [JOURNEY[0].id] : [];

  return (
    <section id="experience" className="border-x border-line">
      <div className="flex items-baseline justify-between gap-3 border-b border-line px-4 py-3">
        <h2 className="text-2xl font-medium tracking-tight text-foreground sm:text-[26px]">
          Experience
          <sup className="ml-1 font-mono text-xs font-normal text-muted-foreground">
            ({JOURNEY.length})
          </sup>
        </h2>
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
          2023 — 2027
        </span>
      </div>

      <Accordion
        type="multiple"
        defaultValue={defaultOpen}
        onValueChange={() => playClickSfx(460)}
      >
        {JOURNEY.map((entry, idx) => {
          const Icon = getJourneyIcon(entry.id);

          return (
            <FadeIn key={entry.id} delay={idx * 0.04}>
              <AccordionItem value={entry.id}>
                <AccordionTrigger className="px-4 py-4 hover:bg-surface">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-line bg-surface text-muted-foreground">
                      <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    </span>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="truncate text-[15px] font-medium text-foreground sm:text-base">
                          {entry.role}
                        </h3>
                        {entry.current && (
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <span
                                className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--status-active)]"
                                aria-label="Current"
                              />
                            </TooltipTrigger>
                            <TooltipContent>Ongoing</TooltipContent>
                          </Tooltip>
                        )}
                      </div>
                      <p className="mt-0.5 truncate font-mono text-xs font-normal text-muted-foreground">
                        {entry.org} · {entry.date}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2.5 pl-3">
                    <span className="hidden font-mono text-[11px] font-normal text-muted-foreground sm:inline">
                      {entry.location} · {entry.mode}
                    </span>
                    <ChevronsUpDown
                      className="h-4 w-4 shrink-0 text-muted-foreground"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </div>
                </AccordionTrigger>

                <AccordionContent className="ml-8 border-l border-line pr-4 pb-4 pl-5">
                  <p className="mb-2 font-mono text-[11px] text-muted-foreground sm:hidden">
                    {entry.location} · {entry.mode}
                  </p>

                  <ul className="space-y-1.5 text-sm leading-relaxed text-muted-foreground">
                    {entry.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-baseline gap-2">
                        <span
                          className="font-mono text-xs text-muted-foreground/60 select-none"
                          aria-hidden="true"
                        >
                          –
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {entry.skills.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {entry.skills.map((skill) => (
                        <Badge key={skill} variant="mono">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  )}
                </AccordionContent>
              </AccordionItem>
            </FadeIn>
          );
        })}
      </Accordion>
    </section>
  );
}
