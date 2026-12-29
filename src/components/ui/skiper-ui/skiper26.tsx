import { motion } from 'framer-motion';
import type React from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { cn } from '@/lib/utils';

export type AnimationVariant = 'circle' | 'circle-blur' | 'rectangle' | 'polygon';
export type AnimationStart =
  | 'top-left'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-right'
  | 'center'
  | 'top-center'
  | 'bottom-center';

/**
 * Skiper 26 Theme Toggle Button — React + Framer Motion + View Transition API
 * Adapted for Vite + PortfolioContext (strict zinc monochrome, compact header trigger).
 *
 * License & Usage:
 * - Free to use and modify in both personal and commercial projects.
 * - Attribution to Skiper UI (https://skiper-ui.com) is required when using the free version.
 *
 * Original Author: @gurvinder-singh02 (https://skiper-ui.com)
 */
export function ThemeToggleButton({
  className,
}: {
  className?: string;
  variant?: AnimationVariant;
  start?: AnimationStart;
}) {
  const { theme, toggleTheme } = usePortfolio();
  const isDark = theme === 'dark';

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    toggleTheme({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  return (
    <button
      type="button"
      data-slot="skiper26-theme-toggle"
      onClick={handleClick}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className={cn(
        'inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-line bg-surface text-foreground transition-colors duration-150 hover:bg-accent active:scale-95 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground',
        className
      )}
    >
      <span className="sr-only">Toggle theme</span>
      <svg
        viewBox="0 0 240 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-3.5 w-3.5"
        aria-hidden="true"
      >
        <motion.g
          animate={{ rotate: isDark ? -180 : 0 }}
          transition={{ ease: 'easeInOut', duration: 0.45 }}
          style={{ originX: '120px', originY: '120px' }}
        >
          <path
            d="M120 67.5C149.25 67.5 172.5 90.75 172.5 120C172.5 149.25 149.25 172.5 120 172.5"
            fill="currentColor"
          />
          <path
            d="M120 67.5C90.75 67.5 67.5 90.75 67.5 120C67.5 149.25 90.75 172.5 120 172.5"
            fill="var(--background)"
          />
        </motion.g>
        <motion.path
          animate={{ rotate: isDark ? 180 : 0 }}
          transition={{ ease: 'easeInOut', duration: 0.45 }}
          style={{ originX: '120px', originY: '120px' }}
          d="M120 3.75C55.5 3.75 3.75 55.5 3.75 120C3.75 184.5 55.5 236.25 120 236.25C184.5 236.25 236.25 184.5 236.25 120C236.25 55.5 184.5 3.75 120 3.75ZM120 214.5V172.5C90.75 172.5 67.5 149.25 67.5 120C67.5 90.75 90.75 67.5 120 67.5V25.5C172.5 25.5 214.5 67.5 214.5 120C214.5 172.5 172.5 214.5 120 214.5Z"
          fill="currentColor"
        />
      </svg>
    </button>
  );
}

export { ThemeToggleButton as Skiper26 };
