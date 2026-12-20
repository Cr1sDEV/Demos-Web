import { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { FEATURED_3D, FEATURED_KEYS } from '../data/almendraData.js';

const AUTO_SPIN_SPEED = 0.44; // rad/s (~14s per full rotation, frame-rate independent)
const EXIT_DURATION = 240; // ms
const ENTER_DURATION = 520; // ms
const DRAG_RESUME_DELAY = 1400; // ms

function easeInCubic(t) {
  return t * t * t;
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

/**
 * Frameless 3D scene resting directly on the full-bleed hero floor photograph.
 * Auto-rotates continuously on load, pauses smoothly while dragging, preloads
 * sibling GLBs in idle time, and choreographs exit/enter transitions on switch.
 */
export default function Stage3D({ activeKey, direction = 1, onStatusChange }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const controlsRef = useRef(null);
  const activeRootRef = useRef(null);
  const cacheRef = useRef(new Map());
  const inFlightRef = useRef(new Map());
  const loaderRef = useRef(null);
  const activeKeyRef = useRef(activeKey);
  const directionRef = useRef(direction);
  const animRef = useRef(null);
  const preloadedRef = useRef(false);

  const [has3d, setHas3d] = useState(false);
  const [loading, setLoading] = useState(true);
  const [webglFailed, setWebglFailed] = useState(false);

  const item = FEATURED_3D[activeKey] || FEATURED_3D.camion;
  activeKeyRef.current = activeKey;
  directionRef.current = direction || 1;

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

  const buildNormalizedHolder = useCallback((gltfScene, cfg) => {
    const holder = new THREE.Group();
    gltfScene.traverse((obj) => {
      if (obj.isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });
    holder.add(gltfScene);

    const box = new THREE.Box3().setFromObject(holder);
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const scale = cfg.maxSize / maxDim;
    gltfScene.scale.setScalar(scale);

    const scaledBox = new THREE.Box3().setFromObject(holder);
    const center = scaledBox.getCenter(new THREE.Vector3());
    gltfScene.position.set(-center.x, -scaledBox.min.y, -center.z);
    holder.userData.baseRotY = cfg.rotY || 0;
    holder.rotation.y = holder.userData.baseRotY;
    return holder;
  }, []);

  const loadModelCached = useCallback(
    (key) => {
      if (cacheRef.current.has(key)) {
        return Promise.resolve(cacheRef.current.get(key));
      }
      if (inFlightRef.current.has(key)) {
        return inFlightRef.current.get(key);
      }
      const loader = loaderRef.current;
      const cfg = FEATURED_3D[key];
      if (!loader || !cfg) return Promise.reject(new Error('Loader unavailable'));

      const promise = new Promise((resolve, reject) => {
        loader.load(
          cfg.glb,
          (gltf) => {
            const holder = buildNormalizedHolder(gltf.scene, cfg);
            cacheRef.current.set(key, holder);
            inFlightRef.current.delete(key);
            resolve(holder);
          },
          undefined,
          (err) => {
            inFlightRef.current.delete(key);
            reject(err);
          }
        );
      });
      inFlightRef.current.set(key, promise);
      return promise;
    },
    [buildNormalizedHolder]
  );

  const schedulePreloadOthers = useCallback(() => {
    if (preloadedRef.current) return;
    preloadedRef.current = true;
    const others = FEATURED_KEYS.filter((k) => k !== activeKeyRef.current);
    const run = async () => {
      for (const key of others) {
        if (!loaderRef.current) break;
        try {
          await loadModelCached(key);
        } catch {
          // Ignore background preload error; active click retries normally
        }
      }
    };
    window.setTimeout(() => {
      if ('requestIdleCallback' in window) {
        window.requestIdleCallback(run, { timeout: 2500 });
      } else {
        run();
      }
    }, 900);
  }, [loadModelCached]);

  const startTransitionTo = useCallback(
    (nextHolder, dir) => {
      const scene = sceneRef.current;
      if (!scene) return;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const prev = activeRootRef.current;
      const prevAnim = animRef.current;

      // Clean up any leftover exiting mesh from a rapid prior swap
      if (prevAnim?.exiting && prevAnim.exiting !== prev && prevAnim.exiting !== nextHolder) {
        scene.remove(prevAnim.exiting);
      }

      if (prev === nextHolder) {
        nextHolder.position.set(0, 0, 0);
        nextHolder.scale.setScalar(1);
        setHas3d(true);
        setLoading(false);
        notify('ready');
        return;
      }

      const now = performance.now();

      if (reducedMotion) {
        if (prev) scene.remove(prev);
        nextHolder.position.set(0, 0, 0);
        nextHolder.scale.setScalar(1);
        nextHolder.rotation.y = nextHolder.userData.baseRotY || 0;
        scene.add(nextHolder);
        activeRootRef.current = nextHolder;
        animRef.current = null;
        setHas3d(true);
        setLoading(false);
        notify('ready');
        applyCameraFraming();
        schedulePreloadOthers();
        return;
      }

      const safeDir = dir >= 0 ? 1 : -1;
      const baseRot = nextHolder.userData.baseRotY || 0;

      // Initial state for entering model
      nextHolder.position.set(safeDir * 2.4, 0.22, 0);
      nextHolder.scale.setScalar(0.78);
      nextHolder.rotation.y = baseRot - safeDir * 0.75;
      scene.add(nextHolder);

      activeRootRef.current = nextHolder;
      animRef.current = {
        dir: safeDir,
        exiting: prev || null,
        exitStart: now,
        exitStartX: prev ? prev.position.x : 0,
        exitStartRotY: prev ? prev.rotation.y : 0,
        entering: nextHolder,
        enterStart: now,
        enterBaseRotY: baseRot,
      };

      setHas3d(true);
      setLoading(false);
      notify('ready');
      applyCameraFraming();
      schedulePreloadOthers();
    },
    [applyCameraFraming, notify, schedulePreloadOthers]
  );

  // Initialize Three.js renderer once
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

    let isDragging = false;
    let resumeTimer = 0;

    const onControlStart = () => {
      isDragging = true;
      if (resumeTimer) {
        window.clearTimeout(resumeTimer);
        resumeTimer = 0;
      }
    };
    const onControlEnd = () => {
      if (resumeTimer) window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(() => {
        isDragging = false;
        resumeTimer = 0;
      }, DRAG_RESUME_DELAY);
    };

    controls.addEventListener('start', onControlStart);
    controls.addEventListener('end', onControlEnd);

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
    let lastTime = performance.now();

    const render = (now) => {
      rafId = 0;
      if (!isRendered || document.hidden) return;
      const dt = Math.min(Math.max((now - lastTime) / 1000, 0), 0.05);
      lastTime = now;

      const anim = animRef.current;
      if (anim) {
        // Exit previous model
        if (anim.exiting) {
          const et = Math.min(1, (now - anim.exitStart) / EXIT_DURATION);
          const ek = easeInCubic(et);
          anim.exiting.position.x = anim.exitStartX - anim.dir * 2.2 * ek;
          anim.exiting.rotation.y = anim.exitStartRotY + anim.dir * 0.65 * ek;
          const es = 1 - 0.28 * ek;
          anim.exiting.scale.setScalar(es);
          if (et >= 1) {
            scene.remove(anim.exiting);
            anim.exiting = null;
          }
        }

        // Enter new model
        if (anim.entering) {
          const nt = Math.min(1, (now - anim.enterStart) / ENTER_DURATION);
          const nk = easeOutCubic(nt);
          anim.entering.position.x = anim.dir * 2.4 * (1 - nk);
          anim.entering.position.y = 0.22 * (1 - nk);
          anim.entering.scale.setScalar(0.78 + 0.22 * nk);
          anim.entering.rotation.y = anim.enterBaseRotY - anim.dir * 0.75 * (1 - nk);
          if (nt >= 1) {
            anim.entering.position.set(0, 0, 0);
            anim.entering.scale.setScalar(1);
            anim.entering.rotation.y = anim.enterBaseRotY;
            anim.entering = null;
          }
        }

        if (!anim.exiting && !anim.entering) {
          animRef.current = null;
        }
      } else if (activeRootRef.current && !isDragging && !reducedMotion) {
        activeRootRef.current.rotation.y += AUTO_SPIN_SPEED * dt;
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
      lastTime = performance.now();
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
      if (resumeTimer) window.clearTimeout(resumeTimer);
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('end', onControlEnd);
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
      inFlightRef.current.clear();
      animRef.current = null;
      activeRootRef.current = null;
    };
  }, [applyCameraFraming, notify]);

  // Swap GLB cleanly with choreographed transition
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene || !loaderRef.current) return undefined;

    let cancelled = false;

    if (cacheRef.current.has(activeKey)) {
      startTransitionTo(cacheRef.current.get(activeKey), directionRef.current);
      return undefined;
    }

    // Remove previous model while uncached GLB downloads so nothing overlaps
    if (activeRootRef.current) {
      scene.remove(activeRootRef.current);
      activeRootRef.current = null;
    }
    if (animRef.current?.exiting) {
      scene.remove(animRef.current.exiting);
    }
    animRef.current = null;

    setHas3d(false);
    setLoading(true);
    notify('loading');

    loadModelCached(activeKey)
      .then((holder) => {
        if (!cancelled && activeKeyRef.current === activeKey) {
          startTransitionTo(holder, directionRef.current);
        }
      })
      .catch(() => {
        if (!cancelled && activeKeyRef.current === activeKey) {
          setHas3d(false);
          setLoading(false);
          setWebglFailed(true);
          notify('fallback');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [activeKey, loadModelCached, notify, startTransitionTo]);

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
