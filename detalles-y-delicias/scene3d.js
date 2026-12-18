let THREE = null;

const PEDESTAL_TOP_Y = 0.24;

export const SHOWCASE_META = {
  'torta-chocolate': {
    title: 'Torta de chocolate y frambuesa',
    price: 28900,
    unit: '20 porciones',
    tags: ['sin-azucar', 'sin-lactosa'],
    subcaption:
      'Bizcocho húmedo de cacao amargo 70%, ganache brillante sin azúcar añadida y frambuesas frescas.',
    fallbackImg: './assets/torta-chocolate-3d.png',
    fallbackAlt: 'Torta de chocolate sin azúcar con frambuesas',
    productId: 'torta-chocolate-sa',
  },
  cheesecake: {
    title: 'Cheesecake de frutos rojos',
    price: 24500,
    unit: '12 porciones',
    tags: ['sin-gluten', 'sin-azucar'],
    subcaption:
      'Base crocante de galleta de almendras sin gluten, relleno cremoso horneado y coulis natural de berries.',
    fallbackImg: './assets/cheesecake-3d.png',
    fallbackAlt: 'Cheesecake de frutos rojos sin gluten',
    productId: 'cheesecake-frutos-rojos',
  },
  brownies: {
    title: 'Brownies de cacao y nuez',
    price: 11900,
    unit: 'caja x6 unidades',
    tags: ['sin-gluten', 'sin-lactosa', 'sin-azucar'],
    subcaption:
      'Intensos y húmedos por dentro con harina de almendras, nueces tostadas y endulzados con alulosa.',
    fallbackImg: './assets/brownies-3d.png',
    fallbackAlt: 'Brownies artesanales sin gluten y sin azúcar',
    productId: 'brownies-nuez-sg',
  },
  alfajores: {
    title: 'Alfajores chilenos con coco',
    price: 9500,
    unit: 'caja x6 unidades',
    tags: ['sin-azucar', 'sin-gluten'],
    subcaption:
      'Masa suave de maicena artesanal rellena con manjar sin azúcar añadida y bordes con coco rallado.',
    fallbackImg: './assets/alfajores-3d.png',
    fallbackAlt: 'Alfajores chilenos con coco sin azúcar',
    productId: 'alfajores-coco-sa',
  },
};

const EXTERNAL_GLB_MODELS = {
  'torta-chocolate': {
    url: './models/torta-chocolate.glb?v=20261218-1',
    rotY: 0.2,
    maxHoriz: 2.15,
    maxVert: 1.65,
  },
  cheesecake: {
    url: './models/cheesecake.glb?v=20261218-1',
    rotY: -0.35,
    maxHoriz: 2.25,
    maxVert: 1.35,
  },
  brownies: {
    url: './models/brownies.glb?v=20261218-1',
    rotY: 0.45,
    maxHoriz: 1.85,
    maxVert: 1.68,
  },
  alfajores: {
    url: './models/alfajores.glb?v=20261218-1',
    rotY: 0.25,
    maxHoriz: 2.18,
    maxVert: 1.42,
  },
};

const state = {
  ready: false,
  activeKey: 'torta-chocolate',
  models: {},
  loadPromises: {},
  ensureModelLoaded: null,
  stageGroup: null,
  renderer: null,
  scene: null,
  camera: null,
  controls: null,
  switchAnim: 0,
  clock: null,
  reducedMotion: false,
  inViewport: true,
  rafId: 0,
  onModelChangeCb: null,
};

function applyShadows(root, envIntensity = 0.72) {
  root.traverse((obj) => {
    if (obj.isMesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((mat) => {
        if (mat && typeof mat === 'object' && 'envMapIntensity' in mat) {
          mat.envMapIntensity = envIntensity;
          mat.needsUpdate = true;
        }
      });
    }
  });
}

function normalizeAndGround(group, maxHoriz = 2.15, maxVert = 1.6) {
  group.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(group);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);

  const horiz = Math.max(size.x, size.z, 0.001);
  const sH = maxHoriz / horiz;
  const sV = size.y > maxVert ? maxVert / size.y : 1;
  const scale = Math.min(sH, sV);

  group.scale.multiplyScalar(scale);
  group.updateMatrixWorld(true);

  const scaledBox = new THREE.Box3().setFromObject(group);
  scaledBox.getCenter(center);
  group.position.x -= center.x;
  group.position.z -= center.z;
  group.position.y += PEDESTAL_TOP_Y - scaledBox.min.y;
  applyShadows(group);
  return group;
}

/* Elegant Ceramic & Gold Cake Stand Pedestal */
function buildCakePedestal() {
  const pedestal = new THREE.Group();

  const ceramicMat = new THREE.MeshStandardMaterial({
    color: '#faf4ec',
    roughness: 0.34,
    metalness: 0.03,
  });

  const goldMat = new THREE.MeshStandardMaterial({
    color: '#c9a15b',
    roughness: 0.28,
    metalness: 0.72,
  });

  // Top platter disc
  const topDisc = new THREE.Mesh(new THREE.CylinderGeometry(1.42, 1.36, 0.09, 64), ceramicMat);
  topDisc.position.y = PEDESTAL_TOP_Y - 0.045;
  topDisc.receiveShadow = true;
  topDisc.castShadow = true;
  pedestal.add(topDisc);

  // Delicate gold rim ring
  const goldRim = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.015, 16, 72), goldMat);
  goldRim.rotation.x = Math.PI / 2;
  goldRim.position.y = PEDESTAL_TOP_Y - 0.008;
  pedestal.add(goldRim);

  // Sculpted foot base
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.72, 0.19, 48), ceramicMat);
  foot.position.y = 0.095;
  foot.receiveShadow = true;
  foot.castShadow = true;
  pedestal.add(foot);

  return pedestal;
}

/* Simple procedural cake fallback if a GLB fails to load */
function buildProceduralFallback(key) {
  const group = new THREE.Group();

  const palettes = {
    'torta-chocolate': { body: '#4a2b20', top: '#2b1610', accent: '#b8324a' },
    cheesecake: { body: '#f4e3c1', top: '#a8263b', accent: '#364473' },
    brownies: { body: '#3e2218', top: '#583326', accent: '#9c734c' },
    alfajores: { body: '#e8cfa1', top: '#f7efe3', accent: '#a86532' },
  };
  const pal = palettes[key] || palettes['torta-chocolate'];

  const bodyMat = new THREE.MeshStandardMaterial({ color: pal.body, roughness: 0.68 });
  const topMat = new THREE.MeshStandardMaterial({ color: pal.top, roughness: 0.34 });
  const accentMat = new THREE.MeshStandardMaterial({ color: pal.accent, roughness: 0.42 });

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.94, 0.66, 48), bodyMat);
  base.position.y = 0.33;
  group.add(base);

  const glaze = new THREE.Mesh(new THREE.CylinderGeometry(0.935, 0.935, 0.1, 48), topMat);
  glaze.position.y = 0.68;
  group.add(glaze);

  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const berry = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), accentMat);
    berry.position.set(Math.cos(a) * 0.42, 0.79, Math.sin(a) * 0.42);
    group.add(berry);
  }

  return normalizeAndGround(group, 1.95, 1.25);
}

async function loadGLBModel(cfg, GLTFLoader) {
  const loader = new GLTFLoader();
  const gltf = await loader.loadAsync(cfg.url);
  const rawRoot = gltf.scene || new THREE.Group();

  const lightsToRemove = [];
  rawRoot.traverse((node) => {
    if (node.isLight) {
      lightsToRemove.push(node);
    }
  });
  lightsToRemove.forEach((light) => light.parent && light.parent.remove(light));

  rawRoot.updateMatrixWorld(true);
  const wrapper = new THREE.Group();
  rawRoot.rotation.order = 'YXZ';
  if (cfg.rotX) rawRoot.rotation.x = cfg.rotX;
  if (cfg.rotY) rawRoot.rotation.y = cfg.rotY;
  if (cfg.rotZ) rawRoot.rotation.z = cfg.rotZ;
  wrapper.add(rawRoot);

  return normalizeAndGround(wrapper, cfg.maxHoriz || 2.15, cfg.maxVert || 1.55);
}

function setLoaderVisible(visible, text = 'Cargando modelo 3D…') {
  const loaderEl = document.getElementById('stage-loader');
  const textEl = document.getElementById('stage-loader-text');
  if (textEl) textEl.textContent = text;
  if (loaderEl) loaderEl.hidden = !visible;
}

function activateFallback(key = state.activeKey) {
  const canvas = document.getElementById('pastry-canvas');
  const fallback = document.getElementById('webgl-fallback');
  const fallbackImg = document.getElementById('fallback-stage-img');
  const meta = SHOWCASE_META[key] || SHOWCASE_META['torta-chocolate'];
  setLoaderVisible(false);
  if (canvas) canvas.hidden = true;
  if (fallbackImg) {
    fallbackImg.src = meta.fallbackImg;
    fallbackImg.alt = meta.fallbackAlt;
  }
  if (fallback) fallback.hidden = false;
}

function updateSwitcherTabs(key) {
  document.querySelectorAll('.model-chip').forEach((btn) => {
    const active = btn.dataset.model === key;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', active ? 'true' : 'false');
  });

  const fallback = document.getElementById('webgl-fallback');
  if (fallback && !fallback.hidden) {
    activateFallback(key);
  }
}

export function setShowcaseModel(key) {
  if (!SHOWCASE_META[key]) return;
  state.activeKey = key;
  updateSwitcherTabs(key);

  if (state.ready && state.stageGroup) {
    Object.entries(state.models).forEach(([k, mesh]) => {
      mesh.visible = k === key;
    });

    if (state.models[key]) {
      setLoaderVisible(false);
      state.switchAnim = 1;
    } else if (typeof state.ensureModelLoaded === 'function') {
      setLoaderVisible(true, 'Cargando pieza en 3D…');
      state.ensureModelLoaded(key);
    }
  }

  if (typeof state.onModelChangeCb === 'function') {
    state.onModelChangeCb(key, SHOWCASE_META[key]);
  }
}

export function getActiveShowcaseKey() {
  return state.activeKey;
}

export function getActiveShowcaseMeta() {
  return SHOWCASE_META[state.activeKey] || SHOWCASE_META['torta-chocolate'];
}

export async function initShowcase3D({ onModelChange } = {}) {
  state.onModelChangeCb = onModelChange;
  updateSwitcherTabs(state.activeKey);
  if (typeof onModelChange === 'function') {
    onModelChange(state.activeKey, SHOWCASE_META[state.activeKey]);
  }

  const canvas = document.getElementById('pastry-canvas');
  const frame = document.getElementById('stage-frame');
  if (!canvas || !frame) return;

  setLoaderVisible(true, 'Preparando vitrina 3D…');

  let RoomEnvironment;
  let OrbitControls;
  let GLTFLoader;

  try {
    const [threeMod, roomMod, orbitMod, gltfMod] = await Promise.all([
      import('three'),
      import('three/addons/environments/RoomEnvironment.js'),
      import('three/addons/controls/OrbitControls.js'),
      import('three/addons/loaders/GLTFLoader.js'),
    ]);
    THREE = threeMod;
    RoomEnvironment = roomMod.RoomEnvironment;
    OrbitControls = orbitMod.OrbitControls;
    GLTFLoader = gltfMod.GLTFLoader;
  } catch (err) {
    console.warn('No se pudo cargar Three.js, usando vista estática:', err);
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
    console.warn('WebGL no disponible, usando vista estática:', err);
    activateFallback(state.activeKey);
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.56;
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 30);
  camera.position.set(0, 2.05, 4.75);

  const hemiLight = new THREE.HemisphereLight('#fffaf4', '#d8c5b6', 0.92);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight('#fff6eb', 2.05);
  keyLight.position.set(2.6, 6.2, 3.6);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 1.0;
  keyLight.shadow.camera.far = 16.0;
  keyLight.shadow.camera.left = -4.2;
  keyLight.shadow.camera.right = 4.2;
  keyLight.shadow.camera.top = 4.2;
  keyLight.shadow.camera.bottom = -4.2;
  keyLight.shadow.bias = -0.0005;
  keyLight.shadow.normalBias = 0.02;
  keyLight.shadow.radius = 4;
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight('#f7e8e5', 0.6);
  fillLight.position.set(-3.4, 2.6, 2.5);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight('#fcead2', 0.58);
  rimLight.position.set(-2.2, 3.0, -3.5);
  scene.add(rimLight);

  // Soft studio shadow catcher under the cake stand
  const shadowFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 14),
    new THREE.ShadowMaterial({ opacity: 0.14 })
  );
  shadowFloor.rotation.x = -Math.PI / 2;
  shadowFloor.position.y = 0;
  shadowFloor.receiveShadow = true;
  scene.add(shadowFloor);

  // Cake stand pedestal
  scene.add(buildCakePedestal());

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.enableZoom = true;
  controls.minDistance = 3.2;
  controls.maxDistance = 6.2;
  controls.minPolarAngle = Math.PI * 0.16;
  controls.maxPolarAngle = Math.PI * 0.46;
  controls.target.set(0, 0.82, 0);
  controls.autoRotate = !reducedMotion;
  controls.autoRotateSpeed = 0.68;
  controls.update();

  controls.addEventListener('start', () => {
    controls.autoRotate = false;
  });
  controls.addEventListener('end', () => {
    if (!state.reducedMotion) {
      controls.autoRotate = true;
    }
  });

  const stageGroup = new THREE.Group();
  scene.add(stageGroup);

  const models = {};

  async function ensureModelLoaded(key) {
    if (models[key]) return models[key];
    if (state.loadPromises[key]) return state.loadPromises[key];

    state.loadPromises[key] = (async () => {
      const cfg = EXTERNAL_GLB_MODELS[key];
      let mesh;
      if (cfg) {
        try {
          mesh = await loadGLBModel(cfg, GLTFLoader);
          mesh.userData.source = 'glb';
        } catch (err) {
          console.warn(`Error cargando GLB para ${key}, usando respaldo procedural:`, err);
          mesh = buildProceduralFallback(key);
          mesh.userData.source = 'procedural';
        }
      } else {
        mesh = buildProceduralFallback(key);
        mesh.userData.source = 'procedural';
      }

      mesh.visible = key === state.activeKey;
      stageGroup.add(mesh);
      models[key] = mesh;

      if (key === state.activeKey) {
        state.switchAnim = 1;
        setLoaderVisible(false);
      }
      return mesh;
    })();

    return state.loadPromises[key];
  }

  state.ready = true;
  state.renderer = renderer;
  state.scene = scene;
  state.camera = camera;
  state.controls = controls;
  state.stageGroup = stageGroup;
  state.models = models;
  state.ensureModelLoaded = ensureModelLoaded;
  state.reducedMotion = reducedMotion;
  state.clock = new THREE.Clock();

  function handleResize() {
    const w = canvas.clientWidth || frame.clientWidth || 540;
    const h = canvas.clientHeight || 400;
    const aspect = w / Math.max(1, h);
    camera.aspect = aspect;
    const distScale = aspect < 1.05 ? 1.15 : 1.0;
    const dir = camera.position.clone().sub(controls.target).normalize();
    camera.position.copy(controls.target).addScaledVector(dir, 4.75 * distScale);
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  handleResize();

  const ro = new ResizeObserver(handleResize);
  ro.observe(canvas);

  function renderFrame() {
    if (!state.inViewport || document.hidden) {
      state.rafId = 0;
      return;
    }
    state.rafId = requestAnimationFrame(renderFrame);
    const dt = Math.min(0.05, state.clock.getDelta());

    if (state.switchAnim > 0) {
      state.switchAnim = Math.max(0, state.switchAnim - dt * 4.0);
      const t = 1 - state.switchAnim;
      const ease = 0.94 + 0.06 * (1 - Math.pow(1 - t, 3));
      stageGroup.scale.setScalar(ease);
    } else {
      stageGroup.scale.setScalar(1);
    }

    controls.update();
    renderer.render(scene, camera);
  }

  function startLoop() {
    if (!state.rafId && state.inViewport && !document.hidden) {
      state.clock.getDelta();
      renderFrame();
    }
  }

  const io = new IntersectionObserver(
    (entries) => {
      state.inViewport = entries.some((entry) => entry.isIntersecting);
      if (state.inViewport) {
        startLoop();
      }
    },
    { threshold: 0.05 }
  );
  io.observe(frame);

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && state.inViewport) {
      startLoop();
    }
  });

  startLoop();

  // Load active model first, then preload the remaining 3 in the background
  const initialKey = state.activeKey;
  ensureModelLoaded(initialKey).finally(() => {
    Promise.all(
      Object.keys(SHOWCASE_META)
        .filter((k) => k !== initialKey)
        .map((k) => ensureModelLoaded(k))
    );
  });
}
