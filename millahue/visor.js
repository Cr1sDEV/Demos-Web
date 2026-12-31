// Proyección ortográfica de prismas. Las coordenadas del modelo están en milímetros.
export function viewer(canvas) {
  const ctx = canvas.getContext('2d');
  const $ = (s) => document.querySelector(s);
  const start = 0.84;
  let angle = start,
    elevation = 0.39,
    zoom = 1,
    drag,
    frame = 0,
    pack;
  // Texturas de fibra longitudinal y de testa, deterministas entre vistas.
  function texture(seed, end) {
    const c = document.createElement('canvas');
    c.width = end ? 180 : 700;
    c.height = 140;
    const g = c.getContext('2d');
    function rand() {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    }
    const hue = 30 + rand() * 6;
    const gradient = g.createLinearGradient(0, 0, 0, c.height);
    gradient.addColorStop(0, 'hsl(' + hue + ' 74% 78%)');
    gradient.addColorStop(0.6, 'hsl(' + hue + ' 68% ' + (62 + rand() * 11) + '%)');
    gradient.addColorStop(1, 'hsl(' + hue + ' 72% 72%)');
    g.fillStyle = gradient;
    g.fillRect(0, 0, c.width, c.height);
    const root = rand() * 200,
      knot = rand() * 630 + 30;
    for (let i = 0; i < 110; i++) {
      g.strokeStyle = 'rgba(119,56,9,' + (0.04 + rand() * 0.32) + ')';
      g.lineWidth = 0.5 + rand() * 2.4;
      g.beginPath();
      if (end) {
        const r = 2 + i * 3 + rand() * 2;
        g.ellipse(root, 169, r * 1.25, r * 0.97, 0.04, 0, 2 * Math.PI);
      } else {
        for (let x = 0; x <= 700; x += 5) {
          const y =
            i * 1.64 - 15 + 3 * Math.sin(x / 80 + i * 0.08) + Math.cos(x / 60 + (seed % 3)) * 0.7;
          g.lineTo(x, y + 19 * Math.exp(-((x - knot) ** 2) / 3900) * Math.tanh((i - 45) * 0.08));
        }
      }
      g.stroke();
    }
    if (!end) {
      g.fillStyle = '#8a451855';
      g.beginPath();
      g.ellipse(knot, 59, 13, 5, 0.04, 0, Math.PI * 2);
      g.fill();
    }
    for (let n = 0; n < 5200; n++) {
      g.fillStyle = rand() > 0.5 ? '#50311518' : '#fff4cd33';
      g.fillRect(rand() * c.width, rand() * 140, end ? 1 : rand() * 14, 0.8);
    }
    return c;
  }
  const textures = Array.from({ length: 8 }, (_, i) => [
    texture(i * 6187 + 244, true),
    texture(i * 4451 + 483, false),
  ]);
  function render() {
    frame = 0;
    if (!pack) return;
    const W = canvas.clientWidth,
      H = canvas.clientHeight,
      dpr = Math.min(devicePixelRatio, 2);
    if (!W || !H) return;
    if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const { w, t, l, n } = pack;
    const quantity = Math.min(n, 96);
    const cols = Math.min(quantity, Math.max(1, Math.round(Math.sqrt(((quantity * t) / w) * 2.6))));
    const rows = Math.ceil(quantity / cols);
    const gap = Math.min(t, w) * 0.04;
    const width = (w + gap) * cols - gap,
      height = (t + gap) * rows - gap;
    const a = Math.cos(angle),
      b = Math.sin(angle),
      s = Math.sin(elevation),
      c = Math.cos(elevation);
    const abs = Math.abs;
    const px =
      Math.min(
        (0.84 * W) / (abs(a) * width + abs(b) * l),
        (0.61 * H) / (s * (abs(b) * width + abs(a) * l) + height * c),
      ) * zoom;
    function point(x, y, z) {
      return [W / 2 + (a * x - b * z) * px, H / 2 + ((b * x + a * z) * s - y * c) * px];
    }
    // Sombra de contacto sobre el plano de apoyo
    ctx.save();
    const base = point(0, -height / 2, 0);
    ctx.translate(...base);
    ctx.transform(a, b * s, -b, a * s, 0, 0);
    ctx.scale((width + height * 0.7) * px, l * 0.69 * px);
    const shadow = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    shadow.addColorStop(0, '#2e1909ab');
    shadow.addColorStop(0.65, '#48270a4c');
    shadow.addColorStop(1, '#50331700');
    ctx.fillStyle = shadow;
    ctx.fillRect(-1, -1, 2, 2);
    ctx.restore();
    function face(origin, u, v, img, overlay) {
      const dx = u[0] - origin[0],
        dy = u[1] - origin[1],
        ex = v[0] - origin[0],
        ey = v[1] - origin[1];
      if (Math.abs(dx * ey - ex * dy) < 0.05) return;
      ctx.save();
      ctx.transform(dx / img.width, dy / img.width, ex / img.height, ey / img.height, ...origin);
      ctx.drawImage(img, 0, 0);
      ctx.fillStyle = overlay;
      ctx.fillRect(0, 0, img.width, img.height);
      ctx.restore();
      ctx.strokeStyle = '#573316bf';
      ctx.lineWidth = 0.65;
      ctx.beginPath();
      ctx.moveTo(...origin);
      ctx.lineTo(...u);
      ctx.lineTo(u[0] + ex, u[1] + ey);
      ctx.lineTo(...v);
      ctx.closePath();
      ctx.stroke();
    }
    const sx = b < 0 ? -1 : 1,
      sz = a < 0 ? -1 : 1;
    for (let j = 0; j < rows; j++) {
      for (let k = 0; k < cols; k++) {
        const i = sx > 0 ? k : cols - k - 1;
        const id = j * cols + i;
        if (id >= quantity) continue;
        const x = i * (w + gap) - width / 2 + w / 2,
          y = j * (t + gap) - height / 2 + t / 2;
        const left = x - (sx * w) / 2,
          right = x + (sx * w) / 2,
          top = y + t / 2,
          bottom = y - t / 2,
          front = (sz * l) / 2,
          back = -front;
        const [end, grain] = textures[(id * 7 + j * 3) % 8];
        face(
          point(left, top, front),
          point(right, top, front),
          point(left, bottom, front),
          end,
          '#60280263',
        );
        face(
          point(right, top, front),
          point(right, top, back),
          point(right, bottom, front),
          grain,
          '#80320045',
        );
        face(
          point(left, top, front),
          point(left, top, back),
          point(right, top, front),
          grain,
          '#fff7ce30',
        );
      }
    }
  }
  function refresh() {
    zoom = Math.min(2.3, Math.max(0.6, zoom));
    elevation = Math.min(1.28, Math.max(0.08, elevation));
    if (!frame) frame = requestAnimationFrame(render);
  }
  $('#more').onclick = () => {
    zoom += 0.2;
    refresh();
  };
  $('#less').onclick = () => {
    zoom -= 0.2;
    refresh();
  };
  $('#resetView').onclick = () => {
    angle = start;
    elevation = 0.39;
    zoom = 1;
    refresh();
  };
  canvas.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    drag = { angle, elevation, x: e.clientX, y: e.clientY, id: e.pointerId };
  };
  canvas.onpointermove = (e) => {
    if (drag?.id !== e.pointerId) return;
    angle = drag.angle - ((e.clientX - drag.x) * 5) / canvas.clientWidth;
    elevation = drag.elevation + (e.clientY - drag.y) * 0.006;
    refresh();
  };
  canvas.onlostpointercapture = () => (drag = null);
  canvas.onkeydown = (e) => {
    if (e.key === 'ArrowLeft') angle += 0.16;
    else if (e.key === 'ArrowRight') angle -= 0.16;
    else if (e.key === 'ArrowUp') elevation += 0.1;
    else if (e.key === 'ArrowDown') elevation -= 0.1;
    else if (e.key === '0') $('#resetView').click();
    else if (e.key === '+' || e.key === '=') $('#more').click();
    else if (e.key === '-') $('#less').click();
    else return;
    e.preventDefault();
    refresh();
  };
  new ResizeObserver(refresh).observe(canvas);
  return (values) => {
    pack = values;
    refresh();
  };
}
