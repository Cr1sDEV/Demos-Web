// Módulo Three.js ya incluido y licenciado en la galería.
import * as T from '../anago-izakaya/assets/three.js';

function surface(width, height, paint) {
  const c = document.createElement('canvas');
  c.width = width;
  c.height = height;
  paint(c.getContext('2d'));
  const texture = new T.CanvasTexture(c);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}
function platePrint({ n, color }) {
  return surface(512, 512, (g) => {
    g.fillStyle = color;
    g.fillRect(0, 0, 512, 512);
    g.translate(256, 256);
    function ring(r, w, tint) {
      g.beginPath();
      g.strokeStyle = tint;
      g.lineWidth = w;
      g.arc(0, 0, r, 0, 2 * Math.PI);
      g.stroke();
    }
    ring(239, 4, '#ffffff4a');
    ring(228, 3, '#14141460');
    ring(132, 4, '#19191960');
    ring(124, 3, '#ffffff51');
    ring(88, 11, '#18181895');
    g.fillStyle = '#151515';
    g.font = '49px Anton';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    function word(label, y) {
      g.save();
      g.rotate(y - 0.116 * (label.length - 1));
      for (const ch of label) {
        g.fillText(ch, 0, -178);
        g.rotate(0.232);
      }
      g.restore();
    }
    word('HOUSE', 0);
    word('FITNESS', Math.PI);
    g.font = '40px Anton';
    g.fillText(String(n).replace('.', ','), -180, -7);
    g.fillText(String(n).replace('.', ','), 180, -7);
    g.font = '22px Anton';
    g.fillText('KG', -180, 28);
    g.fillText('KG', 180, 28);
  });
}
export function create(canvas, gl, home) {
  const renderer = new T.WebGLRenderer({ canvas, context: gl, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.01, 20);
  const steel = surface(512, 64, (g) => {
    const ramp = g.createLinearGradient(0, 0, 512, 0);
    [
      '#7f858c',
      '#f5faff',
      '#a4a5a5',
      '#535459',
      '#d2d9de',
      '#fff',
      '#b8bbc2',
      '#505157',
      '#939699',
      '#fff',
      '#76777d',
      '#343538',
      '#7f858c',
    ].forEach((color, i) => ramp.addColorStop(i / 12, color));
    g.fillStyle = ramp;
    g.fillRect(0, 0, 512, 64);
  });
  const metal = new T.MeshBasicMaterial({ map: steel });
  const chrome = new T.MeshStandardMaterial({ color: 0xc4c9cf, roughness: 0.25, metalness: 0.34 });
  const rubber = new T.MeshStandardMaterial({ color: 0x252525, roughness: 0.6 });
  const orange = new T.MeshStandardMaterial({ color: 0xff5225 });
  const sky = new T.HemisphereLight(0xfffafa, 0x99949d, 1.32);
  const key = new T.DirectionalLight(0xffffff, 2.2);
  key.position.set(4, 7, 3);
  const rim = new T.DirectionalLight(0xe4edff, 2.5);
  rim.position.set(-5, 3, -5);
  scene.add(key, rim, sky);
  const bar = new T.Group(),
    discs = new T.Group();
  scene.add(bar, discs);
  function cylinder(group, x, radius, length, material) {
    const m = new T.Mesh(new T.CylinderGeometry(radius, radius, length, 80), material);
    m.position.x = x;
    m.rotation.z = -Math.PI / 2;
    group.add(m);
    return m;
  }
  // Barra y mangas, en metros. Los aros delimitan las zonas de agarre.
  cylinder(bar, 0, 0.0155, 1.33, metal);
  for (const sign of [-1, 1]) {
    cylinder(bar, sign * 0.874, 0.025, 0.445, [metal, chrome, chrome]);
    cylinder(bar, sign * 0.645, 0.042, 0.035, metal);
    cylinder(bar, sign * 0.619, 0.017, 0.014, orange);
    cylinder(bar, sign * 1.098, 0.022, 0.005, rubber);
    cylinder(bar, sign * 1.101, 0.014, 0.002, orange);
    for (const x of [0.154, 0.166, 0.39, 0.402, 0.414, 0.57, 0.58])
      cylinder(bar, x * sign, 0.0164, 0.004, rubber);
    for (let i = 0; i < 11; i++) cylinder(bar, sign * (1.032 + 0.005 * i), 0.0252, 0.0015, chrome);
  }
  const templates = new Map();
  function plate(p) {
    if (templates.has(p.n)) return templates.get(p.n);
    const group = new T.Group();
    const edge = new T.MeshStandardMaterial({ color: p.color, roughness: 0.65 });
    const front = new T.MeshStandardMaterial({ map: platePrint(p), roughness: 0.6 });
    const half = p.thickness / 2;
    cylinder(group, 0, p.radius, p.thickness, edge);
    for (const sign of [-1, 1]) {
      const cap = new T.CylinderGeometry(p.radius * 0.965, p.radius * 0.965, 0.001, 80);
      const mesh = new T.Mesh(cap, [edge, front, front]);
      mesh.rotation.z = (-sign * Math.PI) / 2;
      mesh.rotateY(sign > 0 ? Math.PI : 0);
      mesh.position.x = sign * half;
      group.add(mesh);
      const lip = new T.Mesh(new T.TorusGeometry(p.radius * 0.973, p.radius * 0.026, 10, 80), edge);
      lip.rotation.y = Math.PI / 2;
      lip.position.x = sign * (half - 0.001);
      group.add(lip);
    }
    cylinder(group, 0, 0.042, p.thickness + 0.003, chrome);
    cylinder(group, 0, 0.032, p.thickness + 0.004, rubber);
    templates.set(p.n, group);
    return group;
  }
  const shade = surface(128, 128, (g) => {
    const ramp = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    ramp.addColorStop(0, '#000b');
    ramp.addColorStop(1, '#0000');
    g.fillStyle = ramp;
    g.fillRect(0, 0, 128, 128);
  });
  const shadowMat = new T.MeshBasicMaterial({ map: shade, transparent: true, depthWrite: false });
  const shadows = [-1, 1].map((sign) => {
    const plane = new T.Mesh(new T.PlaneGeometry(0.82, 0.52), shadowMat);
    plane.rotation.x = -Math.PI / 2;
    plane.position.set(sign * 0.735, -0.228, 0);
    scene.add(plane);
    return plane;
  });
  let azimuth = 0.83,
    tilt = 0.27,
    frame,
    drag;
  function render() {
    frame = 0;
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    const ca = Math.cos(azimuth),
      sa = Math.sin(azimuth),
      ct = Math.cos(tilt),
      st = Math.sin(tilt);
    const half =
      Math.max(
        1.13 * Math.abs(ca) + 0.08 * Math.abs(sa),
        0.58,
        (((0.92 * Math.abs(sa * st) + 0.235) * w) / h) * 1.22,
      ) * 1.12;
    camera.left = -half;
    camera.right = half;
    camera.top = (half * h) / w;
    camera.bottom = -camera.top;
    camera.position.set(4 * sa * ct, 4 * st, 4 * ca * ct);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }
  function draw() {
    tilt = Math.min(0.75, Math.max(0.06, tilt));
    if (!frame) frame = requestAnimationFrame(render);
  }
  function resize() {
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    draw();
  }
  new ResizeObserver(resize).observe(canvas);
  home.onclick = () => {
    azimuth = 0.83;
    tilt = 0.27;
    draw();
  };
  canvas.onkeydown = (e) => {
    if (e.key === '0') home.click();
    else if (e.key === 'ArrowRight') azimuth -= 0.18;
    else if (e.key === 'ArrowLeft') azimuth += 0.18;
    else if (e.key === 'ArrowUp') tilt += 0.07;
    else if (e.key === 'ArrowDown') tilt -= 0.07;
    else return;
    e.preventDefault();
    draw();
  };
  canvas.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, azimuth, tilt };
  };
  canvas.onpointermove = (e) => {
    if (drag?.id !== e.pointerId) return;
    azimuth = drag.azimuth - ((e.clientX - drag.x) * 5) / canvas.clientWidth;
    tilt = drag.tilt + (e.clientY - drag.y) * 0.004;
    draw();
  };
  canvas.onlostpointercapture = () => (drag = null);
  return (stack, base) => {
    discs.clear();
    const factor = base === 15 ? 0.92 : 1;
    bar.scale.x = factor;
    let offset = 0.669 * factor;
    for (const p of stack) {
      for (const sign of [-1, 1]) {
        const disc = plate(p).clone();
        disc.position.x = sign * (offset + p.thickness / 2);
        discs.add(disc);
      }
      offset += p.thickness + 0.006;
    }
    for (const shadow of shadows) shadow.position.y = -(stack[0]?.radius || 0.045) - 0.005;
    resize();
  };
}
