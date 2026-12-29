import { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import { usePortfolio } from '@/context/PortfolioContext';
import { FadeIn } from '@/components/motion';
import {
  Button,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui';
import { Link000, Link001 } from '@/components/ui/skiper-ui';

function formatIstShort(date: Date): string {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(date);
}

export function FooterSection() {
  const { copyEmail, copiedEmail, showToast } = usePortfolio();
  const [istTime, setIstTime] = useState<string>(() => formatIstShort(new Date()));
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const id = window.setInterval(() => setIstTime(formatIstShort(new Date())), 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleResumeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (PROFILE.links.resume.startsWith('#')) {
      e.preventDefault();
      copyEmail();
      showToast('Email copied — request full Resume PDF directly');
    }
  };

  return (
    <footer id="contact" className="border-x border-line">
      {/* Quiet Editorial Closing Strip (gaureshart.vercel.app spirit) */}
      <FadeIn>
        <div className="border-b border-line px-4 py-10 text-center sm:py-12">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
            Contact
          </p>
          <h2 className="text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
            Let&apos;s stay in touch.
          </h2>

          <div className="mt-4 flex justify-center">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={copyEmail}
                  aria-label={`Copy email address ${PROFILE.email}`}
                  className="group h-auto rounded-none border-b border-line px-1 pb-0.5 font-mono text-sm font-normal text-muted-foreground hover:border-foreground hover:bg-transparent hover:text-foreground"
                >
                  <span>{copiedEmail ? 'Copied to clipboard' : PROFILE.email}</span>
                  {copiedEmail ? (
                    <Check className="h-3.5 w-3.5 text-foreground" aria-hidden="true" />
                  ) : (
                    <Copy
                      className="h-3.5 w-3.5 opacity-60 transition-opacity group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  )}
                </Button>
              </TooltipTrigger>
              <TooltipContent>{copiedEmail ? 'Copied!' : 'Copy email address'}</TooltipContent>
            </Tooltip>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
            <Link001
              href={PROFILE.links.github}
              className="hover:text-foreground"
            >
              GitHub
            </Link001>
            <Link001
              href={PROFILE.links.linkedin}
              className="hover:text-foreground"
            >
              LinkedIn
            </Link001>
            <Link001
              href={PROFILE.links.leetcode}
              className="hover:text-foreground"
            >
              LeetCode
            </Link001>
            <button
              type="button"
              onClick={copyEmail}
              className="skiper-link bg-transparent p-0 uppercase tracking-[0.08em] hover:text-foreground"
            >
              Email
            </button>
            {PROFILE.links.resume.startsWith('#') ? (
              <Link000
                href={PROFILE.links.resume}
                onClick={handleResumeClick}
                className="hover:text-foreground"
              >
                Resume
              </Link000>
            ) : (
              <Link001
                href={PROFILE.links.resume}
                className="hover:text-foreground"
              >
                Resume
              </Link001>
            )}
          </div>
        </div>
      </FadeIn>

      {/* Structured 4-Column Metadata Grid (chanhdai.com DNA + Skiper UI attribution) */}
      <div className="grid grid-cols-2 border-b border-line sm:grid-cols-4">
        <div className="border-r border-b border-line px-4 py-3 sm:border-b-0">
          <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
            Built By
          </div>
          <div className="mt-1 text-xs font-medium text-foreground">{PROFILE.name}</div>
        </div>

        <div className="border-b border-line px-4 py-3 sm:border-r sm:border-b-0">
          <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
            UI Primitives
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-x-1 font-mono text-xs text-foreground">
            <span>shadcn/ui ·</span>
            <Link001
              href="https://skiper-ui.com"
              className="text-foreground"
            >
              Skiper UI
            </Link001>
          </div>
        </div>

        <div className="border-r border-line px-4 py-3">
          <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
            Local Time
          </div>
          <div className="mt-1 font-mono text-xs text-foreground tabular-nums">
            {istTime} IST
          </div>
        </div>

        <div className="px-4 py-3">
          <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
            Source
          </div>
          <Link001
            href={PROFILE.links.github}
            className="mt-1 font-mono text-xs text-foreground"
          >
            {PROFILE.githubUsername}
          </Link001>
        </div>
      </div>

      {/* Bottom Hairline */}
      <div className="screen-line-bottom flex flex-wrap items-center justify-between gap-2 px-4 py-4 font-mono text-[11px] text-muted-foreground">
        <span>
          © {currentYear} {PROFILE.name}
        </span>
        <span>{PROFILE.domain}</span>
      </div>
    </footer>
  );
}
