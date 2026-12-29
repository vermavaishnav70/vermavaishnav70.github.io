import type React from 'react';
import { cn } from '@/lib/utils';

type SkiperAnchorProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: React.ReactNode;
};

/**
 * Skiper 40 Animated Link — React (adapted for Vite + strict zinc monochrome)
 * Inspired by and adapted from https://cursor.com/?from=home
 *
 * License & Usage:
 * - Free to use and modify in both personal and commercial projects.
 * - Attribution to Skiper UI (https://skiper-ui.com) is required when using the free version.
 *
 * Original Author: @gurvinder-singh02 (https://skiper-ui.com)
 */
const Link000 = ({ children, href, className, ...props }: SkiperAnchorProps) => (
  <a
    href={href}
    data-slot="skiper40-link000"
    className={cn(
      'group relative inline-flex items-center',
      "before:pointer-events-none before:absolute before:bottom-0 before:left-0 before:h-[1px] before:w-full before:bg-current before:content-['']",
      'before:origin-right before:scale-x-0 before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)]',
      'hover:before:origin-left hover:before:scale-x-100',
      className
    )}
    {...props}
  >
    {children}
  </a>
);

const Link001 = ({
  children,
  href,
  className,
  target = '_blank',
  rel,
  ...props
}: SkiperAnchorProps) => (
  <a
    href={href}
    target={target}
    rel={rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined)}
    data-slot="skiper40-link001"
    className={cn(
      'group relative inline-flex items-center',
      "before:pointer-events-none before:absolute before:left-0 before:bottom-0 before:h-[1px] before:w-full before:bg-current before:content-['']",
      'before:origin-right before:scale-x-0 before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)]',
      'hover:before:origin-left hover:before:scale-x-100',
      className
    )}
    {...props}
  >
    {children}
    <svg
      className="ml-[0.3em] size-[0.65em] translate-y-0.5 opacity-60 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none"
      fill="none"
      viewBox="0 0 10 10"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M1.004 9.166 9.337.833m0 0v8.333m0-8.333H1.004"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </a>
);

const Link002 = ({ children, href, className, ...props }: SkiperAnchorProps) => (
  <a
    href={href}
    data-slot="skiper40-link002"
    className={cn(
      'group relative inline-flex items-center',
      "before:pointer-events-none before:absolute before:left-0 before:bottom-0 before:h-[1px] before:w-full before:bg-current before:content-['']",
      'before:origin-left before:scale-x-0 before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)]',
      'hover:before:origin-right hover:before:scale-x-100',
      className
    )}
    {...props}
  >
    {children}
    <svg
      className="ml-[0.3em] size-[0.65em] translate-y-0.5 opacity-60 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none"
      fill="none"
      viewBox="0 0 10 10"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M1.004 9.166 9.337.833m0 0v8.333m0-8.333H1.004"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </a>
);

const Link003 = ({ children, href, className, ...props }: SkiperAnchorProps) => (
  <a
    href={href}
    data-slot="skiper40-link003"
    className={cn(
      'group relative inline-flex items-center',
      "before:pointer-events-none before:absolute before:left-0 before:bottom-0 before:h-[1px] before:w-full before:bg-current before:content-['']",
      'before:origin-center before:scale-x-0 before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)]',
      'hover:before:scale-x-100',
      className
    )}
    {...props}
  >
    {children}
    <svg
      className="ml-[0.3em] size-[0.65em] translate-y-0.5 opacity-60 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none"
      fill="none"
      viewBox="0 0 10 10"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M1.004 9.166 9.337.833m0 0v8.333m0-8.333H1.004"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </a>
);

const Link004 = ({ children, href, className, ...props }: SkiperAnchorProps) => (
  <a
    href={href}
    data-slot="skiper40-link004"
    className={cn(
      'group relative inline-flex items-center px-1.5',
      "before:pointer-events-none before:absolute before:bottom-0 before:left-0 before:z-10 before:h-0 before:w-full before:bg-foreground before:mix-blend-difference before:transition-all before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)] before:content-['']",
      'hover:before:h-[1.35em]',
      className
    )}
    {...props}
  >
    {children}
  </a>
);

const Link005 = ({ children, href, className, ...props }: SkiperAnchorProps) => (
  <a
    href={href}
    data-slot="skiper40-link005"
    className={cn(
      'group relative inline-flex items-center px-1.5',
      "before:pointer-events-none before:absolute before:top-0 before:left-0 before:z-10 before:h-full before:w-full before:origin-left before:scale-x-0 before:bg-foreground before:mix-blend-difference before:transition-all before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)] before:content-['']",
      'hover:before:scale-x-100',
      className
    )}
    {...props}
  >
    {children}
  </a>
);

export { Link000, Link001, Link002, Link003, Link004, Link005 };
