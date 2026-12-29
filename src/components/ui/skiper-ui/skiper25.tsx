import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { cn } from '@/lib/utils';

/**
 * Skiper 25 Micro Interactions_005 — React + Framer Motion + Web Audio synth
 * Adapted for Vite + strict zinc monochrome header control (`h-7 w-7`).
 *
 * License & Usage:
 * - Free to use and modify in both personal and commercial projects.
 * - Attribution to Skiper UI (https://skiper-ui.com) is required when using the free version.
 *
 * Original Author: @gurvinder-singh02 (https://skiper-ui.com)
 */
const BARS = 5;
const IDLE_HEIGHTS = [0.22, 0.45, 0.3, 0.52, 0.24];

const getRandomHeights = () =>
  Array.from({ length: BARS }, () => Math.random() * 0.78 + 0.22);

export function MusicToggleButton({ className }: { className?: string }) {
  const { musicPlaying, toggleMusic } = usePortfolio();
  const [heights, setHeights] = useState<number[]>(IDLE_HEIGHTS);

  useEffect(() => {
    if (!musicPlaying) {
      setHeights(IDLE_HEIGHTS);
      return;
    }
    setHeights(getRandomHeights());
    const waveformIntervalId = window.setInterval(() => {
      setHeights(getRandomHeights());
    }, 150);

    return () => {
      window.clearInterval(waveformIntervalId);
    };
  }, [musicPlaying]);

  return (
    <button
      type="button"
      data-slot="skiper25-music-toggle"
      onClick={toggleMusic}
      aria-label={musicPlaying ? 'Pause ambient sound' : 'Play ambient sound'}
      aria-pressed={musicPlaying}
      className={cn(
        'inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-line bg-surface text-muted-foreground transition-colors duration-150 hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground',
        musicPlaying && 'text-foreground',
        className
      )}
    >
      <span className="flex h-3.5 items-center gap-[2px]" aria-hidden="true">
        {heights.map((height, index) => (
          <motion.span
            key={index}
            className="w-[1.5px] rounded-full bg-current"
            initial={false}
            animate={{
              height: musicPlaying ? Math.max(3, Math.round(height * 13)) : Math.round(height * 10),
            }}
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 14,
            }}
          />
        ))}
      </span>
    </button>
  );
}

export { MusicToggleButton as Skiper25 };
