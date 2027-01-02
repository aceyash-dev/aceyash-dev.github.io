/**
 * React Bits "Rotating Text" (https://reactbits.dev/text-animations/rotating-text),
 * by David Haz (https://github.com/DavidHDev/react-bits).
 *
 * Adapted for this portfolio: words slide instead of per-character stagger, the
 * highlight pill and imperative handle are dropped, reduced motion renders the
 * plain word, and an sr-only line keeps the whole list readable to screen readers.
 */
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import './RotatingText.css';

type RotatingTextProps = {
  texts: string[];
  interval?: number;
  className?: string;
};

export function RotatingText({ texts, interval = 2400, className = '' }: RotatingTextProps) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion || texts.length < 2) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % texts.length);
    }, interval);
    return () => window.clearInterval(id);
  }, [reduceMotion, texts.length, interval]);

  const current = texts[index] ?? texts[0] ?? '';

  return (
    <span className={`rotating-text ${className}`.trim()}>
      <span className="sr-only">{texts.join(', ')}</span>
      {reduceMotion ? (
        <span aria-hidden="true">{current}</span>
      ) : (
        <span className="rotating-text__box" aria-hidden="true">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={current}
              className="rotating-text__word"
              initial={{ y: '105%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              exit={{ y: '-105%', opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            >
              {current}
            </motion.span>
          </AnimatePresence>
        </span>
      )}
    </span>
  );
}
