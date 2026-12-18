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
    subcaption: 'Masa sobada de grosor parejo, orilla enharinada y su clásico punteado de tenedor.',
    fallbackImg: './assets/hallulla-pan.webp',
    fallbackAlt: 'Hallullas doradas de Panadería Freire',
    productId: 'hallulla-1kg',
  },
  empanada: {
    tag: 'Mejor Empanada de Curicó 2025',
    title: 'Empanada de pino horneada',
    subcaption: 'Masa delgada quebradiza, repulgue trenzado a mano y pino jugoso de carne picada.',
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

// Opcional: asignar rutas locales './models/archivo.glb' al exportar piezas desde Meshy.
const EXTERNAL_GLB_MODELS = {
  marraqueta: null,
  hallulla: null,
  empanada: null,
  torta: null,
};

let state = {
  ready: false,
  activeKey: 'marraqueta',
  models: {},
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
function loadPBRSet(loader, prefix, repeatX = 2, repeatY = 2) {
  const cfg = (tex, isSRGB) => {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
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
        obj.material.envMapIntensity = 0.8;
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
    normalScale: new THREE.Vector2(1.05, 1.05),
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

  const colLight = new THREE.Color('#f7ebd8');
  const colGold = new THREE.Color('#f0c88f');
  const colToast = new THREE.Color('#c9823c');
  const colBase = new THREE.Color('#a0744d');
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
    const toastFactor = Math.max(0, Math.min(1, highMask * 0.62 + oreja * 0.3 + warp * 0.2));

    tmpColor.copy(colGold).lerp(colToast, toastFactor);
    if (cleftPale > 0.05) {
      tmpColor.lerp(colLight, Math.min(0.84, cleftPale * 0.8));
    }
    if (py < 0.12) {
      const aoT = 1 - Math.max(0, py / 0.12);
      tmpColor.lerp(colBase, aoT * 0.48);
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

/* ---------- 2. Hallulla Tradicional (Pair with Concave Fork Dimples) ---------- */
function buildSingleHallulla(mat, seedOffset = 0, radiusScale = 1.0) {
  const geo = new THREE.SphereGeometry(1, 136, 84);
  geo.rotateZ(Math.PI / 2);

  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  const colors = new Float32Array(pos.count * 3);

  const colSide = new THREE.Color('#f7eedf');
  const colTop = new THREE.Color('#edd1a4');
  const colToast = new THREE.Color('#c98e52');
  const colDimple = new THREE.Color('#9e5c22');
  const colBase = new THREE.Color('#a47952');
  const tmpColor = new THREE.Color();

  const forkPoints = [];
  const rows = [-0.54, -0.18, 0.18, 0.54];
  rows.forEach((rz, ri) => {
    const cols = ri === 0 || ri === 3 ? [-0.36, 0, 0.36] : [-0.52, -0.18, 0.18, 0.52];
    cols.forEach((rx) => {
      const jx = rx + hash3(rx * 10 + seedOffset, ri, 1) * 0.028 - 0.014;
      const jz = rz + hash3(rx * 10 + seedOffset, ri, 2) * 0.028 - 0.014;
      forkPoints.push([jx * radiusScale, jz * radiusScale]);
    });
  });

  for (let i = 0; i < pos.count; i++) {
    const ox = pos.getX(i);
    const oy = pos.getY(i);
    const oz = pos.getZ(i);

    const ang = Math.atan2(oz, ox);
    const rimRipple = 1 + 0.024 * Math.sin(ang * 5 + seedOffset) + 0.014 * fbm3(ox * 2 + seedOffset, 0, oz * 2, 2);
    const rad = 1.04 * radiusScale * rimRipple;

    const px = ox * rad;
    const pz = oz * rad;
    const rNorm = Math.min(1.05, Math.hypot(px, pz) / (1.04 * radiusScale));
    const plateau = 1 - Math.pow(rNorm, 5.2) * 0.42;

    let py = 0;
    let holeDepth = 0;
    if (oy <= 0) {
      const bt = -oy;
      py = 0.13 * (1 - Math.pow(bt, 1.8));
    } else {
      const topCurve = Math.pow(oy, 0.52) * 0.21 * plateau;
      const subtleWave = 0.013 * fbm3(px * 3.1 + seedOffset, 0.4, pz * 3.1, 3);
      py = 0.13 + topCurve + subtleWave;

      for (let k = 0; k < forkPoints.length; k++) {
        const dx = px - forkPoints[k][0];
        const dz = pz - forkPoints[k][1];
        const d2 = dx * dx + dz * dz;
        if (d2 < 0.028) {
          const dent = Math.exp(-d2 / 0.0024);
          const halo = Math.exp(-Math.pow(Math.sqrt(d2) - 0.068, 2) / 0.0014);
          py -= 0.068 * dent;
          py += 0.011 * halo;
          holeDepth = Math.max(holeDepth, dent);
        }
      }
    }

    pos.setXYZ(i, px, py, pz);
    const [u, v] = domeUV(px, py, pz, -0.65, 1.02);
    uv.setXY(i, u, v);

    const mottling = fbm3(px * 2.8 + seedOffset, 1.2, pz * 2.8, 3);
    const waistMask = Math.exp(-Math.pow((oy - 0.02) / 0.28, 2)) * Math.max(0, rNorm - 0.62) / 0.38;
    tmpColor.copy(colTop).lerp(colToast, Math.max(0, Math.min(1, 0.32 + mottling * 0.32)));
    if (waistMask > 0.05) {
      tmpColor.lerp(colSide, Math.min(0.85, waistMask * 0.85));
    }
    if (holeDepth > 0.04) {
      tmpColor.lerp(colDimple, Math.min(0.86, holeDepth * 0.86));
    }
    if (oy < -0.25) {
      tmpColor.lerp(colBase, Math.min(0.55, (-oy - 0.25) * 0.7));
    }

    colors[i * 3] = tmpColor.r;
    colors[i * 3 + 1] = tmpColor.g;
    colors[i * 3 + 2] = tmpColor.b;
  }

  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, mat);
}

function buildHallullaModel(texLoader) {
  const pbr = loadPBRSet(texLoader, 'hallulla', 1.8, 1.8);
  const mat = new THREE.MeshStandardMaterial({
    map: pbr.map,
    normalMap: pbr.normalMap,
    normalScale: new THREE.Vector2(0.95, 0.95),
    roughnessMap: pbr.roughnessMap,
    roughness: 0.95,
    metalness: 0.0,
    vertexColors: true,
  });

  const group = new THREE.Group();

  const h1 = buildSingleHallulla(mat, 1.4, 1.0);
  h1.position.set(-0.32, 0, 0.08);
  h1.rotation.y = 0.22;
  group.add(h1);

  const h2 = buildSingleHallulla(mat, 7.9, 0.94);
  h2.rotation.set(0.14, -0.35, -0.26);
  h2.updateMatrixWorld(true);
  const b2 = new THREE.Box3().setFromObject(h2);
  h2.position.set(0.64, -b2.min.y, -0.14);
  group.add(h2);

  return normalizeAndGround(group, 2.5, 1.2);
}

/* ---------- 3. Empanada de Pino (Sculpted Belly + Seamless Braided Repulgue) ---------- */
function buildContinuousRepulgueGeometry() {
  const uSteps = 190;
  const rSteps = 20;
  const positions = [];
  const uvs = [];
  const colors = [];
  const indices = [];

  const colDough = new THREE.Color('#f0c581');
  const colToasted = new THREE.Color('#ba6d2a');
  const colCrease = new THREE.Color('#d89d52');
  const tmpColor = new THREE.Color();

  const sampleCurve = (u) => {
    const taper = Math.sqrt(Math.max(0.01, 1 - u * u));
    const x = u * 1.44;
    // Recessed slightly into pinched front body rim for zero air gap
    const zFront = 0.9 * taper + 0.085 * (1 - u * u) - 0.16;
    const y = 0.088 + 0.025 * (1 - u * u);
    return new THREE.Vector3(x, y, zFront);
  };

  for (let i = 0; i <= uSteps; i++) {
    const frac = i / uSteps;
    const u = -0.95 + frac * 1.9;
    const pt = sampleCurve(u);
    const ptNext = sampleCurve(Math.min(0.96, u + 0.01));
    const ptPrev = sampleCurve(Math.max(-0.96, u - 0.01));

    const tangent = new THREE.Vector3().subVectors(ptNext, ptPrev).normalize();
    const up = new THREE.Vector3(0, 1, 0);
    const outward = new THREE.Vector3().crossVectors(up, tangent).normalize();

    const tipTaper = Math.pow(Math.max(0.04, Math.sin(frac * Math.PI)), 0.36);
    const baseRadius = 0.095 * tipTaper;

    for (let j = 0; j <= rSteps; j++) {
      const vFrac = j / rSteps;
      const theta = vFrac * Math.PI * 2;

      const braidFreq = 22;
      const braidWave = Math.sin(frac * Math.PI * 2 * braidFreq + theta * 2.0);
      const secondaryPleat = Math.cos(frac * Math.PI * 2 * braidFreq - theta);
      const rMod = 1 + 0.25 * braidWave + 0.08 * secondaryPleat;

      const rx = Math.cos(theta) * baseRadius * rMod * 1.38;
      const ry = Math.sin(theta) * baseRadius * rMod * 0.66;

      const vx = pt.x + outward.x * rx;
      const vy = Math.max(0.008, pt.y + up.y * ry);
      const vz = pt.z + outward.z * rx;

      positions.push(vx, vy, vz);
      uvs.push(frac * 4.5, vFrac);

      const ridge = Math.max(0, Math.min(1, 0.5 + 0.5 * braidWave));
      tmpColor.copy(colCrease).lerp(colDough, ridge);
      if (Math.sin(theta) > 0.25 && ridge > 0.55) {
        tmpColor.lerp(colToasted, (ridge - 0.55) * 0.9);
      }
      colors.push(tmpColor.r, tmpColor.g, tmpColor.b);
    }
  }

  const ringVerts = rSteps + 1;
  for (let i = 0; i < uSteps; i++) {
    for (let j = 0; j < rSteps; j++) {
      const a = i * ringVerts + j;
      const b = (i + 1) * ringVerts + j;
      const c = (i + 1) * ringVerts + (j + 1);
      const d = i * ringVerts + (j + 1);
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

function buildEmpanadaModel(texLoader) {
  const pbr = loadPBRSet(texLoader, 'empanada', 1.85, 1.85);
  const pastryMat = new THREE.MeshStandardMaterial({
    map: pbr.map,
    normalMap: pbr.normalMap,
    normalScale: new THREE.Vector2(0.95, 0.95),
    roughnessMap: pbr.roughnessMap,
    roughness: 0.7,
    metalness: 0.02,
    vertexColors: true,
  });

  const bodyGeo = new THREE.SphereGeometry(1, 136, 84);
  bodyGeo.rotateZ(Math.PI / 2);

  const pos = bodyGeo.attributes.position;
  const uv = bodyGeo.attributes.uv;
  const colors = new Float32Array(pos.count * 3);

  const colGolden = new THREE.Color('#f3d194');
  const colToasted = new THREE.Color('#cc8036');
  const colPale = new THREE.Color('#f8e7c7');
  const colBase = new THREE.Color('#b6814b');
  const tmpColor = new THREE.Color();

  const steamVents = [
    [-0.18, 0.04],
    [-0.05, 0.06],
    [0.08, 0.06],
    [0.2, 0.03],
  ];

  for (let i = 0; i < pos.count; i++) {
    const ox = pos.getX(i);
    const oy = pos.getY(i);
    const oz = pos.getZ(i);

    const u = ox;
    const taper = Math.max(0.05, Math.sqrt(Math.max(0, 1 - u * u)));
    const px = u * 1.46;

    const zBack = -0.34 * taper - 0.04;
    const zFront = 0.96 * taper + 0.095 * (1 - u * u);
    const t = (oz + 1) * 0.5;
    const pz = zBack + (zFront - zBack) * t - 0.16;

    const rimPinch = t > 0.68 ? Math.max(0.18, 1 - ((t - 0.68) / 0.32) * 0.82) : 1;
    const organicFill = 1 + 0.1 * fbm3(px * 2.1 + 1.5, oy, pz * 2.1, 3);
    const centerPlump = (1 + 0.24 * (1 - u * u) * Math.sin(t * Math.PI)) * organicFill;

    let py = 0;
    let ventMask = 0;
    if (oy <= 0) {
      py = 0.085 * (1 - Math.pow(-oy, 1.5));
    } else {
      py = 0.085 + oy * 0.68 * centerPlump * rimPinch;
      for (let v = 0; v < steamVents.length; v++) {
        const dx = px - steamVents[v][0];
        const dz = pz - steamVents[v][1];
        const d2 = dx * dx + dz * dz;
        if (d2 < 0.012) {
          const dent = Math.exp(-d2 / 0.001);
          py -= 0.04 * dent;
          ventMask = Math.max(ventMask, dent);
        }
      }
    }

    pos.setXYZ(i, px, py, pz);

    const [uu, vv] = domeUV(px, py, pz, -0.56, 1.04);
    uv.setXY(i, uu, vv);

    const crestHeat = Math.max(0, Math.min(1, (py - 0.24) / 0.52));
    const flakeNoise = fbm3(px * 3.8, oy * 2.0, pz * 3.8, 2) * 0.16;
    tmpColor.copy(colPale).lerp(colGolden, Math.min(1, crestHeat * 0.85 + 0.4));
    tmpColor.lerp(colToasted, Math.max(0, Math.min(1, crestHeat * 0.48 + flakeNoise)));
    if (ventMask > 0.05) {
      tmpColor.lerp(colToasted, Math.min(0.82, ventMask * 0.82));
    }
    if (py < 0.09) {
      tmpColor.lerp(colBase, (1 - Math.max(0, py / 0.09)) * 0.45);
    }

    colors[i * 3] = tmpColor.r;
    colors[i * 3 + 1] = tmpColor.g;
    colors[i * 3 + 2] = tmpColor.b;
  }

  bodyGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  bodyGeo.computeVertexNormals();

  const group = new THREE.Group();
  group.add(new THREE.Mesh(bodyGeo, pastryMat));

  const repulgueGeo = buildContinuousRepulgueGeometry();
  const repulgueMesh = new THREE.Mesh(repulgueGeo, pastryMat);
  group.add(repulgueMesh);
  group.rotation.y = 0.28;

  return normalizeAndGround(group, 2.45, 1.35);
}

/* ---------- 4. Torta Mil Hojas Manjar-Nuez (Warm Caramel Manjar + Hojarasca) ---------- */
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

  const manjarMat = new THREE.MeshStandardMaterial({
    color: '#c97c3b',
    roughness: 0.34,
    metalness: 0.02,
    vertexColors: true,
  });

  const colHojIn = new THREE.Color('#faeccf');
  const colHojRim = new THREE.Color('#dfb072');
  const colManIn = new THREE.Color('#e8a864');
  const colManRim = new THREE.Color('#bd7030');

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

  const nutMat = new THREE.MeshStandardMaterial({ color: '#a36c3d', roughness: 0.82 });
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

  const berryMat = new THREE.MeshStandardMaterial({ color: '#a81c32', roughness: 0.34, metalness: 0.02 });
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
async function loadGLBModel(url, GLTFLoader) {
  const loader = new GLTFLoader();
  const gltf = await loader.loadAsync(url);
  const root = gltf.scene || new THREE.Group();
  return normalizeAndGround(root, 2.45, 1.45);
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

  // Soft overhead-angled natural daylight lighting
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
  await Promise.all(
    Object.keys(MODEL_META).map(async (k) => {
      let mesh = null;
      if (EXTERNAL_GLB_MODELS[k]) {
        try {
          mesh = await loadGLBModel(EXTERNAL_GLB_MODELS[k], GLTFLoader);
        } catch (err) {
          console.warn(`No se pudo cargar GLB para ${k}, usando malla esculpida:`, err);
        }
      }
      if (!mesh) {
        mesh = proceduralBuilders[k]();
      }
      mesh.visible = k === state.activeKey;
      stageGroup.add(mesh);
      models[k] = mesh;
    })
  );

  state.ready = true;
  state.renderer = renderer;
  state.scene = scene;
  state.camera = camera;
  state.controls = controls;
  state.stageGroup = stageGroup;
  state.models = models;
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
}
