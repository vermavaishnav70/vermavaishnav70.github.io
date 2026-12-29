import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { flushSync } from 'react-dom';
import { toast } from 'sonner';
import { PROFILE } from '@/data/portfolio';
import { playClickSfx, stopAmbient, toggleAmbient } from '@/lib/audio';

export type ThemeMode = 'dark' | 'light';

export interface ThemeTransitionOrigin {
  x: number;
  y: number;
}

export interface PortfolioContextValue {
  theme: ThemeMode;
  toggleTheme: (origin?: ThemeTransitionOrigin) => void;
  musicPlaying: boolean;
  toggleMusic: () => void;
  cmdkOpen: boolean;
  setCmdkOpen: (open: boolean) => void;
  toastMsg: string | null;
  showToast: (msg: string) => void;
  copyEmail: () => void;
  copiedEmail: boolean;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

function applyThemeToDom(next: ThemeMode): void {
  const root = document.documentElement;
  root.setAttribute('data-theme', next);
  root.classList.toggle('dark', next === 'dark');
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', next === 'dark' ? '#09090b' : '#ffffff');
  }
}

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [musicPlaying, setMusicPlaying] = useState<boolean>(false);
  const [cmdkOpen, setCmdkOpen] = useState<boolean>(false);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  const themeRef = useRef<ThemeMode>(theme);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    themeRef.current = theme;
    applyThemeToDom(theme);
  }, [theme]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      stopAmbient();
    };
  }, []);

  const showToast = useCallback((msg: string) => {
    toast(msg, { duration: 2400 });
  }, []);

  const copyEmail = useCallback(() => {
    playClickSfx(620);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      void navigator.clipboard.writeText(PROFILE.email).catch(() => {});
    }
    setCopiedEmail(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedEmail(false);
      copyTimerRef.current = null;
    }, 2000);
    showToast(`Copied ${PROFILE.email}`);
  }, [showToast]);

  const toggleMusic = useCallback(() => {
    const nextPlaying = toggleAmbient();
    setMusicPlaying(nextPlaying);
    showToast(nextPlaying ? 'Ambient sound on' : 'Ambient sound off');
  }, [showToast]);

  const toggleTheme = useCallback((origin?: ThemeTransitionOrigin) => {
    playClickSfx(520);
    const next: ThemeMode = themeRef.current === 'dark' ? 'light' : 'dark';
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const applyFlip = () => {
      flushSync(() => {
        setTheme(next);
      });
      applyThemeToDom(next);
    };

    if (typeof document.startViewTransition === 'function' && !prefersReducedMotion) {
      try {
        const transition = document.startViewTransition(applyFlip);
        transition.ready
          .then(() => {
            const x = origin?.x ?? Math.max(24, window.innerWidth - 48);
            const y = origin?.y ?? 28;
            const endRadius = Math.hypot(
              Math.max(x, window.innerWidth - x),
              Math.max(y, window.innerHeight - y)
            );
            document.documentElement.animate(
              {
                clipPath: [
                  `circle(0px at ${x}px ${y}px)`,
                  `circle(${endRadius}px at ${x}px ${y}px)`,
                ],
              },
              {
                duration: 420,
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                pseudoElement: '::view-transition-new(root)',
              }
            );
          })
          .catch(() => {});
      } catch {
        applyFlip();
      }
    } else {
      applyFlip();
    }
  }, []);

  const value = useMemo<PortfolioContextValue>(
    () => ({
      theme,
      toggleTheme,
      musicPlaying,
      toggleMusic,
      cmdkOpen,
      setCmdkOpen,
      toastMsg: null,
      showToast,
      copyEmail,
      copiedEmail,
    }),
    [
      theme,
      toggleTheme,
      musicPlaying,
      toggleMusic,
      cmdkOpen,
      setCmdkOpen,
      showToast,
      copyEmail,
      copiedEmail,
    ]
  );

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
}

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return ctx;
}
