let THREE = null;

const MODEL_META = {
  empanada: {
    tag: '1.ER LUGAR CURICÓ 2025',
    title: 'Empanada de Pino Horneada',
    subcaption: 'Masa dorada quebradiza, repulgue trenzado artesanal y pino jugoso de carne picada.',
    fallbackImg: './assets/empanada-pino.webp',
    fallbackAlt: 'Empanada de pino horneada de Panadería Freire',
    productId: 'empanada-pino',
  },
  marraqueta: {
    tag: 'HORNO CONTINUO DESDE 07:00',
    title: 'Marraqueta Chilena Crujiente',
    subcaption: 'Cuatro lóbulos aireados, corteza crocante y miga tierna salida del horno.',
    fallbackImg: './assets/marraqueta-pan.webp',
    fallbackAlt: 'Marraquetas recién horneadas de Panadería Freire',
    productId: 'marraqueta-1kg',
  },
  hallulla: {
    tag: 'CLÁSICO DEL DESAYUNO Y LA ONCE',
    title: 'Hallulla Tradicional Dorada',
    subcaption: 'Masa sobada con manteca, grosor parejo y su clásico punteado de tenedor.',
    fallbackImg: './assets/marraqueta-pan.webp',
    fallbackAlt: 'Hallullas doradas de Panadería Freire',
    productId: 'hallulla-1kg',
  },
  torta: {
    tag: 'PASTELERÍA PARA CELEBRAR',
    title: 'Torta Mil Hojas Manjar-Nuez',
    subcaption: 'Capas finas de hojarasca crujiente, manjar tradicional, nueces tostadas y frambuesas.',
    fallbackImg: './assets/torta-pasteleria.webp',
    fallbackAlt: 'Torta Mil Hojas artesanal de Panadería Freire',
    productId: 'torta-milhojas',
  },
};

let state = {
  ready: false,
  activeKey: 'empanada',
  models: {},
  stageGroup: null,
  particles: null,
  renderer: null,
  scene: null,
  camera: null,
  isDragging: false,
  prevPointer: { x: 0, y: 0 },
  targetRot: { x: 0.34, y: -0.45 },
  currentRot: { x: 0.34, y: -0.45 },
  hoverOffset: { x: 0, y: 0 },
  scrollFactor: 0,
  switchAnim: 0,
  clock: null,
  onModelChangeCb: null,
};

function createBakedTextures({
  baseColor = '#d78a3a',
  toastColor = '#9b4a16',
  highlightColor = '#f1bc70',
  flourDust = 0.22,
  seed = 17,
} = {}) {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  // Seeded pseudo-random for consistent artisanal grain
  let s = seed;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };

  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  // Toasted golden mottling
  for (let i = 0; i < 160; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 14 + rand() * 54;
    const grad = ctx.createRadialGradient(x, y, 2, x, y, r);
    const col = rand() > 0.45 ? toastColor : highlightColor;
    grad.addColorStop(0, col);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = 0.14 + rand() * 0.2;
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    const bGrad = bCtx.createRadialGradient(x, y, 2, x, y, r * 0.7);
    const shade = rand() > 0.5 ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)';
    bGrad.addColorStop(0, shade);
    bGrad.addColorStop(1, 'rgba(128,128,128,0)');
    bCtx.fillStyle = bGrad;
    bCtx.beginPath();
    bCtx.arc(x, y, r * 0.7, 0, Math.PI * 2);
    bCtx.fill();
  }

  // Fine flour specks and micro-blisters
  const flourCount = Math.floor(420 * flourDust);
  for (let i = 0; i < flourCount; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 2 + rand() * 14;
    const fGrad = ctx.createRadialGradient(x, y, 0, x, y, r);
    fGrad.addColorStop(0, 'rgba(250, 243, 232, 0.35)');
    fGrad.addColorStop(1, 'rgba(250, 243, 232, 0)');
    ctx.globalAlpha = 0.65;
    ctx.fillStyle = fGrad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.globalAlpha = 1;
  const colorTex = new THREE.CanvasTexture(colorCanvas);
  colorTex.colorSpace = THREE.SRGBColorSpace;
  colorTex.wrapS = THREE.RepeatWrapping;
  colorTex.wrapT = THREE.RepeatWrapping;

  const bumpTex = new THREE.CanvasTexture(bumpCanvas);
  bumpTex.wrapS = THREE.RepeatWrapping;
  bumpTex.wrapT = THREE.RepeatWrapping;

  return { colorTex, bumpTex };
}

function createWoodBoard() {
  const { colorTex, bumpTex } = createBakedTextures({
    baseColor: '#5c3b24',
    toastColor: '#3a2212',
    highlightColor: '#7a5233',
    flourDust: 0.14,
    seed: 91,
  });
  const group = new THREE.Group();
  const boardMat = new THREE.MeshStandardMaterial({
    map: colorTex,
    bumpMap: bumpTex,
    bumpScale: 0.035,
    roughness: 0.84,
    metalness: 0.04,
  });
  const board = new THREE.Mesh(new THREE.CylinderGeometry(1.86, 1.92, 0.13, 56), boardMat);
  board.position.y = -0.58;
  board.receiveShadow = true;
  group.add(board);

  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(1.86, 0.03, 12, 64),
    new THREE.MeshStandardMaterial({ color: '#8f623d', roughness: 0.72 })
  );
  rim.rotation.x = Math.PI / 2;
  rim.position.y = -0.52;
  group.add(rim);

  return group;
}

function buildEmpanadaModel() {
  const root = new THREE.Group();
  root.add(createWoodBoard());

  const { colorTex, bumpTex } = createBakedTextures({
    baseColor: '#d98a35',
    toastColor: '#8d3c11',
    highlightColor: '#f3c16c',
    flourDust: 0.12,
    seed: 2025,
  });

  const pastryMat = new THREE.MeshStandardMaterial({
    map: colorTex,
    bumpMap: bumpTex,
    bumpScale: 0.035,
    roughness: 0.36,
    metalness: 0.04,
  });

  const bodyGeo = new THREE.SphereGeometry(1, 72, 44);
  bodyGeo.rotateZ(Math.PI / 2);
  const pos = bodyGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const ox = pos.getX(i);
    const oy = pos.getY(i);
    const oz = pos.getZ(i);

    const u = ox; // [-1, 1]
    const taper = Math.max(0.06, Math.sqrt(Math.max(0, 1 - u * u)));
    const x = u * 1.66;

    // Classic half-moon crescent shape
    const zBack = -0.34 * taper - 0.05;
    const zFront = 1.08 * taper + 0.12 * (1 - u * u);
    const t = (oz + 1) * 0.5; // 0 = back straight fold, 1 = curved crescent rim
    const z = zBack + (zFront - zBack) * t;

    // Plump belly in the middle, flattened bottom, pinched along front rim
    const rimPinch = t > 0.65 ? Math.max(0.14, 1 - ((t - 0.65) / 0.35) * 0.86) : 1;
    const centerPlump = 1 + 0.22 * (1 - u * u) * Math.sin(t * Math.PI);
    let y = oy < 0 ? oy * 0.2 : oy * 0.72 * centerPlump;
    y *= rimPinch;

    pos.setXYZ(i, x, y - 0.28, z - 0.25);
  }
  bodyGeo.computeVertexNormals();

  const bodyMesh = new THREE.Mesh(bodyGeo, pastryMat);
  bodyMesh.castShadow = true;
  root.add(bodyMesh);

  // Hand-crimped repulgue braided folds around the crescent edge
  const crustEdgeMat = new THREE.MeshStandardMaterial({
    map: colorTex,
    bumpMap: bumpTex,
    bumpScale: 0.04,
    color: '#e8c182',
    roughness: 0.42,
  });
  const puffGeo = new THREE.SphereGeometry(0.12, 18, 14);
  const foldCount = 24;
  for (let i = 0; i < foldCount; i++) {
    const ratio = i / (foldCount - 1);
    const u = -0.92 + ratio * 1.84;
    const taper = Math.sqrt(Math.max(0.02, 1 - u * u));
    const x = u * 1.66;
    const z = 1.08 * taper + 0.12 * (1 - u * u) - 0.25;

    const puff = new THREE.Mesh(puffGeo, crustEdgeMat);
    puff.scale.set(1.32, 0.58, 1.02);
    puff.position.set(x, -0.27 + 0.03 * (1 - u * u), z);

    const dzdu = (-1.08 * u) / Math.max(0.18, taper) - 0.24 * u;
    const tangentAngle = Math.atan2(dzdu, 1.66);
    puff.rotation.y = -tangentAngle + 0.52;
    puff.rotation.z = 0.22;
    root.add(puff);
  }

  // Subtle fork steam holes on top of glazed crust
  const prickMat = new THREE.MeshStandardMaterial({ color: '#6b3312', roughness: 0.9 });
  const prickGeo = new THREE.CylinderGeometry(0.02, 0.012, 0.04, 8);
  const prickPositions = [
    [-0.22, 0.53, 0.13],
    [-0.07, 0.56, 0.15],
    [0.07, 0.56, 0.15],
    [0.22, 0.53, 0.13],
  ];
  prickPositions.forEach(([px, py, pz]) => {
    const prick = new THREE.Mesh(prickGeo, prickMat);
    prick.position.set(px, py, pz);
    root.add(prick);
  });

  root.rotation.y = 0.25;
  return root;
}

function buildMarraquetaModel() {
  const root = new THREE.Group();
  root.add(createWoodBoard());

  const { colorTex, bumpTex } = createBakedTextures({
    baseColor: '#d89143',
    toastColor: '#9c4e18',
    highlightColor: '#f6d190',
    flourDust: 0.38,
    seed: 404,
  });

  const breadMat = new THREE.MeshStandardMaterial({
    map: colorTex,
    bumpMap: bumpTex,
    bumpScale: 0.055,
    roughness: 0.78,
    metalness: 0.02,
  });

  const marraquetaGroup = new THREE.Group();
  const lobeCenters = [
    [-0.52, 0, -0.44],
    [0.52, 0, -0.44],
    [-0.52, 0, 0.44],
    [0.52, 0, 0.44],
  ];

  lobeCenters.forEach(([cx, cy, cz], idx) => {
    const geo = new THREE.SphereGeometry(0.68, 40, 30);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i);
      let y = pos.getY(i);
      let z = pos.getZ(i);

      // Pillowy marraqueta shape: flatter base, puffed crown, pinched center seam
      y = y < 0 ? y * 0.32 : y * 0.84;
      x *= 1.06;
      z *= 0.86;

      // Natural hand-split crease along the outer waist
      const crease = Math.exp(-Math.pow(z * 2.2, 2)) * 0.14;
      y -= crease * (y > 0 ? 1 : 0);

      pos.setXYZ(i, x, y, z);
    }
    geo.computeVertexNormals();

    const lobe = new THREE.Mesh(geo, breadMat);
    lobe.position.set(cx, -0.22 + cy, cz);
    lobe.rotation.y = idx % 2 === 0 ? 0.08 : -0.08;
    marraquetaGroup.add(lobe);
  });

  // Baked cleft shadow ridge across the middle where the wooden dowel presses
  const seamMat = new THREE.MeshStandardMaterial({
    color: '#9c521f',
    roughness: 0.86,
  });
  const centerBridge = new THREE.Mesh(
    new THREE.BoxGeometry(1.75, 0.34, 0.24),
    seamMat
  );
  centerBridge.position.set(0, -0.31, 0);
  marraquetaGroup.add(centerBridge);

  const crossBridge = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.34, 1.38),
    seamMat
  );
  crossBridge.position.set(0, -0.31, 0);
  marraquetaGroup.add(crossBridge);

  marraquetaGroup.scale.set(1.08, 1.08, 1.08);
  root.add(marraquetaGroup);
  return root;
}

function buildHallullaModel() {
  const root = new THREE.Group();
  root.add(createWoodBoard());

  const { colorTex, bumpTex } = createBakedTextures({
    baseColor: '#df9d52',
    toastColor: '#a6571d',
    highlightColor: '#f5d293',
    flourDust: 0.3,
    seed: 712,
  });

  const hallullaMat = new THREE.MeshStandardMaterial({
    map: colorTex,
    bumpMap: bumpTex,
    bumpScale: 0.045,
    roughness: 0.72,
    metalness: 0.02,
  });

  const geo = new THREE.SphereGeometry(1.38, 64, 40);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const r = Math.sqrt(x * x + z * z) / 1.38;
    const wave = 1 + 0.025 * Math.sin(Math.atan2(z, x) * 5);
    x *= wave;
    z *= wave;

    // Flatten vertically into thick authentic Chilean hallulla puck
    const plateau = 1 - Math.pow(r, 4.2) * 0.48;
    y = y < 0 ? y * 0.16 * plateau : y * 0.34 * plateau;

    pos.setXYZ(i, x, y - 0.28, z);
  }
  geo.computeVertexNormals();

  const hallulla = new THREE.Mesh(geo, hallullaMat);
  root.add(hallulla);

  // Authentic fork pinch rows on top crust
  const dotMat = new THREE.MeshStandardMaterial({ color: '#6b310e', roughness: 0.92 });
  const dotGeo = new THREE.CylinderGeometry(0.026, 0.016, 0.06, 10);
  const rows = [-0.62, -0.22, 0.22, 0.62];
  rows.forEach((rz) => {
    for (let c = -2; c <= 2; c++) {
      const rx = c * 0.34;
      if (rx * rx + rz * rz < 1.05) {
        const hole = new THREE.Mesh(dotGeo, dotMat);
        const r = Math.sqrt(rx * rx + rz * rz) / 1.38;
        const heightAt = 0.46 * (1 - Math.pow(r, 4.2) * 0.48) - 0.28;
        hole.position.set(rx, heightAt - 0.01, rz);
        root.add(hole);
      }
    }
  });

  return root;
}

function buildTortaModel() {
  const root = new THREE.Group();

  // Cream artisanal ceramic cake stand
  const ceramicMat = new THREE.MeshStandardMaterial({
    color: '#efe7d9',
    roughness: 0.28,
    metalness: 0.05,
  });
  const plate = new THREE.Mesh(new THREE.CylinderGeometry(1.52, 1.44, 0.1, 56), ceramicMat);
  plate.position.y = -0.56;
  root.add(plate);

  const standNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.46, 0.34, 36), ceramicMat);
  standNeck.position.y = -0.76;
  root.add(standNeck);

  const { colorTex: pastryTex, bumpTex: pastryBump } = createBakedTextures({
    baseColor: '#e8b976',
    toastColor: '#b36b28',
    highlightColor: '#f7dcab',
    flourDust: 0.08,
    seed: 99,
  });

  const { colorTex: manjarTex } = createBakedTextures({
    baseColor: '#9b4a17',
    toastColor: '#6d2d09',
    highlightColor: '#be6a2b',
    flourDust: 0,
    seed: 55,
  });

  const pastryLayerMat = new THREE.MeshStandardMaterial({
    map: pastryTex,
    bumpMap: pastryBump,
    bumpScale: 0.03,
    roughness: 0.65,
  });
  const manjarMat = new THREE.MeshStandardMaterial({
    map: manjarTex,
    roughness: 0.26,
    metalness: 0.04,
  });

  // Stacked hojarasca + manjar layers
  let curY = -0.46;
  for (let i = 0; i < 6; i++) {
    const hojarasca = new THREE.Mesh(
      new THREE.CylinderGeometry(1.13, 1.14, 0.065, 48),
      pastryLayerMat
    );
    hojarasca.position.y = curY;
    root.add(hojarasca);
    curY += 0.068;

    const manjar = new THREE.Mesh(
      new THREE.CylinderGeometry(1.15, 1.15, 0.072, 48),
      manjarMat
    );
    manjar.position.y = curY;
    root.add(manjar);
    curY += 0.074;
  }

  // Top glossy manjar crown + rim
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(1.16, 1.16, 0.1, 48), manjarMat);
  crown.position.y = curY + 0.01;
  root.add(crown);

  const creamMat = new THREE.MeshStandardMaterial({
    color: '#e5b36d',
    roughness: 0.35,
  });
  const walnutMat = new THREE.MeshStandardMaterial({
    color: '#6e3d19',
    roughness: 0.78,
  });
  const berryMat = new THREE.MeshStandardMaterial({
    color: '#a3162b',
    roughness: 0.32,
  });

  // 12 piped rosettes + crushed walnuts around perimeter
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const rx = Math.cos(a) * 0.92;
    const rz = Math.sin(a) * 0.92;

    const rosette = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 12), creamMat);
    rosette.scale.set(1, 0.72, 1);
    rosette.position.set(rx, curY + 0.11, rz);
    root.add(rosette);

    const nut = new THREE.Mesh(new THREE.DodecahedronGeometry(0.085, 0), walnutMat);
    nut.position.set(Math.cos(a + 0.25) * 1.12, -0.34 + (i % 4) * 0.18, Math.sin(a + 0.25) * 1.12);
    nut.rotation.set(i, i * 0.7, 0);
    root.add(nut);
  }

  // 5 Maule raspberries nested in the center
  const berryOffsets = [
    [0, 0],
    [0.24, 0.14],
    [-0.22, 0.18],
    [0.18, -0.22],
    [-0.24, -0.15],
  ];
  berryOffsets.forEach(([bx, bz]) => {
    const berry = new THREE.Mesh(new THREE.SphereGeometry(0.125, 16, 14), berryMat);
    berry.scale.set(1, 1.15, 1);
    berry.position.set(bx, curY + 0.13, bz);
    root.add(berry);
  });

  return root;
}

function createFlourParticles() {
  const count = 90;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = 1.65 + Math.random() * 1.45;
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = -0.8 + Math.random() * 2.2;
    positions[i * 3 + 2] = Math.sin(angle) * radius;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  // Soft radial sprite
  const spriteCanvas = document.createElement('canvas');
  spriteCanvas.width = 32;
  spriteCanvas.height = 32;
  const sCtx = spriteCanvas.getContext('2d');
  const grad = sCtx.createRadialGradient(16, 16, 1, 16, 16, 15);
  grad.addColorStop(0, 'rgba(255, 240, 206, 0.95)');
  grad.addColorStop(0.5, 'rgba(240, 198, 128, 0.45)');
  grad.addColorStop(1, 'rgba(240, 198, 128, 0)');
  sCtx.fillStyle = grad;
  sCtx.fillRect(0, 0, 32, 32);

  const sprite = new THREE.CanvasTexture(spriteCanvas);
  const mat = new THREE.PointsMaterial({
    size: 0.085,
    map: sprite,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  return new THREE.Points(geo, mat);
}

function activateFallback(key = state.activeKey) {
  const canvas = document.getElementById('bakery-canvas');
  const fallback = document.getElementById('webgl-fallback');
  const fallbackImg = document.getElementById('fallback-stage-img');
  const meta = MODEL_META[key] || MODEL_META.empanada;
  if (canvas) canvas.hidden = true;
  if (fallbackImg) {
    fallbackImg.src = meta.fallbackImg;
    fallbackImg.alt = meta.fallbackAlt;
  }
  if (fallback) fallback.hidden = false;
}

function updateStageHUD(key) {
  const meta = MODEL_META[key] || MODEL_META.empanada;
  const tagEl = document.getElementById('model-tag');
  const titleEl = document.getElementById('model-caption');
  const subEl = document.getElementById('model-subcaption');
  if (tagEl) tagEl.textContent = meta.tag;
  if (titleEl) titleEl.textContent = meta.title;
  if (subEl) subEl.textContent = meta.subcaption;

  document.querySelectorAll('.model-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.model === key);
  });

  const fallback = document.getElementById('webgl-fallback');
  if (fallback && !fallback.hidden) {
    activateFallback(key);
  }
}

export function setBakeryModel(key) {
  if (!MODEL_META[key]) return;
  state.activeKey = key;
  updateStageHUD(key);

  if (state.ready && state.stageGroup) {
    Object.entries(state.models).forEach(([k, mesh]) => {
      mesh.visible = k === key;
    });
    state.switchAnim = 1;
  }

  if (typeof state.onModelChangeCb === 'function') {
    state.onModelChangeCb(key, MODEL_META[key]);
  }
}

export function getActiveProductForModel() {
  return (MODEL_META[state.activeKey] || MODEL_META.empanada).productId;
}

export async function initBakery3D({ onModelChange } = {}) {
  state.onModelChangeCb = onModelChange;
  updateStageHUD(state.activeKey);

  const canvas = document.getElementById('bakery-canvas');
  const frame = document.getElementById('stage-frame');
  if (!canvas || !frame) return;

  try {
    THREE = await import('three');
  } catch (err) {
    console.warn('No se pudo cargar Three.js desde CDN, mostrando vista fotográfica:', err);
    activateFallback(state.activeKey);
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch (err) {
    console.warn('WebGL no disponible, activando vista fotográfica:', err);
    activateFallback(state.activeKey);
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 40);
  camera.position.set(0, 1.45, 5.15);
  camera.lookAt(0, -0.08, 0);

  // Warm bakery oven lighting setup
  const hemiLight = new THREE.HemisphereLight('#fff2da', '#5a2f15', 1.25);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight('#ffdfa8', 2.4);
  keyLight.position.set(3.2, 4.6, 3.8);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight('#e88735', 1.35);
  rimLight.position.set(-4.0, 2.2, -3.0);
  scene.add(rimLight);

  const ovenGlow = new THREE.PointLight('#ff9a3c', 1.8, 12);
  ovenGlow.position.set(0, -1.6, 2.2);
  scene.add(ovenGlow);

  const stageGroup = new THREE.Group();
  scene.add(stageGroup);

  const models = {
    empanada: buildEmpanadaModel(),
    marraqueta: buildMarraquetaModel(),
    hallulla: buildHallullaModel(),
    torta: buildTortaModel(),
  };

  Object.entries(models).forEach(([k, mesh]) => {
    mesh.visible = k === state.activeKey;
    stageGroup.add(mesh);
  });

  const particles = createFlourParticles();
  scene.add(particles);

  state.ready = true;
  state.renderer = renderer;
  state.scene = scene;
  state.camera = camera;
  state.stageGroup = stageGroup;
  state.models = models;
  state.particles = particles;
  state.clock = new THREE.Clock();

  function handleResize() {
    const w = frame.clientWidth || 560;
    const h = frame.clientHeight || 510;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  handleResize();

  const ro = new ResizeObserver(handleResize);
  ro.observe(frame);

  // Pointer drag & hover tilt
  canvas.addEventListener('pointerdown', (e) => {
    state.isDragging = true;
    state.prevPointer = { x: e.clientX, y: e.clientY };
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    state.hoverOffset = { x: ny * 0.14, y: nx * 0.18 };

    if (!state.isDragging) return;
    const dx = e.clientX - state.prevPointer.x;
    const dy = e.clientY - state.prevPointer.y;
    state.prevPointer = { x: e.clientX, y: e.clientY };
    state.targetRot.y += dx * 0.011;
    state.targetRot.x = Math.max(-0.25, Math.min(0.95, state.targetRot.x + dy * 0.008));
  });

  const endDrag = () => {
    state.isDragging = false;
  };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  window.addEventListener(
    'scroll',
    () => {
      state.scrollFactor = Math.min(1, window.scrollY / 900);
    },
    { passive: true }
  );

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, state.clock.getDelta());
    const elapsed = state.clock.elapsedTime;

    if (!state.isDragging && !reducedMotion) {
      state.targetRot.y += dt * 0.28;
    }

    const wantedX = state.targetRot.x + state.hoverOffset.x + state.scrollFactor * 0.22;
    const wantedY = state.targetRot.y + state.hoverOffset.y + state.scrollFactor * 0.45;

    state.currentRot.x += (wantedX - state.currentRot.x) * 0.08;
    state.currentRot.y += (wantedY - state.currentRot.y) * 0.08;

    stageGroup.rotation.x = state.currentRot.x;
    stageGroup.rotation.y = state.currentRot.y;

    if (!reducedMotion) {
      stageGroup.position.y = Math.sin(elapsed * 1.45) * 0.055;
      particles.rotation.y = -elapsed * 0.08;
      particles.position.y = Math.sin(elapsed * 0.7) * 0.04;
    }

    if (state.switchAnim > 0) {
      state.switchAnim = Math.max(0, state.switchAnim - dt * 3.4);
      const pop = 1 + Math.sin(state.switchAnim * Math.PI) * 0.14;
      stageGroup.scale.setScalar(pop);
    } else {
      stageGroup.scale.setScalar(1);
    }

    renderer.render(scene, camera);
  }

  animate();
}
