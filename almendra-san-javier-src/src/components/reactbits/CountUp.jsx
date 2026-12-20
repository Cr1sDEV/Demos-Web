import { useEffect, useRef, useState } from 'react';

function formatWithSeparator(val, separator) {
  const rounded = Math.round(val);
  const str = String(rounded);
  if (!separator) return str;
  return str.replace(/\B(?=(\d{3})+(?!\d))/g, separator);
}

/**
 * React Bits style CountUp component.
 * Smoothly animates between numeric values using rAF and cubic ease-out.
 */
export default function CountUp({
  to,
  from = 0,
  duration = 0.55,
  separator = '.',
  prefix = '',
  suffix = '',
  className = '',
  startWhenVisible = true,
}) {
  const ref = useRef(null);
  const prevRef = useRef(from);
  const [display, setDisplay] = useState(() => formatWithSeparator(from, separator));
  const [active, setActive] = useState(!startWhenVisible);

  useEffect(() => {
    if (!startWhenVisible) {
      setActive(true);
      return undefined;
    }
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setActive(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [startWhenVisible]);

  useEffect(() => {
    if (!active) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const startVal = prevRef.current;
    const endVal = Number(to) || 0;
    prevRef.current = endVal;

    if (reduced || startVal === endVal || duration <= 0) {
      setDisplay(formatWithSeparator(endVal, separator));
      return undefined;
    }

    let rafId = 0;
    const startTime = performance.now();
    const totalMs = Math.max(duration * 1000, 120);

    const tick = (now) => {
      const t = Math.min(1, (now - startTime) / totalMs);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = startVal + (endVal - startVal) * eased;
      setDisplay(formatWithSeparator(current, separator));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(formatWithSeparator(endVal, separator));
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [to, active, duration, separator]);

  return (
    <span ref={ref} className={`tabular-num ${className}`.trim()}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
