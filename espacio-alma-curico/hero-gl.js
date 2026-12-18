import * as THREE from 'three';

const wrap = document.getElementById('hero-webgl-wrap');
const canvas = document.getElementById('hero-gl-canvas');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function enableFallback() {
  if (wrap) wrap.classList.add('is-fallback');
}

function initHeroGL() {
  if (!wrap || !canvas || reducedMotion) {
    enableFallback();
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'low-power',
    });
  } catch {
    enableFallback();
    return;
  }

  if (!renderer.getContext()) {
    enableFallback();
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const uniforms = {
    uTime: { value: 0 },
    uResolution: { value: new THREE.Vector2(wrap.clientWidth || 1, wrap.clientHeight || 1) },
    uMouse: { value: new THREE.Vector2(0.72, 0.48) },
  };

  const vertexShader = /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position, 1.0);
    }
  `;

  const fragmentShader = /* glsl */ `
    precision mediump float;
    varying vec2 vUv;
    uniform float uTime;
    uniform vec2 uResolution;
    uniform vec2 uMouse;

    vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
    vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

    float snoise(vec3 v) {
      const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
      const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
      vec3 i  = floor(v + dot(v, C.yyy));
      vec3 x0 = v - i + dot(i, C.xxx);
      vec3 g = step(x0.yzx, x0.xyz);
      vec3 l = 1.0 - g;
      vec3 i1 = min(g.xyz, l.zxy);
      vec3 i2 = max(g.xyz, l.zxy);
      vec3 x1 = x0 - i1 + C.xxx;
      vec3 x2 = x0 - i2 + C.yyy;
      vec3 x3 = x0 - D.yyy;
      i = mod289(i);
      vec4 p = permute(permute(permute(
        i.z + vec4(0.0, i1.z, i2.z, 1.0))
        + i.y + vec4(0.0, i1.y, i2.y, 1.0))
        + i.x + vec4(0.0, i1.x, i2.x, 1.0));
      float n_ = 0.142857142857;
      vec3 ns = n_ * D.wyz - D.xzx;
      vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
      vec4 x_ = floor(j * ns.z);
      vec4 y_ = floor(j - 7.0 * x_);
      vec4 x = x_ * ns.x + ns.yyyy;
      vec4 y = y_ * ns.x + ns.yyyy;
      vec4 h = 1.0 - abs(x) - abs(y);
      vec4 b0 = vec4(x.xy, y.xy);
      vec4 b1 = vec4(x.zw, y.zw);
      vec4 s0 = floor(b0) * 2.0 + 1.0;
      vec4 s1 = floor(b1) * 2.0 + 1.0;
      vec4 sh = -step(h, vec4(0.0));
      vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
      vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
      vec3 p0 = vec3(a0.xy, h.x);
      vec3 p1 = vec3(a0.zw, h.y);
      vec3 p2 = vec3(a1.xy, h.z);
      vec3 p3 = vec3(a1.zw, h.w);
      vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
      p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
      vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
      m = m * m;
      return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
    }

    void main() {
      vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
      vec2 uv = vUv;
      vec2 center = mix(vec2(0.74, 0.50), uMouse, 0.14);
      vec2 p = (uv - center) * aspect;

      float t = uTime * 0.24;
      float n1 = snoise(vec3(p * 2.1, t));
      float n2 = snoise(vec3(p * 3.8 + vec2(1.4, -0.8), t * 1.25));
      float warp = n1 * 0.14 + n2 * 0.06;

      float dist = length(p) + warp;
      float orb = smoothstep(0.56, 0.16, dist);
      float rim = smoothstep(0.54, 0.34, dist) * smoothstep(0.18, 0.38, dist);
      float sheen = smoothstep(0.28, -0.18, p.x - p.y * 0.8 + n2 * 0.25) * orb;

      vec3 ivory = vec3(0.969, 0.949, 0.925);
      vec3 sand  = vec3(0.918, 0.863, 0.796);
      vec3 nude  = vec3(0.851, 0.749, 0.659);
      vec3 rose  = vec3(0.725, 0.510, 0.416);
      vec3 pearl = vec3(1.000, 0.988, 0.976);

      // Ambient silk field
      float bgWave = snoise(vec3(uv * 1.6, t * 0.45)) * 0.5 + 0.5;
      vec3 col = mix(ivory, sand, bgWave * 0.38);

      // Liquid serum pearl orb
      vec3 orbCol = mix(nude, rose, clamp(n1 * 0.5 + 0.48, 0.0, 1.0));
      orbCol = mix(orbCol, pearl, sheen * 0.55);
      orbCol += rim * rose * 0.18;

      col = mix(col, orbCol, orb * 0.58);

      // Soft warm halo around orb
      float halo = exp(-dist * 2.8) * 0.24;
      col = mix(col, nude, halo);

      gl_FragColor = vec4(col, 0.92);
    }
  `;

  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
  });

  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  scene.add(quad);

  function resize() {
    const w = wrap.clientWidth || window.innerWidth;
    const h = wrap.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(w, h, false);
    uniforms.uResolution.value.set(w, h);
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });

  const targetMouse = new THREE.Vector2(0.74, 0.50);
  if (window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener(
      'pointermove',
      (e) => {
        const rect = wrap.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        const x = (e.clientX - rect.left) / rect.width;
        const y = 1 - (e.clientY - rect.top) / rect.height;
        targetMouse.set(
          THREE.MathUtils.clamp(x, 0.25, 0.9),
          THREE.MathUtils.clamp(y, 0.2, 0.85)
        );
      },
      { passive: true }
    );
  }

  let isVisible = true;
  let rafId = 0;
  let lastTime = performance.now();

  const io = new IntersectionObserver(
    (entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
      if (isVisible && !document.hidden && !rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(render);
      }
    },
    { threshold: 0.02 }
  );
  io.observe(wrap);

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && isVisible && !rafId) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(render);
    }
  });

  function render(now) {
    rafId = 0;
    if (!isVisible || document.hidden) return;
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    uniforms.uTime.value += dt;
    uniforms.uMouse.value.lerp(targetMouse, 0.045);
    renderer.render(scene, camera);
    rafId = requestAnimationFrame(render);
  }

  rafId = requestAnimationFrame(render);
}

initHeroGL();
