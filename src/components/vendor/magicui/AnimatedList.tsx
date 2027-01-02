/**
 * Magic UI "Animated List" (https://magicui.design/docs/components/animated-list),
 * by Magic UI (https://github.com/magicuidesign/magicui).
 *
 * Adapted for this portfolio: items reveal once in order instead of looping, the
 * list does not reorder itself, reduced motion shows every item at once, and the
 * Tailwind classes are replaced with the local stylesheet.
 */
import { Children, useEffect, useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

type AnimatedListProps = {
  children: ReactNode;
  /** Delay between items, in ms. */
  delay?: number;
  className?: string;
};

export function AnimatedList({ children, delay = 120, className = '' }: AnimatedListProps) {
  const items = Children.toArray(children);
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(1);

  useEffect(() => {
    if (reduceMotion) {
      setVisible(items.length);
      return;
    }
    if (visible >= items.length) return;
    const timer = window.setTimeout(() => setVisible((count) => count + 1), delay);
    return () => window.clearTimeout(timer);
  }, [visible, items.length, delay, reduceMotion]);

  return (
    <div className={className}>
      {items.slice(0, reduceMotion ? items.length : visible).map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.98, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 350, damping: 40 }}
        >
          {item}
        </motion.div>
      ))}
    </div>
  );
}
