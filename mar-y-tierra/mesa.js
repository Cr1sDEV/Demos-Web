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
const navy = material('#17496b'),
  wood = material('#ac5837'),
  ivory = material('#fff9e9'),
  linen = material('#efdfbd'),
  terra = material('#ba3e20'),
  green = material('#357056'),
  yellow = material('#ffb32e'),
  metal = material('#becbcb', { metalness: 0.33, roughness: 0.28 });
const glass = material('#81c7dc', {
  transparent: true,
  opacity: 0.5,
  roughness: 0.15,
  depthWrite: false,
});
function group(parent, x = 0, y = 0, z = 0) {
  const g = new T.Group();
  g.position.set(x, y, z);
  parent.add(g);
  return g;
}
function seat() {
  const c = new T.Group();
  for (const i of [-1, 1]) {
    for (const j of [-1, 1]) {
      const leg = rod(c, 0.043, 1.04, wood, 0.43 * i, -1.15, j * 0.4);
      leg.rotation.z = i * 0.09;
      leg.rotation.x = -j * 0.09;
    }
    rod(c, 0.046, 1, wood, i * 0.422, -0.12, 0.47);
  }
  rod(c, 0.635, 0.12, wood, 0, -0.66, 0);
  rod(c, 0.608, 0.085, navy, 0, -0.566, 0);
  const back = put(
    c,
    new T.CylinderGeometry(0.677, 0.677, 0.27, 30, 1, true, -0.87, 1.74),
    navy,
    0,
    0.26,
    0,
  );
  back.material.side = T.DoubleSide;
  for (let j = -2; j <= 2; j++) {
    const angle = j * 0.21;
    rod(c, 0.023, 0.82, wood, 0.64 * Math.sin(angle), -0.19, 0.64 * Math.cos(angle));
  }
  return c;
}
function setting() {
  const p = new T.Group();
  rod(p, 0.64, 0.018, linen, 0, 0.013, 0);
  for (const r of [0.59, 0.61]) ring(p, r, 0.006, terra, 0, 0.023, 0);
  lathe(
    p,
    [
      [0, 0.03],
      [0.355, 0.03],
      [0.49, 0.082],
      [0.51, 0.1],
      [0.488, 0.106],
      [0.38, 0.075],
      [0, 0.075],
    ],
    ivory,
  );
  ring(p, 0.486, 0.01, navy, 0, 0.105, 0);
  ring(p, 0.455, 0.004, navy, 0, 0.103, 0);
  box(p, navy, -0.642, 0.039, 0.02, 0.19, 0.033, 0.83);
  for (const z of [0.31, 0.35]) box(p, ivory, -0.642, 0.057, z, 0.19, 0.003, 0.012);
  for (const i of [-1, 1]) {
    const x = 0.65 * i;
    box(p, metal, x, 0.083, 0.13, 0.054, 0.038, 0.53);
    if (i === 1) box(p, metal, x, 0.08, -0.25, 0.084, 0.024, 0.325);
    else for (let n = -1; n < 2; n++) box(p, metal, x + n * 0.035, 0.084, -0.22, 0.018, 0.02, 0.21);
  }
  const cup = group(p, 0.32, 0, -0.57);
  const flute = lathe(
    cup,
    [
      [0, 0],
      [0.108, 0],
      [0.138, 0.34],
      [0.13, 0.345],
      [0.098, 0.02],
      [0, 0.02],
    ],
    glass,
  );
  flute.castShadow = false;
  ring(cup, 0.134, 0.007, ivory, 0, 0.341, 0);
  rod(cup, 0.11, 0.205, glass, 0, 0.12, 0).castShadow = false;
  return p;
}
function decoration(parent) {
  lathe(
    parent,
    [
      [0, 0],
      [0.19, 0],
      [0.235, 0.2],
      [0.22, 0.31],
      [0.098, 0.42],
      [0.092, 0.56],
      [0.078, 0.56],
      [0.078, 0.3],
    ],
    navy,
  );
  for (const h of [0.2, 0.24]) ring(parent, 0.233, 0.009, ivory, 0, h, 0);
  for (let n = 0; n < 8; n++) {
    const s = group(parent, 0, 0.425, 0);
    s.rotation.order = 'YXZ';
    s.rotation.y = n * 2.4;
    s.rotation.x = 0.24 + n * 0.09;
    const h = 0.79 - n * 0.034;
    rod(s, 0.012, h, green, 0, h / 2, 0);
    oval(s, green, 0.068, h * 0.62, 0, 0.06, 0.143, 0.036).rotation.z = -0.5;
    for (let j = 0; j < 6; j++) {
      const a = (j * pi) / 3;
      oval(
        s,
        n % 2 ? ivory : terra,
        0.078 * Math.sin(a),
        h,
        0.078 * Math.cos(a),
        0.062,
        0.036,
        0.081,
      ).rotation.y = a;
    }
    oval(s, yellow, 0, h + 0.02, 0, 0.055, 0.038, 0.055);
  }
}
function shadow() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, '#1c363a9f');
  g.addColorStop(0.62, '#15354547');
  g.addColorStop(1, '#15354500');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  return new T.MeshBasicMaterial({ map: texture(c), transparent: true, depthWrite: false });
}
export function create(canvas, gl) {
  const renderer = new T.WebGLRenderer({ canvas, context: gl, antialias: true, alpha: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-5, 5, 5, -5, 0.1, 60);
  const light = new T.DirectionalLight('#fff0d8', 2.55);
  light.position.set(-4, 8, 4);
  light.castShadow = true;
  Object.assign(light.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 0.2, far: 20 });
  light.shadow.mapSize.set(1024, 1024);
  light.shadow.normalBias = 0.009;
  scene.add(light, new T.HemisphereLight('#fffaf1', '#ffe0d2', 1.89));
  const floor = put(scene, new T.PlaneGeometry(1, 1), shadow(), 0, -1.68, 0);
  floor.castShadow = false;
  floor.rotation.x = -pi / 2;
  const top = group(scene);
  rod(top, 1, 0.14, wood, 0, -0.08, 0);
  rod(top, 1.006, 0.065, ivory, 0, -0.029, 0);
  for (const r of [0.973, 0.986]) ring(top, r, 0.004, navy, 0, 0.006, 0);
  rod(top, 0.985, 0.06, navy, 0, -0.158, 0);
  lathe(
    scene,
    [
      [0, -1.65],
      [0.79, -1.65],
      [0.77, -1.55],
      [0.4, -1.42],
      [0.24, -1.29],
      [0.19, -0.5],
      [0.46, -0.16],
    ],
    wood,
  );
  decoration(scene);
  const chair = seat(),
    place = setting();
  const stations = Array.from({ length: 8 }, () => {
    const g = group(scene),
      plate = place.clone(),
      stool = chair.clone();
    const dish = put(
      plate,
      new T.PlaneGeometry(1.015, 1.015),
      new T.MeshBasicMaterial({ alphaTest: 0.5 }),
      0,
      0.119,
      0,
    );
    dish.rotation.x = -pi / 2;
    dish.visible = false;
    dish.castShadow = false;
    g.add(plate, stool);
    return { g, plate, stool, dish };
  });
  let yaw = -0.49,
    angle = 0.88,
    span = 8,
    frame = 0;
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
    const width = span * Math.max(1, (1.1 * w) / h),
      height = (width * h) / w;
    Object.assign(camera, { left: -width / 2, right: width / 2, top: height / 2, bottom: -height / 2 });
    camera.updateProjectionMatrix();
    camera.position.set(
      Math.sin(yaw) * Math.cos(angle) * 16,
      Math.sin(angle) * 16,
      Math.cos(yaw) * Math.cos(angle) * 16,
    );
    camera.lookAt(0, -0.58, 0);
    renderer.render(scene, camera);
  }
  const request = () => {
    if (!frame) frame = requestAnimationFrame(draw);
  };
  function rotate(dx, dy = 0) {
    yaw += dx;
    angle = Math.max(0.27, Math.min(1.49, angle + dy));
    request();
  }
  function reset() {
    yaw = -0.49;
    angle = 0.88;
    request();
  }
  const [left, home, right] = document.querySelectorAll('.controls button');
  left.onclick = () => rotate(0.36);
  right.onclick = () => rotate(-0.36);
  home.onclick = reset;
  let start;
  canvas.onpointerdown = (e) => {
    if (e.button !== 0 || !e.isPrimary) return;
    start = e;
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onlostpointercapture = () => (start = null);
  canvas.onpointermove = (e) => {
    if (!start || e.pointerId !== start.pointerId) return;
    rotate((start.clientX - e.clientX) * 0.009, (e.clientY - start.clientY) * 0.007);
    start = e;
  };
  canvas.onkeydown = (e) => {
    const keys = { ArrowLeft: [0.18], ArrowRight: [-0.18], ArrowUp: [0, 0.12], ArrowDown: [0, -0.12] };
    if (e.key === '0') reset();
    else if (Object.hasOwn(keys, e.key)) rotate(...keys[e.key]);
    else return;
    e.preventDefault();
  };
  new ResizeObserver(request).observe(canvas);
  const cache = new Map();
  function photo(img) {
    if (!cache.has(img)) {
      img.loading = 'eager';
      const map = texture(img);
      cache.set(img, map);
      img
        .decode()
        .then(() => {
          map.needsUpdate = true;
          request();
        })
        .catch(() => {});
    }
    return cache.get(img);
  }
  return (guests, images) => {
    const count = Math.max(guests, images.length);
    const radius = Math.max(2.08, 0.87 / Math.sin(pi / Math.max(count, 2)) + 0.87);
    top.scale.set(radius, 1, radius);
    span = (radius + 1.42) * 2.15;
    floor.scale.set(span * 1.15, span * 1.15, 1);
    stations.forEach(({ g, plate, stool, dish }, i) => {
      g.visible = i < count;
      g.rotation.y = (2 * pi * i) / count;
      plate.position.z = radius - 0.78;
      stool.position.z = radius + 0.54;
      stool.visible = i < guests;
      dish.visible = i < images.length;
      if (dish.visible) {
        dish.material.map = photo(images[i]);
        dish.material.needsUpdate = true;
      }
    });
    request();
  };
}
