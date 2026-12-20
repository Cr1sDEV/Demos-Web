import { useCallback, useRef } from 'react';

/**
 * React Bits style SpotlightCard with subtle gallery spotlight + optional micro 3D tilt (<= 3 deg).
 * Desktop fine-pointer only for tilt; honors prefers-reduced-motion.
 */
export default function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(29, 78, 216, 0.09)',
  tilt = true,
  as = 'article',
  ...rest
}) {
  const cardRef = useRef(null);
  const Tag = as;

  const handlePointerMove = useCallback(
    (e) => {
      const el = cardRef.current;
      if (!el) return;
      const fine = window.matchMedia('(pointer: fine)').matches;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!fine || reduced) return;

      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      el.style.setProperty('--mouse-x', `${x}px`);
      el.style.setProperty('--mouse-y', `${y}px`);
      el.style.setProperty('--spotlight-color', spotlightColor);

      if (tilt) {
        const px = x / rect.width - 0.5;
        const py = y / rect.height - 0.5;
        const rx = (-py * 4).toFixed(2);
        const ry = (px * 4).toFixed(2);
        el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      }
    },
    [spotlightColor, tilt]
  );

  const handlePointerLeave = useCallback(() => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = '';
  }, []);

  return (
    <Tag
      ref={cardRef}
      className={`rb-spotlight-card ${className}`.trim()}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      {...rest}
    >
      {children}
    </Tag>
  );
}
