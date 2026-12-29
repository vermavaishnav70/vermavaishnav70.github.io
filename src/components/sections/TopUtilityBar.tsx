import { Search } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '@/data/portfolio';
import { usePortfolio } from '@/context/PortfolioContext';
import { playClickSfx } from '@/lib/audio';
import { AmbientSoundToggle, ThemeToggle, scrollToSection } from '@/components/motion';
import { Button, Separator, Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui';
import { Link000, TextRoll } from '@/components/ui/skiper-ui';

export function TopUtilityBar() {
  const { setCmdkOpen } = usePortfolio();

  return (
    <header className="sticky top-0 z-50 bg-background/95 px-2 backdrop-blur-sm">
      <div className="screen-line-bottom mx-auto flex h-14 max-w-3xl items-center justify-between gap-3 border-x border-line bg-background px-4">
        {/* Left: Minimal monochrome wordmark with Skiper 58 TextRoll */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('#top');
          }}
          className="font-mono text-sm font-medium tracking-tight text-foreground transition-opacity hover:opacity-80"
          aria-label={`${PROFILE.name} — back to top`}
        >
          <TextRoll>{PROFILE.handle}</TextRoll>
        </a>

        {/* Right: Quiet Skiper 40 nav + Radix Separator + compact utility cluster */}
        <div className="flex items-center gap-3 sm:gap-4">
          <nav
            aria-label="Primary"
            className="hidden items-center gap-4 text-sm text-muted-foreground md:flex"
          >
            {NAV_ITEMS.map((item) => (
              <Link000
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
                className="transition-colors duration-150 hover:text-foreground"
              >
                {item.label}
              </Link000>
            ))}
          </nav>

          <Separator orientation="vertical" className="hidden h-4 md:block" />

          <div className="flex items-center gap-1.5">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    playClickSfx(540);
                    setCmdkOpen(true);
                  }}
                  aria-label="Open command palette"
                  className="px-2 font-mono font-normal text-muted-foreground hover:text-foreground"
                >
                  <Search className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
                  <span className="hidden sm:inline">Search…</span>
                  <kbd className="font-mono text-[11px] text-muted-foreground">⌘K</kbd>
                </Button>
              </TooltipTrigger>
              <TooltipContent>Command menu (⌘K)</TooltipContent>
            </Tooltip>

            <AmbientSoundToggle />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
