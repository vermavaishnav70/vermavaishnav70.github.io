import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Terminal } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Link001 } from '@/components/ui/skiper-ui/skiper40';
import { cn } from '@/lib/utils';

export interface HoverExpandProjectItem {
  id: string;
  index: string;
  period: string;
  title: string;
  domain: string;
  summary: string;
  metricBadge: string;
  bullets: string[];
  stack: string[];
  demoUrl: string;
  demoDisplay?: string;
  githubUrl?: string;
}

/**
 * Skiper 53 HoverExpand_002 — adapted for Vite + React + Zinc Monochrome Portfolio
 * Vertical hover/click-expand project showcase featuring live demo preview chrome + links.
 *
 * License & Usage:
 * - Free to use and modify in both personal and commercial projects.
 * - Attribution to Skiper UI (https://skiper-ui.com) is required when using the free version.
 *
 * Original Author: @gurvinder-singh02 (https://skiper-ui.com)
 */
export function HoverExpand_002({
  projects,
  className,
}: {
  projects: HoverExpandProjectItem[];
  className?: string;
}) {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <div
      data-slot="skiper53-hover-expand"
      className={cn('flex w-full flex-col divide-y divide-line', className)}
    >
      {projects.map((project, index) => {
        const isActive = activeIndex === index;

        return (
          <motion.article
            key={project.id}
            layout
            onHoverStart={() => setActiveIndex(index)}
            onClick={() => setActiveIndex(index)}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              'group relative cursor-pointer overflow-hidden transition-colors duration-150',
              isActive ? 'bg-surface/70' : 'bg-background hover:bg-surface/40'
            )}
          >
            {/* Compact Always-Visible Header Row */}
            <div className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-line bg-background font-mono text-[11px] text-muted-foreground">
                  {project.index}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="truncate text-[15px] font-medium tracking-tight text-foreground">
                      {project.title}
                    </h3>
                    <Badge variant="secondary" className="hidden sm:inline-flex">
                      {project.metricBadge}
                    </Badge>
                  </div>
                  <p className="truncate font-mono text-xs text-muted-foreground">
                    {project.period} · {project.domain}
                  </p>
                </div>
              </div>

              <div
                className="flex shrink-0 items-center gap-1.5"
                onClick={(e) => e.stopPropagation()}
              >
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="sm" asChild className="h-7 gap-1 px-2 font-mono text-[11px]">
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open live demo for ${project.title}`}
                      >
                        <span>Demo</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Open live demo</TooltipContent>
                </Tooltip>

                {project.githubUrl && (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="outline" size="icon-sm" asChild>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} source on GitHub`}
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Source on GitHub</TooltipContent>
                  </Tooltip>
                )}
              </div>
            </div>

            {/* Skiper 53 Vertical Expand Panel */}
            <AnimatePresence initial={false}>
              {isActive && (
                <motion.div
                  key="expanded"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="space-y-3.5 px-4 pb-5 pt-1 sm:px-6">
                    {/* Minimal Monochrome Demo Preview Strip */}
                    <div className="overflow-hidden rounded-md border border-line bg-background">
                      <div className="flex items-center justify-between gap-2 border-b border-line bg-surface px-3 py-1.5">
                        <div className="flex min-w-0 items-center gap-2 font-mono text-[11px] text-muted-foreground">
                          <Terminal className="h-3 w-3 shrink-0" aria-hidden="true" />
                          <span className="truncate">
                            {project.demoDisplay ?? project.demoUrl.replace(/^https?:\/\//, '')}
                          </span>
                        </div>
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-foreground transition-opacity hover:opacity-75"
                        >
                          <span>launch</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </div>

                      <div className="dot-grid-bg px-3.5 py-3">
                        <p className="text-sm leading-relaxed text-foreground">
                          {project.summary}
                        </p>
                      </div>
                    </div>

                    {/* Engineering Highlights */}
                    <ul className="space-y-1.5 text-sm leading-relaxed text-muted-foreground">
                      {project.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2">
                          <span
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground/70"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Stack Chips + Skiper40 Links */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Badge variant="secondary" className="sm:hidden">
                          {project.metricBadge}
                        </Badge>
                        {project.stack.map((tech) => (
                          <Badge key={tech} variant="mono">
                            {tech}
                          </Badge>
                        ))}
                      </div>

                      <div
                        className="flex items-center gap-4 font-mono text-xs text-muted-foreground"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Link001
                          href={project.demoUrl}
                          className="text-foreground hover:text-foreground"
                        >
                          Live Demo
                        </Link001>
                        {project.githubUrl && (
                          <Link001
                            href={project.githubUrl}
                            className="hover:text-foreground"
                          >
                            GitHub
                          </Link001>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.article>
        );
      })}
    </div>
  );
}

export { HoverExpand_002 as Skiper53 };
