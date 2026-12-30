import * as T from './assets/three.js';

// Camión de referencia. Los ejes y el chasis se comparten entre todas las vistas.
function truck() {
  const group = new T.Group(),
    cube = new T.BoxGeometry(),
    cylinder = new T.CylinderGeometry(1, 1, 1, 32);
  const paint = (color, roughness = 0.65, metalness = 0.12) =>
    new T.MeshStandardMaterial({ color, roughness, metalness });
  const gold = paint(0xffae00, 0.39),
    yellow = paint(0xfcb627),
    steel = paint(0x4b535a),
    tin = paint(0xaab1b6),
    black = paint(0x191d22),
    glass = paint(0x263b4b, 0.21, 0.4),
    red = paint(0xcf3217),
    white = paint(0xfff6cc);
  function part(shape, mat, x, y, z, w, h, d) {
    const m = new T.Mesh(shape, mat);
    m.position.set(x, y, z);
    m.scale.set(w, h, d);
    m.castShadow = m.receiveShadow = true;
    group.add(m);
    return m;
  }
  const box = (...a) => part(cube, ...a);
  box(black, 0, 0.57, 0, 5, 0.37, 1.27);
  box(steel, 0.75, 0.84, 0, 3.35, 0.21, 1.36);
  box(gold, -1.85, 1.16, 0, 1.36, 0.99, 1.58);
  box(glass, -1.86, 1.86, 0, 1.23, 0.62, 1.52);
  box(yellow, -1.86, 2.2, 0, 1.32, 0.12, 1.61);
  box(gold, -1.85, 2.32, 0, 0.98, 0.15, 1.44);
  box(black, -2.55, 1.18, 0, 0.045, 0.55, 0.91);
  box(steel, -2.57, 0.76, 0, 0.17, 0.23, 1.61);
  for (let i = 0; i < 4; i++) box(steel, -2.58, 1 + i * 0.126, 0, 0.04, 0.037, 0.87);
  box(tin, -1.02, 1.47, 0, 0.15, 1.52, 0.19);
  box(black, -1.02, 2.29, 0, 0.16, 0.14, 0.19);
  box(gold, 0.88, 1, 0, 3.52, 0.18, 1.72);
  box(gold, -0.83, 1.57, 0, 0.12, 1.32, 1.74);
  box(yellow, -1.05, 2.2, 0, 0.63, 0.12, 1.81);
  box(gold, 2.55, 1.49, 0, 0.14, 1.04, 1.67);
  for (const side of [-1, 1]) {
    const s = side;
    box(yellow, 0.87, 1.53, 0.81 * s, 3.43, 1, 0.1);
    box(gold, 0.88, 2.05, 0.81 * s, 3.58, 0.12, 0.18);
    for (let i = 0; i < 7; i++)
      box(gold, -0.72 + i * 0.53, 1.52, 0.88 * s, 0.105, 0.99, 0.083).rotation.z = -0.13;
    box(gold, -2.445, 1.88, 0.735 * s, 0.07, 0.63, 0.074);
    box(gold, -1.35, 1.9, 0.75 * s, 0.23, 0.7, 0.061);
    box(black, -2.34, 1.87, 0.858 * s, 0.14, 0.29, 0.12);
    box(black, -1.43, 1.34, 0.8 * s, 0.17, 0.06, 0.07);
    box(white, -2.55, 1.03, 0.61 * s, 0.06, 0.19, 0.25);
    box(red, 2.61, 0.85, 0.58 * s, 0.14, 0.13, 0.28);
    box(tin, -0.73, 0.56, 0.63 * s, 0.85, 0.43, 0.25);
    for (const x of [-1.84, 0.96, 1.94]) {
      const wheel = (material, r, z, width) => {
        part(cylinder, material, x, 0.455, z * s, r, width, r).rotation.x = Math.PI / 2;
      };
      wheel(black, 0.45, 0.73, 0.37);
      wheel(steel, 0.278, 0.922, 0.032);
      wheel(tin, 0.205, 0.949, 0.045);
      wheel(steel, 0.11, 0.976, 0.04);
    }
  }
  return group;
}

export function create(canvas, initial) {
  const context = canvas.getContext('webgl2', { antialias: true });
  if (!context) throw Error('Sin WebGL');
  const renderer = new T.WebGLRenderer({ canvas, context, antialias: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-8, 8, 8, -8, 0.1, 110);
  const sun = new T.DirectionalLight(0xfff2dc, 2.5);
  sun.position.set(-7, 15, 8);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, far: 50 });
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.normalBias = 0.018;
  scene.add(sun, new T.HemisphereLight(0xeef5ff, 0xffe7ce, 1.8));
  const ground = new T.Mesh(
    new T.PlaneGeometry(180, 180),
    new T.MeshStandardMaterial({ color: 0xc7cbcc, roughness: 1 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);
  const grid = new T.GridHelper(130, 130, 0x7a858b, 0x7a858b);
  grid.material.transparent = true;
  grid.material.opacity = 0.2;
  grid.position.y = 0.005;
  scene.add(grid);
  const vehicle = truck();
  scene.add(vehicle);
  const surface = new T.MeshStandardMaterial({ roughness: 1 });
  const slab = new T.Mesh(new T.BoxGeometry(), surface);
  slab.castShadow = slab.receiveShadow = true;
  scene.add(slab);
  const loader = new T.TextureLoader(),
    maps = new Map();
  const line = new T.LineSegments(new T.BufferGeometry(), new T.LineBasicMaterial({ color: 0x30383d }));
  scene.add(line);
  const tags = Array.from({ length: 3 }, () => {
    const el = document.createElement('span');
    el.className = 'dimension';
    canvas.after(el);
    return { el, point: new T.Vector3() };
  });
  const buttons = [...document.querySelectorAll('.tools button')];
  let angle,
    tilt,
    zoom,
    drag,
    scheduled = false,
    width = 0,
    height = 0;
  const origin = new T.Vector3();
  function draw() {
    scheduled = false;
    if (!width || !height || context.isContextLost()) return;
    const aspect = width / height;
    const extent = Math.max(14, 16.1 / aspect) / zoom;
    const half = extent / 2;
    Object.assign(camera, { left: -half * aspect, right: half * aspect, top: half, bottom: -half });
    camera.position
      .set(Math.sin(angle) * Math.cos(tilt), Math.sin(tilt), Math.cos(angle) * Math.cos(tilt))
      .multiplyScalar(42)
      .add(origin);
    camera.lookAt(origin);
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
    tags.forEach(({ el, point }) => {
      const p = point.clone().project(camera);
      el.style.left = (p.x + 1) * 50 + '%';
      el.style.top = (1 - p.y) * 50 + '%';
    });
    buttons[0].disabled = zoom >= 1.8;
    buttons[1].disabled = zoom <= 0.7;
  }
  function request() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(draw);
    }
  }
  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio, 1600 / Math.max(width, height)));
    renderer.setSize(width, height, false);
    request();
  }
  function update({ length, width, depth, kind }) {
    if (!maps.has(kind)) {
      const map = loader.load('assets/' + kind + '.webp', request);
      map.wrapS = map.wrapT = T.RepeatWrapping;
      map.colorSpace = T.SRGBColorSpace;
      map.anisotropy = 4;
      maps.set(kind, map);
    }
    const map = maps.get(kind);
    if (surface.map !== map) {
      surface.map = map;
      surface.needsUpdate = true;
    }
    // El modelo es esquemático. La cifra de m³ se calcula con las medidas sin ajustar.
    const ratio = 9 / Math.max(length, width);
    const x = Math.max(1.4, length * ratio),
      z = Math.max(1.4, width * ratio),
      y = Math.min(2.5, 0.48 + depth * 0.025);
    map.repeat.set(Math.max(1, x / 3), Math.max(1, z / 2.25));
    slab.scale.set(x, y, z);
    slab.position.set(0, y / 2, 1.22);
    vehicle.position.set(-x * 0.13, 0, -z / 2 - 0.34);
    vehicle.scale.setScalar(0.89);
    const left = -x / 2,
      right = x / 2,
      front = z / 2 + 1.22,
      rear = 1.22 - z / 2;
    const marks = [];
    function measure(a, b, tick, index, value) {
      const start = new T.Vector3(...a),
        end = new T.Vector3(...b);
      marks.push(start, end);
      for (const p of [start, end]) marks.push(p.clone().add(tick), p.clone().sub(tick));
      const tag = tags[index];
      tag.point.lerpVectors(start, end, 0.5);
      tag.el.textContent = value;
    }
    const fmt = (n) => n.toLocaleString('es-CL', { maximumFractionDigits: 4 });
    measure(
      [left, 0.03, front + 0.55],
      [right, 0.03, front + 0.55],
      new T.Vector3(0, 0, 0.19),
      0,
      fmt(length) + ' m',
    );
    measure(
      [right + 0.55, 0.03, rear],
      [right + 0.55, 0.03, front],
      new T.Vector3(0.19, 0, 0),
      1,
      fmt(width) + ' m',
    );
    measure(
      [left - 0.46, 0.04, front],
      [left - 0.46, y, front],
      new T.Vector3(0.2, 0, 0),
      2,
      fmt(depth) + ' cm',
    );
    line.geometry.dispose();
    line.geometry = new T.BufferGeometry().setFromPoints(marks);
    request();
  }
  function reset() {
    angle = -0.53;
    tilt = 0.61;
    zoom = 1;
    request();
  }
  function changeZoom(delta) {
    zoom = Math.max(0.7, Math.min(1.8, zoom + delta));
    request();
  }
  function orbit(a, t) {
    angle = a;
    tilt = Math.max(0.23, Math.min(1.42, t));
    request();
  }
  buttons[0].onclick = () => changeZoom(0.15);
  buttons[1].onclick = () => changeZoom(-0.15);
  buttons[2].onclick = reset;
  canvas.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, angle, tilt };
  };
  canvas.onpointermove = (e) => {
    if (e.pointerId === drag?.id)
      orbit(drag.angle - (e.clientX - drag.x) * 0.01, drag.tilt + (e.clientY - drag.y) * 0.007);
  };
  canvas.onlostpointercapture = canvas.onpointercancel = () => (drag = null);
  canvas.onkeydown = (e) => {
    const keys = {
      ArrowUp: () => orbit(angle, tilt + 0.1),
      ArrowDown: () => orbit(angle, tilt - 0.1),
      ArrowLeft: () => orbit(angle + 0.17),
      ArrowRight: () => orbit(angle - 0.17),
      '+': () => changeZoom(0.15),
      '=': () => changeZoom(0.15),
      '-': () => changeZoom(-0.15),
      0: reset,
    };
    if (Object.hasOwn(keys, e.key)) {
      e.preventDefault();
      keys[e.key]();
    }
  };
  update(initial);
  reset();
  resize();
  new ResizeObserver(resize).observe(canvas);
  return { update };
}
