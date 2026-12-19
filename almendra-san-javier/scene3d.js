import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export const FEATURED_3D = {
  camion: {
    id: 'camion-mixer',
    title: 'Camión Mixer RC · 2.4 GHz',
    price: '$13.990',
    desc: 'Camión mezclador con control remoto 2.4 GHz. Arrastra para rotar el modelo 3D.',
    glb: './models/camion-mixer.glb?v=20261218-1',
    fallbackImg: './assets/camion-mixer.webp',
    rotY: -0.55,
    maxSize: 2.35,
  },
  tren: {
    id: 'tren-spray',
    title: 'Tren Spray con luces y vapor',
    price: '$7.990',
    desc: 'Locomotora de juguete con luces, sonido y efecto de vapor. Arrastra para rotar en 3D.',
    glb: './models/tren-spray.glb?v=20261218-1',
    fallbackImg: './assets/tren-spray.webp',
    rotY: -0.5,
    maxSize: 2.25,
  },
  olla: {
    id: 'olla-presion',
    title: 'Olla a presión 7 litros',
    price: '$21.990',
    desc: 'Olla a presión familiar de 7 litros en acero con cierre de arco. Arrastra para girar en 3D.',
    glb: './models/olla-presion.glb?v=20261218-1',
    fallbackImg: './assets/olla-presion.webp',
    rotY: 0.35,
    maxSize: 2.15,
  },
};

const wrap = document.getElementById('stage-3d-wrap');
const viewport = wrap?.querySelector('.stage-3d-viewport');
const canvas = document.getElementById('almendra-3d-canvas');
const fallbackImg = document.getElementById('stage-fallback-img');
const statusEl = document.getElementById('stage-load-status');
const titleEl = document.getElementById('stage-model-title');
const priceEl = document.getElementById('stage-model-price');
const descEl = document.getElementById('stage-model-desc');
const resetBtn = document.getElementById('reset-3d-view');

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let currentKey = 'camion';
let renderer = null;
let scene = null;
let camera = null;
let controls = null;
let activeRoot = null;
let rafId = 0;
let isRendered = true;
const cache = new Map();
const loader = new GLTFLoader();

function setStatus(text, hide = false) {
  if (!statusEl) return;
  statusEl.textContent = text;
  statusEl.classList.toggle('is-hidden', hide);
}

function updateMeta(key) {
  const item = FEATURED_3D[key] || FEATURED_3D.camion;
  if (titleEl) titleEl.textContent = item.title;
  if (priceEl) priceEl.textContent = item.price;
  if (descEl) descEl.textContent = item.desc;
  if (fallbackImg) {
    fallbackImg.src = item.fallbackImg;
    fallbackImg.alt = item.title;
  }
}

function initWebGL() {
  if (!canvas || !viewport) return false;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  } catch {
    return false;
  }
  if (!renderer.getContext()) return false;

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  scene = new THREE.Scene();

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();

  camera = new THREE.PerspectiveCamera(34, 4 / 3, 0.1, 40);
  camera.position.set(0, 1.45, 4.15);

  const keyLight = new THREE.DirectionalLight(0xfffaf4, 1.5);
  keyLight.position.set(3.2, 5.2, 3.8);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.radius = 4;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xf3eef6, 0.85);
  rimLight.position.set(-3.4, 2.8, -3.2);
  scene.add(rimLight);

  const fillLight = new THREE.HemisphereLight(0xffffff, 0xede6df, 1.25);
  scene.add(fillLight);

  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(3.4, 48),
    new THREE.ShadowMaterial({ opacity: 0.14 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.002;
  floor.receiveShadow = true;
  scene.add(floor);

  controls = new OrbitControls(camera, canvas);
  controls.enablePan = false;
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.minDistance = 2.4;
  controls.maxDistance = 6.2;
  controls.maxPolarAngle = Math.PI / 2 - 0.04;
  controls.target.set(0, 0.65, 0);
  controls.update();

  const resize = () => {
    const w = viewport.clientWidth || 480;
    const h = viewport.clientHeight || 360;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  new ResizeObserver(resize).observe(viewport);

  // Modern Web Guidance: pause WebGL via contentvisibilityautostatechange + IntersectionObserver fallback
  if (wrap) {
    const pauseLoop = () => {
      isRendered = false;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };
    const resumeLoop = () => {
      isRendered = true;
      if (!document.hidden && !rafId) {
        rafId = requestAnimationFrame(render);
      }
    };

    if ('contentVisibility' in document.documentElement.style) {
      wrap.addEventListener('contentvisibilityautostatechange', (e) => {
        if (e.skipped) pauseLoop();
        else resumeLoop();
      });
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) resumeLoop();
          else pauseLoop();
        },
        { rootMargin: '160px' }
      );
      io.observe(wrap);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) pauseLoop();
      else resumeLoop();
    });
  }

  return true;
}

function normalizeModel(root, item) {
  const holder = new THREE.Group();
  root.traverse((obj) => {
    if (obj.isMesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  });
  holder.add(root);

  const box = new THREE.Box3().setFromObject(holder);
  const size = box.getSize(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z) || 1;
  const scale = item.maxSize / maxDim;
  root.scale.setScalar(scale);

  const scaledBox = new THREE.Box3().setFromObject(holder);
  const center = scaledBox.getCenter(new THREE.Vector3());
  root.position.set(-center.x, -scaledBox.min.y, -center.z);
  holder.rotation.y = item.rotY || 0;
  return holder;
}

function mountModel(holder) {
  if (!scene) return;
  if (activeRoot) scene.remove(activeRoot);
  activeRoot = holder;
  scene.add(activeRoot);
  viewport?.classList.add('has-3d');
  setStatus('Modelo 3D listo', true);
}

export async function selectFeatured3D(key) {
  currentKey = FEATURED_3D[key] ? key : 'camion';
  const item = FEATURED_3D[currentKey];
  updateMeta(currentKey);

  if (!renderer) {
    viewport?.classList.remove('has-3d');
    setStatus('Vista fotográfica', true);
    return;
  }

  if (cache.has(currentKey)) {
    mountModel(cache.get(currentKey));
    resetCamera();
    return;
  }

  viewport?.classList.remove('has-3d');
  setStatus('Cargando modelo 3D', false);

  loader.load(
    item.glb,
    (gltf) => {
      const normalized = normalizeModel(gltf.scene, item);
      cache.set(currentKey, normalized);
      if (currentKey === key) {
        mountModel(normalized);
        resetCamera();
      }
    },
    undefined,
    () => {
      if (currentKey === key) {
        viewport?.classList.remove('has-3d');
        setStatus('Vista fotográfica', true);
      }
    }
  );
}

function resetCamera() {
  if (!camera || !controls) return;
  camera.position.set(0, 1.45, 4.15);
  controls.target.set(0, 0.65, 0);
  controls.update();
}

function render() {
  rafId = 0;
  if (!isRendered || document.hidden || !renderer || !scene || !camera) return;
  if (activeRoot && !reducedMotion) {
    activeRoot.rotation.y += 0.003;
  }
  controls?.update();
  renderer.render(scene, camera);
  rafId = requestAnimationFrame(render);
}

if (resetBtn) {
  resetBtn.addEventListener('click', resetCamera);
}

const ok = initWebGL();
selectFeatured3D('camion');
if (ok) {
  rafId = requestAnimationFrame(render);
}
