import { MotionConfig } from 'framer-motion';
import { PortfolioProvider } from '@/context/PortfolioContext';
import { Toaster, TooltipProvider } from '@/components/ui';
import { CommandPalette, ScrollToTopButton, useLenis } from '@/components/motion';
import {
  AboutSection,
  FooterSection,
  GithubActivitySection,
  HeroSection,
  JourneySection,
  OfferAndStackSection,
  ProjectsSection,
  SectionSpyNav,
  StripeDivider,
  TopUtilityBar,
} from '@/components/sections';

function PortfolioShell() {
  useLenis();

  return (
    <TooltipProvider delayDuration={250}>
      <div className="min-h-screen max-w-screen overflow-x-clip bg-background text-foreground">
        <TopUtilityBar />
        <SectionSpyNav />

        <div className="px-2">
          <main className="mx-auto max-w-3xl">
            <HeroSection />
            <StripeDivider />
            <AboutSection />
            <StripeDivider />
            <GithubActivitySection />
            <StripeDivider />
            <JourneySection />
            <StripeDivider />
            <ProjectsSection />
            <StripeDivider />
            <OfferAndStackSection />
            <StripeDivider />
            <FooterSection />
          </main>
        </div>

        <ScrollToTopButton />
        <CommandPalette />
        <Toaster />
      </div>
    </TooltipProvider>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PortfolioProvider>
        <PortfolioShell />
      </PortfolioProvider>
    </MotionConfig>
  );
}
