import * as T from '../anago-izakaya/assets/three.js';

const pi = Math.PI,
  axis = new T.Vector3(0, 1, 0);
const vec = (x, y, z) => new T.Vector3(x, y, z);
const material = (color, properties = {}) => new T.MeshStandardMaterial({ color, ...properties });
function place(parent, obj, x = 0, y = 0, z = 0) {
  obj.position.set(x, y, z);
  parent.add(obj);
  return obj;
}
const group = (p, ...xyz) => place(p, new T.Group(), ...xyz);
function mesh(p, g, m, ...xyz) {
  const item = place(p, new T.Mesh(g, m), ...xyz);
  item.castShadow = !m.transparent;
  item.receiveShadow = true;
  return item;
}
const cube = new T.BoxGeometry(),
  sphere = new T.SphereGeometry(1, 16, 12);
function box(p, m, x, y, z, w, h, d) {
  const obj = mesh(p, cube, m, x, y, z);
  obj.scale.set(w, h, d);
  return obj;
}
function oval(p, m, x, y, z, w, h, d) {
  const obj = mesh(p, sphere, m, x, y, z);
  obj.scale.set(w, h, d);
  return obj;
}
const drum = (p, m, x, y, z, r, h, b = r, n = 48) =>
  mesh(p, new T.CylinderGeometry(r, b, h, n), m, x, y, z);
function beam(p, m, a, b, r) {
  const v = b.clone().sub(a),
    pos = a.clone().lerp(b, 0.5);
  drum(p, m, pos.x, pos.y, pos.z, r, v.length(), r, 8).quaternion.setFromUnitVectors(
    axis,
    v.normalize(),
  );
}
function timber(rows) {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const ctx = c.getContext('2d');
  let seed = 4;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < rows; i++) {
    const start = (i * 512) / rows,
      h = 512 / rows;
    ctx.fillStyle = 'hsl(' + (26 + random() * 6) + ' 45% ' + (72 + random() * 17) + '%)';
    ctx.fillRect(0, start, 512, h);
    ctx.fillStyle = '#442411';
    ctx.fillRect(0, start, 512, 1.4);
    ctx.fillStyle = '#6d341422';
    for (let j = 0; j < 160; j++)
      ctx.fillRect(random() * 620 - 90, start + random() * h, 12 + random() * 180, random() * 1.4);
  }
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
const post = material('#7e4328'),
  oak = material('#da9651', { map: timber(1) }),
  cedar = material('#da935d', { map: timber(7), side: T.DoubleSide });
const glass = material('#b3e6f1', {
  side: T.DoubleSide,
  transparent: true,
  opacity: 0.13,
  roughness: 0.15,
  depthWrite: false,
});
const dark = material('#312c28'),
  linen = material('#fff4df'),
  sage = material('#647650'),
  rust = material('#ae5230'),
  leaf = material('#354f33');
const bulb = new T.MeshBasicMaterial({ color: '#ffe8af' });
function plant(parent, x, z, s = 1) {
  const p = group(parent, x, 0, z);
  p.scale.setScalar(s);
  drum(p, rust, 0, 0.2, 0, 0.26, 0.4, 0.17);
  drum(p, post, 0, 0.398, 0, 0.23, 0.02);
  for (let j = 0; j < 18; j++) {
    const angle = j * 2.4,
      r = 0.07 + (j % 5) * 0.052;
    const o = oval(
      p,
      j % 3 ? leaf : sage,
      r * Math.sin(angle),
      0.85 - r,
      Math.cos(angle) * r,
      0.075,
      0.37,
      0.055,
    );
    o.rotation.order = 'YXZ';
    o.rotation.set(r * 4, angle, 0);
  }
}
function lamp(p, x, y, z) {
  drum(p, dark, x, y + 0.03, z, 0.127, 0.06);
  drum(p, bulb, x, y + 0.2, z, 0.1, 0.28);
  for (const i of [-1, 1]) box(p, dark, x + i * 0.105, y + 0.2, z, 0.018, 0.3, 0.018);
  drum(p, dark, x, y + 0.38, z, 0.035, 0.09, 0.15);
}
function room(p) {
  drum(p, post, 0, 0.07, 0, 2.24, 0.14, 2.24, 12);
  drum(p, material('#d89355', { map: timber(24) }), 0, 0.15, 0, 2.22, 0.024, 2.22, 12);
  drum(p, material('#cb9c72'), 0, 0.17, 0.2, 1.55, 0.018);
  drum(p, rust, 0, 0.18, 0.2, 1.47, 0.015);
  drum(p, material('#ddae80'), 0, 0.19, 0.2, 1.43, 0.012);
  box(p, post, 0, 0.33, -0.25, 1.92, 0.31, 2.15);
  box(p, oak, 0, 0.72, -1.32, 2.1, 1.07, 0.12);
  box(p, linen, 0, 0.6, -0.24, 1.92, 0.29, 2.09);
  box(p, sage, 0, 0.74, 0.21, 1.96, 0.13, 1.24);
  box(p, rust, 0, 0.83, 0.52, 1.99, 0.055, 0.37);
  for (const i of [-1, 1]) {
    oval(p, linen, i * 0.46, 0.88, -0.98, 0.47, 0.15, 0.34).rotation.x = 0.53;
    oval(p, rust, i * 0.28, 0.91, -0.7, 0.255, 0.21, 0.12).rotation.x = -0.39;
    box(p, oak, i * 1.29, 0.4, -1, 0.49, 0.5, 0.5);
    drum(p, post, i * 1.29, 0.78, -1, 0.06, 0.29);
    drum(p, bulb, i * 1.29, 0.99, -1, 0.11, 0.24, 0.2);
  }
  plant(p, -1.61, 0.2, 0.98);
  box(p, oak, 1.55, 0.45, 0.29, 0.47, 0.6, 0.93);
  drum(p, linen, 1.55, 0.76, 0.29, 0.21, 0.05);
  for (const z of [0.11, 0.45]) drum(p, rust, 1.58, 0.83, z, 0.065, 0.14);
}
// Cada anillo se desplaza medio sector para formar triángulos entre niveles.
function shell(p) {
  const n = 12;
  function panel(a, b, c) {
    const center = a.clone().add(b).add(c).divideScalar(3);
    const window = center.z > 0 && Math.abs(Math.atan2(center.x, center.z)) < 0.87 && center.y < 1.98;
    const g = new T.PlaneGeometry();
    [a, b, c].forEach((v, k) => g.attributes.position.setXYZ(k, v.x, v.y, v.z));
    g.attributes.uv.setXY(0, 0, 0).setXY(1, 1, 0).setXY(2, 0.5, 1);
    g.setIndex([0, 1, 2]);
    g.computeVertexNormals();
    mesh(p, g, window ? glass : cedar);
  }
  let prev;
  for (let k = 0; k <= 4; k++) {
    const t = (k * pi) / 8,
      r = 2.24 * Math.cos(t),
      h = 0.17 + 2.41 * Math.sin(t);
    const row = Array.from({ length: n }, (_, i) => {
      const a = ((i + k / 2) * 2 * pi) / n;
      return vec(r * Math.sin(a), h, r * Math.cos(a));
    });
    for (let j = 0; j < n; j++) {
      const i = (j + 1) % n;
      if (k < 4) beam(p, post, row[j], row[i], 0.043);
      if (!prev) continue;
      panel(prev[j], prev[i], row[j]);
      beam(p, post, prev[j], row[j], 0.04);
      if (k < 4) {
        panel(row[i], row[j], prev[i]);
        beam(p, post, prev[i], row[j], 0.04);
      }
    }
    prev = row;
  }
  drum(p, dark, 0, 2.58, 0, 0.16, 0.045);
}
function spa(p) {
  drum(p, post, 0, 0.44, 0, 0.94, 0.88);
  for (let i = 0; i < 36; i++) {
    const a = (i * pi) / 18;
    box(p, oak, 0.94 * Math.sin(a), 0.46, 0.94 * Math.cos(a), 0.157, 0.84, 0.053).rotation.y = a;
  }
  for (const h of [0.16, 0.73]) drum(p, dark, 0, h, 0, 0.976, 0.045);
  drum(p, oak, 0, 0.91, 0, 1.01, 0.09);
  drum(p, dark, 0, 0.959, 0, 0.89, 0.02);
  drum(p, material('#4aafa9', { roughness: 0.14 }), 0, 0.974, 0, 0.845, 0.016);
  const foam = material('#c4ebdf');
  for (let i = 0; i < 32; i++)
    oval(
      p,
      foam,
      Math.sin(i * 7) * 0.53,
      0.98,
      Math.cos(i * 11) * 0.5,
      0.02 + 0.01 * (i % 4),
      0.013,
      0.039,
    );
  for (let i = 0; i < 2; i++) box(p, oak, 0, 0.1 + i * 0.1, 1.39 - i * 0.32, 0.83, 0.2 + i * 0.2, 0.31);
}
function chair(p, x, z, angle) {
  const c = group(p, x, 0, z);
  c.scale.setScalar(0.83);
  c.rotation.y = angle;
  for (let i = -2; i <= 2; i++) {
    box(c, oak, i * 0.121, 0.65, -0.32, 0.115, 0.73, 0.065).rotation.x = -0.29;
    box(c, oak, i * 0.121, 0.34, 0, 0.115, 0.08, 0.58);
  }
  for (const i of [-1, 1]) {
    box(c, post, i * 0.28, 0.22, 0.01, 0.06, 0.66, 0.07).rotation.x = 0.74;
    box(c, post, i * 0.28, 0.24, 0.01, 0.06, 0.62, 0.07).rotation.x = -0.7;
    box(c, oak, i * 0.28, 0.52, -0.02, 0.086, 0.06, 0.62);
  }
}
function deck(p) {
  box(p, post, 0, -0.21, 0, 6.95, 0.33, 5.3);
  for (let j = 0; j < 28; j++) box(p, oak, 0, -0.05, (j - 13.5) * 0.19, 7, 0.1, 0.184);
  for (let i = 0; i < 3; i++) box(p, oak, -0.68, -0.17 - i * 0.13, 2.79 + i * 0.27, 2.29, 0.13, 0.29);
  for (let i of [-1, 1]) {
    lamp(p, -0.68 + i * 1.26, 0, 2.42);
    lamp(p, i * 3.29, 0, -2.42);
  }
  chair(p, -3.11, 0.99, 0.94);
  chair(p, -2.65, 1.79, 1);
  drum(p, post, -2.54, 0.18, 1.22, 0.06, 0.36);
  drum(p, oak, -2.54, 0.38, 1.22, 0.21, 0.05);
  plant(p, -3.05, 2.24, 0.9);
  plant(p, 1.02, 1.68, 1.08);
  plant(p, 2.95, -1.78, 1.27);
  plant(p, 2.22, -1.94, 0.8);
  spa(group(p, 2.28, 0.01, 0.32));
}

export function create(canvas, context) {
  const renderer = new T.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-4, 4, 4, -4, 0.1, 60);
  const sky = place(scene, new T.HemisphereLight('#fff8e9', '#d9c3b8', 1.85));
  const sun = place(scene, new T.DirectionalLight('#fff2d9', 2.29), 4, 7, 5);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 0.2, far: 20 });
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.normalBias = 0.015;
  const cabin = group(scene, -0.69, 0, -0.32),
    roof = group(cabin);
  deck(scene);
  room(cabin);
  shell(roof);
  const warm = place(cabin, new T.PointLight('#ffb253', 4, 4), 0, 1.72, 0.28);
  const glow = place(scene, new T.PointLight('#ffb55f', 0, 4), 0.18, 0.76, 2.42);
  const water = place(scene, new T.PointLight('#52ffe8', 0, 2), 2.28, 1.65, 0.32);
  const paper = document.createElement('canvas');
  paper.width = paper.height = 128;
  const ctx = paper.getContext('2d'),
    gradient = ctx.createRadialGradient(64, 64, 5, 64, 64, 64);
  gradient.addColorStop(0, '#27140aba');
  gradient.addColorStop(0.62, '#27140a77');
  gradient.addColorStop(1, '#27140a00');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  const shade = mesh(
    scene,
    new T.PlaneGeometry(11, 8.5),
    new T.MeshBasicMaterial({ map: new T.CanvasTexture(paper), transparent: true }),
    0,
    -0.57,
    0,
  );
  shade.rotation.x = -pi / 2;
  let yaw,
    pitch,
    zoom,
    inside = false,
    drag,
    frame;
  const clamp = (n, min, max) => Math.max(min, Math.min(n, max));
  function draw() {
    frame = 0;
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h || canvas.hidden) return;
    const ratio = Math.min(window.devicePixelRatio, 1.8);
    if (canvas.width !== Math.floor(w * ratio) || canvas.height !== Math.floor(h * ratio)) {
      renderer.setPixelRatio(ratio);
      renderer.setSize(w, h, false);
    }
    const width = Math.max(9.35, (7.75 * w) / h) / (zoom * (inside ? 1.36 : 1)),
      height = (width * h) / w;
    Object.assign(camera, { left: -width / 2, right: width / 2, top: height / 2, bottom: -height / 2 });
    camera.updateProjectionMatrix();
    const target = inside ? vec(-0.69, 0.4, -0.32) : vec(0, 0.65, 0);
    camera.position
      .set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch))
      .multiplyScalar(15)
      .add(target);
    camera.lookAt(target);
    renderer.render(scene, camera);
  }
  const request = () => {
    if (!frame) frame = requestAnimationFrame(draw);
  };
  function reset() {
    yaw = inside ? -0.27 : 0.34;
    pitch = inside ? 1.02 : 0.41;
    zoom = 1;
    request();
  }
  function select(selector, update) {
    const buttons = [...document.querySelectorAll(selector + ' button')];
    buttons.forEach(
      (b, i) =>
        (b.onclick = () => {
          buttons.forEach((el) => el.setAttribute('aria-pressed', el === b));
          update(i === 1);
          request();
        }),
    );
  }
  select('.tabs', (on) => {
    inside = on;
    roof.visible = !on;
    reset();
  });
  select('.light', (night) => {
    canvas.parentElement.classList.toggle('night', night);
    sky.intensity = night ? 0.53 : 1.85;
    sky.color.set(night ? '#a0baff' : '#fff8e9');
    sun.color.set(night ? '#afcaff' : '#fff2d9');
    sun.intensity = night ? 0.74 : 2.29;
    warm.intensity = night ? 6 : 4;
    glow.intensity = night ? 3 : 0;
    water.intensity = night ? 1 : 0;
  });
  function move(dx = 0, dy = 0, dz = 0) {
    yaw += dx;
    pitch = clamp(pitch + dy, 0.16, 1.46);
    zoom = clamp(zoom + dz, 0.72, 2);
    request();
  }
  const [minus, home, plus] = document.querySelectorAll('.controls button');
  minus.onclick = () => move(0, 0, -0.12);
  plus.onclick = () => move(0, 0, 0.12);
  home.onclick = reset;
  canvas.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    drag = e;
  };
  canvas.onpointermove = (e) => {
    if (!drag || e.pointerId !== drag.pointerId) return;
    move((drag.clientX - e.clientX) * 0.009, (e.clientY - drag.clientY) * 0.006);
    drag = e;
  };
  canvas.onlostpointercapture = () => (drag = null);
  canvas.onkeydown = (e) => {
    const keys = {
      ArrowLeft: [0.16],
      ArrowRight: [-0.16],
      ArrowUp: [0, 0.11],
      ArrowDown: [0, -0.11],
      '+': [0, 0, 0.12],
      '=': [0, 0, 0.12],
      '-': [0, 0, -0.12],
    };
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === '0') reset();
    else if (Object.hasOwn(keys, e.key)) move(...keys[e.key]);
    else return;
    e.preventDefault();
  };
  reset();
  new ResizeObserver(request).observe(canvas);
  return draw;
}
