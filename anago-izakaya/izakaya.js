import * as T from './assets/three.js';

export function mount(studio, canvas, context) {
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-5, 5, 4, -4, 0.1, 65);
  const renderer = new T.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  const sky = new T.HemisphereLight(0xffecd9, 0xd77959, 1);
  const sun = new T.DirectionalLight(0xffdfba, 2);
  sun.position.set(5, 9, 6);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 0.2, far: 26 });
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.normalBias = 0.018;
  const rim = new T.DirectionalLight(0xa6beff, 2.3);
  rim.position.set(-4, 5, -4);
  scene.add(sky, sun, rim);
  const lights = [];
  function lamp(x, y, z) {
    const light = new T.PointLight(0xff7c30, 4, 4);
    light.position.set(x, y, z);
    lights.push(light);
    scene.add(light);
  }
  // Agrupar piezas idénticas mantiene bajo el número de llamadas de dibujo.
  const batches = new Map(),
    obj = new T.Object3D();
  const box = new T.BoxGeometry(),
    pole = new T.CylinderGeometry(1, 1, 1, 20),
    sphere = new T.SphereGeometry(1, 18, 12);
  const dark = '#43251f',
    wood = '#96502b',
    oak = '#c17940',
    trim = '#251e21',
    roof = '#363749',
    red = '#bc261e';
  const glow = (color) => new T.MeshBasicMaterial({ color });
  const paper = glow(0xffbb54),
    lightRed = glow(0xff3517),
    ivory = glow(0xffdf92);
  const pi = Math.PI;
  function part(geom, finish, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0) {
    if (!batches.has(geom)) batches.set(geom, new Map());
    const mats = batches.get(geom);
    if (!mats.has(finish)) mats.set(finish, []);
    obj.position.set(x, y, z);
    obj.rotation.set(rx, ry, rz);
    obj.scale.set(w, h, d);
    obj.updateMatrix();
    mats.get(finish).push(obj.matrix.clone());
  }
  const block = (...args) => part(box, ...args);
  const rod = (finish, x, y, z, r, h, ...args) => part(pole, finish, x, y, z, r, h, r, ...args);
  const ball = (...args) => part(sphere, ...args);
  function sign(text, w, h, x, y, z, bg, ink, angle = 0) {
    const label = document.createElement('canvas');
    label.width = 768;
    label.height = Math.round((768 * h) / w);
    const g = label.getContext('2d');
    g.fillStyle = bg;
    g.fillRect(0, 0, label.width, label.height);
    g.fillStyle = ink;
    g.textBaseline = 'middle';
    g.textAlign = 'center';
    g.font = label.height * 0.89 + 'px Marker, sans-serif';
    g.fillText(text, 384, label.height * 0.5, 685);
    const map = new T.CanvasTexture(label);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = 4;
    const board = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map }));
    board.position.set(x, y, z);
    board.rotation.y = angle;
    scene.add(board);
  }
  // Zócalo, losas y entramado de madera
  block(trim, 0, -0.23, 0, 7.15, 0.42, 5.25);
  block(wood, 0, -0.29, 0, 7.2, 0.06, 5.3);
  for (let i = 0; i < 12; i++)
    for (let j = 0; j < 9; j++)
      block(
        ['#76645c', '#978272', '#927565', '#806f64'][(i * 3 + j * 7 + i * j) % 4],
        (i - 5.5) * 0.6,
        0,
        (j - 4) * 0.59,
        0.588,
        0.12,
        0.575,
      );
  block(dark, 0, 1.56, -0.55, 5.8, 3, 3.04);
  for (let i = 0; i < 31; i++) {
    const x = (i - 15) * 0.19;
    block(i % 3 ? wood : oak, x, 1.54, -2.082, 0.18, 2.9, 0.08);
    block(i % 2 ? wood : oak, x, 0.51, 1, 0.18, 0.88, 0.12);
  }
  for (const s of [-1, 1]) {
    for (let i = 0; i < 17; i++) block(wood, s * 2.93, 1.55, i * 0.18 - 1.99, 0.1, 2.95, 0.165);
    for (const z of [-2.05, 0.99]) block(dark, s * 2.92, 1.62, z, 0.22, 3.12, 0.22);
    block(paper, s * 2.99, 1.73, -0.5, 0.05, 1.44, 2.04);
    for (let j = -4; j <= 4; j++)
      block(dark, s * 3.025, 1.73, -0.5 + j * 0.255, 0.08, 1.56, j % 4 === 0 ? 0.12 : 0.035);
    for (const y of [1, 1.5, 2, 2.47]) block(dark, s * 3.025, y, -0.5, 0.1, 0.065, 2.18);
    for (const y of [0.32, 0.92, 2.85]) block(dark, s * 3, y, -0.52, 0.2, 0.14, 3.21);
    // Paneles traseros
    block(paper, s * 1.44, 1.83, -2.14, 1.75, 0.86, 0.07);
    for (let j = -3; j <= 3; j++) block(dark, s * 1.44 + j * 0.29, 1.83, -2.19, 0.05, 0.86, 0.07);
    for (const y of [1.4, 1.85, 2.26]) block(dark, s * 1.44, y, -2.19, 1.85, 0.08, 0.07);
  }
  for (const y of [0.26, 2.85]) block(dark, 0, y, -2.165, 5.98, 0.16, 0.16);
  block(dark, 0, 2.77, 1.09, 6, 0.39, 0.28);
  block(oak, 0, 2.94, 1.23, 6.15, 0.1, 0.1);
  for (const x of [-2.85, 0.61, 1.61, 2.67]) block(dark, x, 1.5, 1.104, 0.16, 2.89, 0.18);
  block(paper, -1.12, 1.8, 1.04, 3.34, 1.62, 0.1);
  for (let i = 0; i < 13; i++)
    block(wood, -2.73 + i * 0.268, 1.8, 1.12, i % 4 === 0 ? 0.1 : 0.036, 1.6, 0.06);
  for (const y of [1.05, 1.52, 1.97, 2.44]) block(dark, -1.12, y, 1.14, 3.37, 0.063, 0.08);
  for (const x of [1.11, 2.13]) {
    block(x > 2 ? ivory : paper, x, 1.36, 1.07, 0.88, 2.37, 0.08);
    for (let i = -2; i <= 2; i++) block(dark, x + i * 0.165, 1.32, 1.15, 0.052, 2.38, 0.07);
    for (const y of [0.26, 0.83, 1.4, 1.97, 2.48]) block(dark, x, y, 1.165, 0.93, 0.08, 0.11);
  }

  block(wood, 1.64, 0.135, 1.43, 2.25, 0.16, 0.75);
  // Mostrador y banquetas
  block(dark, -1.14, 0.97, 1.34, 3.64, 0.15, 0.75);
  block(oak, -1.14, 1.055, 1.34, 3.68, 0.08, 0.79);
  for (const x of [-2.22, -1.14, -0.06]) {
    for (const dx of [-0.15, 0.15])
      for (const dz of [-0.15, 0.15]) rod(dark, x + dx, 0.33, 2 + dz, 0.045, 0.55);
    rod(wood, x, 0.6, 2, 0.31, 0.13);
    rod(red, x, 0.69, 2, 0.29, 0.075);
    rod(ivory, x, 1.115, 1.48, 0.2, 0.04);
    for (const z of [1.42, 1.47]) block(dark, x, 1.15, z, 0.4, 0.025, 0.018);
  }
  for (const x of [-2.63, -1.74, -0.61, 0.3]) {
    rod(trim, x, 1.22, 1.3, 0.066, 0.25);
    rod(red, x, 1.27, 1.3, 0.071, 0.08);
    rod(trim, x, 1.38, 1.3, 0.036, 0.1);
  }
  // Tejas cilíndricas sobre dos faldones
  const pitch = 0.44;
  for (const side of [-1, 1]) {
    const a = side * pitch;
    block(roof, 0, 3.65, -0.49 + side * 1.13, 6.86, 0.19, 2.57, a);
    for (let i = -15; i <= 15; i++) {
      const x = i * 0.22;
      rod(i % 2 ? roof : '#414154', x, 3.76, -0.49 + side * 1.13, 0.102, 2.61, pi / 2 + a);
      rod(trim, x, 3.209, -0.49 + side * 2.31, 0.074, 0.031, pi / 2 + a);
      if (i % 2 === 0) block(wood, x, 2.96, -0.49 + side * 1.87, 0.15, 0.18, 0.88, a);
    }
    block(dark, 0, 2.99, -0.49 + side * 2.19, 6.94, 0.22, 0.13);
    block(oak, 0, 3.1, -0.49 + side * 2.19, 7, 0.05, 0.17);
    for (const s of [-1, 1]) {
      block(dark, s * 3.39, 3.57, -0.49 + side * 1.13, 0.17, 0.26, 2.66, a);
      block(oak, s * 3.49, 3.56, -0.49 + side * 1.13, 0.03, 0.08, 2.66, a);
    }
  }
  for (let i = 0; i < 11; i++)
    block(i % 2 ? wood : dark, 0, 3.045 + i * 0.097, -0.49, 5.85, 0.1, 4.35 - i * 0.39);
  rod(trim, 0, 4.33, -0.49, 0.165, 7.06, 0, 0, pi / 2);
  block(trim, -1.01, 3.12, 1.97, 2.91, 0.88, 0.18);
  block(oak, -1.01, 3.12, 2.065, 2.82, 0.79, 0.05);
  sign('ANAGO', 2.68, 0.67, -1.01, 3.12, 2.096, '#ffdc91', '#361c18');
  // Cortinas noren
  rod(dark, 1.56, 2.83, 1.61, 0.045, 2.59, 0, 0, pi / 2);
  for (let i = 0; i < 5; i++) {
    const x = 0.58 + i * 0.49;
    block(i % 2 ? red : '#ac1e19', x, 2.45, 1.62, 0.466, 0.81, 0.04);
    sign('ANAGO'[i], 0.43, 0.47, x, 2.4, 1.645, i % 2 ? '#b0251b' : '#a81d16', '#ffdda3');
  }
  // Faroles de papel
  function lantern(x, z) {
    rod(trim, x, 2.71, z, 0.023, 0.59);
    for (const y of [1.9, 2.6]) rod(trim, x, y, z, 0.166, 0.1);
    ball(lightRed, x, 2.25, z, 0.285, 0.423, 0.285);
    for (let i = -5; i <= 5; i++) {
      const dy = i * 0.061;
      rod('#be2712', x, 2.25 + dy, z, 0.291 * Math.sqrt(1 - (dy / 0.423) ** 2), 0.019);
    }
    lamp(x, 2.07, z - 0.22);
  }
  lantern(-2.86, 1.64);
  lantern(0.21, 1.74);
  lantern(2.89, 1.69);
  // Maceteros
  for (const [x, z, h] of [
    [3.21, -1.74, 1.4],
    [3.21, 0.5, 1],
    [-3.29, -1, 1.5],
    [-3.14, 1.84, 0.85],
    [2.91, 2.04, 0.74],
  ]) {
    rod(trim, x, 0.27, z, 0.26, 0.44);
    rod(oak, x, 0.44, z, 0.274, 0.062);
    rod(wood, x, 0.49, z, 0.245, 0.023);
    for (let i = 0; i < 10; i++) {
      const a = i * 2.4;
      const y = h * (1 - i * 0.055);
      rod('#4a6233', x + 0.14 * Math.sin(a), 0.45 + y * 0.44, z + 0.14 * Math.cos(a), 0.024, y * 0.9);
      ball(
        ['#597b32', '#79923f', '#354920'][i % 3],
        x + 0.18 * Math.sin(a),
        0.43 + y * 0.87,
        z + 0.18 * Math.cos(a),
        0.11,
        y * 0.41,
        0.126,
        0.48,
        a,
      );
    }
  }
  for (const [geom, mats] of batches)
    for (const [finish, matrices] of mats) {
      const mat = finish.isMaterial
        ? finish
        : new T.MeshStandardMaterial({ color: finish, roughness: 0.78 });
      const mesh = new T.InstancedMesh(geom, mat, matrices.length);
      mesh.castShadow = mesh.receiveShadow = !finish.isMaterial;
      matrices.forEach((matrix, i) => mesh.setMatrixAt(i, matrix));
      scene.add(mesh);
    }
  const buttons = studio.querySelectorAll('.controls button'),
    modes = studio.querySelectorAll('.light button');
  let angle = 0.52,
    tilt = 0.34,
    zoom = 1,
    frame;
  function draw() {
    frame = 0;
    const width = studio.clientWidth,
      height = studio.clientHeight;
    const span = Math.max(9.86, (8.15 * width) / height) / zoom;
    const y = (span * height) / width;
    Object.assign(camera, { left: -span / 2, right: span / 2, top: y / 2, bottom: -y / 2 });
    camera.position.set(
      17 * Math.sin(angle) * Math.cos(tilt),
      1.8 + 17 * Math.sin(tilt),
      17 * Math.cos(angle) * Math.cos(tilt),
    );
    camera.lookAt(0, 1.8, 0);
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }
  function invalidate() {
    tilt = Math.max(0.13, Math.min(1, tilt));
    zoom = Math.max(0.75, Math.min(1.75, zoom));
    if (!frame) frame = requestAnimationFrame(draw);
  }
  function mode(day) {
    studio.classList.toggle('day', day);
    modes[0].setAttribute('aria-pressed', day);
    modes[1].setAttribute('aria-pressed', !day);
    sun.intensity = day ? 3.5 : 1.48;
    sky.intensity = day ? 2.08 : 1.02;
    lights.forEach((light) => (light.intensity = day ? 0.1 : 4.5));
    paper.color.set(day ? 0xffe8ba : 0xffb339);
    lightRed.color.set(day ? 0xd73018 : 0xff4817);
    invalidate();
  }
  modes.forEach((button, i) => (button.onclick = () => mode(!i)));
  buttons[0].onclick = () => {
    zoom -= 0.15;
    invalidate();
  };
  buttons[1].onclick = () => {
    angle = 0.52;
    tilt = 0.34;
    zoom = 1;
    invalidate();
  };
  buttons[2].onclick = () => {
    zoom += 0.15;
    invalidate();
  };
  canvas.onkeydown = (e) => {
    const control = { '-': 0, 0: 1, '+': 2, '=': 2 }[e.key];
    if (control !== undefined) buttons[control].click();
    else if (e.key === 'ArrowLeft') angle += 0.18;
    else if (e.key === 'ArrowRight') angle -= 0.18;
    else if (e.key === 'ArrowUp') tilt += 0.1;
    else if (e.key === 'ArrowDown') tilt -= 0.1;
    else return;
    e.preventDefault();
    invalidate();
  };
  let drag;
  canvas.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, angle, tilt };
  };
  canvas.onpointermove = (e) => {
    if (drag?.id !== e.pointerId) return;
    angle = drag.angle - ((e.clientX - drag.x) * 5) / studio.clientWidth;
    tilt = drag.tilt + (e.clientY - drag.y) * 0.006;
    invalidate();
  };
  canvas.onlostpointercapture = () => {
    drag = null;
  };
  const poster = studio.querySelector('#poster'),
    hint = studio.querySelector('#hint');
  function active(ok) {
    for (const el of [canvas, ...studio.querySelectorAll('.controls,.light')]) el.hidden = !ok;
    poster.hidden = ok;
    hint.textContent = ok ? 'Arrastra para girar' : 'Maqueta ilustrativa';
  }
  canvas.addEventListener('webglcontextlost', () => active(false));
  canvas.addEventListener('webglcontextrestored', () => {
    active(true);
    invalidate();
  });
  renderer.setSize(studio.clientWidth, studio.clientHeight, false);
  draw();
  active(true);
  mode(false);
  new ResizeObserver(() => {
    renderer.setSize(studio.clientWidth, studio.clientHeight, false);
    invalidate();
  }).observe(studio);
}
