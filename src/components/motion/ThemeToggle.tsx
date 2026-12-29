import { ThemeToggleButton } from '@/components/ui/skiper-ui';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { usePortfolio } from '@/context/PortfolioContext';

/**
 * Crisp monochrome Light/Dark theme toggle wrapping Skiper 26 `ThemeToggleButton`
 * inside a Radix `Tooltip`.
 */
export function ThemeToggle() {
  const { theme } = usePortfolio();
  const label = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className="inline-flex">
          <ThemeToggleButton variant="circle" start="top-right" />
        </span>
      </TooltipTrigger>
      <TooltipContent side="bottom">{label}</TooltipContent>
    </Tooltip>
  );
}
