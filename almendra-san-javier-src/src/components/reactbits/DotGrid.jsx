import { useEffect, useRef } from 'react';

/**
 * React Bits style DotGrid canvas background.
 * Subtle gallery grid behind the 3D stage; reacts gently to cursor proximity and pauses offscreen.
 */
export default function DotGrid({
  gap = 24,
  dotSize = 2,
  dotColor = '#D2D2CC',
  activeColor = '#1D4ED8',
  proximity = 110,
  className = '',
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const parent = canvas.parentElement;
    if (!parent) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: -9999, y: -9999, active: false };
    let width = 1;
    let height = 1;
    let rafId = 0;
    let visible = true;

    const draw = () => {
      rafId = 0;
      if (!visible || document.hidden) return;
      ctx.clearRect(0, 0, width, height);

      const cols = Math.floor(width / gap);
      const rows = Math.floor(height / gap);
      const offsetX = (width - (cols - 1) * gap) / 2;
      const offsetY = (height - (rows - 1) * gap) / 2;

      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          let x = offsetX + c * gap;
          let y = offsetY + r * gap;
          let radius = dotSize / 2;
          let fill = dotColor;
          let alpha = 0.72;

          if (pointer.active && !reduced) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < proximity) {
              const strength = 1 - dist / proximity;
              radius = dotSize / 2 + strength * 1.45;
              const push = strength * 3.5;
              if (dist > 0.01) {
                x += (dx / dist) * push;
                y += (dy / dist) * push;
              }
              fill = activeColor;
              alpha = 0.25 + strength * 0.55;
            }
          }

          ctx.globalAlpha = alpha;
          ctx.fillStyle = fill;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const scheduleDraw = () => {
      if (!rafId && visible && !document.hidden) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth || 480;
      height = parent.clientHeight || 360;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      scheduleDraw();
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(parent);

    const io = new IntersectionObserver(
      (entries) => {
        visible = Boolean(entries[0]?.isIntersecting);
        if (visible) scheduleDraw();
      },
      { rootMargin: '120px' }
    );
    io.observe(parent);

    const onMove = (e) => {
      const rect = parent.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      scheduleDraw();
    };
    const onLeave = () => {
      pointer.active = false;
      scheduleDraw();
    };
    const onVis = () => {
      if (!document.hidden && visible) scheduleDraw();
    };

    parent.addEventListener('pointermove', onMove, { passive: true });
    parent.addEventListener('pointerleave', onLeave, { passive: true });
    document.addEventListener('visibilitychange', onVis);

    return () => {
      ro.disconnect();
      io.disconnect();
      parent.removeEventListener('pointermove', onMove);
      parent.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVis);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [gap, dotSize, dotColor, activeColor, proximity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`rb-dot-grid ${className}`.trim()}
    />
  );
}
