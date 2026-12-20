import { motion, useReducedMotion } from 'motion/react';

/**
 * React Bits style SplitText component using motion/react.
 * Staggers word/character entrance while preserving natural wrapping and reduced-motion accessibility.
 */
export default function SplitText({
  text,
  className = '',
  delay = 45,
  duration = 0.36,
  splitBy = 'words',
  as = 'h1',
}) {
  const prefersReduced = useReducedMotion();
  const Tag = as;

  if (prefersReduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  const units = splitBy === 'chars' ? Array.from(text) : text.split(' ');

  return (
    <Tag className={className} aria-label={text}>
      {units.map((unit, i) => (
        <motion.span
          key={`${unit}-${i}`}
          aria-hidden="true"
          style={{
            display: 'inline-block',
            willChange: 'transform, opacity',
            marginRight: splitBy === 'words' && i < units.length - 1 ? '0.26em' : undefined,
          }}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration,
            delay: (i * delay) / 1000,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {unit === ' ' ? '\u00A0' : unit}
        </motion.span>
      ))}
    </Tag>
  );
}
