import { PROJECTS } from '@/data/portfolio';
import { FadeIn } from '@/components/motion';
import { HoverExpand_002 } from '@/components/ui/skiper-ui';

export function ProjectsSection() {
  return (
    <section id="projects" className="border-x border-line">
      <div className="flex items-baseline justify-between gap-3 border-b border-line px-4 py-3">
        <h2 className="text-2xl font-medium tracking-tight text-foreground sm:text-[26px]">
          Projects
          <sup className="ml-1 font-mono text-xs font-normal text-muted-foreground">
            ({PROJECTS.length})
          </sup>
        </h2>
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
          Selected Systems · Demos
        </span>
      </div>

      <FadeIn>
        <HoverExpand_002 projects={PROJECTS} />
      </FadeIn>
    </section>
  );
}
