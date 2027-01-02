/**
 * Magic UI "Noise Texture" (https://magicui.design/docs/components/noise-texture),
 * by Magic UI (https://github.com/magicuidesign/magicui, MIT).
 *
 * Adapted for this portfolio: Tailwind classes are replaced by the local
 * `.grain` class, so the same texture can sit over any image.
 */
import { useId, type ComponentProps } from 'react';

export interface NoiseTextureProps extends ComponentProps<'svg'> {
  /** `baseFrequency` for `feTurbulence`; higher values yield finer grain. */
  frequency?: number;
  /** `numOctaves` for `feTurbulence`. */
  octaves?: number;
  /** Linear slope on each channel after desaturation — noise contrast. */
  slope?: number;
  /** Opacity of the noise rect. */
  noiseOpacity?: number;
}

export const NoiseTexture = ({
  className = 'grain',
  frequency = 0.4,
  octaves = 6,
  slope = 0.15,
  noiseOpacity = 0.6,
  ...props
}: NoiseTextureProps) => {
  const filterId = useId();

  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <filter id={filterId}>
        <feTurbulence
          type="fractalNoise"
          baseFrequency={frequency}
          numOctaves={octaves}
          stitchTiles="stitch"
        />
        <feColorMatrix type="saturate" values="0" />
        <feComponentTransfer>
          <feFuncR type="linear" slope={slope} />
          <feFuncG type="linear" slope={slope} />
          <feFuncB type="linear" slope={slope} />
        </feComponentTransfer>
      </filter>
      <rect width="100%" height="100%" filter={`url(#${filterId})`} opacity={noiseOpacity} />
    </svg>
  );
};
