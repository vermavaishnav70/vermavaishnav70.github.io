import { useEffect, useState } from 'react';
import { scrollToSection } from '../motion';

const SPY_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'activity', label: 'Activity' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'stack', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
] as const;

export function SectionSpyNav() {
  const [activeId, setActiveId] = useState<string>('about');

  useEffect(() => {
    const elements = SPY_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Section index"
      className="fixed top-1/2 left-[max(1.25rem,calc(50%-30rem))] z-30 hidden -translate-y-1/2 flex-col gap-2.5 xl:flex"
    >
      {SPY_ITEMS.map((item) => {
        const isActive = activeId === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(e) => {
              e.preventDefault();
              scrollToSection(`#${item.id}`);
              setActiveId(item.id);
            }}
            className={`group inline-flex items-center gap-2 font-mono text-xs transition-colors duration-150 ${
              isActive
                ? 'text-foreground'
                : 'text-muted-foreground/70 hover:text-foreground'
            }`}
          >
            <span
              className={`h-px transition-all duration-150 ${
                isActive
                  ? 'w-3 bg-foreground'
                  : 'w-1.5 bg-line group-hover:w-2.5 group-hover:bg-muted-foreground'
              }`}
              aria-hidden="true"
            />
            <span>{item.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
