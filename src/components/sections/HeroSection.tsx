import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  Check,
  Clock,
  Code2,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import { usePortfolio } from '@/context/PortfolioContext';
import { scrollToSection } from '@/components/motion';
import { Button, Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui';

function formatIstClock(date: Date): string {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(date);
}

const AVATAR_MATRIX = [
  '1000001',
  '1000001',
  '0100010',
  '0101010',
  '0010100',
  '0001000',
] as const;

export function HeroSection() {
  const { copyEmail, copiedEmail, showToast } = usePortfolio();
  const prefersReducedMotion = useReducedMotion();
  const [istTime, setIstTime] = useState<string>(() => formatIstClock(new Date()));
  const [roleIdx, setRoleIdx] = useState<number>(0);

  useEffect(() => {
    const id = window.setInterval(() => setIstTime(formatIstClock(new Date())), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || PROFILE.rotatingRoles.length <= 1) return;
    const id = window.setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % PROFILE.rotatingRoles.length);
    }, 3800);
    return () => window.clearInterval(id);
  }, [prefersReducedMotion]);

  const activeRole = prefersReducedMotion
    ? PROFILE.role
    : PROFILE.rotatingRoles[roleIdx] ?? PROFILE.role;

  const handleResumeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (PROFILE.links.resume.startsWith('#')) {
      e.preventDefault();
      copyEmail();
      showToast('Email copied — request full Resume PDF directly');
      scrollToSection(PROFILE.links.resume);
    }
  };

  return (
    <section id="top" className="border-x border-line">
      {/* Architectural Cover Strip: dot grid + minimal geometric VV monogram */}
      <div className="dot-grid-bg relative flex h-28 items-center justify-center border-b border-line select-none sm:h-36">
        <div className="flex items-center justify-center rounded-md border border-line bg-background/90 px-4 py-2">
          <span className="font-mono text-2xl font-medium tracking-[-0.06em] text-foreground sm:text-3xl">
            {PROFILE.initials}
          </span>
        </div>

        <span className="absolute right-3 bottom-2 font-mono text-[11px] text-muted-foreground/70">
          {PROFILE.domain}
        </span>
      </div>

      {/* Split Profile Header Row (chanhdai.com anatomy) */}
      <div className="grid grid-cols-[112px_1fr] border-b border-line sm:grid-cols-[136px_1fr]">
        {/* Left: 112px circular monochrome avatar */}
        <div className="flex items-center justify-center border-r border-line p-2.5 sm:p-3">
          <div
            role="img"
            aria-label={`${PROFILE.name} monogram avatar`}
            className="flex h-24 w-24 items-center justify-center rounded-full border border-line bg-surface p-1 sm:h-28 sm:w-28"
          >
            <div className="flex h-full w-full items-center justify-center rounded-full bg-surface-2">
              <div className="grid grid-cols-7 gap-[3px]" aria-hidden="true">
                {AVATAR_MATRIX.flatMap((row, rIdx) =>
                  row.split('').map((cell, cIdx) => (
                    <span
                      key={`${rIdx}-${cIdx}`}
                      className={`h-1.5 w-1.5 rounded-[1px] ${
                        cell === '1' ? 'bg-foreground' : 'bg-line'
                      }`}
                    />
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Horizontal split (availability micro-bar / H1 + verified / mono role) */}
        <div className="flex min-w-0 flex-col justify-end">
          <div className="hidden items-center gap-2 border-b border-line px-4 py-2 font-mono text-[11px] text-muted-foreground sm:flex">
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--status-available)]"
              aria-hidden="true"
            />
            <span className="truncate">{PROFILE.availability}</span>
          </div>

          <div className="flex items-center gap-2 border-b border-line px-4 py-3">
            <h1 className="truncate text-2xl font-medium tracking-[-0.025em] leading-none text-foreground sm:text-[30px]">
              {PROFILE.name}
            </h1>
            <Tooltip>
              <TooltipTrigger asChild>
                <span className="inline-flex shrink-0 cursor-default items-center">
                  <BadgeCheck
                    className="h-4 w-4 text-foreground"
                    strokeWidth={2}
                    aria-label="Verified"
                  />
                </span>
              </TooltipTrigger>
              <TooltipContent>{PROFILE.education}</TooltipContent>
            </Tooltip>
          </div>

          <div className="flex h-10 items-center overflow-hidden px-4 font-mono text-xs text-muted-foreground sm:text-[13px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={activeRole}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="truncate"
              >
                {activeRole}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Overview 2-Column Info Grid (boxed 24×24 monochrome icons) */}
      <div className="grid grid-cols-1 border-b border-line sm:grid-cols-2">
        <div className="flex items-center gap-3 border-b border-line px-4 py-3 sm:border-r">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-line bg-surface text-muted-foreground">
            <Briefcase className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <span className="truncate text-sm text-foreground">{PROFILE.currentRole}</span>
        </div>

        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-line bg-surface text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <span className="truncate text-sm text-muted-foreground">{PROFILE.location}</span>
        </div>

        <div className="flex items-center gap-3 border-b border-line px-4 py-3 sm:border-r sm:border-b-0">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-line bg-surface text-muted-foreground">
            <Clock className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <span className="font-mono text-xs text-muted-foreground tabular-nums">
            {istTime} IST
          </span>
        </div>

        <div className="flex items-center gap-3 px-4 py-3">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-line bg-surface text-muted-foreground">
            {copiedEmail ? (
              <Check className="h-3.5 w-3.5 text-foreground" strokeWidth={2} aria-hidden="true" />
            ) : (
              <Mail className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            )}
          </span>
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                onClick={copyEmail}
                aria-label={`Copy email ${PROFILE.email}`}
                className="group inline-flex min-w-0 items-center gap-1.5 text-left font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                <span className="truncate">
                  {copiedEmail ? 'Copied to clipboard' : PROFILE.email}
                </span>
                {!copiedEmail && (
                  <Copy
                    className="h-3 w-3 shrink-0 opacity-60 transition-opacity group-hover:opacity-100"
                    aria-hidden="true"
                  />
                )}
              </button>
            </TooltipTrigger>
            <TooltipContent>{copiedEmail ? 'Copied!' : 'Click to copy email'}</TooltipContent>
          </Tooltip>
        </div>
      </div>

      {/* Compact Boxed Monochrome Social Links Row (shadcn Button asChild) */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <Button
            asChild
            variant="outline"
            size="default"
            className="px-2.5 font-mono font-normal text-muted-foreground hover:border-[var(--border-strong)] hover:text-foreground"
          >
            <a href={PROFILE.links.github} target="_blank" rel="noreferrer">
              <Github className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>GitHub</span>
            </a>
          </Button>

          <Button
            asChild
            variant="outline"
            size="default"
            className="px-2.5 font-mono font-normal text-muted-foreground hover:border-[var(--border-strong)] hover:text-foreground"
          >
            <a href={PROFILE.links.linkedin} target="_blank" rel="noreferrer">
              <Linkedin className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </Button>

          <Button
            asChild
            variant="outline"
            size="default"
            className="px-2.5 font-mono font-normal text-muted-foreground hover:border-[var(--border-strong)] hover:text-foreground"
          >
            <a href={PROFILE.links.leetcode} target="_blank" rel="noreferrer">
              <Code2 className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>LeetCode</span>
            </a>
          </Button>

          <Button
            asChild
            variant="outline"
            size="default"
            className="px-2.5 font-mono font-normal text-muted-foreground hover:border-[var(--border-strong)] hover:text-foreground"
          >
            <a
              href={PROFILE.links.resume}
              target={PROFILE.links.resume.startsWith('#') ? undefined : '_blank'}
              rel={PROFILE.links.resume.startsWith('#') ? undefined : 'noreferrer'}
              onClick={handleResumeClick}
            >
              <FileText className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>Resume</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </Button>
        </div>

        <div className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground sm:hidden">
          <span
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--status-available)]"
            aria-hidden="true"
          />
          <span>{PROFILE.availability}</span>
        </div>

        <span className="hidden font-mono text-[11px] text-muted-foreground sm:inline">
          {PROFILE.education}
        </span>
      </div>
    </section>
  );
}
