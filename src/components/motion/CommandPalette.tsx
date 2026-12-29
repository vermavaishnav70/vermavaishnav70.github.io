import { useEffect } from 'react';
import {
  Activity,
  Briefcase,
  Copy,
  ExternalLink,
  FolderGit2,
  Layers,
  Mail,
  Moon,
  Sun,
  User,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@/components/ui/command';
import { usePortfolio } from '@/context/PortfolioContext';
import { AMBIENT_TRACK, PROFILE } from '@/data/portfolio';
import { playClickSfx } from '@/lib/audio';
import { scrollToSection } from './useLenis';

/**
 * Minimal monochrome ⌘K / Ctrl+K command palette built on shadcn/ui CommandDialog
 * (Radix Dialog + cmdk).
 */
export function CommandPalette() {
  const {
    cmdkOpen,
    setCmdkOpen,
    theme,
    toggleTheme,
    musicPlaying,
    toggleMusic,
    copyEmail,
  } = usePortfolio();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (!cmdkOpen) {
          playClickSfx(540);
        }
        setCmdkOpen(!cmdkOpen);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cmdkOpen, setCmdkOpen]);

  const runAction = (action: () => void) => {
    setCmdkOpen(false);
    action();
  };

  return (
    <CommandDialog
      open={cmdkOpen}
      onOpenChange={setCmdkOpen}
      title="Command Palette"
      description="Search actions, navigate sections, or open external links"
    >
      <CommandInput placeholder="Type a command or jump to a section..." />

      <CommandList>
        <CommandEmpty>No matching commands.</CommandEmpty>

        <CommandGroup heading="Actions">
          <CommandItem
            value="Switch Theme Light Dark Mode Appearance"
            onSelect={() => runAction(() => toggleTheme())}
          >
            {theme === 'dark' ? (
              <Sun strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Moon strokeWidth={1.8} aria-hidden="true" />
            )}
            <span>Switch Theme</span>
            <CommandShortcut>{theme === 'dark' ? 'Light' : 'Dark'}</CommandShortcut>
          </CommandItem>

          <CommandItem
            value="Toggle Ambient Sound Audio Music Mute"
            onSelect={() => runAction(toggleMusic)}
          >
            {musicPlaying ? (
              <VolumeX strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Volume2 strokeWidth={1.8} aria-hidden="true" />
            )}
            <span>Toggle Ambient Sound</span>
            <CommandShortcut>{musicPlaying ? 'Mute' : 'Play'}</CommandShortcut>
          </CommandItem>

          <CommandItem
            value="Copy Email Address Contact Clipboard"
            onSelect={() => runAction(copyEmail)}
          >
            <Copy strokeWidth={1.8} aria-hidden="true" />
            <span>Copy Email Address</span>
            <CommandShortcut>Clipboard</CommandShortcut>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Sections">
          <CommandItem
            value="About Overview Bio"
            onSelect={() => runAction(() => scrollToSection('#about'))}
          >
            <User strokeWidth={1.8} aria-hidden="true" />
            <span>About</span>
            <CommandShortcut>#about</CommandShortcut>
          </CommandItem>

          <CommandItem
            value="Experience Journey Zoomcar Amazon ML Education"
            onSelect={() => runAction(() => scrollToSection('#experience'))}
          >
            <Briefcase strokeWidth={1.8} aria-hidden="true" />
            <span>Experience</span>
            <CommandShortcut>#experience</CommandShortcut>
          </CommandItem>

          <CommandItem
            value="Projects Work Voice Gateway Interview Platform Ghumo-AI"
            onSelect={() => runAction(() => scrollToSection('#projects'))}
          >
            <FolderGit2 strokeWidth={1.8} aria-hidden="true" />
            <span>Projects</span>
            <CommandShortcut>#projects</CommandShortcut>
          </CommandItem>

          <CommandItem
            value="Tech Stack Skills Languages AI Backend Infra"
            onSelect={() => runAction(() => scrollToSection('#stack'))}
          >
            <Layers strokeWidth={1.8} aria-hidden="true" />
            <span>Tech Stack</span>
            <CommandShortcut>#stack</CommandShortcut>
          </CommandItem>

          <CommandItem
            value="GitHub Activity Contributions Heatmap"
            onSelect={() => runAction(() => scrollToSection('#activity'))}
          >
            <Activity strokeWidth={1.8} aria-hidden="true" />
            <span>GitHub Activity</span>
            <CommandShortcut>#activity</CommandShortcut>
          </CommandItem>

          <CommandItem
            value="Contact Offer Email Footer"
            onSelect={() => runAction(() => scrollToSection('#contact'))}
          >
            <Mail strokeWidth={1.8} aria-hidden="true" />
            <span>Contact</span>
            <CommandShortcut>#contact</CommandShortcut>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Links">
          <CommandItem
            value="Open GitHub Profile Repositories"
            onSelect={() =>
              runAction(() =>
                window.open(PROFILE.links.github, '_blank', 'noopener,noreferrer')
              )
            }
          >
            <ExternalLink strokeWidth={1.8} aria-hidden="true" />
            <span>GitHub</span>
            <CommandShortcut>@{PROFILE.githubUsername} ↗</CommandShortcut>
          </CommandItem>

          <CommandItem
            value="Open LinkedIn Profile"
            onSelect={() =>
              runAction(() =>
                window.open(PROFILE.links.linkedin, '_blank', 'noopener,noreferrer')
              )
            }
          >
            <ExternalLink strokeWidth={1.8} aria-hidden="true" />
            <span>LinkedIn</span>
            <CommandShortcut>Profile ↗</CommandShortcut>
          </CommandItem>

          <CommandItem
            value="Open Ambient Playlist Spotify"
            onSelect={() =>
              runAction(() =>
                window.open(AMBIENT_TRACK.spotifyUrl, '_blank', 'noopener,noreferrer')
              )
            }
          >
            <ExternalLink strokeWidth={1.8} aria-hidden="true" />
            <span>{AMBIENT_TRACK.shortTitle}</span>
            <CommandShortcut>Spotify ↗</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>

      <div className="flex items-center justify-between border-t border-line bg-surface px-3 py-2 font-mono text-[11px] text-muted-foreground">
        <span>↑↓ navigate · ↵ select</span>
        <span>⌘K</span>
      </div>
    </CommandDialog>
  );
}
