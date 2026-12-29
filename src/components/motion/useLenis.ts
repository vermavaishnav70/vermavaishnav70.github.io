import { useEffect } from 'react';
import Lenis from 'lenis';

let activeLenis: Lenis | null = null;

/**
 * Smoothly scrolls to a DOM selector (e.g. "#projects"), delegating to Lenis
 * when active or falling back cleanly to native scrollIntoView.
 */
export function scrollToSection(selector: string): void {
  if (typeof window === 'undefined') return;
  const target = document.querySelector<HTMLElement>(selector);
  if (!target) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (activeLenis && !prefersReduced) {
    activeLenis.scrollTo(target, {
      offset: -64,
      duration: 0.9,
    });
    return;
  }

  target.scrollIntoView({
    behavior: prefersReduced ? 'auto' : 'smooth',
    block: 'start',
  });
}

/**
 * Smoothly scrolls back to the top of the document.
 */
export function scrollToTop(): void {
  if (typeof window === 'undefined') return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (activeLenis && !prefersReduced) {
    activeLenis.scrollTo(0, { duration: 0.85 });
    return;
  }

  window.scrollTo({
    top: 0,
    behavior: prefersReduced ? 'auto' : 'smooth',
  });
}

/**
 * Initializes Lenis smooth inertia scrolling across the document.
 * Automatically disables itself whenever `prefers-reduced-motion: reduce` is enabled.
 */
export function useLenis(): void {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let lenis: Lenis | null = null;
    let rafId: number | null = null;

    const destroyLenis = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (lenis) {
        lenis.destroy();
        lenis = null;
      }
      activeLenis = null;
    };

    const startLenis = () => {
      destroyLenis();
      if (mediaQuery.matches) return;

      lenis = new Lenis({
        duration: 1.0,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.4,
      });

      activeLenis = lenis;

      const raf = (time: number) => {
        if (!lenis) return;
        lenis.raf(time);
        rafId = window.requestAnimationFrame(raf);
      };

      rafId = window.requestAnimationFrame(raf);
    };

    startLenis();
    mediaQuery.addEventListener('change', startLenis);

    return () => {
      mediaQuery.removeEventListener('change', startLenis);
      destroyLenis();
    };
  }, []);
}
