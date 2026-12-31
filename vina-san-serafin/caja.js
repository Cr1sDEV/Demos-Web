import * as T from '../vina-lacre-rojo/assets/three.js';

const pi = Math.PI;
const wines = [
  ['Venuste', 'Semillón', '#83511a', '#332b08'],
  ['Venuste', 'Carménère', '#893238', '#160f0f'],
  ['San Serafín', 'País', '#215a48', '#121b0e'],
];
function texture(w, h, paint) {
  const sheet = document.createElement('canvas');
  sheet.width = w;
  sheet.height = h;
  paint(sheet.getContext('2d'));
  const map = new T.CanvasTexture(sheet);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}
function label(i, photo) {
  const [line, grape, tone] = wines[i];
  return texture(840, 1080, (c) => {
    c.fillStyle = '#fff4d9';
    c.fillRect(0, 0, 840, 1080);
    c.fillStyle = tone;
    c.fillRect(0, 0, 840, 40);
    c.fillRect(0, 1040, 840, 40);
    c.strokeStyle = tone;
    c.lineWidth = 4;
    c.strokeRect(32, 63, 776, 950);
    const text = (str, y, font) => {
      c.textAlign = 'center';
      c.fillStyle = tone;
      c.font = font;
      c.fillText(str, 420, y, 700);
    };
    text('VIÑA SAN SERAFÍN', 154, '600 41px DM');
    text(line, 310, '510 144px News');
    c.save();
    c.beginPath();
    c.ellipse(420, 561, 287, 209, 0, 0, 2 * pi);
    c.clip();
    c.drawImage(photo, 750, 30, 1110, 810, 133, 352, 574, 418);
    c.restore();
    c.stroke();
    text(grape, 895, 'italic 520 99px News');
    text('M E L O Z A L   ·   M A U L E', 971, '640 28px DM');
  });
}
const standard = (color, params = {}) =>
  new T.MeshStandardMaterial({ color, roughness: 0.69, ...params });
function add(group, obj, x = 0, y = 0, z = 0) {
  obj.position.set(x, y, z);
  group.add(obj);
  return obj;
}
function lathe(group, m, profile, span = 2 * pi) {
  const g = new T.LatheGeometry(
    profile.map((p) => new T.Vector2(...p)),
    96,
    -span / 2,
    span,
  );
  return add(group, new T.Mesh(g, m));
}
function bottle(i, art) {
  const group = new T.Group();
  const [, grape, tone, body] = wines[i];
  group.name = grape;
  const glass = standard(body, { metalness: 0.17, roughness: 0.12, envMapIntensity: 0.21 });
  const foil = standard(tone, { metalness: 0.32, roughness: 0.37, envMapIntensity: 0.42 });
  const brass = standard('#daa757', { metalness: 0.48, roughness: 0.32 });
  lathe(group, glass, [
    [0, 0.13],
    [0.2, 0.08],
    [0.31, 0],
    [0.35, 0.002],
    [0.38, 0.023],
    [0.39, 0.07],
    [0.39, 1.85],
    [0.387, 1.93],
    [0.376, 1.99],
    [0.347, 2.05],
    [0.29, 2.104],
    [0.23, 2.15],
    [0.18, 2.203],
    [0.155, 2.26],
    [0.146, 2.33],
    [0.131, 3.06],
    [0, 3.06],
  ]);
  lathe(group, foil, [
    [0.14, 2.47],
    [0.151, 2.476],
    [0.15, 2.51],
    [0.142, 2.87],
    [0.16, 2.89],
    [0.165, 2.902],
    [0.165, 2.978],
    [0.153, 2.99],
    [0.152, 3.065],
    [0.142, 3.08],
    [0, 3.08],
  ]);
  for (const y of [2.511, 2.548, 3.005])
    lathe(group, brass, [
      [0.154, y],
      [0.154, y + 0.014],
    ]);
  lathe(
    group,
    standard('#dedbcd', { map: label(i, art), envMapIntensity: 0.12 }),
    [
      [0.392, 0.44],
      [0.392, 1.72],
    ],
    2.18,
  );
  return group;
}
function wood() {
  return texture(512, 256, (c) => {
    c.fillStyle = '#dcaa70';
    c.fillRect(0, 0, 512, 256);
    let seed = 77;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let j = 0; j < 890; j++) {
      const y = rand() * 256;
      c.strokeStyle = j % 2 ? '#ffeeb133' : '#84401631';
      c.lineWidth = 0.28 + rand() * 0.9;
      c.beginPath();
      c.moveTo(-3, y);
      c.bezierCurveTo(
        150,
        y - 3 + 6 * Math.sin(y / 23),
        345,
        y + 8 * Math.cos(y / 15),
        514,
        y + rand() * 3,
      );
      c.stroke();
    }
  });
}
function crate(parent) {
  const grain = wood(),
    cross = grain.clone();
  cross.center.set(0.5, 0.5);
  cross.rotation = pi / 2;
  const timber = standard('#eadfc8', { map: grain }),
    upright = standard('#e0d4c5', { map: cross });
  const interior = standard('#724b32', { map: grain });
  const dark = standard('#684424');
  const brand = new T.MeshBasicMaterial({
    map: texture(1280, 140, (c) => {
      c.drawImage(grain.image, 0, 0, 1280, 140);
      c.fillStyle = '#57331b';
      c.font = '660 64px News';
      c.textAlign = 'center';
      c.fillText('Viña San Serafín', 640, 97);
      c.fillRect(100, 72, 245, 3);
      c.fillRect(935, 72, 245, 3);
    }),
  });
  // Seis caras independientes para orientar la veta de la caja.
  function panel(x, y, z, w, h, d, m, front = m) {
    const p = add(parent, new T.Group(), x, y, z);
    const plane = (width, height, x, y, z, rx, ry, material) => {
      const face = add(p, new T.Mesh(new T.PlaneGeometry(width, height), material), x, y, z);
      face.rotation.set(rx, ry, 0);
    };
    plane(w, h, 0, 0, d / 2, 0, 0, front);
    plane(w, h, 0, 0, -d / 2, 0, pi, m);
    for (const sign of [-1, 1]) {
      plane(w, d, 0, (sign * h) / 2, 0, (-sign * pi) / 2, 0, m);
      plane(d, h, (sign * w) / 2, 0, 0, 0, (sign * pi) / 2, m);
    }
  }
  panel(0, 1.65, -0.513, 3.1, 3.5, 0.09, interior);
  for (const s of [-1, 1]) {
    panel(1.495 * s, 1.65, 0, 0.11, 3.3, 1.02, upright);
    panel(0, 1.65 + s * 1.7, 0, 3.1, 0.1, 1.03, timber);
    panel(0.48 * s, 1.65, -0.05, 0.065, 3.3, 0.84, upright);
  }
  panel(0, 0.18, 0.535, 3.1, 0.36, 0.08, timber, brand);
  panel(0, 3.19, 0.535, 3.1, 0.22, 0.08, timber);
  for (const x of [-1.49, 1.49])
    for (const y of [0.18, 3.18]) {
      const pin = add(
        parent,
        new T.Mesh(new T.CylinderGeometry(0.019, 0.019, 0.023, 16), dark),
        x,
        y,
        0.575,
      );
      pin.rotation.x = pi / 2;
    }
}
function floor(scene) {
  const shade = texture(512, 256, (c) => {
    c.scale(2, 1);
    const g = c.createRadialGradient(128, 128, 4, 128, 128, 128);
    g.addColorStop(0, '#321803ad');
    g.addColorStop(0.57, '#3317086b');
    g.addColorStop(1, '#391e0d00');
    c.fillStyle = g;
    c.fillRect(0, 0, 256, 256);
  });
  const obj = add(
    scene,
    new T.Mesh(
      new T.PlaneGeometry(1, 1),
      new T.MeshBasicMaterial({ map: shade, transparent: true, depthWrite: false }),
    ),
  );
  obj.rotation.x = -pi / 2;
  return obj;
}
export function create(canvas, gl, art, solo = false) {
  const renderer = new T.WebGLRenderer({ canvas, context: gl, alpha: true, antialias: true });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(29, 1, 0.1, 55);
  const room = new T.RoomEnvironment(),
    pmrem = new T.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(room, 0.025).texture;
  room.dispose();
  pmrem.dispose();
  add(scene, new T.DirectionalLight('#fff5e4', 1.08), -3, 4, 4);
  add(scene, new T.DirectionalLight('#fff3ca', 0.76), 3, 1, -2);
  scene.add(new T.HemisphereLight('#fff7df', '#c4a98d', 0.43));
  const bottles = wines.map((_, i) => bottle(i, art));
  const base = add(scene, new T.Group(), 0, solo ? -1.54 : -1.65, 0);
  if (!solo) crate(base);
  const shadow = floor(scene);
  shadow.scale.set(...(solo ? [1.97, 0.94, 1] : [5.7, 2.8, 1]));
  shadow.position.y = solo ? -1.54 : -1.751;
  const slots = add(base, new T.Group());
  let frame = 0,
    spin,
    tilt,
    zoom;
  function render() {
    frame = 0;
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h || canvas.hidden) return;
    const ratio = Math.min(devicePixelRatio, 2);
    if (canvas.width !== Math.floor(w * ratio) || canvas.height !== Math.floor(h * ratio)) {
      renderer.setPixelRatio(ratio);
      renderer.setSize(w, h, false);
    }
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const distance = solo ? 6.7 : Math.max(9.9, 8.25 / camera.aspect) / zoom;
    camera.position
      .set(Math.sin(spin) * Math.cos(tilt), Math.sin(tilt), Math.cos(spin) * Math.cos(tilt))
      .multiplyScalar(distance);
    camera.lookAt(0, solo ? 0 : -0.07, 0);
    renderer.render(scene, camera);
  }
  function request() {
    if (!frame) frame = requestAnimationFrame(render);
  }
  function reset() {
    spin = solo ? 0 : 0.32;
    tilt = solo ? 0.025 : 0.16;
    zoom = 1;
    request();
  }
  function move(dx = 0, dy = 0, dz = 0) {
    spin += dx;
    tilt = Math.min(1.38, Math.max(-0.08, tilt + dy));
    zoom = Math.min(1.95, Math.max(0.66, zoom + dz));
    request();
  }
  if (!solo) {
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
      if (!drag || e.pointerId !== drag.pointerId) return;
      move((drag.clientX - e.clientX) * 0.009, (e.clientY - drag.clientY) * 0.007);
      drag = e;
    };
    canvas.onkeydown = (e) => {
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      const keys = {
        ArrowLeft: [0.16],
        ArrowRight: [-0.16],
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
    new ResizeObserver(request).observe(canvas);
  }
  reset();
  return (choices) => {
    slots.clear();
    choices.forEach((wine, i) => add(slots, bottles[wine].clone(), solo ? 0 : (i - 1) * 0.96, 0, 0));
    request();
  };
}
