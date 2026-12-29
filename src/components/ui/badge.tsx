import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-sm border transition-colors duration-150 focus:outline-none focus:ring-1 focus:ring-foreground',
  {
    variants: {
      variant: {
        default: 'border-foreground bg-foreground text-background px-1.5 py-0.5 text-[11px] font-mono',
        secondary:
          'border-line bg-surface text-foreground px-1.5 py-0.5 text-[11px] font-mono',
        outline:
          'border-line bg-transparent text-muted-foreground px-1.5 py-0.5 text-[11px] font-mono',
        mono: 'border-line bg-surface text-muted-foreground px-2 py-0.5 text-[11px] font-mono leading-tight',
      },
    },
    defaultVariants: {
      variant: 'mono',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
