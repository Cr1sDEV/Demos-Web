import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

/**
 * React Bits style RotatingText component.
 * Cycles phrases vertically inside a graphic pill while honoring prefers-reduced-motion.
 */
export default function RotatingText({
  texts = [],
  interval = 2800,
  className = '',
}) {
  const prefersReduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (prefersReduced || texts.length <= 1) return undefined;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % texts.length);
    }, interval);
    return () => window.clearInterval(id);
  }, [interval, prefersReduced, texts.length]);

  const current = texts[index] || '';

  if (prefersReduced) {
    return <span className={`rb-rotating-text ${className}`.trim()}>{texts[0] || ''}</span>;
  }

  return (
    <span className={`rb-rotating-text ${className}`.trim()} aria-live="off">
      <span className="rb-rotating-sr">{texts[0]}</span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={current}
          className="rb-rotating-inner"
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
        >
          {current}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
