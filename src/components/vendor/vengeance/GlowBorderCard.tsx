/**
 * Vengeance UI "Glow Border Card"
 * (https://www.vengenceui.com/components/glow-border-card), by Ashutosh
 * (https://github.com/Ashutoshx11/VengeanceUI, MIT).
 *
 * Adapted for this portfolio: the Tailwind classes and the width/aspect props
 * are gone, the ring is drawn with a masked conic gradient so the card keeps
 * its rounded corners, and the palette defaults to the site's monochrome.
 */
import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';

const MONO = ['#111111', '#c8c8c2', '#111111', '#52524d', '#111111', '#eaeae4'];

type GlowBorderCardProps = HTMLAttributes<HTMLDivElement> & {
  children?: ReactNode;
  /** Up to ten colours for the rotating conic gradient. */
  gradientColors?: string[];
  /** Seconds for one full turn of the glow. */
  animationDuration?: number;
  /** Thickness of the glow ring. */
  borderWidth?: string;
  /** Blur on the glow ring. */
  blur?: string;
};

export function GlowBorderCard({
  children,
  className = '',
  gradientColors,
  animationDuration = 9,
  borderWidth = '2px',
  blur = '6px',
  style,
  ...rest
}: GlowBorderCardProps) {
  const colors = gradientColors?.length ? gradientColors : MONO;
  const vars: Record<string, string> = {};
  for (let i = 0; i < 10; i++) vars[`--glow-color-${i + 1}`] = colors[i % colors.length];

  return (
    <div
      className={`glow-card ${className}`.trim()}
      style={
        {
          '--glow-animation-duration': `${animationDuration}s`,
          '--glow-border-width': borderWidth,
          '--glow-blur': blur,
          ...vars,
          ...style
        } as CSSProperties
      }
      {...rest}
    >
      <span className="glow-card__ring" aria-hidden="true" />
      <div className="glow-card__content">{children}</div>
    </div>
  );
}
