import { motion } from 'framer-motion';
import type React from 'react';
import { cn } from '@/lib/utils';

const STAGGER = 0.025;

/**
 * Skiper 58 TextRoll — React + Framer Motion
 * Staggered character roll micro-interaction for quiet links/labels.
 *
 * License & Usage:
 * - Free to use and modify in both personal and commercial projects.
 * - Attribution to Skiper UI (https://skiper-ui.com) is required when using the free version.
 *
 * Original Author: @gurvinder-singh02 (https://skiper-ui.com)
 */
export const TextRoll: React.FC<{
  children: string;
  className?: string;
  center?: boolean;
}> = ({ children, className, center = false }) => {
  const chars = children.split('');

  return (
    <motion.span
      data-slot="skiper58-text-roll"
      initial="initial"
      whileHover="hovered"
      className={cn('relative inline-block overflow-hidden align-bottom leading-tight', className)}
    >
      <span className="block">
        {chars.map((char, i) => {
          const delay = center
            ? STAGGER * Math.abs(i - (chars.length - 1) / 2)
            : STAGGER * i;

          return (
            <motion.span
              variants={{
                initial: { y: 0 },
                hovered: { y: '-100%' },
              }}
              transition={{ ease: 'easeInOut', duration: 0.22, delay }}
              className="inline-block"
              key={i}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          );
        })}
      </span>
      <span className="absolute inset-0 block" aria-hidden="true">
        {chars.map((char, i) => {
          const delay = center
            ? STAGGER * Math.abs(i - (chars.length - 1) / 2)
            : STAGGER * i;

          return (
            <motion.span
              variants={{
                initial: { y: '100%' },
                hovered: { y: 0 },
              }}
              transition={{ ease: 'easeInOut', duration: 0.22, delay }}
              className="inline-block"
              key={i}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          );
        })}
      </span>
    </motion.span>
  );
};

export { TextRoll as Skiper58 };
