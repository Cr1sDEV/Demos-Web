import { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { FEATURED_3D } from '../data/almendraData.js';

/**
 * Frameless 3D scene resting directly on the full-bleed hero floor photograph.
 * No card border, no banner chrome, no overlapping stale meshes during swaps.
 */
export default function Stage3D({ activeKey, onStatusChange }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const controlsRef = useRef(null);
  const activeRootRef = useRef(null);
  const cacheRef = useRef(new Map());
  const loaderRef = useRef(null);
  const activeKeyRef = useRef(activeKey);

  const [has3d, setHas3d] = useState(false);
  const [loading, setLoading] = useState(true);
  const [webglFailed, setWebglFailed] = useState(false);

  const item = FEATURED_3D[activeKey] || FEATURED_3D.camion;
  activeKeyRef.current = activeKey;

  const notify = useCallback(
    (state) => {
      if (onStatusChange) onStatusChange(state);
    },
    [onStatusChange]
  );

  const applyCameraFraming = useCallback(() => {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;
    const isNarrow = cam.aspect < 1.25;
    if (isNarrow) {
      cam.position.set(0, 1.35, 5.4);
      ctrl.target.set(0, 0.55, 0);
    } else {
      cam.position.set(0.35, 1.32, 4.35);
      ctrl.target.set(0.0, 0.52, 0);
    }
    ctrl.update();
  }, []);

  const mountModel = useCallback(
    (holder) => {
      const scene = sceneRef.current;
      if (!scene) return;
      if (activeRootRef.current) scene.remove(activeRootRef.current);
      activeRootRef.current = holder;
      scene.add(holder);
      setHas3d(true);
      setLoading(false);
      notify('ready');
      applyCameraFraming();
    },
    [applyCameraFraming, notify]
  );

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'low-power',
      });
    } catch {
      setWebglFailed(true);
      setLoading(false);
      notify('fallback');
      return undefined;
    }

    if (!renderer.getContext()) {
      setWebglFailed(true);
      setLoading(false);
      notify('fallback');
      return undefined;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(34, 4 / 3, 0.1, 40);
    cameraRef.current = camera;

    // Warm window lighting matching the sunlit hardwood room backdrop
    const keyLight = new THREE.DirectionalLight(0xfff5e6, 1.85);
    keyLight.position.set(3.4, 5.2, 3.6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.radius = 5;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xfff0d8, 0.9);
    rimLight.position.set(-3.2, 2.8, -2.8);
    scene.add(rimLight);

    const fillLight = new THREE.HemisphereLight(0xfffaf0, 0xb88b5a, 1.25);
    scene.add(fillLight);

    // Transparent floor receiving natural shadow onto the oak planks below
    const floorGeo = new THREE.CircleGeometry(4.4, 48);
    const floorMat = new THREE.ShadowMaterial({ opacity: 0.3 });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.002;
    floor.receiveShadow = true;
    scene.add(floor);

    const controls = new OrbitControls(camera, canvas);
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.minPolarAngle = Math.PI / 4;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controlsRef.current = controls;

    loaderRef.current = new GLTFLoader();

    const resize = () => {
      const w = wrap.clientWidth || 560;
      const h = wrap.clientHeight || 420;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      applyCameraFraming();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    let rafId = 0;
    let isRendered = true;

    const render = () => {
      rafId = 0;
      if (!isRendered || document.hidden) return;
      if (activeRootRef.current && !reducedMotion) {
        activeRootRef.current.rotation.y += 0.003;
      }
      controls.update();
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(render);
    };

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

    // Modern Web Guidance: pause WebGL offscreen via contentvisibilityautostatechange + IO fallback
    let io = null;
    const onCvChange = (e) => {
      if (e.skipped) pauseLoop();
      else resumeLoop();
    };
    if ('contentVisibility' in document.documentElement.style) {
      wrap.addEventListener('contentvisibilityautostatechange', onCvChange);
    } else {
      io = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) resumeLoop();
          else pauseLoop();
        },
        { rootMargin: '160px' }
      );
      io.observe(wrap);
    }

    const onVisChange = () => {
      if (document.hidden) pauseLoop();
      else resumeLoop();
    };
    document.addEventListener('visibilitychange', onVisChange);

    rafId = requestAnimationFrame(render);

    return () => {
      pauseLoop();
      ro.disconnect();
      if (io) io.disconnect();
      wrap.removeEventListener('contentvisibilityautostatechange', onCvChange);
      document.removeEventListener('visibilitychange', onVisChange);
      controls.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      envTarget.dispose();
      renderer.dispose();
      sceneRef.current = null;
      cameraRef.current = null;
      controlsRef.current = null;
      loaderRef.current = null;
      cacheRef.current.clear();
    };
  }, [applyCameraFraming, notify]);

  // Swap GLB immediately clearing previous mesh to prevent overlap
  useEffect(() => {
    const loader = loaderRef.current;
    const scene = sceneRef.current;
    const targetItem = FEATURED_3D[activeKey] || FEATURED_3D.camion;
    if (!loader || !scene) return undefined;

    if (cacheRef.current.has(activeKey)) {
      mountModel(cacheRef.current.get(activeKey));
      return undefined;
    }

    if (activeRootRef.current) {
      scene.remove(activeRootRef.current);
      activeRootRef.current = null;
    }
    setHas3d(false);
    setLoading(true);
    notify('loading');

    let cancelled = false;
    loader.load(
      targetItem.glb,
      (gltf) => {
        if (cancelled) return;
        const holder = new THREE.Group();
        const root = gltf.scene;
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
        const scale = targetItem.maxSize / maxDim;
        root.scale.setScalar(scale);

        const scaledBox = new THREE.Box3().setFromObject(holder);
        const center = scaledBox.getCenter(new THREE.Vector3());
        root.position.set(-center.x, -scaledBox.min.y, -center.z);
        holder.rotation.y = targetItem.rotY || 0;

        cacheRef.current.set(activeKey, holder);
        if (activeKeyRef.current === activeKey) {
          mountModel(holder);
        }
      },
      undefined,
      () => {
        if (cancelled) return;
        if (activeKeyRef.current === activeKey) {
          setHas3d(false);
          setLoading(false);
          setWebglFailed(true);
          notify('fallback');
        }
      }
    );

    return () => {
      cancelled = true;
    };
  }, [activeKey, mountModel, notify]);

  return (
    <div
      className={`hero-3d-stage${has3d ? ' has-3d' : ''}`}
      id="stage-3d-wrap"
      ref={wrapRef}
    >
      <canvas
        ref={canvasRef}
        id="almendra-3d-canvas"
        aria-label={`Modelo 3D interactivo de ${item.title}. Arrastra para girar.`}
        style={{ opacity: has3d ? 1 : 0 }}
      />

      {loading && !webglFailed && (
        <span className="hero-3d-loading" id="stage-load-status" aria-live="polite">
          Cargando producto 3D…
        </span>
      )}

      {webglFailed && (
        <img
          id="stage-fallback-img"
          className="hero-3d-fallback"
          src={item.fallbackImg}
          alt={item.title}
          width="640"
          height="480"
        />
      )}
    </div>
  );
}
