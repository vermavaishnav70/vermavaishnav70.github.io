import * as React from 'react';
import { cn } from '@/lib/utils';

export type SkiperLinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement>;

/**
 * Skiper UI (@skiper-ui/skiper40) minimal monochrome underline link primitive.
 */
const SkiperLink = React.forwardRef<HTMLAnchorElement, SkiperLinkProps>(
  ({ className, ...props }, ref) => (
    <a ref={ref} data-slot="skiper-link" className={cn('skiper-link', className)} {...props} />
  )
);
SkiperLink.displayName = 'SkiperLink';

export { SkiperLink };
