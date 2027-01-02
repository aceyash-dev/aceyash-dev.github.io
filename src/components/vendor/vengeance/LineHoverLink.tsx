/**
 * Vengeance UI "Line Hover Link" (https://www.vengenceui.com/components/line-hover-link),
 * by Ashutosh (https://github.com/Ashutoshx11/VengeanceUI, MIT).
 *
 * Adapted for this portfolio: the slide, double, grow and swap variants are kept,
 * the SVG arc/scribble variants are dropped, and the inline style block lives in
 * LineHoverLink.css. The reduced-motion guard is upstream's.
 */
import type { AnchorHTMLAttributes, ReactNode } from 'react';
import './LineHoverLink.css';

export type LineHoverVariant = 'slide' | 'double' | 'grow' | 'swap';

type LineHoverLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: LineHoverVariant;
  children: ReactNode;
};

export function LineHoverLink({ variant = 'slide', className = '', children, ...rest }: LineHoverLinkProps) {
  return (
    <a className={`link-hover link-hover--${variant} ${className}`.trim()} {...rest}>
      {children}
    </a>
  );
}
