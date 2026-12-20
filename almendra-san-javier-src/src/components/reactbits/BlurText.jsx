import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

/**
 * React Bits style BlurText component.
 * Animates words from blurred/faded to sharp focus once visible.
 */
export default function BlurText({
  text,
  className = '',
  delay = 35,
  duration = 0.38,
  as = 'p',
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const Tag = as;

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [prefersReduced]);

  if (prefersReduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  const words = text.split(' ');

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          aria-hidden="true"
          style={{
            display: 'inline-block',
            willChange: 'filter, transform, opacity',
            marginRight: i < words.length - 1 ? '0.26em' : undefined,
          }}
          initial={{ opacity: 0, filter: 'blur(7px)', y: 8 }}
          animate={
            inView
              ? { opacity: 1, filter: 'blur(0px)', y: 0 }
              : { opacity: 0, filter: 'blur(7px)', y: 8 }
          }
          transition={{
            duration,
            delay: (i * delay) / 1000,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {word}
        </motion.span>
      ))}
    </Tag>
  );
}
