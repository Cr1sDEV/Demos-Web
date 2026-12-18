let THREE = null;

const MODEL_META = {
  marraqueta: {
    tag: 'Horno continuo desde las 07:00',
    title: 'Marraqueta chilena',
    subcaption: 'Cuatro lóbulos aireados, corteza crujiente y miga liviana recién salida del horno.',
    fallbackImg: './assets/marraqueta-pan.webp',
    fallbackAlt: 'Marraquetas recién horneadas de Panadería Freire',
    productId: 'marraqueta-1kg',
  },
  hallulla: {
    tag: 'Para el desayuno y la once',
    title: 'Hallulla tradicional',
    subcaption: 'Disco grueso de masa sobada, borde blanco mate y picado tradicional.',
    fallbackImg: './assets/hallulla-pan.webp',
    fallbackAlt: 'Hallullas doradas de Panadería Freire',
    productId: 'hallulla-1kg',
  },
  empanada: {
    tag: 'Mejor Empanada de Curicó 2025',
    title: 'Empanada de pino horneada',
    subcaption: 'Masa delgada quebradiza, doblez tradicional con pliegues y cachos dorados, y pino jugoso de carne picada.',
    fallbackImg: './assets/empanada-pino.webp',
    fallbackAlt: 'Empanada de pino horneada de Panadería Freire',
    productId: 'empanada-pino',
  },
  torta: {
    tag: 'Pastelería por encargo',
    title: 'Torta mil hojas manjar-nuez',
    subcaption: 'Siete láminas finas de hojarasca crujiente, manjar tradicional, nueces tostadas y frambuesas.',
    fallbackImg: './assets/torta-pasteleria.webp',
    fallbackAlt: 'Torta Mil Hojas artesanal de Panadería Freire',
    productId: 'torta-milhojas',
  },
};

// Rutas locales './models/archivo.glb' de piezas generadas con Meshy (con fallback procedural).
const EXTERNAL_GLB_MODELS = {
  marraqueta: { url: './models/marraqueta.glb?v=20261218-4', rotY: 0, maxHoriz: 2.48, maxVert: 1.42 },
  hallulla: { url: './models/hallulla.glb?v=20261218-4', rotY: 0.82, maxHoriz: 2.44, maxVert: 1.38 },
  empanada: { url: './models/empanada.glb?v=20261218-4', rotX: -Math.PI / 2, rotY: Math.PI, maxHoriz: 2.52, maxVert: 1.25 },
  torta: { url: './models/torta.glb?v=20261218-4', rotY: 0, maxHoriz: 2.38, maxVert: 1.48 },
};

// Exact top pinhole coordinates matching hallulla-top-albedo.webp & hallulla-top-normal.webp
const HALLULLA_PINHOLES = [
  [-0.42, -0.58], [-0.13, -0.62], [0.17, -0.59], [0.44, -0.52],
  [-0.66, -0.24], [-0.34, -0.19], [-0.02, -0.25], [0.31, -0.20], [0.64, -0.26],
  [-0.64, 0.19], [-0.30, 0.24], [0.04, 0.17], [0.37, 0.23], [0.67, 0.17],
  [-0.41, 0.54], [-0.10, 0.59], [0.21, 0.55], [0.48, 0.49],
];

let state = {
  ready: false,
  activeKey: 'marraqueta',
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
  onModelChangeCb: null,
};

/* ---------- Deterministic 3D Noise & FBM ---------- */
function fract(n) {
  return n - Math.floor(n);
}

function hash3(ix, iy, iz) {
  const n = ix * 127.1 + iy * 311.7 + iz * 74.7;
  return fract(Math.sin(n) * 43758.5453123);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smooth(t) {
  return t * t * (3 - 2 * t);
}

function noise3(x, y, z) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const iz = Math.floor(z);
  const fx = smooth(x - ix);
  const fy = smooth(y - iy);
  const fz = smooth(z - iz);

  const n000 = hash3(ix, iy, iz);
  const n100 = hash3(ix + 1, iy, iz);
  const n010 = hash3(ix, iy + 1, iz);
  const n110 = hash3(ix + 1, iy + 1, iz);
  const n001 = hash3(ix, iy, iz + 1);
  const n101 = hash3(ix + 1, iy, iz + 1);
  const n011 = hash3(ix, iy + 1, iz + 1);
  const n111 = hash3(ix + 1, iy + 1, iz + 1);

  const nx00 = lerp(n000, n100, fx);
  const nx10 = lerp(n010, n110, fx);
  const nx01 = lerp(n001, n101, fx);
  const nx11 = lerp(n011, n111, fx);

  return lerp(lerp(nx00, nx10, fy), lerp(nx01, nx11, fy), fz) * 2 - 1;
}

function fbm3(x, y, z, octaves = 3) {
  let value = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    value += amp * noise3(x * freq, y * freq, z * freq);
    freq *= 2.05;
    amp *= 0.48;
  }
  return value;
}

/* ---------- Texture & Geometry Helpers ---------- */
function loadPBRSet(loader, prefix, repeatX = 1, repeatY = 1, wrap = true) {
  const wrapMode = wrap ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  const cfg = (tex, isSRGB) => {
    tex.wrapS = wrapMode;
    tex.wrapT = wrapMode;
    tex.repeat.set(repeatX, repeatY);
    tex.anisotropy = 4;
    if (isSRGB) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  };

  return {
    map: cfg(loader.load(`./assets/textures/${prefix}-albedo.webp`), true),
    normalMap: cfg(loader.load(`./assets/textures/${prefix}-normal.webp`), false),
    roughnessMap: cfg(loader.load(`./assets/textures/${prefix}-rough.webp`), false),
  };
}

function domeUV(px, py, pz, anchorY = -0.58, scale = 1.08) {
  const ry = Math.max(0.06, py - anchorY);
  const len = Math.hypot(px, ry, pz) || 1;
  return [(px / len) * scale + 0.5, (pz / len) * scale + 0.5];
}

function applyShadows(root) {
  root.traverse((obj) => {
    if (obj.isMesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
      if (obj.material && typeof obj.material.envMapIntensity === 'number') {
        obj.material.envMapIntensity = 0.78;
      }
    }
  });
}

function normalizeAndGround(group, maxHoriz = 2.45, maxVert = 1.5) {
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
  group.position.y -= scaledBox.min.y;
  applyShadows(group);
  return group;
}

/* ---------- 1. Marraqueta Chilena (Single Unified Sculpted Mesh) ---------- */
function buildMarraquetaModel(texLoader) {
  const pbr = loadPBRSet(texLoader, 'marraqueta', 1.9, 1.9);
  const mat = new THREE.MeshStandardMaterial({
    map: pbr.map,
    normalMap: pbr.normalMap,
    normalScale: new THREE.Vector2(1.02, 1.02),
    roughnessMap: pbr.roughnessMap,
    roughness: 0.94,
    metalness: 0.0,
    vertexColors: true,
  });

  const geo = new THREE.SphereGeometry(1, 144, 96);
  geo.rotateZ(Math.PI / 2);

  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  const colors = new Float32Array(pos.count * 3);

  const colLight = new THREE.Color('#fcf4e6');
  const colGold = new THREE.Color('#f7dfb4');
  const colToast = new THREE.Color('#d6934c');
  const colBase = new THREE.Color('#b08256');
  const tmpColor = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const ox = pos.getX(i);
    const oy = pos.getY(i);
    const oz = pos.getZ(i);

    const squircleX = ox * (1 + 0.14 * (1 - ox * ox));
    const squircleZ = oz * (1 + 0.16 * (1 - oz * oz));
    const waistZ = 1 - 0.16 * Math.exp(-ox * ox * 10);
    const waistX = 1 - 0.08 * Math.exp(-oz * oz * 11);

    const sx = squircleX * 1.28 * waistX;
    const sz = squircleZ * 0.92 * waistZ;

    const warp = fbm3(sx * 1.6 + 2.1, oy * 1.4, sz * 1.6 - 1.3, 3);
    const px = sx + warp * 0.028;
    const pz = sz + fbm3(sx * 1.8 - 3.4, oy * 1.3, sz * 1.8 + 2.7, 2) * 0.024;

    const cleftZCenter = 0.02 * Math.sin(px * 2.3 + 0.4);
    const cleftXCenter = 0.02 * Math.cos(pz * 2.6 - 0.3);

    const distZ = Math.abs(pz - cleftZCenter);
    const distX = Math.abs(px - cleftXCenter);

    const cleftZ = Math.exp(-Math.pow(distZ / 0.145, 2));
    const cleftX = Math.exp(-Math.pow(distX / 0.18, 2));
    const oreja = Math.exp(-Math.pow((distZ - 0.24) / 0.11, 2));

    let py = 0;
    if (oy <= 0) {
      const bt = -oy;
      py = 0.16 * (1 - Math.pow(bt, 1.35));
    } else {
      const dome = Math.pow(oy, 0.72);
      const lobeBump =
        0.58 +
        0.18 * (1 - cleftX * 0.85) +
        0.11 * oreja * (1 - cleftX * 0.6);

      const valleyCut = 0.46 * cleftZ + 0.3 * cleftX * (1 - 0.35 * cleftZ);
      const surfaceNoise = 0.036 * fbm3(px * 3.0, oy * 2.1, pz * 3.0, 3);
      py = 0.16 + dome * Math.max(0.18, lobeBump - valleyCut) + surfaceNoise * Math.min(1, oy * 2);
    }

    pos.setXYZ(i, px, py, pz);

    const [u, v] = domeUV(px, py, pz, -0.58, 1.08);
    uv.setXY(i, u, v);

    const highMask = Math.max(0, Math.min(1, (py - 0.26) / 0.52));
    const cleftPale = Math.max(cleftZ * 0.9, cleftX * 0.68) * (oy > -0.1 ? 1 : 0.3);
    const toastFactor = Math.max(0, Math.min(1, highMask * 0.6 + oreja * 0.28 + warp * 0.18));

    tmpColor.copy(colGold).lerp(colToast, toastFactor);
    if (cleftPale > 0.05) {
      tmpColor.lerp(colLight, Math.min(0.84, cleftPale * 0.8));
    }
    if (py < 0.12) {
      const aoT = 1 - Math.max(0, py / 0.12);
      tmpColor.lerp(colBase, aoT * 0.42);
    }

    colors[i * 3] = tmpColor.r;
    colors[i * 3 + 1] = tmpColor.g;
    colors[i * 3 + 2] = tmpColor.b;
  }

  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();

  const group = new THREE.Group();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.rotation.y = 0.62;
  group.add(mesh);

  return normalizeAndGround(group, 2.45, 1.35);
}

/* ---------- 2. Hallulla Tradicional (Thick Cylindrical Disc, White Sidewall + Dotted Golden Top) ---------- */
function buildStampedHallullaMesh(topMat, sideMat, seedOffset = 0, radiusScale = 1.0) {
  const radialSegs = 96;
  const profile = [];

  // 1. Flat oven bottom (r: 0 -> 0.88, y: 0)
  for (let i = 0; i <= 6; i++) {
    const t = i / 6;
    profile.push({ r: Math.max(0.0005, t * 0.88), y: 0.0, isTop: false });
  }
  // 2. Soft bottom bevel (r: 0.88 -> 0.99, y: 0 -> 0.06)
  for (let i = 1; i <= 4; i++) {
    const t = i / 4;
    const ang = t * Math.PI * 0.5;
    profile.push({
      r: 0.88 + Math.sin(ang) * 0.11,
      y: 0.06 * (1 - Math.cos(ang)),
      isTop: false,
    });
  }
  // 3. Tall pale matte-white vertical cylindrical dough sidewall (y: 0.06 -> 0.34)
  for (let i = 1; i <= 10; i++) {
    const t = i / 10;
    const bulge = Math.sin(t * Math.PI) * 0.028;
    profile.push({
      r: 0.99 + bulge,
      y: 0.06 + t * 0.28,
      isTop: false,
    });
  }
  const sideEndRing = profile.length - 1;

  // 4. Rounded upper shoulder (r: 0.99 -> 0.86, y: 0.34 -> 0.42)
  for (let i = 1; i <= 5; i++) {
    const t = i / 5;
    const ang = t * Math.PI * 0.5;
    profile.push({
      r: 0.86 + Math.cos(ang) * 0.13,
      y: 0.34 + Math.sin(ang) * 0.08,
      isTop: true,
    });
  }
  // 5. Gently pillowed smooth top plateau (r: 0.86 -> 0.0, y: 0.42 -> 0.46)
  for (let i = 1; i <= 22; i++) {
    const t = i / 22;
    const r = (1 - t) * 0.86;
    const rNorm = r / 0.86;
    const crown = 0.042 * (1 - rNorm * rNorm);
    profile.push({
      r: Math.max(0.0005, r),
      y: 0.42 + crown,
      isTop: true,
    });
  }

  const positions = [];
  const uvs = [];
  const colors = [];
  const topIndices = [];
  const sideIndices = [];

  const colClean = new THREE.Color('#ffffff');
  const colWarmSide = new THREE.Color('#f7f2ea');
  const colPinShadow = new THREE.Color('#e6d2b8');
  const tmpColor = new THREE.Color();

  for (let ri = 0; ri < profile.length; ri++) {
    const p = profile[ri];
    for (let j = 0; j <= radialSegs; j++) {
      const theta = (j / radialSegs) * Math.PI * 2;
      const organicR =
        p.r *
        radiusScale *
        (1 +
          0.014 * Math.sin(theta * 5 + seedOffset) +
          0.01 * fbm3(Math.cos(theta) * 2.1 + seedOffset, p.y * 2, Math.sin(theta) * 2.1, 2));

      const px = Math.cos(theta) * organicR;
      const pz = Math.sin(theta) * organicR;
      let py = p.y * radiusScale;
      let dimpleMask = 0;

      if (p.isTop) {
        py += 0.008 * fbm3(px * 2.8 + seedOffset, 0.5, pz * 2.8, 2);
        for (let k = 0; k < HALLULLA_PINHOLES.length; k++) {
          const hx = HALLULLA_PINHOLES[k][0] * radiusScale;
          const hz = HALLULLA_PINHOLES[k][1] * radiusScale;
          const d2 = (px - hx) * (px - hx) + (pz - hz) * (pz - hz);
          if (d2 < 0.024) {
            const dent = Math.exp(-d2 / 0.0024);
            py -= 0.022 * radiusScale * dent;
            dimpleMask = Math.max(dimpleMask, dent);
          }
        }
        uvs.push(0.5 + px / (2.02 * radiusScale), 0.5 + pz / (2.02 * radiusScale));
        tmpColor.copy(colClean).lerp(colPinShadow, dimpleMask * 0.45);
      } else {
        uvs.push((j / radialSegs) * 2.0, py / (0.38 * radiusScale));
        tmpColor.copy(colWarmSide);
        if (py < 0.04) {
          tmpColor.multiplyScalar(0.92 + (py / 0.04) * 0.08);
        }
      }

      positions.push(px, py, pz);
      colors.push(tmpColor.r, tmpColor.g, tmpColor.b);
    }
  }

  const ringStride = radialSegs + 1;
  for (let ri = 0; ri < profile.length - 1; ri++) {
    const targetList = ri < sideEndRing ? sideIndices : topIndices;
    for (let j = 0; j < radialSegs; j++) {
      const a = ri * ringStride + j;
      const b = (ri + 1) * ringStride + j;
      const c = (ri + 1) * ringStride + (j + 1);
      const d = ri * ringStride + (j + 1);
      targetList.push(a, b, d, b, c, d);
    }
  }

  const allIndices = [...topIndices, ...sideIndices];
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(allIndices);
  geo.clearGroups();
  geo.addGroup(0, topIndices.length, 0);
  geo.addGroup(topIndices.length, sideIndices.length, 1);
  geo.computeVertexNormals();

  return new THREE.Mesh(geo, [topMat, sideMat]);
}

function buildHallullaModel(texLoader) {
  const topPBR = loadPBRSet(texLoader, 'hallulla-top', 1, 1, false);
  const topMat = new THREE.MeshStandardMaterial({
    map: topPBR.map,
    normalMap: topPBR.normalMap,
    normalScale: new THREE.Vector2(1.15, 1.15),
    roughnessMap: topPBR.roughnessMap,
    roughness: 0.94,
    metalness: 0.0,
    vertexColors: true,
  });

  const sidePBR = loadPBRSet(texLoader, 'hallulla-side', 1, 1, true);
  const sideMat = new THREE.MeshStandardMaterial({
    map: sidePBR.map,
    normalMap: sidePBR.normalMap,
    normalScale: new THREE.Vector2(0.55, 0.55),
    roughnessMap: sidePBR.roughnessMap,
    roughness: 0.98,
    metalness: 0.0,
    vertexColors: true,
  });

  const group = new THREE.Group();

  // Base pair resting flat
  const hLeft = buildStampedHallullaMesh(topMat, sideMat, 1.1, 0.95);
  hLeft.position.set(-0.46, 0, -0.2);
  hLeft.rotation.y = 0.45;
  group.add(hLeft);

  const hRight = buildStampedHallullaMesh(topMat, sideMat, 5.7, 0.93);
  hRight.position.set(0.46, 0, -0.24);
  hRight.rotation.y = 1.25;
  group.add(hRight);

  // Hero hallulla tilted naturally across the front stack so both thick white edge and dotted golden top shine
  const hHero = buildStampedHallullaMesh(topMat, sideMat, 9.3, 1.0);
  hHero.rotation.set(0.245, 0.32, -0.04);
  hHero.updateMatrixWorld(true);
  const heroBox = new THREE.Box3().setFromObject(hHero);
  hHero.position.set(0.02, -heroBox.min.y, 0.25);
  group.add(hHero);

  return normalizeAndGround(group, 2.52, 1.38);
}

/* ---------- 3. Empanada de Pino (Traditional Chilean Folded Rectangular w/ Pliegues & Cachos) ---------- */
function buildLoftedFoldGeometry(uSteps, rSteps, sampleStationFn, colorFn) {
  const positions = [];
  const uvs = [];
  const colors = [];
  const indices = [];

  // Sample orientation check to guarantee outward CCW triangles
  const s0 = sampleStationFn(0.48);
  const s1 = sampleStationFn(0.52);
  const tangent0 = new THREE.Vector3().subVectors(s1.base, s0.base).normalize();
  const up0 = new THREE.Vector3().subVectors(s0.tip, s0.base).normalize();
  const crossCheck = new THREE.Vector3().crossVectors(tangent0, up0);
  const flipU = crossCheck.dot(s0.outDir) < 0;

  for (let i = 0; i <= uSteps; i++) {
    const rawFrac = i / uSteps;
    const uFrac = flipU ? 1 - rawFrac : rawFrac;
    const st = sampleStationFn(uFrac);

    const endPinch = Math.pow(Math.max(0, Math.sin(uFrac * Math.PI)), 0.36);

    for (let j = 0; j <= rSteps; j++) {
      const vFrac = j / rSteps;
      const theta = vFrac * Math.PI * 2;

      const sinT = Math.sin(theta);
      const cosT = Math.cos(theta);
      const s = (sinT + 1) * 0.5; // 0 = tucked base, 1 = top folded edge

      const pt = new THREE.Vector3().lerpVectors(st.base, st.tip, s);
      // Rounded dough flap profile: slightly thicker at bottom fold, crisp soft lip along upper crest
      const thicknessProfile = 0.68 + 0.48 * (1 - s * 0.55);
      const off = cosT * st.halfThick * thicknessProfile * endPinch;
      pt.addScaledVector(st.outDir, off);

      pt.y = Math.max(0.004, pt.y);
      positions.push(pt.x, pt.y, pt.z);

      const [uvx, uvy] = domeUV(pt.x, pt.y, pt.z, -0.5, 1.0);
      uvs.push(uvx, uvy);

      const col = colorFn(uFrac, s, off);
      colors.push(col.r, col.g, col.b);
    }
  }

  const ringStride = rSteps + 1;
  for (let i = 0; i < uSteps; i++) {
    for (let j = 0; j < rSteps; j++) {
      const a = i * ringStride + j;
      const b = (i + 1) * ringStride + j;
      const c = (i + 1) * ringStride + (j + 1);
      const d = i * ringStride + (j + 1);
      indices.push(a, b, d, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function buildEmpanadaBellyGeometry() {
  const geo = new THREE.SphereGeometry(1, 144, 96);
  geo.rotateZ(Math.PI / 2);

  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  const colors = new Float32Array(pos.count * 3);

  const colPale = new THREE.Color('#faedd0');
  const colButter = new THREE.Color('#f0d290');
  const colGolden = new THREE.Color('#d49344');
  const colPin = new THREE.Color('#6f4419');
  const tmpColor = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const ox = pos.getX(i);
    const oy = pos.getY(i);
    const oz = pos.getZ(i);

    // Map circular horizontal slice to a soft rounded-rectangle pillow so belly meets side & front folds seamlessly
    const rXZ = Math.hypot(ox, oz);
    let sx = ox;
    let sz = oz;
    if (rXZ > 1e-4) {
      const l4 = Math.pow(Math.pow(Math.abs(ox), 4) + Math.pow(Math.abs(oz), 4), 0.25);
      const squircle = rXZ / Math.max(1e-4, l4);
      const blend = 0.86;
      sx = ox * lerp(1, squircle, blend);
      sz = oz * lerp(1, squircle, blend);
    }

    const px = sx * 0.94;
    const bowZ = -0.055 * sx * sx;
    const pz = sz * 0.41 + bowZ;

    const radialSq = Math.min(1, sx * sx * 0.82 + sz * sz * 0.88);
    const centerFill = Math.pow(Math.max(0, 1 - radialSq * 0.84), 0.62);
    const doughRipple = 0.018 * fbm3(px * 2.4 + 3.1, oy * 1.8, pz * 2.4, 3);

    let py = 0;
    let pinMask = 0;
    if (oy <= 0) {
      py = 0.065 * (1 - Math.pow(-oy, 1.55));
    } else {
      const slope = 0.09 + 0.46 * centerFill;
      py = 0.065 + Math.pow(oy, 0.72) * slope + doughRipple * Math.min(1, oy * 2.2);

      const d2 = px * px + (pz + 0.025) * (pz + 0.025);
      if (d2 < 0.0065) {
        const dent = Math.exp(-d2 / 0.00075);
        py -= 0.042 * dent;
        pinMask = dent;
      }
    }

    pos.setXYZ(i, px, py, pz);
    const [uu, vv] = domeUV(px, py, pz, -0.55, 1.04);
    uv.setXY(i, uu, vv);

    const crestHeat = Math.max(0, Math.min(1, (py - 0.28) / 0.34));
    const blush = Math.max(0, fbm3(px * 2.2, 1.1, pz * 2.2, 2)) * 0.25;
    tmpColor.copy(colPale).lerp(colButter, Math.min(1, crestHeat * 0.68 + 0.35));
    tmpColor.lerp(colGolden, Math.max(0, Math.min(0.62, crestHeat * 0.4 + blush)));
    if (pinMask > 0.05) {
      tmpColor.lerp(colPin, Math.min(0.88, pinMask * 0.88));
    }

    colors[i * 3] = tmpColor.r;
    colors[i * 3 + 1] = tmpColor.g;
    colors[i * 3 + 2] = tmpColor.b;
  }

  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  return geo;
}

function buildSideFoldGeometry(side) {
  const colDough = new THREE.Color('#f7e8c4');
  const colLip = new THREE.Color('#cb8438');
  const tmpColor = new THREE.Color();

  return buildLoftedFoldGeometry(
    48,
    24,
    (frac) => {
      const z = lerp(-0.37, 0.34, frac);
      const env = Math.sin(frac * Math.PI);
      const bowSide = -0.045;

      const baseX = side * (0.91 + 0.04 * Math.sin(frac * Math.PI * 0.65));
      const base = new THREE.Vector3(baseX, 0.03, z + bowSide);

      const foldHeight = 0.14 + 0.25 * Math.pow(env, 0.55);
      const tipX = side * (0.76 - 0.04 * env);
      const tip = new THREE.Vector3(tipX, foldHeight, z + bowSide);

      const outDir = new THREE.Vector3(side * 0.94, 0.34, 0).normalize();
      return { base, tip, outDir, halfThick: 0.064 };
    },
    (_uFrac, s) => {
      tmpColor.copy(colDough).lerp(colLip, Math.pow(Math.max(0, s), 1.8) * 0.68);
      return tmpColor;
    }
  );
}

function buildFrontFoldGeometry() {
  const colDough = new THREE.Color('#f6e4bc');
  const colCrease = new THREE.Color('#ead096');
  const colCacho = new THREE.Color('#c47b30');
  const tmpColor = new THREE.Color();

  return buildLoftedFoldGeometry(
    88,
    24,
    (frac) => {
      const x = lerp(-1.05, 1.05, frac);
      const uBody = Math.max(-1.0, Math.min(1.0, x / 0.94));
      const bowZ = -0.055 * uBody * uBody;

      const cachoT = Math.max(0, (Math.abs(x) - 0.8) / 0.25);
      const cachoSmooth = cachoT * cachoT * (3 - 2 * cachoT);

      const baseZ = 0.375 + bowZ - 0.03 * cachoSmooth;
      const base = new THREE.Vector3(x, 0.025, baseZ);

      const centerArc = 0.31 + 0.03 * (1 - uBody * uBody);
      const handmadeWave = 0.01 * Math.sin(x * 3.8 + 0.4);
      const tipY = centerArc * (1 - 0.52 * cachoSmooth) + handmadeWave;
      const tipZ = 0.26 + bowZ + 0.06 * cachoSmooth;
      const tip = new THREE.Vector3(x, tipY, tipZ);

      const outDir = new THREE.Vector3((x < 0 ? -0.14 : 0.14) * cachoSmooth, 0.34, 0.93).normalize();
      return { base, tip, outDir, halfThick: 0.068 * (1 - 0.36 * cachoSmooth) };
    },
    (uFrac, s) => {
      const x = lerp(-1.05, 1.05, uFrac);
      const cachoT = Math.max(0, (Math.abs(x) - 0.8) / 0.25);
      tmpColor.copy(colCrease).lerp(colDough, 0.65);
      const lipFactor = s > 0.65 ? Math.pow((s - 0.65) / 0.35, 1.4) * 0.78 : 0;
      tmpColor.lerp(colCacho, Math.min(0.88, lipFactor + cachoT * 0.5));
      return tmpColor;
    }
  );
}

function buildEmpanadaModel(texLoader) {
  const pbr = loadPBRSet(texLoader, 'empanada-chile', 1.6, 1.6, true);
  const pastryMat = new THREE.MeshStandardMaterial({
    map: pbr.map,
    normalMap: pbr.normalMap,
    normalScale: new THREE.Vector2(0.55, 0.55),
    roughnessMap: pbr.roughnessMap,
    roughness: 0.78,
    metalness: 0.01,
    vertexColors: true,
    side: THREE.DoubleSide,
  });

  const group = new THREE.Group();
  group.add(new THREE.Mesh(buildEmpanadaBellyGeometry(), pastryMat));
  group.add(new THREE.Mesh(buildSideFoldGeometry(-1), pastryMat));
  group.add(new THREE.Mesh(buildSideFoldGeometry(1), pastryMat));
  group.add(new THREE.Mesh(buildFrontFoldGeometry(), pastryMat));

  group.rotation.y = 0.08;
  return normalizeAndGround(group, 2.48, 1.32);
}

/* ---------- 4. Torta Mil Hojas Manjar-Nuez (Warm Caramel Dulce de Leche) ---------- */
function buildWavyDiscGeometry(radius, height, radialRipple, vertRipple, seed, colCenter, colRim) {
  const geo = new THREE.CylinderGeometry(radius, radius, height, 72, 1, false);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const tmpColor = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const ang = Math.atan2(z, x);
    const dist = Math.hypot(x, z);
    const edgeFactor = Math.min(1, dist / Math.max(0.01, radius));

    const waveR =
      1 +
      radialRipple *
        (0.55 * Math.sin(ang * 5 + seed) +
          0.35 * Math.cos(ang * 9 - seed * 1.4) +
          0.3 * fbm3(Math.cos(ang) * 2.2, seed, Math.sin(ang) * 2.2, 2));

    x *= waveR;
    z *= waveR;
    y += vertRipple * edgeFactor * (Math.sin(ang * 7 + seed) * 0.65 + Math.cos(ang * 11 - seed) * 0.35);

    pos.setXYZ(i, x, y, z);
    tmpColor.copy(colCenter).lerp(colRim, Math.pow(edgeFactor, 1.5));
    colors[i * 3] = tmpColor.r;
    colors[i * 3 + 1] = tmpColor.g;
    colors[i * 3 + 2] = tmpColor.b;
  }

  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  return geo;
}

function buildStonewarePlate() {
  const profile = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.88, 0),
    new THREE.Vector2(1.02, 0.025),
    new THREE.Vector2(1.3, 0.085),
    new THREE.Vector2(1.34, 0.115),
    new THREE.Vector2(1.29, 0.125),
    new THREE.Vector2(1.0, 0.055),
    new THREE.Vector2(0, 0.052),
  ];
  const geo = new THREE.LatheGeometry(profile, 64);
  const mat = new THREE.MeshStandardMaterial({
    color: '#efeae0',
    roughness: 0.62,
    metalness: 0.02,
  });
  return new THREE.Mesh(geo, mat);
}

function buildRaspberryMesh(berryMat, leafMat) {
  const berry = new THREE.Group();
  const drupeGeo = new THREE.SphereGeometry(0.034, 10, 8);

  const rings = [
    { y: 0.02, r: 0.055, count: 6 },
    { y: 0.058, r: 0.044, count: 5 },
    { y: 0.092, r: 0.022, count: 3 },
  ];

  rings.forEach((ring, ri) => {
    for (let i = 0; i < ring.count; i++) {
      const a = (i / ring.count) * Math.PI * 2 + ri * 0.45;
      const d = new THREE.Mesh(drupeGeo, berryMat);
      d.position.set(Math.cos(a) * ring.r, ring.y, Math.sin(a) * ring.r);
      berry.add(d);
    }
  });

  const leafGeo = new THREE.ConeGeometry(0.025, 0.075, 4);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const leaf = new THREE.Mesh(leafGeo, leafMat);
    leaf.rotation.z = Math.PI * 0.42;
    leaf.rotation.y = a;
    leaf.position.set(Math.cos(a) * 0.035, 0.012, Math.sin(a) * 0.035);
    berry.add(leaf);
  }
  return berry;
}

function buildTortaModel(texLoader) {
  const group = new THREE.Group();
  group.add(buildStonewarePlate());

  const hojPBR = loadPBRSet(texLoader, 'hojarasca', 1.8, 1.8);
  const hojMat = new THREE.MeshStandardMaterial({
    map: hojPBR.map,
    normalMap: hojPBR.normalMap,
    normalScale: new THREE.Vector2(0.85, 0.85),
    roughnessMap: hojPBR.roughnessMap,
    roughness: 0.86,
    metalness: 0.0,
    vertexColors: true,
  });

  // Authentic warm toasted caramel dulce de leche manjar (not orange-red)
  const manjarMat = new THREE.MeshStandardMaterial({
    color: '#b57740',
    normalMap: hojPBR.normalMap,
    normalScale: new THREE.Vector2(0.18, 0.18),
    roughness: 0.36,
    metalness: 0.02,
    vertexColors: true,
  });

  const colHojIn = new THREE.Color('#faeccf');
  const colHojRim = new THREE.Color('#dfb072');
  const colManIn = new THREE.Color('#d6a066');
  const colManRim = new THREE.Color('#8a5123');

  let curY = 0.088;
  for (let i = 0; i < 7; i++) {
    const hoj = new THREE.Mesh(
      buildWavyDiscGeometry(0.96, 0.044, 0.03, 0.012, i * 2.1, colHojIn, colHojRim),
      hojMat
    );
    hoj.position.y = curY;
    hoj.rotation.y = i * 0.65;
    group.add(hoj);
    curY += 0.042;

    if (i < 6) {
      const manjar = new THREE.Mesh(
        buildWavyDiscGeometry(0.975, 0.05, 0.035, 0.008, i * 3.3 + 5, colManIn, colManRim),
        manjarMat
      );
      manjar.position.y = curY;
      group.add(manjar);
      curY += 0.046;
    }
  }

  const topGlaze = new THREE.Mesh(
    buildWavyDiscGeometry(0.965, 0.042, 0.024, 0.006, 19.2, colManIn, colManRim),
    manjarMat
  );
  topGlaze.position.y = curY + 0.01;
  group.add(topGlaze);

  const nutMat = new THREE.MeshStandardMaterial({ color: '#9c683a', roughness: 0.82 });
  const nutBase = new THREE.IcosahedronGeometry(0.058, 1);
  const nPos = nutBase.attributes.position;
  for (let i = 0; i < nPos.count; i++) {
    const vx = nPos.getX(i);
    const vy = nPos.getY(i);
    const vz = nPos.getZ(i);
    const f = 1 + 0.35 * fbm3(vx * 24, vy * 24, vz * 24, 2);
    nPos.setXYZ(i, vx * f, vy * f * 0.72, vz * f);
  }
  nutBase.computeVertexNormals();

  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2 + hash3(i, 1, 2) * 0.25;
    const isTop = i % 3 === 0;
    const r = isTop ? 0.64 + hash3(i, 3, 4) * 0.2 : 0.96;
    const y = isTop ? curY + 0.042 : 0.16 + (i % 5) * 0.11;
    const nut = new THREE.Mesh(nutBase, nutMat);
    nut.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
    nut.rotation.set(i * 1.1, a, i * 0.7);
    nut.scale.setScalar(0.85 + hash3(i, 5, 6) * 0.55);
    group.add(nut);
  }

  const berryMat = new THREE.MeshStandardMaterial({ color: '#9e1b30', roughness: 0.34, metalness: 0.02 });
  const leafMat = new THREE.MeshStandardMaterial({ color: '#45592b', roughness: 0.78 });
  const berrySpots = [
    [0.02, 0.03, 0.1],
    [-0.16, 0.14, -0.25],
    [0.19, 0.12, 0.35],
    [-0.12, -0.17, 0.22],
    [0.14, -0.15, -0.18],
  ];
  berrySpots.forEach(([bx, bz, tilt]) => {
    const b = buildRaspberryMesh(berryMat, leafMat);
    b.position.set(bx, curY + 0.028, bz);
    b.rotation.set(tilt * 0.5, tilt * 3, -tilt * 0.4);
    group.add(b);
  });

  return normalizeAndGround(group, 2.35, 1.38);
}

/* ---------- GLTF / GLB Optional Loader (Meshy Ready) ---------- */
async function loadGLBModel(cfg, GLTFLoader) {
  const opts = typeof cfg === 'string'
    ? { url: cfg, rotY: 0, maxHoriz: 2.45, maxVert: 1.45 }
    : cfg;
  const loader = new GLTFLoader();
  const gltf = await loader.loadAsync(opts.url);
  const rawRoot = gltf.scene || new THREE.Group();

  const envIntensity = opts.envMapIntensity ?? 0.65;
  const lightsToRemove = [];
  rawRoot.traverse((node) => {
    if (node.isLight) {
      lightsToRemove.push(node);
    } else if (node.isMesh) {
      node.castShadow = true;
      node.receiveShadow = true;
      const mats = Array.isArray(node.material) ? node.material : [node.material];
      mats.forEach((mat) => {
        if (mat && typeof mat === 'object' && 'envMapIntensity' in mat) {
          mat.envMapIntensity = envIntensity;
          mat.needsUpdate = true;
        }
      });
    }
  });
  lightsToRemove.forEach((light) => light.parent && light.parent.remove(light));

  rawRoot.updateMatrixWorld(true);
  const wrapper = new THREE.Group();
  rawRoot.rotation.order = 'YXZ';
  if (opts.rotX) rawRoot.rotation.x = opts.rotX;
  if (opts.rotY) rawRoot.rotation.y = opts.rotY;
  if (opts.rotZ) rawRoot.rotation.z = opts.rotZ;
  wrapper.add(rawRoot);

  return normalizeAndGround(wrapper, opts.maxHoriz || 2.45, opts.maxVert || 1.45);
}

/* ---------- Stage HUD & Public API ---------- */
function activateFallback(key = state.activeKey) {
  const canvas = document.getElementById('bakery-canvas');
  const fallback = document.getElementById('webgl-fallback');
  const fallbackImg = document.getElementById('fallback-stage-img');
  const meta = MODEL_META[key] || MODEL_META.marraqueta;
  if (canvas) canvas.hidden = true;
  if (fallbackImg) {
    fallbackImg.src = meta.fallbackImg;
    fallbackImg.alt = meta.fallbackAlt;
  }
  if (fallback) fallback.hidden = false;
}

function updateStageHUD(key) {
  const meta = MODEL_META[key] || MODEL_META.marraqueta;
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

function updateDragHint() {
  const hint = document.getElementById('stage-drag-hint');
  if (!hint) return;
  const isWaitingGlb =
    state.ready &&
    !state.models[state.activeKey] &&
    Boolean(EXTERNAL_GLB_MODELS[state.activeKey]);
  hint.textContent = isWaitingGlb ? 'Cargando modelo 3D…' : 'Arrastra para girar';
}

export function setBakeryModel(key) {
  if (!MODEL_META[key]) return;
  state.activeKey = key;
  updateStageHUD(key);

  if (state.ready && state.stageGroup) {
    Object.entries(state.models).forEach(([k, mesh]) => {
      mesh.visible = k === key;
    });
    if (state.models[key]) {
      state.switchAnim = 1;
    } else if (typeof state.ensureModelLoaded === 'function') {
      state.ensureModelLoaded(key);
    }
    updateDragHint();
  }

  if (typeof state.onModelChangeCb === 'function') {
    state.onModelChangeCb(key, MODEL_META[key]);
  }
}

export function getActiveProductForModel() {
  return (MODEL_META[state.activeKey] || MODEL_META.marraqueta).productId;
}

export async function initBakery3D({ onModelChange } = {}) {
  state.onModelChangeCb = onModelChange;
  updateStageHUD(state.activeKey);

  const canvas = document.getElementById('bakery-canvas');
  const frame = document.getElementById('stage-frame');
  if (!canvas || !frame) return;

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
    console.warn('No se pudo cargar Three.js desde CDN, mostrando fotografía:', err);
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
    console.warn('WebGL no disponible, mostrando fotografía:', err);
    activateFallback(state.activeKey);
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;

  const scene = new THREE.Scene();

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.5;
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 30);
  camera.position.set(0, 1.98, 4.4);

  const hemiLight = new THREE.HemisphereLight('#fffaf2', '#d1c2af', 0.85);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight('#fff6e8', 2.0);
  keyLight.position.set(2.4, 6.2, 3.4);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 1.0;
  keyLight.shadow.camera.far = 16.0;
  keyLight.shadow.camera.left = -4.5;
  keyLight.shadow.camera.right = 4.5;
  keyLight.shadow.camera.top = 4.5;
  keyLight.shadow.camera.bottom = -4.5;
  keyLight.shadow.bias = -0.0005;
  keyLight.shadow.normalBias = 0.02;
  keyLight.shadow.radius = 5;
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight('#eef2f7', 0.52);
  fillLight.position.set(-3.4, 2.4, 2.6);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight('#ffebd2', 0.52);
  rimLight.position.set(-2.5, 2.8, -3.5);
  scene.add(rimLight);

  const shadowFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 16),
    new THREE.ShadowMaterial({ opacity: 0.15 })
  );
  shadowFloor.rotation.x = -Math.PI / 2;
  shadowFloor.position.y = 0;
  shadowFloor.receiveShadow = true;
  scene.add(shadowFloor);

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.enableZoom = false;
  controls.minPolarAngle = Math.PI * 0.16;
  controls.maxPolarAngle = Math.PI * 0.45;
  controls.target.set(0, 0.25, 0);
  controls.autoRotate = !reducedMotion;
  controls.autoRotateSpeed = 0.72;
  controls.update();

  controls.addEventListener('start', () => {
    controls.autoRotate = false;
  });
  controls.addEventListener('end', () => {
    if (!state.reducedMotion) {
      controls.autoRotate = true;
    }
  });

  const texLoader = new THREE.TextureLoader();
  const stageGroup = new THREE.Group();
  scene.add(stageGroup);

  const proceduralBuilders = {
    marraqueta: () => buildMarraquetaModel(texLoader),
    hallulla: () => buildHallullaModel(texLoader),
    empanada: () => buildEmpanadaModel(texLoader),
    torta: () => buildTortaModel(texLoader),
  };

  const models = {};
  Object.keys(MODEL_META).forEach((k) => {
    if (EXTERNAL_GLB_MODELS[k]) return;
    const mesh = proceduralBuilders[k]();
    mesh.userData.source = 'procedural';
    mesh.visible = k === state.activeKey;
    stageGroup.add(mesh);
    models[k] = mesh;
  });

  async function ensureModelLoaded(k) {
    if (models[k]) return models[k];
    if (state.loadPromises[k]) return state.loadPromises[k];

    state.loadPromises[k] = (async () => {
      const cfg = EXTERNAL_GLB_MODELS[k];
      let mesh;
      if (cfg) {
        try {
          mesh = await loadGLBModel(cfg, GLTFLoader);
          mesh.userData.source = 'glb';
        } catch (err) {
          console.warn(`No se pudo cargar GLB para ${k}, usando malla esculpida:`, err);
          mesh = proceduralBuilders[k]();
          mesh.userData.source = 'procedural';
        }
      } else {
        mesh = proceduralBuilders[k]();
        mesh.userData.source = 'procedural';
      }

      mesh.visible = k === state.activeKey;
      stageGroup.add(mesh);
      models[k] = mesh;
      if (k === state.activeKey) {
        state.switchAnim = 1;
      }
      updateDragHint();
      return mesh;
    })();

    return state.loadPromises[k];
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
    const h = canvas.clientHeight || 420;
    const aspect = w / Math.max(1, h);
    camera.aspect = aspect;
    const distScale = aspect < 1.08 ? 1.16 : 1.0;
    const dir = camera.position.clone().sub(controls.target).normalize();
    camera.position.copy(controls.target).addScaledVector(dir, 4.7 * distScale);
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  handleResize();

  const ro = new ResizeObserver(handleResize);
  ro.observe(canvas);

  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, state.clock.getDelta());

    if (state.switchAnim > 0) {
      state.switchAnim = Math.max(0, state.switchAnim - dt * 4.2);
      const t = 1 - state.switchAnim;
      const ease = 0.94 + 0.06 * (1 - Math.pow(1 - t, 3));
      stageGroup.scale.setScalar(ease);
    } else {
      stageGroup.scale.setScalar(1);
    }

    controls.update();
    renderer.render(scene, camera);
  }

  animate();
  updateDragHint();

  const initialKey = state.activeKey;
  ensureModelLoaded(initialKey).finally(() => {
    Promise.all(
      Object.keys(MODEL_META)
        .filter((k) => k !== initialKey)
        .map((k) => ensureModelLoaded(k))
    );
  });
}
