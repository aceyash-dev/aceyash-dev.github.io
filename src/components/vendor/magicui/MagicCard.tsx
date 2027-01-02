/**
 * Magic UI "Magic Card" (https://magicui.design/docs/components/magic-card),
 * by Magic UI (https://github.com/maguidesign/magicui, MIT).
 *
 * Adapted for this portfolio: gradient mode only (the orb mode is dropped),
 * Tailwind classes replaced by the `.magic-card` rules, and the pointer
 * listeners follow the element rather than the window.
 */
import { useCallback, useRef, type ReactNode } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  type HTMLMotionProps
} from 'motion/react';

type MagicCardProps = Omit<HTMLMotionProps<'div'>, 'children'> & {
  children?: ReactNode;
  className?: string;
  /** Radius of the gradient that follows the pointer. */
  gradientSize?: number;
  gradientColor?: string;
  gradientOpacity?: number;
  gradientFrom?: string;
  gradientTo?: string;
};

export function MagicCard({
  children,
  className = '',
  gradientSize = 240,
  gradientColor = '#eaeae4',
  gradientOpacity = 0.85,
  gradientFrom = '#111111',
  gradientTo = '#c8c8c2',
  style,
  onPointerMove,
  onPointerEnter,
  onPointerLeave,
  ...rest
}: MagicCardProps) {
  const reduceMotion = useReducedMotion();
  const mouseX = useMotionValue(-gradientSize);
  const mouseY = useMotionValue(-gradientSize);
  const hostRef = useRef<HTMLDivElement | null>(null);

  const borderBackground = useMotionTemplate`
    linear-gradient(var(--paper) 0 0) padding-box,
    radial-gradient(${gradientSize}px circle at ${mouseX}px ${mouseY}px,
      ${gradientFrom}, ${gradientTo}, var(--line) 100%) border-box
  `;
  const gradientBackground = useMotionTemplate`
    radial-gradient(${gradientSize}px circle at ${mouseX}px ${mouseY}px,
      ${gradientColor}, transparent 100%)`;

  const move = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const rect = event.currentTarget.getBoundingClientRect();
      mouseX.set(event.clientX - rect.left);
      mouseY.set(event.clientY - rect.top);
    },
    [mouseX, mouseY]
  );

  const reset = useCallback(() => {
    mouseX.set(-gradientSize);
    mouseY.set(-gradientSize);
  }, [mouseX, mouseY, gradientSize]);

  return (
    <motion.div
      ref={hostRef}
      className={`magic-card ${className}`.trim()}
      style={{ background: borderBackground, ...style }}
      onPointerMove={(event) => {
        onPointerMove?.(event);
        if (reduceMotion) return;
        move(event);
      }}
      onPointerEnter={(event) => {
        onPointerEnter?.(event);
        if (reduceMotion) return;
        move(event);
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        reset();
      }}
      {...rest}
    >
      <motion.div
        className="magic-card__gradient"
        aria-hidden="true"
        style={{ background: gradientBackground, opacity: gradientOpacity }}
      />
      <div className="magic-card__content">{children}</div>
    </motion.div>
  );
}
