import { useCallback, useEffect, useRef } from 'react';

/**
 * React Bits style ClickSpark component.
 * Renders a crisp radial spark burst on a non-blocking canvas wherever clicked.
 */
export default function ClickSpark({
  children,
  sparkColor = '#1D4ED8',
  sparkSize = 10,
  sparkRadius = 24,
  sparkCount = 8,
  duration = 360,
  className = '',
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const sparksRef = useRef([]);
  const rafRef = useRef(0);

  const resizeCanvas = useCallback(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pad = sparkRadius + sparkSize;
    const w = wrap.offsetWidth + pad * 2;
    const h = wrap.offsetHeight + pad * 2;
    canvas.width = Math.max(1, Math.floor(w * dpr));
    canvas.height = Math.max(1, Math.floor(h * dpr));
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    canvas.style.left = `${-pad}px`;
    canvas.style.top = `${-pad}px`;
  }, [sparkRadius, sparkSize]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return undefined;
    resizeCanvas();
    const ro = new ResizeObserver(resizeCanvas);
    ro.observe(wrap);
    return () => {
      ro.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [resizeCanvas]);

  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const now = performance.now();

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);

    sparksRef.current = sparksRef.current.filter((s) => now - s.start < duration);

    for (const s of sparksRef.current) {
      const t = (now - s.start) / duration;
      const eased = 1 - Math.pow(1 - t, 3);
      const dist = eased * sparkRadius;
      const len = sparkSize * (1 - eased);
      const x1 = s.x + Math.cos(s.angle) * dist;
      const y1 = s.y + Math.sin(s.angle) * dist;
      const x2 = s.x + Math.cos(s.angle) * (dist + len);
      const y2 = s.y + Math.sin(s.angle) * (dist + len);

      ctx.strokeStyle = sparkColor;
      ctx.globalAlpha = 1 - t;
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    if (sparksRef.current.length > 0) {
      rafRef.current = requestAnimationFrame(animate);
    } else {
      rafRef.current = 0;
    }
  }, [duration, sparkColor, sparkRadius, sparkSize]);

  const handleClick = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const start = performance.now();
    for (let i = 0; i < sparkCount; i += 1) {
      sparksRef.current.push({
        x,
        y,
        angle: (2 * Math.PI * i) / sparkCount,
        start,
      });
    }
    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(animate);
    }
  };

  return (
    <div
      ref={wrapRef}
      className={`rb-click-spark ${className}`.trim()}
      style={{ position: 'relative', display: 'inline-flex' }}
      onClickCapture={handleClick}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{ position: 'absolute', pointerEvents: 'none', zIndex: 10 }}
      />
      {children}
    </div>
  );
}
