import * as T from './assets/three.js';

// El patrón de la etiqueta se dibuja en alta resolución y se curva con la botella.
function texture(w, h, paint) {
  const paper = document.createElement('canvas');
  paper.width = w;
  paper.height = h;
  paint(paper.getContext('2d'));
  const map = new T.CanvasTexture(paper);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}
function label(wine, back) {
  return texture(980, 1200, (c) => {
    c.fillStyle = '#faeccf';
    c.fillRect(0, 0, 980, 1200);
    for (let i = 0; i < 55000; i++) {
      c.fillStyle = i % 2 ? '#fff3' : '#53331c0f';
      c.fillRect(Math.random() * 980, Math.random() * 1200, 2, 3);
    }
    const text = (value, y, font, color = '#29160f') => {
      c.fillStyle = color;
      c.font = font;
      c.textAlign = 'center';
      c.fillText(value, 490, y, 880);
    };
    c.strokeStyle = '#955e3b';
    c.lineWidth = 3;
    c.strokeRect(26, 26, 928, 1148);
    c.strokeRect(34, 34, 912, 1132);
    text('V I Ñ A', 145, '48px DM');
    text('Lacre Rojo', 325, '184px Cormorant');
    if (back) {
      text('Familia Muñoz Villalobos', 500, '68px Cormorant');
      text(wine[2], 645, '42px DM');
      text('Servir a ' + wine[3], 730, '40px DM');
      text('Melozal · San Javier', 925, '56px Cormorant');
      text('C H I L E', 1040, '33px DM');
      return;
    }
    // Grabado del valle, con líneas de cultivo en perspectiva.
    c.save();
    c.beginPath();
    c.rect(50, 375, 880, 409);
    c.clip();
    c.strokeStyle = '#573521';
    for (let j = 0; j < 50; j++) {
      c.beginPath();
      for (let x = 50; x < 935; x += 4) {
        const y =
          446 +
          4 * j +
          Math.sin(x * 0.01 + j * 0.04) * 40 +
          Math.sin(x * 0.016) * 21 +
          Math.sin(x * 0.092) * 4;
        c.lineTo(x, y);
      }
      c.lineWidth = j % 6 === 0 ? 5 : 1.5;
      c.stroke();
    }
    c.fillStyle = '#faeccf';
    c.fillRect(50, 615, 880, 200);
    for (let j = -13; j <= 13; j++) {
      c.beginPath();
      c.moveTo(490 + j * 13, 612);
      c.lineTo(490 + j * 57 - 18, 800);
      c.lineTo(490 + j * 57 + 17, 800);
      c.closePath();
      c.fillStyle = '#4b2919';
      c.fill();
    }
    for (let x of [153, 186, 728, 768, 801]) {
      c.beginPath();
      c.ellipse(x, 562, 12, 47 + (x % 19), 0, 0, Math.PI * 2);
      c.fill();
    }
    c.restore();
    c.drawImage(document.querySelector('.brand img'), 417, 695, 146, 146);
    text(wine[0].toUpperCase(), 965, '600 70px Cormorant', '#64101b');
    text('V A L L E   D E L   M A U L E', 1090, '34px DM');
  });
}
export function create(canvas, wines, start) {
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
  if (!context) throw Error('WebGL 2 no disponible');
  const renderer = new T.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(30, 1, 0.1, 45);
  const room = new T.RoomEnvironment(),
    pmrem = new T.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(room, 0.025).texture;
  room.dispose();
  pmrem.dispose();
  const key = new T.DirectionalLight(0xffefd7, 1.55);
  key.position.set(4, 5, 5);
  const rim = new T.DirectionalLight(0xffdbac, 2.5);
  rim.position.set(-3, 2, -4);
  scene.add(key, rim, new T.HemisphereLight(0xfffbf2, 0xc7aea2, 0.47));
  const pivot = new T.Group(),
    bottle = new T.Group();
  scene.add(pivot);
  pivot.add(bottle);
  bottle.position.y = -1.58;
  const lathe = (profile, material, angle = Math.PI * 2, rotation = 0) => {
    const geometry = new T.LatheGeometry(
      profile.map((p) => new T.Vector2(...p)),
      160,
      rotation - angle / 2,
      angle,
    );
    const mesh = new T.Mesh(geometry, material);
    bottle.add(mesh);
    return mesh;
  };
  const glass = new T.MeshStandardMaterial({ color: 0x140f09, roughness: 0.11, envMapIntensity: 0.25 });
  lathe(
    [
      [0, 0.17],
      [0.12, 0.14],
      [0.24, 0.04],
      [0.28, 0.008],
      [0.34, 0],
      [0.367, 0.01],
      [0.383, 0.036],
      [0.39, 0.08],
      [0.39, 1.84],
      [0.388, 1.91],
      [0.38, 1.96],
      [0.363, 2.01],
      [0.335, 2.055],
      [0.28, 2.11],
      [0.214, 2.165],
      [0.18, 2.204],
      [0.161, 2.25],
      [0.149, 2.31],
      [0.138, 2.7],
      [0.132, 3.1],
      [0, 3.1],
    ],
    glass,
  );
  const wax = new T.MeshStandardMaterial({ color: 0x8b0d16, roughness: 0.26, envMapIntensity: 0.31 });
  const seal = lathe(
    [
      [0.141, 2.51],
      [0.15, 2.513],
      [0.155, 2.53],
      [0.153, 2.56],
      [0.148, 2.88],
      [0.157, 2.9],
      [0.163, 2.914],
      [0.163, 2.97],
      [0.154, 2.987],
      [0.16, 3.008],
      [0.158, 3.09],
      [0.15, 3.105],
      [0.135, 3.11],
      [0, 3.11],
    ],
    wax,
  );
  // El borde inferior del lacre cae en gotas irregulares sobre el cuello.
  const pos = seal.geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const a = Math.atan2(pos.getX(i), pos.getZ(i));
    const d =
      0.012 * Math.sin(a * 9) +
      0.023 * Math.sin(a * 4) +
      0.157 * Math.pow((1 + Math.cos(5 * a + 1.6)) / 2, 15);
    const f = Math.max(0, (2.88 - pos.getY(i)) / 0.37);
    pos.setY(i, pos.getY(i) - d * f);
  }
  seal.geometry.computeVertexNormals();
  const labels = [false, true].map((back) =>
    lathe(
      [
        [0.392, 0.44],
        [0.392, 1.7],
      ],
      new T.MeshStandardMaterial({ roughness: 0.89, envMapIntensity: 0.38, color: 0xd1cdc1 }),
      2.64,
      back ? Math.PI : 0,
    ),
  );
  const shadow = new T.Mesh(
    new T.PlaneGeometry(2.65, 0.32),
    new T.MeshBasicMaterial({
      transparent: true,
      depthWrite: false,
      map: texture(256, 256, (c) => {
        const g = c.createRadialGradient(128, 128, 0, 128, 128, 128);
        g.addColorStop(0, '#321808c9');
        g.addColorStop(0.28, '#411e0c85');
        g.addColorStop(1, '#47271700');
        c.fillStyle = g;
        c.fillRect(0, 0, 256, 256);
      }),
    }),
  );
  shadow.position.set(-0.18, -1.59, -0.2);
  scene.add(shadow);
  const [minus, reset, plus] = document.querySelectorAll('#tools button');
  let zoom = 1,
    rot = 0,
    tilt = 0,
    frame = 0,
    drag;
  function draw() {
    pivot.rotation.set(tilt, rot, 0);
    camera.position.z = 7.7 / zoom;
    camera.position.y = -0.4 * (zoom - 1);
    shadow.visible = Math.abs(tilt) < 0.17;
    minus.disabled = zoom <= 1;
    plus.disabled = zoom >= 2;
    renderer.render(scene, camera);
  }
  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2, 1500 / Math.max(w, h)));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    draw();
  }
  function home() {
    cancelAnimationFrame(frame);
    rot = tilt = 0;
    zoom = 1;
    draw();
  }
  function choose(i) {
    labels.forEach((mesh, j) => {
      const mat = mesh.material;
      mat.map?.dispose();
      mat.map = label(wines[i], j === 1);
      mat.needsUpdate = true;
    });
    glass.color.setHex([0x140e09, 0x0a1007, 0x8b6719][i]);
    home();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const begin = performance.now();
    function turn(time) {
      const t = Math.min(1, (time - begin) / 850);
      rot = -0.72 * (1 - t) ** 3;
      draw();
      if (t < 1) frame = requestAnimationFrame(turn);
    }
    frame = requestAnimationFrame(turn);
  }
  const change = (d) => {
    zoom = Math.min(2, Math.max(1, zoom + d));
    draw();
  };
  minus.onclick = () => change(-0.25);
  plus.onclick = () => change(0.25);
  reset.onclick = home;
  canvas.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    cancelAnimationFrame(frame);
    canvas.setPointerCapture(e.pointerId);
    drag = { x: e.clientX, y: e.clientY, rot, tilt, id: e.pointerId };
  };
  canvas.onpointermove = (e) => {
    if (drag?.id !== e.pointerId) return;
    rot = drag.rot + (e.clientX - drag.x) * 0.019;
    tilt = Math.max(-0.52, Math.min(0.52, drag.tilt + (e.clientY - drag.y) * 0.005));
    draw();
  };
  canvas.onlostpointercapture = canvas.onpointercancel = () => (drag = null);
  canvas.onkeydown = (e) => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowDown', 'ArrowUp', '+', '=', '-', '0'].includes(e.key)) return;
    e.preventDefault();
    cancelAnimationFrame(frame);
    switch (e.key) {
      case 'ArrowLeft':
        rot -= 0.24;
        break;
      case 'ArrowRight':
        rot += 0.24;
        break;
      case 'ArrowDown':
        tilt = Math.min(tilt + 0.08, 0.52);
        break;
      case 'ArrowUp':
        tilt = Math.max(tilt - 0.08, -0.52);
        break;
      case '0':
        return home();
      default:
        return change(e.key === '-' ? -0.25 : 0.25);
    }
    draw();
  };
  choose(start);
  resize();
  new ResizeObserver(resize).observe(canvas);
  return { choose };
}
