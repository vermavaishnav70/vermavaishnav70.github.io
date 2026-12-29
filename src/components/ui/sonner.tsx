import { Toaster as Sonner, type ToasterProps } from 'sonner';
import { usePortfolio } from '@/context/PortfolioContext';

export function Toaster({ ...props }: ToasterProps) {
  const { theme } = usePortfolio();

  return (
    <Sonner
      theme={theme}
      position="bottom-center"
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            'flex items-center gap-2 rounded-md border border-line bg-foreground px-3 py-2 font-mono text-xs text-background shadow-[var(--shadow-modal)]',
          title: 'font-mono text-xs text-background',
          description: 'font-mono text-[11px] opacity-80',
        },
      }}
      {...props}
    />
  );
}
