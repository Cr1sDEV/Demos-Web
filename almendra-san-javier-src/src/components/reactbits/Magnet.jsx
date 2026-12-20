import { useEffect, useRef, useState } from 'react';

/**
 * React Bits style Magnet component.
 * Gently attracts wrapped interactive controls toward fine pointers and springs back smoothly.
 */
export default function Magnet({
  children,
  padding = 40,
  disabled = false,
  magnetStrength = 4,
  className = '',
}) {
  const wrapRef = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    if (disabled) return undefined;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return undefined;

    const handleMove = (e) => {
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const distX = Math.abs(cx - e.clientX);
      const distY = Math.abs(cy - e.clientY);

      if (distX < rect.width / 2 + padding && distY < rect.height / 2 + padding) {
        setIsActive(true);
        setPos({
          x: (e.clientX - cx) / magnetStrength,
          y: (e.clientY - cy) / magnetStrength,
        });
      } else {
        setIsActive(false);
        setPos({ x: 0, y: 0 });
      }
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, [disabled, padding, magnetStrength]);

  return (
    <div
      ref={wrapRef}
      className={`rb-magnet ${className}`.trim()}
      style={{ display: 'inline-flex', position: 'relative' }}
    >
      <div
        style={{
          display: 'inline-flex',
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
          transition: isActive
            ? 'transform 120ms cubic-bezier(0.22, 1, 0.36, 1)'
            : 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
          willChange: 'transform',
        }}
      >
        {children}
      </div>
    </div>
  );
}
