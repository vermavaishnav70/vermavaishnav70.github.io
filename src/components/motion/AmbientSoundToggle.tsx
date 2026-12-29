import { MusicToggleButton } from '@/components/ui/skiper-ui';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { usePortfolio } from '@/context/PortfolioContext';

/**
 * Ultra-minimal 5-bar waveform ambient audio toggle wrapping Skiper 25 `MusicToggleButton`
 * inside a Radix `Tooltip`.
 */
export function AmbientSoundToggle() {
  const { musicPlaying } = usePortfolio();
  const label = musicPlaying ? 'Pause ambient sound' : 'Play ambient sound';

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className="inline-flex">
          <MusicToggleButton />
        </span>
      </TooltipTrigger>
      <TooltipContent side="bottom">{label}</TooltipContent>
    </Tooltip>
  );
}
