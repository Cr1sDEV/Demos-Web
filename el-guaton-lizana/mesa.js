import * as T from '../anago-izakaya/assets/three.js';

// Superficies de revolución para la vajilla, el jarro y los vasos.
const pi = Math.PI;
const material = (color, props = {}) => new T.MeshStandardMaterial({ color, roughness: 0.6, ...props });
function put(parent, geometry, mat, x = 0, y = 0, z = 0) {
  const mesh = new T.Mesh(geometry, mat);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
function lathe(parent, profile, mat, x = 0, y = 0, z = 0) {
  const geometry = new T.LatheGeometry(
    profile.map((p) => new T.Vector2(...p)),
    72,
  );
  return put(parent, geometry, mat, x, y, z);
}
function rod(group, r, h, mat, x, y, z) {
  return put(group, new T.CylinderGeometry(r, r, h, 48), mat, x, y, z);
}
function ring(group, r, d, mat, x, y, z) {
  const hoop = put(group, new T.TorusGeometry(r, d, 10, 64), mat, x, y, z);
  hoop.rotation.x = pi / 2;
  return hoop;
}
function oval(group, mat, x, y, z, w, h, d) {
  const mesh = put(group, new T.SphereGeometry(1, 24, 16), mat, x, y, z);
  mesh.scale.set(w, h, d);
  return mesh;
}
function box(group, mat, x, y, z, w, h, d) {
  return put(group, new T.BoxGeometry(w, h, d), mat, x, y, z);
}
function texture(source) {
  const map = new T.CanvasTexture(source);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}
function textile() {
  const c = document.createElement('canvas');
  c.width = c.height = 1024;
  const g = c.getContext('2d');
  g.fillStyle = '#fff8df';
  g.fillRect(0, 0, 1024, 1024);
  g.fillStyle = '#bd2d2390';
  for (let i = 0; i < 1024; i += 64) {
    g.fillRect(i, 0, 32, 1024);
    g.fillRect(0, i, 1024, 32);
  }
  g.fillStyle = '#fff4';
  for (let i = 0; i < 1024; i += 4) {
    g.fillRect(i, 0, 1, 1024);
    g.fillRect(0, i, 1024, 1);
  }
  return texture(c);
}
export function create(canvas, gl, photos) {
  const renderer = new T.WebGLRenderer({ canvas, context: gl, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  // Las luces y las piezas se mantienen fijas durante el giro de cámara.
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-4, 4, 4, -4, 0.1, 45);
  const sky = new T.HemisphereLight(0xfffff9, 0xf5bc88, 1.65);
  const key = new T.DirectionalLight(0xfff6df, 2.02);
  key.position.set(-3, 8, 5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 0.2, far: 25 });
  key.shadow.normalBias = 0.012;
  key.shadow.bias = -0.0004;
  const fill = new T.DirectionalLight(0xe7efff, 0.91);
  fill.position.set(4, 3, -5);
  scene.add(sky, key, fill);
  const blue = material('#224882'),
    ceramic = material('#fff9eb', { roughness: 0.28, side: T.DoubleSide });
  const silver = material('#dddde5', { metalness: 0.28, roughness: 0.22 }),
    wood = material('#914926'),
    brown = material('#592c19');
  const cloth = material('#ffffff', { map: textile() });
  const clay = material('#a04824', { side: T.DoubleSide }),
    black = material('#272238');
  const red = material('#cc301e'),
    leaf = material('#39802f'),
    cream = material('#fef5cf');
  // Base y mantel
  rod(scene, 3.18, 0.21, wood, 0, -0.16, 0);
  ring(scene, 3.135, 0.07, brown, 0, -0.23, 0);
  put(scene, new T.CylinderGeometry(3.2, 3.2, 0.11, 120), [cloth, cloth, wood], 0, -0.056, 0);
  ring(scene, 3.18, 0.022, cream, 0, -0.003, 0);
  const clothNapkin = material('#eee9df');
  const glass = material('#c2eaff', { transparent: true, opacity: 0.42, roughness: 0.14 });
  const juice = material('#feaa23', { roughness: 0.23 });
  const dishModels = photos.map((img, i) => {
    const dish = new T.Group(),
      bowl = i > 1;
    const high = bowl ? 0.3 : 0.135;
    const level = bowl ? 0.22 : 0.1;
    lathe(
      dish,
      [
        [0, 0.008],
        [0.53, 0.008],
        [0.6, 0.026],
        [0.78, high * 0.65],
        [0.84, high],
        [0.82, high + 0.015],
        [0.64, level],
        [0, 0.063],
      ],
      ceramic,
    );
    ring(dish, 0.835, 0.014, blue, 0, high + 0.003, 0);
    // Coordenadas radiales: el borde de loza se mantiene al inclinar la mesa.
    const food = lathe(
      dish,
      [
        [0.833, high + 0.019],
        [0.795, high + 0.03],
        [0.67, level + 0.026],
        [0.63, level + 0.047],
        [0.5, level + 0.085],
        [0.29, level + 0.125],
        [0, level + 0.135],
      ],
      material('#fff', { map: texture(img), side: T.DoubleSide }),
    );
    const { position, uv } = food.geometry.attributes;
    for (let v = 0; v < position.count; v++)
      uv.setXY(v, 0.5 + position.getX(v) * 0.564, 0.5 - position.getZ(v) * 0.564);
    // Servilleta, tenedor y cuchillo
    box(dish, clothNapkin, -1, 0.021, 0.04, 0.22, 0.032, 1.08);
    for (let x of [-1.075, -1.045]) box(dish, blue, x, 0.04, 0.04, 0.012, 0.007, 1.07);
    for (const x of [-0.97, 0.95]) {
      box(dish, black, x, 0.071, 0.269, 0.08, 0.057, 0.54);
      box(dish, silver, x, 0.078, -0.086, 0.05, 0.035, 0.26);
      for (let z of [0.12, 0.43]) rod(dish, 0.014, 0.01, silver, x, 0.101, z);
    }
    box(dish, silver, -0.97, 0.08, -0.238, 0.15, 0.033, 0.105);
    for (let j = 0; j < 4; j++) box(dish, silver, -1.032 + j * 0.041, 0.08, -0.404, 0.019, 0.035, 0.24);
    box(dish, silver, 0.925, 0.08, -0.34, 0.115, 0.04, 0.46);
    // Vaso de jugo
    rod(dish, 0.178, 0.3, juice, 0.74, 0.164, -0.85);
    rod(dish, 0.188, 0.425, glass, 0.74, 0.218, -0.85);
    ring(dish, 0.181, 0.013, ceramic, 0.74, 0.43, -0.85);
    return dish;
  });
  // Centro de mesa de greda, pan y pebre
  const jug = new T.Group();
  scene.add(jug);
  jug.position.set(-0.28, 0, -0.32);
  lathe(
    jug,
    [
      [0, 0],
      [0.22, 0],
      [0.36, 0.235],
      [0.366, 0.43],
      [0.23, 0.64],
      [0.24, 0.8],
      [0.3, 0.88],
      [0.26, 0.89],
      [0.198, 0.77],
      [0.19, 0.65],
      [0, 0.32],
    ],
    clay,
  );
  ring(jug, 0.287, 0.026, brown, 0, 0.88, 0);
  for (const y of [0.305, 0.35, 0.4]) ring(jug, 0.36, 0.012, y === 0.35 ? blue : cream, 0, y, 0);
  const handle = put(jug, new T.TorusGeometry(0.196, 0.043, 10, 42), clay, -0.334, 0.55, 0);
  handle.scale.y = 1.34;
  rod(jug, 0.234, 0.012, brown, 0, 0.803, 0);
  rod(scene, 0.49, 0.055, wood, 0.24, 0.036, 0.35);
  ring(scene, 0.456, 0.04, clay, 0.24, 0.08, 0.35);
  const crust = material('#d98628'),
    crumb = material('#fbd494');
  for (let i = 0; i < 4; i++) {
    const x = 0.24 + ((i % 2) - 0.5) * 0.3,
      z = 0.35 + (Math.floor(i / 2) - 0.5) * 0.35;
    oval(scene, crust, x, 0.196, z, 0.16, 0.137, 0.2);
    oval(scene, crumb, x, 0.326, z, 0.029, 0.012, 0.105).rotation.y = 0.24;
  }
  const pebre = new T.Group();
  scene.add(pebre);
  pebre.position.set(0.52, 0, -0.33);
  lathe(
    pebre,
    [
      [0, 0],
      [0.16, 0],
      [0.275, 0.22],
      [0.252, 0.22],
      [0.17, 0.1],
      [0, 0.1],
    ],
    clay,
  );
  rod(pebre, 0.24, 0.045, red, 0, 0.173, 0);
  for (let i = 0; i < 36; i++) {
    const a = i * 2.4,
      r = 0.037 * Math.sqrt(i);
    box(
      pebre,
      [leaf, red, red, cream][i % 4],
      r * Math.cos(a),
      0.2,
      r * Math.sin(a),
      0.055,
      0.047,
      0.051,
    ).rotation.set(a, 0.3, a);
  }
  // Los modelos comparten geometrías y texturas. Solo se sustituyen los puestos.
  const seats = new T.Group();
  scene.add(seats);
  let angle = 0.16,
    pitch = 1.02,
    zoom = 1,
    frame,
    drag;
  function render() {
    frame = 0;
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    const span = Math.max(3.46, (3.59 * w) / h) / zoom;
    camera.left = -span;
    camera.right = span;
    camera.top = (span * h) / w;
    camera.bottom = -camera.top;
    camera.position.set(
      10 * Math.cos(pitch) * Math.sin(angle),
      10 * Math.sin(pitch),
      10 * Math.cos(pitch) * Math.cos(angle),
    );
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }
  function draw() {
    pitch = Math.min(1.55, Math.max(0.32, pitch));
    zoom = Math.max(0.75, Math.min(1.65, zoom));
    if (!frame) frame = requestAnimationFrame(render);
  }
  function resize() {
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    draw();
  }
  new ResizeObserver(resize).observe(canvas);
  const [minus, reset, plus] = document.querySelectorAll('.controls button');
  minus.onclick = () => {
    zoom -= 0.2;
    draw();
  };
  plus.onclick = () => {
    zoom += 0.2;
    draw();
  };
  reset.onclick = () => {
    angle = 0.16;
    pitch = 1.02;
    zoom = 1;
    draw();
  };
  canvas.onkeydown = (e) => {
    if (e.key === '0') reset.click();
    else if (e.key === 'ArrowLeft') angle += 0.18;
    else if (e.key === 'ArrowRight') angle -= 0.18;
    else if (e.key === 'ArrowUp') pitch += 0.12;
    else if (e.key === 'ArrowDown') pitch -= 0.12;
    else if (e.key === '+' || e.key === '=') plus.click();
    else if (e.key === '-') minus.click();
    else return;
    e.preventDefault();
    draw();
  };
  canvas.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    drag = { angle, pitch, x: e.clientX, y: e.clientY, id: e.pointerId };
  };
  canvas.onpointermove = (e) => {
    if (e.pointerId !== drag?.id) return;
    angle = drag.angle - ((e.clientX - drag.x) * 5) / canvas.clientWidth;
    pitch = drag.pitch + (e.clientY - drag.y) * 0.007;
    draw();
  };
  canvas.onlostpointercapture = () => (drag = null);
  return (items) => {
    const list = items.length ? items : [2, 0, 1, 3];
    seats.clear();
    renderer.shadowMap.needsUpdate = true;
    const n = list.length;
    list.forEach((index, i) => {
      const model = dishModels[index].clone();
      const a = (2 * pi * i) / n + (n === 4 ? pi / 4 : 0);
      model.position.set(Math.sin(a) * 2.04, 0.005, Math.cos(a) * 2.04);
      model.rotation.y = a;
      model.scale.setScalar(n > 5 ? 0.68 : n === 5 ? 0.83 : 1.04);
      seats.add(model);
    });
    resize();
  };
}
