import * as T from '../anago-izakaya/assets/three.js';

const pi = Math.PI,
  boxGeo = new T.BoxGeometry(),
  sphere = new T.SphereGeometry(1, 24, 16);
const mat = (color, options = {}) => new T.MeshStandardMaterial({ color, roughness: 0.68, ...options });
const ink = mat('#2b2927'),
  clay = mat('#a44622'),
  cream = mat('#fbebd4'),
  green = mat('#4d6242'),
  brass = mat('#d9ab69', { metalness: 0.47 }),
  paper = mat('#d5c5a9');
function put(p, m, x = 0, y = 0, z = 0) {
  p.add(m);
  m.position.set(x, y, z);
  return m;
}
const group = (p, ...pos) => put(p, new T.Group(), ...pos);
function shape(p, g, m, x, y, z, w, h, d) {
  const o = put(p, new T.Mesh(g, m), x, y, z);
  o.castShadow = o.receiveShadow = true;
  o.scale.set(w, h, d);
  return o;
}
const box = (p, m, ...args) => shape(p, boxGeo, m, ...args);
const oval = (p, m, ...args) => shape(p, sphere, m, ...args);
function vessel(points) {
  return new T.LatheGeometry(
    points.map((t) => new T.Vector2(...t)),
    40,
  );
}
const pot = vessel([
  [0, 0],
  [5, 0],
  [6, 1],
  [7, 11],
  [7.1, 12],
  [6.3, 12],
  [6, 11],
  [0, 11],
]);
const jug = vessel([
  [0, 0],
  [5, 0],
  [7, 3],
  [8, 10],
  [7, 14],
  [3.6, 17],
  [3.6, 21],
  [2.9, 21],
  [2.9, 16],
  [0, 16],
]);
const hoop = new T.TorusGeometry(7.5, 3, 18, 48);
const cyl = new T.CylinderGeometry(1, 1, 1, 30);
function plant(p, x, y, z, s = 1) {
  const a = group(p, x, y, z);
  a.scale.setScalar(s);
  shape(a, pot, cream, 0, 0, 0, 1, 1, 1);
  for (let i = 0; i < 16; i++) {
    const branch = group(a, 0, 11, 0);
    branch.rotation.y = 2.4 * i;
    const leaf = oval(branch, green, 0, 6 - i * 0.28, 2 + i * 0.29, 2.2, 6.5, 1);
    leaf.rotation.x = 0.32 + i * 0.078;
  }
}
function books(p, x, y, z, s = 1) {
  const a = group(p, x, y, z);
  a.scale.setScalar(s);
  for (const [i, m] of [ink, paper, cream, clay, green, cream].entries()) {
    const h = [20, 23, 19, 18, 23, 22][i];
    const b = group(a, i * 3.4 - 8.5, 0, i % 2);
    box(b, m, 0, h / 2, 0, 3.3, h, 15);
    for (const k of [3, 4.3, h - 3]) box(b, i === 2 || i === 5 ? ink : paper, 0, k, 7.54, 2, 0.46, 0.09);
  }
}
function stack(p, x, y, z, s = 1) {
  const a = group(p, x, y, z);
  a.scale.setScalar(s);
  [ink, cream, clay].forEach((m, i) => {
    const b = group(a, 0, i * 3, 0);
    b.rotation.y = i * 0.12 - 0.08;
    box(b, m, 0, 1.5, 0, 24, 2.95, 17);
    box(b, paper, 0, 1.5, 0.25, 23.7, 2.3, 16.3);
  });
}
// La misma veta se aplica en distintas direcciones según el corte del panel.
function grain() {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const ctx = c.getContext('2d');
  let seed = 43;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const data = ctx.createImageData(512, 512);
  const tones = Array.from({ length: 540 }, () => rand() * 18);
  for (let x = 0; x < 512; x++)
    for (let y = 0; y < 512; y++) {
      const t = x + 4 * Math.sin(y * 0.014 + x * 0.024) + 1.9 * Math.sin(y * 0.009 - x * 0.1);
      const v =
        222 +
        tones[Math.floor(t + 10)] +
        rand() * 12 +
        9 * Math.sin(t * 0.28) +
        4 * Math.sin(t * 0.74) -
        19 * Math.pow(Math.cos(t * 0.15), 14);
      const idx = 4 * (y * 512 + x);
      data.data[idx] = v;
      data.data[idx + 1] = v;
      data.data[idx + 2] = v;
      data.data[idx + 3] = 255;
    }
  ctx.putImageData(data, 0, 0);
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  const across = map.clone();
  across.center.set(0.5, 0.5);
  across.rotation = pi / 2;
  return [map, across];
}
function shade() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 4, 128, 128, 128);
  g.addColorStop(0, '#3b2215a6');
  g.addColorStop(0.5, '#43270f6b');
  g.addColorStop(1, '#35241200');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  return new T.MeshBasicMaterial({ map: new T.CanvasTexture(c), transparent: true, depthWrite: false });
}

export function create(canvas, context) {
  const renderer = new T.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-200, 200, 200, -200, 1, 1600);
  const sun = put(scene, new T.DirectionalLight('#fff5e5', 2.42), 280, 420, 320);
  Object.assign(sun.shadow.camera, {
    left: -240,
    right: 240,
    top: 240,
    bottom: -240,
    near: 10,
    far: 1000,
  });
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.normalBias = 0.18;
  scene.add(new T.HemisphereLight('#fffaf5', '#e5dbd1', 1.94));
  const [map, across] = grain();
  const woods = ['#ce935c', '#805238', '#ecd0a5', '#444343'].map((color) => [
    mat(color, { map }),
    mat(color, { map: across }),
  ]);
  const model = group(scene);
  const shadow = put(scene, new T.Mesh(new T.PlaneGeometry(1, 1), shade()));
  shadow.rotation.x = -pi / 2;
  const reduce = matchMedia('(prefers-reduced-motion:reduce)');
  let moving = [],
    width = 0,
    height = 0,
    depth = 0,
    yaw,
    pitch,
    zoom,
    frame = 0,
    amount = 0,
    target = 0,
    last = 0;
  function build({ id, dims, color }, opened) {
    model.clear();
    moving = [];
    const [w, h, d] = dims;
    width = w;
    height = h;
    depth = d;
    model.position.y = -h / 2;
    shadow.position.y = -h / 2 - 0.5;
    shadow.scale.set(w * 1.53, d * 2.3 + 45, 1);
    const [v, a] = woods[color];
    const t = 2.3;
    const board = (y, wide = w) => box(model, a, 0, y, 0, wide, t, d);
    if (id === 'escritorio') {
      const side = w * 0.31,
        x = (w - side) / 2;
      board(h - t / 2);
      box(model, v, -w / 2 + t / 2, (h - t) / 2, 0, t, h - t, d);
      box(model, a, -side / 2, h - 15, -d / 2 + 2, w - side - t * 2, 26, t);
      for (const sign of [-1, 1])
        box(model, v, x + sign * (side / 2 - t / 2), (h - t) / 2, 0, t, h - t, d);
      box(model, a, x, h / 2, -d / 2 + 1, side, h - t, 1.6);
      box(model, a, x, 2, 0, side, 4, d - 7);
      const size = (h - t - 4) / 3;
      for (let i = 0; i < 3; i++) {
        const unit = group(model, x, 4 + size * i + size / 2, 0);
        box(unit, v, 0, 0, d / 2, side - 0.6, size - 0.64, 2);
        box(unit, ink, 0, 4, d / 2 + 1.2, side * 0.34, 1.2, 1);
        box(unit, a, 0, -size * 0.42, 0, side - 6, 1.2, d - 4);
        for (let j of [-1, 1]) box(unit, a, j * (side / 2 - 4), -2, 0, 1.7, size - 7, d - 4);
        box(unit, a, 0, -2, -d / 2 + 2, side - 6, size - 7, 2);
        moving.push((f) => (unit.position.z = d * f * (0.21 + i * 0.16)));
      }
      stack(model, x, h, -d * 0.1);
      plant(model, -w * 0.36, h, -d * 0.21, 1.1);
      const computer = group(model, -w * 0.085, h, 2);
      box(computer, ink, 0, 0.65, 0, 36, 1.3, 23);
      box(computer, paper, 0, 1.36, 5, 12, 0.2, 7);
      const screen = group(computer, 0, 1, -11);
      screen.rotation.x = -0.19;
      box(screen, ink, 0, 11, 0, 36, 22, 1);
      box(screen, matScreen, 0, 11, 0.53, 34, 20, 0.1);
    } else {
      const tall = id === 'biblioteca';
      const leg = tall ? 5 : 14;
      const top = tall ? Math.round(h * 0.29) : h - t;
      const n = Math.max(tall ? 3 : 2, Math.round(w / 45)),
        unit = (w - 2 * t) / n;
      board(h - t / 2);
      board(leg + t / 2);
      if (tall) {
        box(model, a, 0, leg / 2, 0, w - 6, leg, d - 5);
        board(top, w - 2 * t);
      } else
        for (const i of [-1, 1])
          for (const j of [-1, 1])
            shape(model, cyl, v, (w / 2 - 8) * i, leg / 2, (d / 2 - 6) * j, 2.6, leg, 2.6);
      for (const i of [-1, 1])
        box(model, v, ((w - t) * i) / 2, (h + leg) / 2 - t / 2, 0, t, h - leg - t, d);
      box(model, v, 0, (h + leg) / 2, -d / 2 + 1, w - t, h - leg - t, 1.6);
      box(model, a, 0, (top + leg) / 2, -2, w - 2 * t, 1.8, d - 4);
      for (let i = 0; i < n; i++) {
        const start = -w / 2 + t + i * unit;
        if (i) box(model, v, start, (top + leg) / 2, -1, t, top - leg, d - 3);
        const hinge = group(model, start + 0.35, (top + leg + t) / 2, d / 2 + 0.45);
        box(hinge, v, unit / 2 - 0.35, 0, 0, unit - 0.7, top - leg - t - 1.6, 2.1);
        shape(hinge, cyl, brass, unit - 5, top * 0.5 - leg * 0.5 - 7, 1.62, 0.89, 1.4, 0.89).rotation.x =
          pi / 2;
        moving.push((f) => (hinge.rotation.y = -f * 1.51));
      }
      if (tall) {
        const cols = Math.max(3, Math.round(w / 54)),
          cw = (w - 2 * t) / cols;
        for (let i = 0; i < cols; i++) {
          const xx = -w / 2 + t + (i + 0.5) * cw;
          if (i) box(model, v, xx - cw / 2, (top + h - t) / 2, 0, t, h - top - t, d - 1);
          const rows = Math.max(2, Math.round((h - top) / 36) - (i % 2)),
            rh = (h - top - t) / rows;
          const scale = Math.min(1, (rh - 4) / 26, cw / 31);
          for (let j = 0; j < rows; j++) {
            const yy = top + j * rh;
            if (j) box(model, a, xx, yy, 0, cw, t, d - 0.4);
            const shelf = group(model, xx, yy + t / 2, 2);
            shelf.scale.setScalar(scale);
            const k = (j * 3 + i * 5 + Math.floor(j / 3)) % 9;
            if (k === 0 || k === 4) books(shelf, -cw * 0.08, 0, 0);
            if (k === 1 || k === 7) shape(shelf, jug, j % 2 ? clay : cream, 0, 0, 0, 1, 1, 1);
            if (k === 2) plant(shelf, 0, 0, 0);
            if (k === 3 || k === 6) stack(shelf, 0, 0, 0);
            if (k === 5) shape(shelf, hoop, ink, 0, 10.5, 0, 1, 1, 1);
          }
        }
      } else {
        stack(model, 0, h, 1);
        shape(model, jug, ink, w * 0.33, h, 0, 1.25, 1.25, 1.25);
        const lamp = group(model, -w * 0.32, h, 0);
        shape(lamp, cyl, clay, 0, 1, 0, 8, 2, 8);
        shape(lamp, cyl, brass, 0, 13, 0, 0.85, 24, 0.85);
        oval(lamp, clay, 0, 25, 0, 13, 9, 13);
      }
    }
    amount = target = Number(opened);
    request();
  }
  const matScreen = mat('#517075');
  function draw(now) {
    frame = 0;
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h || canvas.hidden) return;
    const ratio = Math.min(window.devicePixelRatio, 2);
    if (canvas.width !== Math.floor(w * ratio) || canvas.height !== Math.floor(h * ratio)) {
      renderer.setPixelRatio(ratio);
      renderer.setSize(w, h, false);
    }
    const dt = Math.min(48, now - last);
    last = now;
    amount += Math.sign(target - amount) * Math.min(Math.abs(target - amount), dt / 380);
    const eased = amount * amount * (3 - 2 * amount);
    for (const fn of moving) fn(eased);
    const space =
      Math.max(
        width * 1.21 + depth * 0.52,
        height * 0.69 + depth * 1.13,
        ((height * 1.32 + depth * 0.42 + 26) * w) / h,
      ) / zoom;
    const tall = (space * h) / w;
    Object.assign(camera, { left: -space / 2, right: space / 2, top: tall / 2, bottom: -tall / 2 });
    camera.updateProjectionMatrix();
    camera.position
      .set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch))
      .multiplyScalar(680);
    camera.lookAt(0, height < 115 ? 10 : 0, 0);
    renderer.render(scene, camera);
    if (amount !== target) request();
  }
  function request() {
    if (!frame) frame = requestAnimationFrame(draw);
  }
  function reset() {
    yaw = 0.35;
    pitch = 0.19;
    zoom = 1;
    request();
  }
  function move(x = 0, y = 0, z = 0) {
    yaw += x;
    pitch = Math.min(1.33, Math.max(-0.04, pitch + y));
    zoom = Math.min(2, Math.max(0.6, zoom + z));
    request();
  }
  const [minus, home, plus] = document.querySelectorAll('.controls button');
  minus.onclick = () => move(0, 0, -0.12);
  home.onclick = reset;
  plus.onclick = () => move(0, 0, 0.12);
  let drag;
  canvas.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    drag = e;
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onlostpointercapture = () => (drag = null);
  canvas.onpointermove = (e) => {
    if (!drag || drag.pointerId !== e.pointerId) return;
    move((drag.clientX - e.clientX) * 0.009, (e.clientY - drag.clientY) * 0.007);
    drag = e;
  };
  canvas.onkeydown = (e) => {
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    const keys = {
      ArrowLeft: [0.14],
      ArrowRight: [-0.14],
      ArrowUp: [0, 0.09],
      ArrowDown: [0, -0.09],
      '+': [0, 0, 0.12],
      '=': [0, 0, 0.12],
      '-': [0, 0, -0.12],
    };
    if (e.key === '0') reset();
    else if (Object.hasOwn(keys, e.key)) move(...keys[e.key]);
    else return;
    e.preventDefault();
  };
  reset();
  new ResizeObserver(request).observe(canvas);
  return {
    build,
    reset,
    open(on) {
      target = Number(on);
      if (reduce.matches) amount = target;
      request();
    },
  };
}
