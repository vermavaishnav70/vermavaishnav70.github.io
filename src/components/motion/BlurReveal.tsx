import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export interface BlurRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
  as?: 'div' | 'section' | 'article' | 'header' | 'footer' | 'span';
}

const MOTION_COMPONENTS = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  header: motion.header,
  footer: motion.footer,
  span: motion.span,
} as const;

/**
 * Utilitarian minimal viewport entrance (`y: 8 -> 0`, `opacity: 0 -> 1`, 220ms).
 * Renders immediately with zero movement under `prefers-reduced-motion`.
 */
export function BlurReveal({
  children,
  className,
  delay = 0,
  duration = 0.24,
  yOffset = 8,
  as = 'div',
}: BlurRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const Component = MOTION_COMPONENTS[as];

  if (prefersReducedMotion) {
    return <Component className={className}>{children}</Component>;
  }

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </Component>
  );
}

export const FadeIn = BlurReveal;
export const Reveal = BlurReveal;
export type FadeInProps = BlurRevealProps;
