import { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { FEATURED_3D } from '../data/almendraData.js';
import DotGrid from './reactbits/DotGrid.jsx';
import CountUp from './reactbits/CountUp.jsx';

export default function Stage3D({ activeKey }) {
  const wrapRef = useRef(null);
  const viewportRef = useRef(null);
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const controlsRef = useRef(null);
  const activeRootRef = useRef(null);
  const cacheRef = useRef(new Map());
  const loaderRef = useRef(null);
  const activeKeyRef = useRef(activeKey);
  const autoSpinRef = useRef(true);

  const [has3d, setHas3d] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [autoSpin, setAutoSpin] = useState(true);
  const [statusText, setStatusText] = useState('Cargando modelo 3D…');
  const [statusHidden, setStatusHidden] = useState(false);

  const [isTouchHint, setIsTouchHint] = useState(false);

  const item = FEATURED_3D[activeKey] || FEATURED_3D.camion;
  activeKeyRef.current = activeKey;
  autoSpinRef.current = autoSpin;

  const resetCamera = useCallback(() => {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;
    const isNarrow = cam.aspect < 1.38;
    const dist = isNarrow ? 5.2 : 4.25;
    cam.position.set(0, isNarrow ? 1.6 : 1.38, dist);
    ctrl.target.set(0, 0.58, 0);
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
      setStatusText('Modelo 3D listo');
      setStatusHidden(true);
      resetCamera();
    },
    [resetCamera]
  );

  // Initialize Three.js renderer once
  useEffect(() => {
    const wrap = wrapRef.current;
    const viewport = viewportRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !viewport || !canvas) return undefined;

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
      setStatusText('Vista fotográfica');
      setStatusHidden(true);
      return undefined;
    }

    if (!renderer.getContext()) {
      setWebglFailed(true);
      setStatusText('Vista fotográfica');
      setStatusHidden(true);
      return undefined;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setAutoSpin(false);
      autoSpinRef.current = false;
    }
    setIsTouchHint(window.matchMedia('(pointer: coarse)').matches);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(34, 16 / 10, 0.1, 40);
    camera.position.set(0, 1.38, 4.25);
    cameraRef.current = camera;

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.55);
    keyLight.position.set(3.2, 5.2, 3.8);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.radius = 4;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xeef4ff, 0.95);
    rimLight.position.set(-3.4, 2.8, -3.2);
    scene.add(rimLight);

    const fillLight = new THREE.HemisphereLight(0xffffff, 0xeaeae6, 1.35);
    scene.add(fillLight);

    const floorGeo = new THREE.CircleGeometry(3.8, 48);
    const floorMat = new THREE.ShadowMaterial({ opacity: 0.16 });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.002;
    floor.receiveShadow = true;
    scene.add(floor);

    const controls = new OrbitControls(camera, canvas);
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.minDistance = 2.6;
    controls.maxDistance = 7.2;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.target.set(0, 0.58, 0);
    controls.update();
    controlsRef.current = controls;

    loaderRef.current = new GLTFLoader();

    const resize = () => {
      const w = viewport.clientWidth || 640;
      const h = viewport.clientHeight || 410;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const isNarrow = camera.aspect < 1.38;
      if (isNarrow && camera.position.length() < 4.9) {
        camera.position.set(0, 1.6, 5.2);
        controls.target.set(0, 0.58, 0);
        controls.update();
      }
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(viewport);

    let rafId = 0;
    let isRendered = true;

    const render = () => {
      rafId = 0;
      if (!isRendered || document.hidden) return;
      if (activeRootRef.current && autoSpinRef.current && !reducedMotion) {
        activeRootRef.current.rotation.y += 0.0032;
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
  }, []);

  // Load or swap GLB immediately clearing previous mesh to prevent overlap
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
    setStatusText('Cargando modelo 3D…');
    setStatusHidden(false);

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
          setWebglFailed(true);
          setStatusText('Vista fotográfica');
          setStatusHidden(true);
        }
      }
    );

    return () => {
      cancelled = true;
    };
  }, [activeKey, mountModel]);

  return (
    <div className="stage-3d-wrap" id="stage-3d-wrap" ref={wrapRef}>
      <div
        className={`stage-3d-viewport${has3d ? ' has-3d' : ''}`}
        ref={viewportRef}
      >
        <DotGrid
          gap={24}
          dotSize={2.2}
          dotColor="#D4D4CE"
          activeColor="#1D4ED8"
          proximity={115}
          className="stage-dot-grid"
        />

        <span className="stage-studio-glow" aria-hidden="true" />

        <div className="stage-hud-top">
          <div className="stage-hud-meta">
            <span className="stage-index-pill tabular-num">{item.num} / 03</span>
            <span className="stage-hud-label">Modelo 3D real</span>
          </div>
          <div className="stage-hud-controls">
            <button
              type="button"
              className="btn-hud"
              id="toggle-3d-spin"
              aria-pressed={!autoSpin}
              onClick={() => setAutoSpin((prev) => !prev)}
            >
              {autoSpin ? 'Pausar giro' : 'Reanudar giro'}
            </button>
            <button
              type="button"
              className="btn-hud"
              id="reset-3d-view"
              onClick={resetCamera}
            >
              Centrar vista
            </button>
          </div>
        </div>

        <canvas
          ref={canvasRef}
          id="almendra-3d-canvas"
          aria-label={`Vista 3D interactiva de ${item.title}`}
          style={{ opacity: has3d ? 1 : 0, transition: 'opacity 180ms cubic-bezier(0, 0, 0.2, 1)' }}
        />

        {webglFailed && (
          <img
            id="stage-fallback-img"
            className="stage-fallback-img"
            src={item.fallbackImg}
            alt={item.title}
            width="640"
            height="480"
            fetchPriority="high"
          />
        )}

        <div className="stage-hud-bottom">
          <span
            className={`stage-status${statusHidden ? '' : ' is-loading'}`}
            id="stage-load-status"
            aria-live="polite"
          >
            {statusHidden
              ? isTouchHint
                ? 'Arrastra 360° · Pellizca para acercar'
                : 'Arrastra 360° · Rueda para acercar'
              : statusText}
          </span>

          <div className="stage-price-pill" id="stage-model-price">
            <span className="stage-price-name" id="stage-model-title">{item.shortName}</span>
            <span className="stage-price-value">
              <CountUp
                to={item.priceNum}
                from={item.priceNum}
                duration={0.42}
                prefix="$"
                separator="."
                startWhenVisible={false}
              />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
