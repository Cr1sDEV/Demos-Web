// SURCO Austro 04 — Universal WebGL 1 + WebGL 2 Batched PBR Garment Engine
// 22 merged GPU draw calls · GLSL ES 1.00 universal shader · zero runtime allocations · preserveDrawingBuffer + ResizeObserver

export const FINISHES = {
  obsidiana: {
    id: 'obsidiana',
    name: 'Obsidiana Carbón',
    shortName: 'Obsidiana',
    code: 'OB-04',
    hex: '#1c1f24',
    rgb: [0.118, 0.129, 0.149],
    trimHex: '#0d0f12',
    trimRgb: [0.055, 0.062, 0.075],
    liningRgb: [0.520, 0.545, 0.575],
    hwRgb: [0.540, 0.565, 0.605],
    hwMetal: 0.90,
    hwRough: 0.28,
    accentRgb: [0.785, 0.196, 0.098], // Signature maritime vermilion bar-tack stitch
    photo: './assets/lookbook-rain.webp',
    photoAlt: 'Parka Austro 04 en color Obsidiana Carbón sobre muelle de piedra húmeda en Valdivia',
    priceClp: 249000,
    stock: 14,
    roll: 'Rollo N° 18 · Nylon 6.6 Ripstop 40D · 148 g/m²',
  },
  piedra: {
    id: 'piedra',
    name: 'Piedra Mineral',
    shortName: 'Piedra',
    code: 'PM-04',
    hex: '#b4b6b0',
    rgb: [0.695, 0.706, 0.682],
    trimHex: '#24272c',
    trimRgb: [0.145, 0.155, 0.175],
    liningRgb: [0.580, 0.595, 0.590],
    hwRgb: [0.235, 0.252, 0.278],
    hwMetal: 0.86,
    hwRough: 0.30,
    accentRgb: [0.785, 0.196, 0.098],
    photo: './assets/lookbook-stone.webp',
    photoAlt: 'Parka Austro 04 en color Piedra Mineral frente a muro de hormigón arquitectónico en Valdivia',
    priceClp: 249000,
    stock: 9,
    roll: 'Rollo N° 11 · Ripstop mineral sin blanqueo óptico',
  },
  pizarra: {
    id: 'pizarra',
    name: 'Pizarra Fiordo',
    shortName: 'Pizarra',
    code: 'PF-04',
    hex: '#243240',
    rgb: [0.145, 0.200, 0.255],
    trimHex: '#10161e',
    trimRgb: [0.065, 0.090, 0.122],
    liningRgb: [0.525, 0.565, 0.615],
    hwRgb: [0.625, 0.665, 0.715],
    hwMetal: 0.90,
    hwRough: 0.25,
    accentRgb: [0.785, 0.196, 0.098],
    photo: './assets/detail-hardware.webp',
    photoAlt: 'Detalle de cierre AquaGuard, broches pavonados y presilla bermellón de la Parka Austro 04',
    priceClp: 259000,
    stock: 7,
    roll: 'Rollo N° 21 · Teñido profundo pizarra marina 3L',
  },
  oxido: {
    id: 'oxido',
    name: 'Óxido Austral',
    shortName: 'Óxido',
    code: 'OX-04',
    hex: '#783326',
    rgb: [0.470, 0.200, 0.149],
    trimHex: '#251512',
    trimRgb: [0.145, 0.082, 0.070],
    liningRgb: [0.605, 0.560, 0.525],
    hwRgb: [0.640, 0.595, 0.535],
    hwMetal: 0.88,
    hwRough: 0.30,
    accentRgb: [0.850, 0.240, 0.120],
    photo: './assets/atelier-bench.webp',
    photoAlt: 'Mesa de corte en Taller Valdivia con tijeras de sastre, tela 3L, broches metálicos e hilo bermellón',
    priceClp: 259000,
    stock: 4,
    roll: 'Rollo N° 07 · Pigmento mineral óxido de hierro · Edición corta',
  },
};

export const FINISH_ORDER = ['obsidiana', 'piedra', 'pizarra', 'oxido'];

export const PART_SPECS = {
  capucha: {
    id: 'capucha',
    title: 'Capucha tormenta 3 paneles',
    summary: 'Visera laminada semirrígida con doble tensor oculto y cuello alto forrado en micro-tricot.',
    anchor: [0.02, 1.04, 0.11],
    pose: { az: 0.36, el: 0.16, zoom: 0.56, target: [0, 0.95, 0.02], explode: 0.30 },
  },
  cierre: {
    id: 'cierre',
    title: 'Tapeta frontal y cierre AquaGuard®',
    summary: 'Cierre YKK AquaGuard® N° 5 bajo tapeta con 6 broches metálicos pavonados remachados sobre cinta.',
    anchor: [0.005, 0.66, 0.18],
    pose: { az: 0.22, el: 0.08, zoom: 0.60, target: [0.01, 0.61, 0.06], explode: 0.66 },
  },
  bolsillos: {
    id: 'bolsillos',
    title: 'Bolsillo pectoral láser y carga con fuelle',
    summary: 'Bolsillo superior laminado con presilla bermellón de refuerzo + dos bolsillos inferiores de doble acceso.',
    anchor: [-0.155, 0.43, 0.165],
    pose: { az: -0.44, el: 0.12, zoom: 0.64, target: [-0.06, 0.52, 0.05], explode: 0.52 },
  },
  mangas: {
    id: 'mangas',
    title: 'Manga raglán articulada y puño estanco',
    summary: 'Patrón sin costura superior sobre el hombro para cargar mochila sin filtraciones; pinza de codo y lengüeta.',
    anchor: [0.275, 0.56, 0.05],
    pose: { az: 1.02, el: 0.14, zoom: 0.68, target: [0.18, 0.56, 0.03], explode: 0.22 },
  },
  membrana: {
    id: 'membrana',
    title: 'Membrana 3L 20K y etiqueta de lote',
    summary: 'Tricot interior, cinta termosellada de 18 mm aplicada a 420 °C y etiqueta tejida con tu talla y lote.',
    anchor: [0.08, 0.72, -0.14],
    pose: { az: 2.60, el: 0.15, zoom: 0.68, target: [0, 0.65, 0], explode: 0.94 },
  },
};

export const STEPS = [
  {
    id: 'silueta',
    kicker: 'Estudio 3D · Paso 01',
    captionTitle: 'Paso 1 · Silueta arquitectónica 3/4',
    captionBody: 'Caída trasera 5,2 cm más larga (cola de pez) para proteger la zona lumbar en bicicleta o lluvia con viento.',
    heading: 'Silueta arquitectónica con espalda extendida',
    copy: 'El patrón de 11 piezas equilibra movilidad de manga raglán con caída limpia en ciudad. El bajo posterior cae 5,2 cm por debajo del frente y cierra con cordón elástico oculto.',
    az: 0.42, el: 0.14, zoom: 1.0, target: [0, 0.50, 0], explode: 0,
  },
  {
    id: 'capucha',
    kicker: 'Estudio 3D · Paso 02',
    captionTitle: 'Paso 2 · Capucha tormenta y visera laminada',
    captionBody: 'Tres paneles estructurados con visera semirrígida que acompaña el giro de cabeza sin obstruir vista lateral.',
    heading: 'Capucha de 3 paneles con cuello alto estanco',
    copy: 'La visera laminada desvía lluvia frontal mientras el cuello alto forrado en micro-tricot evita roce en la barbilla. Dos tensores ocultos fijan el volumen con una mano.',
    az: 0.36, el: 0.18, zoom: 0.58, target: [0, 0.94, 0.02], explode: 0.28,
  },
  {
    id: 'herrajes',
    kicker: 'Estudio 3D · Paso 03',
    captionTitle: 'Paso 3 · Tapeta frontal, presilla bermellón y bolsillos',
    captionBody: 'Cierre YKK AquaGuard® #5 bajo tapeta de 4,5 cm con 6 broches pavonados y presilla de refuerzo en bermellón.',
    heading: 'Herrajes pavonados y presilla de refuerzo',
    copy: 'Seis broches metálicos remachados sobre cinta grosgrain sellan la tapeta frontal contra viento cruzado. El bolsillo pectoral láser lleva nuestra presilla bermellón de identificación.',
    az: -0.22, el: 0.08, zoom: 0.62, target: [0.02, 0.56, 0.06], explode: 0.62,
  },
  {
    id: 'membrana',
    kicker: 'Estudio 3D · Paso 04',
    captionTitle: 'Paso 4 · Membrana 3L sellada y etiqueta de lote',
    captionBody: 'Despiece completo revelando tricot interior, cinta termosellada de 18 mm y etiqueta tejida con tu talla.',
    heading: 'Laminado 3L termosellado y trazabilidad de lote',
    copy: 'Cada costura interna lleva cinta tricot de 18 mm aplicada por aire caliente. La etiqueta interior tejida registra número de lote, código de rollo y talla elegida para la garantía vitalicia.',
    az: 2.58, el: 0.15, zoom: 0.68, target: [0, 0.64, 0], explode: 0.95,
  },
];

const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const smoothstep = (e0, e1, x) => { const t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };

const m4 = {
  mulInto(out, a, b) {
    for (let c = 0; c < 4; c++) {
      const c4 = c * 4;
      const b0 = b[c4], b1 = b[c4 + 1], b2 = b[c4 + 2], b3 = b[c4 + 3];
      out[c4]     = a[0]*b0 + a[4]*b1 + a[8]*b2  + a[12]*b3;
      out[c4 + 1] = a[1]*b0 + a[5]*b1 + a[9]*b2  + a[13]*b3;
      out[c4 + 2] = a[2]*b0 + a[6]*b1 + a[10]*b2 + a[14]*b3;
      out[c4 + 3] = a[3]*b0 + a[7]*b1 + a[11]*b2 + a[15]*b3;
    }
    return out;
  },
  perspInto(out, fovRad, aspect, near, far) {
    const f = 1 / Math.tan(fovRad / 2), nf = 1 / (near - far);
    out.fill(0);
    out[0] = f / aspect; out[5] = f;
    out[10] = (far + near) * nf; out[11] = -1;
    out[14] = 2 * far * near * nf;
    return out;
  },
  lookAtInto(out, eye, target) {
    let zx = eye[0] - target[0], zy = eye[1] - target[1], zz = eye[2] - target[2];
    const zl = Math.hypot(zx, zy, zz) || 1; zx /= zl; zy /= zl; zz /= zl;
    let xx = zz, xy = 0, xz = -zx;
    const xl = Math.hypot(xx, xy, xz) || 1; xx /= xl; xy /= xl; xz /= xl;
    const yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
    out[0] = xx; out[1] = yx; out[2] = zx; out[3] = 0;
    out[4] = xy; out[5] = yy; out[6] = zy; out[7] = 0;
    out[8] = xz; out[9] = yz; out[10] = zz; out[11] = 0;
    out[12] = -(xx * eye[0] + xy * eye[1] + xz * eye[2]);
    out[13] = -(yx * eye[0] + yy * eye[1] + yz * eye[2]);
    out[14] = -(zx * eye[0] + zy * eye[1] + zz * eye[2]);
    out[15] = 1;
    return out;
  },
  compose(pos = [0, 0, 0], rot = [0, 0, 0], scl = [1, 1, 1]) {
    const cx = Math.cos(rot[0]), sx = Math.sin(rot[0]);
    const cy = Math.cos(rot[1]), sy = Math.sin(rot[1]);
    const cz = Math.cos(rot[2]), sz = Math.sin(rot[2]);
    const r00 = cy*cz + sy*sx*sz, r01 = -cy*sz + sy*sx*cz, r02 = sy*cx;
    const r10 = cx*sz,            r11 = cx*cz,             r12 = -sx;
    const r20 = -sy*cz + cy*sx*sz, r21 = sy*sz + cy*sx*cz, r22 = cy*cx;
    return new Float32Array([
      r00 * scl[0], r10 * scl[0], r20 * scl[0], 0,
      r01 * scl[1], r11 * scl[1], r21 * scl[1], 0,
      r02 * scl[2], r12 * scl[2], r22 * scl[2], 0,
      pos[0], pos[1], pos[2], 1,
    ]);
  },
  project(vp, p, w, h) {
    const x = vp[0]*p[0] + vp[4]*p[1] + vp[8]*p[2]  + vp[12];
    const y = vp[1]*p[0] + vp[5]*p[1] + vp[9]*p[2]  + vp[13];
    const z = vp[2]*p[0] + vp[6]*p[1] + vp[10]*p[2] + vp[14];
    const pw = vp[3]*p[0] + vp[7]*p[1] + vp[11]*p[2] + vp[15];
    if (pw <= 0.001) return { visible: false, x: 0, y: 0 };
    const nx = x / pw, ny = y / pw, nz = z / pw;
    return {
      visible: nx >= -0.96 && nx <= 0.96 && ny >= -0.96 && ny <= 0.96 && nz >= -1 && nz <= 1,
      x: (nx * 0.5 + 0.5) * w,
      y: (-ny * 0.5 + 0.5) * h,
    };
  },
};

function computeSmoothNormals(pos, idx) {
  const norm = new Float32Array(pos.length);
  for (let i = 0; i < idx.length; i += 3) {
    const ia = idx[i] * 3, ib = idx[i + 1] * 3, ic = idx[i + 2] * 3;
    const abx = pos[ib] - pos[ia], aby = pos[ib + 1] - pos[ia + 1], abz = pos[ib + 2] - pos[ia + 2];
    const acx = pos[ic] - pos[ia], acy = pos[ic + 1] - pos[ia + 1], acz = pos[ic + 2] - pos[ia + 2];
    const nx = aby * acz - abz * acy;
    const ny = abz * acx - abx * acz;
    const nz = abx * acy - aby * acx;
    norm[ia] += nx; norm[ia + 1] += ny; norm[ia + 2] += nz;
    norm[ib] += nx; norm[ib + 1] += ny; norm[ib + 2] += nz;
    norm[ic] += nx; norm[ic + 1] += ny; norm[ic + 2] += nz;
  }
  for (let i = 0; i < norm.length; i += 3) {
    const l = Math.hypot(norm[i], norm[i + 1], norm[i + 2]) || 1;
    norm[i] /= l; norm[i + 1] /= l; norm[i + 2] /= l;
  }
  return norm;
}

function mergeTransformedGeos(entries) {
  let vTotal = 0, iTotal = 0;
  for (const e of entries) { vTotal += e.geo.pos.length / 3; iTotal += e.geo.idx.length; }
  const verts = new Float32Array(vTotal * 8);
  const idx = new Uint16Array(iTotal);
  let vCursor = 0, iCursor = 0;
  for (const e of entries) {
    const g = e.geo;
    const hasXform = Boolean(e.pos || e.rot || e.scl);
    const scl = e.scl || [1, 1, 1];
    const M = hasXform ? m4.compose(e.pos || [0,0,0], e.rot || [0,0,0], scl) : null;
    const N = hasXform ? m4.compose([0,0,0], e.rot || [0,0,0], [1/scl[0], 1/scl[1], 1/scl[2]]) : null;
    const nVerts = g.pos.length / 3;
    for (let k = 0; k < nVerts; k++) {
      const p3 = k * 3, u2 = k * 2, dst = (vCursor + k) * 8;
      let px = g.pos[p3], py = g.pos[p3 + 1], pz = g.pos[p3 + 2];
      let nx = g.norm[p3], ny = g.norm[p3 + 1], nz = g.norm[p3 + 2];
      if (M) {
        const tx = M[0]*px + M[4]*py + M[8]*pz  + M[12];
        const ty = M[1]*px + M[5]*py + M[9]*pz  + M[13];
        const tz = M[2]*px + M[6]*py + M[10]*pz + M[14];
        px = tx; py = ty; pz = tz;
        const rnx = N[0]*nx + N[4]*ny + N[8]*nz;
        const rny = N[1]*nx + N[5]*ny + N[9]*nz;
        const rnz = N[2]*nx + N[6]*ny + N[10]*nz;
        const nl = Math.hypot(rnx, rny, rnz) || 1;
        nx = rnx / nl; ny = rny / nl; nz = rnz / nl;
      }
      verts[dst]     = px; verts[dst + 1] = py; verts[dst + 2] = pz;
      verts[dst + 3] = nx; verts[dst + 4] = ny; verts[dst + 5] = nz;
      verts[dst + 6] = g.uv[u2]; verts[dst + 7] = g.uv[u2 + 1];
    }
    for (let k = 0; k < g.idx.length; k++) idx[iCursor + k] = g.idx[k] + vCursor;
    vCursor += nVerts;
    iCursor += g.idx.length;
  }
  return { verts, idx, tris: iTotal / 3 };
}

function catmullRomSample(ctrl, segs) {
  const n = ctrl.length, out = [];
  for (let i = 0; i <= segs; i++) {
    const s = (i / segs) * (n - 1);
    const k = Math.min(n - 2, Math.floor(s));
    const t = s - k, t2 = t * t, t3 = t2 * t;
    const p0 = ctrl[Math.max(0, k - 1)], p1 = ctrl[k], p2 = ctrl[k + 1], p3 = ctrl[Math.min(n - 1, k + 2)];
    out.push([
      0.5 * ((2*p1[0]) + (-p0[0]+p2[0])*t + (2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*t2 + (-p0[0]+3*p1[0]-3*p2[0]+p3[0])*t3),
      0.5 * ((2*p1[1]) + (-p0[1]+p2[1])*t + (2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*t2 + (-p0[1]+3*p1[1]-3*p2[1]+p3[1])*t3),
      0.5 * ((2*p1[2]) + (-p0[2]+p2[2])*t + (2*p0[2]-5*p1[2]+4*p2[2]-p3[2])*t2 + (-p0[2]+3*p1[2]-3*p2[2]+p3[2])*t3),
    ]);
  }
  return out;
}

function buildLoftedTorso({ scale = 1, yShift = 0, radialSegs = 56, heightSegs = 32 } = {}) {
  const pos = [], uv = [], idx = [];
  const profile = (v) => {
    const yBase = lerp(0.24, 0.878, v) + yShift;
    let rx, rz;
    if (v < 0.36) {
      const t = v / 0.36;
      rx = lerp(0.256, 0.230, Math.sin(t * Math.PI * 0.5));
      rz = lerp(0.152, 0.140, t);
    } else if (v < 0.74) {
      const t = (v - 0.36) / 0.38;
      rx = lerp(0.230, 0.248, smoothstep(0, 1, t));
      rz = lerp(0.140, 0.146, smoothstep(0, 1, t));
    } else if (v < 0.90) {
      const t = (v - 0.74) / 0.16;
      rx = lerp(0.248, 0.184, smoothstep(0, 1, t));
      rz = lerp(0.146, 0.124, smoothstep(0, 1, t));
    } else {
      const t = (v - 0.90) / 0.10;
      rx = lerp(0.184, 0.102, smoothstep(0, 1, t));
      rz = lerp(0.124, 0.098, smoothstep(0, 1, t));
    }
    return { yBase, rx: rx * scale, rz: rz * scale };
  };
  for (let iy = 0; iy <= heightSegs; iy++) {
    const v = iy / heightSegs;
    const { yBase, rx, rz } = profile(v);
    const hemInf = Math.pow(1 - v, 2.2);
    const chestInf = Math.exp(-Math.pow((v - 0.68) / 0.18, 2));
    for (let ix = 0; ix <= radialSegs; ix++) {
      const u = ix / radialSegs, th = u * Math.PI * 2;
      const sinT = Math.sin(th), cosT = Math.cos(th);
      const drape = Math.cos(th * 5) * 0.004 * hemInf * scale;
      const chest = Math.max(0, cosT) * 0.009 * chestInf * scale;
      const spine = -Math.pow(Math.max(0, -cosT), 3) * 0.011 * (1 - hemInf) * scale;
      const groove = -Math.exp(-Math.pow(Math.min(Math.abs(th), Math.abs(th - Math.PI * 2)) / 0.06, 2)) * 0.004 * scale;
      const sq = 0.87;
      const xDir = Math.sign(sinT) * Math.pow(Math.abs(sinT), sq);
      const zDir = Math.sign(cosT) * Math.pow(Math.abs(cosT), sq);
      const rMod = 1 + drape * 3.5;
      const rearDrop = Math.pow(Math.max(0, -cosT), 1.7) * 0.052 * hemInf * scale;
      pos.push(xDir * rx * rMod, yBase - rearDrop, zDir * rz * rMod + chest + spine + groove);
      uv.push(u * 3.0, v * 2.4);
    }
  }
  const stride = radialSegs + 1;
  for (let iy = 0; iy < heightSegs; iy++) {
    for (let ix = 0; ix < radialSegs; ix++) {
      const a = iy * stride + ix, b = a + 1, c = (iy + 1) * stride + ix + 1, d = (iy + 1) * stride + ix;
      idx.push(a, b, c, a, c, d);
    }
  }
  const pf = new Float32Array(pos), ii = new Uint16Array(idx);
  return { pos: pf, norm: computeSmoothNormals(pf, ii), uv: new Float32Array(uv), idx: ii };
}

function buildLoftedSleeve(side = 1, { tubularSegs = 26, radialSegs = 22 } = {}) {
  const pts = catmullRomSample([
    [side * 0.118, 0.812, -0.008],
    [side * 0.205, 0.758, -0.005],
    [side * 0.258, 0.632, 0.014],
    [side * 0.284, 0.490, 0.044],
    [side * 0.294, 0.340, 0.072],
  ], tubularSegs);
  const pos = [], uv = [], idx = [];
  for (let i = 0; i <= tubularSegs; i++) {
    const t = i / tubularSegs, p = pts[i];
    const prev = pts[Math.max(0, i - 1)], next = pts[Math.min(tubularSegs, i + 1)];
    let tx = next[0] - prev[0], ty = next[1] - prev[1], tz = next[2] - prev[2];
    const tl = Math.hypot(tx, ty, tz) || 1; tx /= tl; ty /= tl; tz /= tl;
    const ref = [0, 0, 1];
    let nx = ty * ref[2] - tz * ref[1], ny = tz * ref[0] - tx * ref[2], nz = tx * ref[1] - ty * ref[0];
    const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
    const bx = ty * nz - tz * ny, by = tz * nx - tx * nz, bz = tx * ny - ty * nx;

    const shoulderBlend = smoothstep(0.0, 0.26, t);
    const bicepToWrist = lerp(0.072, 0.052, smoothstep(0.20, 1.0, t));
    const elbow = Math.exp(-Math.pow((t - 0.62) / 0.13, 2)) * 0.006;
    const rad = lerp(0.056, bicepToWrist, shoulderBlend) + elbow;
    const depthR = lerp(0.88, 0.98, t);

    for (let j = 0; j <= radialSegs; j++) {
      const u = j / radialSegs, phi = u * Math.PI * 2;
      const ca = Math.cos(phi) * rad, sa = Math.sin(phi) * rad * depthR;
      pos.push(p[0] + nx * ca + bx * sa, p[1] + ny * ca + by * sa, p[2] + nz * ca + bz * sa);
      uv.push(u * 1.4, t * 2.2);
    }
  }
  const stride = radialSegs + 1;
  for (let i = 0; i < tubularSegs; i++) {
    for (let j = 0; j < radialSegs; j++) {
      const a = i * stride + j, b = a + 1, c = (i + 1) * stride + j + 1, d = (i + 1) * stride + j;
      idx.push(a, c, b, a, d, c);
    }
  }
  const cuffStart = tubularSegs * stride, endP = pts[tubularSegs], capIdx = pos.length / 3;
  pos.push(endP[0], endP[1] + 0.015, endP[2] - 0.005);
  uv.push(0.5, 1);
  for (let j = 0; j < radialSegs; j++) idx.push(cuffStart + j, cuffStart + j + 1, capIdx);

  const pf = new Float32Array(pos), ii = new Uint16Array(idx);
  return { pos: pf, norm: computeSmoothNormals(pf, ii), uv: new Float32Array(uv), idx: ii };
}

function buildStormHood({ scale = 1, segU = 30, segV = 22 } = {}) {
  const pos = [], uv = [], idx = [];
  for (let iv = 0; iv <= segV; iv++) {
    const v = iv / segV;
    const arch = Math.sin(v * Math.PI);
    const yBase = lerp(0.885, 1.115, Math.pow(v, 0.78));
    const widthR = lerp(0.106, 0.094, v) * (1 + 0.14 * arch) * scale;
    const backDepth = lerp(0.104, 0.142, Math.sin(v * Math.PI * 0.82)) * scale;
    const frontReach = lerp(0.068, 0.108, smoothstep(0.25, 1, v)) * scale;
    for (let iu = 0; iu <= segU; iu++) {
      const u = iu / segU, alpha = lerp(-Math.PI * 0.70, Math.PI * 0.70, u);
      const x = Math.sin(alpha) * widthR, cosA = Math.cos(alpha);
      const z = cosA >= 0 ? -cosA * backDepth - 0.016 : -cosA * frontReach - 0.016 + 0.024 * v;
      const dome = Math.max(0, Math.cos(alpha * 0.7)) * 0.026 * Math.sin(lerp(0.15, Math.PI * 0.88, v));
      const browDrop = v > 0.86 ? (v - 0.86) * 0.04 * Math.max(0, -cosA) : 0;
      pos.push(x, yBase + dome - browDrop, z);
      uv.push(u * 1.6, v * 1.4);
    }
  }
  const stride = segU + 1;
  for (let iv = 0; iv < segV; iv++) {
    for (let iu = 0; iu < segU; iu++) {
      const a = iv * stride + iu, b = a + 1, c = (iv + 1) * stride + iu + 1, d = (iv + 1) * stride + iu;
      idx.push(a, c, b, a, d, c);
    }
  }
  const pf = new Float32Array(pos), ii = new Uint16Array(idx);
  return { pos: pf, norm: computeSmoothNormals(pf, ii), uv: new Float32Array(uv), idx: ii };
}

function buildLathe(pts, segs = 40) {
  const pos = [], uv = [], idx = [];
  const n = pts.length, yMin = pts[0][1], ySpan = (pts[n - 1][1] - yMin) || 1;
  for (let i = 0; i <= segs; i++) {
    const u = i / segs, phi = u * Math.PI * 2, s = Math.sin(phi), c = Math.cos(phi);
    for (let j = 0; j < n; j++) {
      const [r, y] = pts[j];
      pos.push(r * s, y, r * c);
      uv.push(u, (y - yMin) / ySpan);
    }
  }
  for (let i = 0; i < segs; i++) {
    for (let j = 0; j < n - 1; j++) {
      const a = i * n + j, b = (i + 1) * n + j, c = b + 1, d = a + 1;
      idx.push(a, b, d, b, c, d);
    }
  }
  const pf = new Float32Array(pos), ii = new Uint16Array(idx);
  return { pos: pf, norm: computeSmoothNormals(pf, ii), uv: new Float32Array(uv), idx: ii };
}

function buildTube(ctrl, radius = 0.005, segs = 22, radial = 8, closed = false) {
  const pts = closed ? ctrl : catmullRomSample(ctrl, segs);
  const n = pts.length, pos = [], uv = [], idx = [];
  for (let i = 0; i < n; i++) {
    const prev = pts[Math.max(0, i - 1)], next = pts[Math.min(n - 1, i + 1)];
    let tx = next[0] - prev[0], ty = next[1] - prev[1], tz = next[2] - prev[2];
    const tl = Math.hypot(tx, ty, tz) || 1; tx /= tl; ty /= tl; tz /= tl;
    const up = Math.abs(ty) < 0.9 ? [0, 1, 0] : [1, 0, 0];
    let bx = ty * up[2] - tz * up[1], by = tz * up[0] - tx * up[2], bz = tx * up[1] - ty * up[0];
    const bl = Math.hypot(bx, by, bz) || 1; bx /= bl; by /= bl; bz /= bl;
    const nx = by * tz - bz * ty, ny = bz * tx - bx * tz, nz = bx * ty - by * tx;
    for (let j = 0; j <= radial; j++) {
      const a = (j / radial) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
      pos.push(
        pts[i][0] + (bx * ca + nx * sa) * radius,
        pts[i][1] + (by * ca + ny * sa) * radius,
        pts[i][2] + (bz * ca + nz * sa) * radius,
      );
      uv.push(j / radial, i / Math.max(1, n - 1));
    }
  }
  const stride = radial + 1;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < radial; j++) {
      const a = i * stride + j, b = (i + 1) * stride + j, c = b + 1, d = a + 1;
      idx.push(a, b, d, b, c, d);
    }
  }
  const pf = new Float32Array(pos), ii = new Uint16Array(idx);
  return { pos: pf, norm: computeSmoothNormals(pf, ii), uv: new Float32Array(uv), idx: ii };
}

function buildSculptedSlab(w, h, d) {
  const hw = w / 2, hh = h / 2, hd = d / 2;
  const faces = [
    [[0,0,1], [[-hw,-hh,hd],[hw,-hh,hd],[hw,hh,hd],[-hw,hh,hd]]],
    [[0,0,-1], [[hw,-hh,-hd],[-hw,-hh,-hd],[-hw,hh,-hd],[hw,hh,-hd]]],
    [[1,0,0], [[hw,-hh,hd],[hw,-hh,-hd],[hw,hh,-hd],[hw,hh,hd]]],
    [[-1,0,0], [[-hw,-hh,-hd],[-hw,-hh,hd],[-hw,hh,hd],[-hw,hh,-hd]]],
    [[0,1,0], [[-hw,hh,hd],[hw,hh,hd],[hw,hh,-hd],[-hw,hh,-hd]]],
    [[0,-1,0], [[-hw,-hh,-hd],[hw,-hh,-hd],[hw,-hh,hd],[-hw,-hh,hd]]],
  ];
  const pos = [], norm = [], uv = [], idx = [];
  let base = 0;
  for (const [n, verts] of faces) {
    for (let i = 0; i < 4; i++) {
      pos.push(...verts[i]); norm.push(...n);
      uv.push(i === 1 || i === 2 ? 1 : 0, i >= 2 ? 0 : 1);
    }
    idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
    base += 4;
  }
  return { pos: new Float32Array(pos), norm: new Float32Array(norm), uv: new Float32Array(uv), idx: new Uint16Array(idx) };
}

function buildVisorArch() {
  const segs = 18, pos = [], uv = [], idx = [];
  for (let i = 0; i <= segs; i++) {
    const u = i / segs, a = lerp(-Math.PI * 0.48, Math.PI * 0.48, u);
    const xIn = Math.sin(a) * 0.088, zIn = Math.cos(a) * 0.015 + 0.056;
    const xOut = Math.sin(a) * 0.098, zOut = Math.cos(a) * 0.068 + 0.062;
    const yArch = 1.116 + Math.cos(a) * 0.012;
    pos.push(xIn, yArch + 0.004, zIn, xOut, yArch - 0.010, zOut, xOut, yArch - 0.017, zOut, xIn, yArch - 0.003, zIn);
    uv.push(u, 0, u, 1, u, 1, u, 0);
  }
  for (let i = 0; i < segs; i++) {
    const b0 = i * 4, b1 = (i + 1) * 4;
    idx.push(b0, b0 + 1, b1 + 1, b0, b1 + 1, b1);
    idx.push(b0 + 1, b0 + 2, b1 + 2, b0 + 1, b1 + 2, b1 + 1);
    idx.push(b0 + 2, b0 + 3, b1 + 3, b0 + 2, b1 + 3, b1 + 2);
  }
  const pf = new Float32Array(pos), ii = new Uint16Array(idx);
  return { pos: pf, norm: computeSmoothNormals(pf, ii), uv: new Float32Array(uv), idx: ii };
}

function drawSeamTapeCanvas() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#8b9094'; ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = 'rgba(255,255,255,0.09)'; ctx.lineWidth = 1;
  for (let i = 0; i < 512; i += 8) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 512); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(512, i); ctx.stroke();
  }
  ctx.fillStyle = '#2d3136';
  for (const x of [96, 256, 416]) {
    ctx.fillRect(x - 10, 0, 20, 512);
    ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.strokeRect(x - 10, 0, 20, 512);
  }
  for (const y of [140, 340]) ctx.fillRect(0, y - 9, 512, 18);
  ctx.fillStyle = 'rgba(18,20,24,0.56)'; ctx.font = '600 13px monospace';
  ctx.fillText('SURCO 3L · 20.000 MM · 18 MM SEAM TAPE', 18, 122);
  ctx.fillText('VALDIVIA · LOTE 04 · 18.000 G/M²', 18, 322);
  return c;
}

function drawWovenLabelCanvas(sizeText, finishCode) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ecece7'; ctx.fillRect(0, 0, 512, 256);
  ctx.strokeStyle = '#141618'; ctx.lineWidth = 4; ctx.strokeRect(14, 14, 484, 228);
  // Signature maritime vermilion corner bar-tack stitches
  ctx.fillStyle = '#b82914';
  ctx.fillRect(24, 24, 20, 6); ctx.fillRect(468, 24, 20, 6);
  ctx.fillRect(24, 226, 20, 6); ctx.fillRect(468, 226, 20, 6);
  ctx.fillStyle = '#111214'; ctx.font = '700 34px Georgia, serif';
  ctx.fillText('SURCO · VALDIVIA', 36, 86);
  ctx.font = '600 20px monospace'; ctx.fillStyle = '#4e5258';
  ctx.fillText(`AUSTRO 04 · ${finishCode} · LOTE 04/60`, 36, 134);
  ctx.fillText('3L NYLON 40D · 20.000 MM · DWR C0', 36, 170);
  ctx.fillStyle = '#111214'; ctx.fillRect(394, 152, 82, 66);
  ctx.fillStyle = '#f5f5f2'; ctx.font = '700 34px monospace'; ctx.textAlign = 'center';
  ctx.fillText(sizeText, 435, 198);
  return c;
}

export function mountParkaViewer(canvas, stageFrame, {
  finish = 'obsidiana',
  size = 'M',
  anchorEls = [],
  onReady,
  onFallback,
} = {}) {
  const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const glOpts = {
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: true,
    powerPreference: 'default',
    failIfMajorPerformanceCaveat: false,
  };

  let gl = null;
  let glVersion = 0;
  try {
    gl = canvas.getContext('webgl2', glOpts);
    if (gl) glVersion = 2;
    else {
      gl = canvas.getContext('webgl', glOpts) || canvas.getContext('experimental-webgl', glOpts);
      if (gl) glVersion = 1;
    }
  } catch { gl = null; }

  if (!gl) {
    onFallback?.('webgl-unavailable');
    return null;
  }

  // Universal GLSL ES 1.00 PBR shader (100% WebGL 1 + WebGL 2 compatible)
  const vsSrc = `
    precision highp float;
    attribute vec3 aPos;
    attribute vec3 aNorm;
    attribute vec2 aUv;
    uniform mat4 uVP;
    uniform vec3 uOffset;
    varying vec3 vWorld;
    varying vec3 vNorm;
    varying vec2 vUv;
    void main() {
      vec3 wp = aPos + uOffset;
      vWorld = wp;
      vNorm = aNorm;
      vUv = aUv;
      gl_Position = uVP * vec4(wp, 1.0);
    }`;

  const fsSrc = `
    #ifdef GL_FRAGMENT_PRECISION_HIGH
    precision highp float;
    #else
    precision mediump float;
    #endif
    varying vec3 vWorld;
    varying vec3 vNorm;
    varying vec2 vUv;
    uniform vec3 uCamPos;
    uniform vec3 uColor;
    uniform float uRough;
    uniform float uMetal;
    uniform float uWeave;
    uniform float uUseTex;
    uniform float uHighlight;
    uniform float uShadowPlane;
    uniform sampler2D uTex;

    vec3 studioEnv(vec3 R, float rough) {
      float y = clamp(R.y * 0.5 + 0.5, 0.0, 1.0);
      vec3 base = mix(vec3(0.14, 0.15, 0.17), vec3(0.56, 0.57, 0.60), y);
      float k1 = smoothstep(0.56 - rough * 0.28, 0.96, dot(R, normalize(vec3(0.62, 0.58, 0.52))));
      float k2 = smoothstep(0.62 - rough * 0.28, 0.98, dot(R, normalize(vec3(-0.78, 0.42, -0.45))));
      float rim = smoothstep(0.68 - rough * 0.25, 0.98, dot(R, normalize(vec3(0.0, 0.35, -0.94))));
      return base + vec3(1.25, 1.22, 1.18) * k1 + vec3(0.72, 0.80, 0.94) * k2 + vec3(0.88, 0.88, 0.92) * rim;
    }

    vec3 evalLight(vec3 N, vec3 V, vec3 L, vec3 lc, vec3 baseCol, vec3 F, float metal, float rough, float specPow) {
      vec3 H = normalize(V + L);
      float ndl = max(dot(N, L), 0.0);
      float ndh = max(dot(N, H), 0.0);
      float spec = pow(ndh, specPow) * (0.28 + 0.88 * (1.0 - rough));
      vec3 diff = (1.0 - metal) * baseCol * 0.31831;
      return (diff + F * spec) * lc * ndl;
    }

    void main() {
      if (uShadowPlane > 0.5) {
        float d = length((vUv - 0.5) * 2.0);
        float umbra = smoothstep(0.46, 0.08, d) * 0.52;
        float penumbra = smoothstep(0.98, 0.22, d) * 0.24;
        gl_FragColor = vec4(0.0, 0.0, 0.0, clamp(umbra + penumbra, 0.0, 0.68));
        return;
      }

      vec3 N = normalize(vNorm);
      if (!gl_FrontFacing) N = -N;
      vec3 V = normalize(uCamPos - vWorld);

      vec3 baseCol = uUseTex > 0.5
        ? pow(max(texture2D(uTex, vUv).rgb, vec3(0.0001)), vec3(2.2))
        : pow(max(uColor, vec3(0.0001)), vec3(2.2));

      float rough = clamp(uRough, 0.10, 0.95);
      if (uWeave > 0.5) {
        float gx = abs(fract(vUv.x * 34.0) - 0.5);
        float gy = abs(fract(vUv.y * 34.0) - 0.5);
        float grid = smoothstep(0.42, 0.50, max(gx, gy));
        float micro = sin(vUv.x * 220.0) * sin(vUv.y * 220.0) * 0.028;
        baseCol *= (1.0 - grid * 0.065 + micro);
        rough = clamp(rough + grid * 0.07, 0.22, 0.94);
      }

      float metal = clamp(uMetal, 0.0, 1.0);
      vec3 F0 = mix(vec3(0.045), baseCol, metal);
      float NdotV = max(dot(N, V), 0.001);
      vec3 F = F0 + (1.0 - F0) * pow(1.0 - NdotV, 5.0);
      float specPow = mix(128.0, 14.0, rough * rough);

      // Dramatic darkroom studio lighting: crisp warm-neutral key, cool architectural fill, sculptural rim
      vec3 Lo = vec3(0.0);
      Lo += evalLight(N, V, normalize(vec3(2.3, 3.2, 2.9)),  vec3(1.65, 1.62, 1.58), baseCol, F, metal, rough, specPow);
      Lo += evalLight(N, V, normalize(vec3(-2.8, 1.6, 1.7)), vec3(0.72, 0.80, 0.94), baseCol, F, metal, rough, specPow);
      Lo += evalLight(N, V, normalize(vec3(-0.6, 2.5, -3.2)), vec3(1.15, 1.18, 1.24), baseCol, F, metal, rough, specPow);

      float ao = mix(0.82, 1.0, smoothstep(0.20, 0.62, vWorld.y));
      vec3 R = reflect(-V, N);
      vec3 envSpec = studioEnv(R, rough) * F * mix(0.95, 0.24, rough);
      vec3 envDiff = studioEnv(N, 0.9) * baseCol * (1.0 - metal) * 0.42 * ao;
      // Technical nylon grazing rim sheen so matte carbon black reads sculpturally in darkroom studio
      vec3 sheen = uWeave > 0.5 ? (baseCol * 0.55 + vec3(0.085, 0.088, 0.095)) * pow(1.0 - NdotV, 2.9) * 0.44 : vec3(0.0);

      vec3 col = Lo + envSpec + envDiff + sheen;
      if (uHighlight > 0.01) {
        float rim = pow(1.0 - NdotV, 1.8);
        col += vec3(0.88, 0.28, 0.16) * (0.12 + rim * 0.48) * uHighlight;
      }
      col = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);
      col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));
      gl_FragColor = vec4(col, 1.0);
    }`;

  const compile = (type, src) => {
    const s = gl.createShader(type);
    if (!s) return null;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      gl.deleteShader(s);
      return null;
    }
    return s;
  };

  const vs = compile(gl.VERTEX_SHADER, vsSrc);
  const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
  if (!vs || !fs) { onFallback?.('shader-error'); return null; }

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.bindAttribLocation(prog, 0, 'aPos');
  gl.bindAttribLocation(prog, 1, 'aNorm');
  gl.bindAttribLocation(prog, 2, 'aUv');
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { onFallback?.('link-error'); return null; }
  gl.useProgram(prog);

  const U = {};
  ['uVP','uOffset','uCamPos','uColor','uRough','uMetal','uWeave','uUseTex','uHighlight','uShadowPlane','uTex'].forEach((k) => {
    U[k] = gl.getUniformLocation(prog, k);
  });

  const dummyTex = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, dummyTex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([255, 255, 255, 255]));
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.uniform1i(U.uTex, 0);

  function makeTextureFromCanvas(c, repeat = false) {
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE);
    return tex;
  }

  let currentFinish = FINISHES[finish] ? finish : 'obsidiana';
  let currentSize = size;
  let inspectPart = null;
  let spin = false;
  let paused = false;

  const seamTapeTex = makeTextureFromCanvas(drawSeamTapeCanvas(), true);
  const labelTex = makeTextureFromCanvas(drawWovenLabelCanvas(currentSize, FINISHES[currentFinish].code), false);

  function refreshLabelTexture() {
    const c = drawWovenLabelCanvas(currentSize, FINISHES[currentFinish].code);
    gl.bindTexture(gl.TEXTURE_2D, labelTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
    gl.generateMipmap(gl.TEXTURE_2D);
  }

  let triTotal = 0;
  function uploadBatch(entries) {
    const merged = mergeTransformedGeos(entries);
    const vb = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vb);
    gl.bufferData(gl.ARRAY_BUFFER, merged.verts, gl.STATIC_DRAW);
    const ib = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, merged.idx, gl.STATIC_DRAW);
    triTotal += merged.tris;
    return { vb, ib, count: merged.idx.length };
  }

  const hemPts = [];
  for (let i = 0; i <= 44; i++) {
    const th = (i / 44) * Math.PI * 2, s = Math.sin(th), c = Math.cos(th);
    hemPts.push([
      Math.sign(s) * Math.pow(Math.abs(s), 0.87) * 0.257,
      0.24 - Math.pow(Math.max(0, -c), 1.7) * 0.052,
      Math.sign(c) * Math.pow(Math.abs(c), 0.87) * 0.153,
    ]);
  }

  const snapGeo = buildLathe([[0,0],[0.011,0],[0.011,0.004],[0.0085,0.0066],[0.0044,0.0062],[0,0.0062]], 22);
  const cuffRivetGeo = buildLathe([[0,0],[0.007,0],[0.007,0.004],[0.004,0.006],[0,0.006]], 16);
  const pocketBodyGeo = buildSculptedSlab(0.122, 0.138, 0.034);
  const pocketFlapGeo = buildSculptedSlab(0.128, 0.040, 0.040);
  const flapTrimGeo = buildSculptedSlab(0.120, 0.008, 0.008);
  const cuffTabGeo = buildSculptedSlab(0.032, 0.022, 0.082);

  const batches = [
    // 1. Soft studio contact shadow
    {
      part: '_shadow', shadow: true, explode: [0, 0, 0],
      gpu: uploadBatch([{
        geo: {
          pos: new Float32Array([-0.46, 0.0005, -0.46, 0.46, 0.0005, -0.46, 0.46, 0.0005, 0.46, -0.46, 0.0005, 0.46]),
          norm: new Float32Array([0,1,0, 0,1,0, 0,1,0, 0,1,0]),
          uv: new Float32Array([0,0, 1,0, 1,1, 0,1]),
          idx: new Uint16Array([0,1,2, 0,2,3]),
        },
      }]),
    },
    // 2-3. Architectural matte steel stand + interior mannequin neck core (eliminates hollow cylinder feel)
    {
      part: '_stand', role: 'standMetal', explode: [0, 0, 0],
      gpu: uploadBatch([
        { geo: buildLathe([[0,0],[0.178,0],[0.178,0.013],[0.165,0.020],[0.034,0.024],[0.020,0.034],[0.014,0.038],[0,0.038]], 44) },
        { geo: buildLathe([[0.012,0.034],[0.012,0.825],[0.022,0.838],[0,0.844]], 24) },
      ]),
    },
    {
      part: '_stand', role: 'neckCore', explode: [0, 0, 0],
      gpu: uploadBatch([
        { geo: buildTube([[-0.145,0.795,-0.010],[-0.08,0.832,-0.005],[0,0.846,0],[0.08,0.832,-0.005],[0.145,0.795,-0.010]], 0.012, 20, 10) },
        { geo: buildLathe([[0.001,0.845],[0.072,0.855],[0.068,0.945],[0.056,0.968],[0.001,0.974]], 30) },
      ]),
    },
    // 4-5. Outer torso shell + merged hem & raglan seam piping
    { part: 'cierre', role: 'shell', explode: [0, 0, 0], gpu: uploadBatch([{ geo: buildLoftedTorso({ scale: 1.0 }) }]) },
    {
      part: 'cierre', role: 'trim', explode: [0, 0, 0],
      gpu: uploadBatch([
        { geo: buildTube(hemPts, 0.005, 44, 8, true) },
        ...[-1, 1].map((side) => ({
          geo: buildTube([
            [side * 0.088, 0.876, 0.066], [side * 0.144, 0.816, 0.105],
            [side * 0.198, 0.732, 0.109], [side * 0.232, 0.652, 0.086],
          ], 0.0032, 16, 8),
        })),
      ]),
    },
    // 6-7. Internal 3L seam-taped membrane + dynamic Valdivia woven label
    { part: 'membrana', role: 'lining', tex: () => seamTapeTex, explode: [0, 0, -0.18], gpu: uploadBatch([{ geo: buildLoftedTorso({ scale: 0.945, yShift: 0.004 }) }]) },
    { part: 'membrana', role: 'label', tex: () => labelTex, explode: [0, 0, -0.18], gpu: uploadBatch([{ geo: buildSculptedSlab(0.090, 0.045, 0.004), pos: [0, 0.805, -0.092] }]) },
    // 8-13. Left & Right articulated raglan sleeves
    ...[-1, 1].flatMap((side) => [
      { part: 'mangas', role: 'shell', explode: [side * 0.095, 0.01, 0], gpu: uploadBatch([{ geo: buildLoftedSleeve(side) }]) },
      { part: 'mangas', role: 'trim', explode: [side * 0.095, 0.01, 0], gpu: uploadBatch([{ geo: cuffTabGeo, pos: [side * 0.300, 0.362, 0.070], rot: [0, 0, side * -0.08] }]) },
      { part: 'mangas', role: 'hardware', explode: [side * 0.095, 0.01, 0], gpu: uploadBatch([{ geo: cuffRivetGeo, pos: [side * 0.317, 0.362, 0.086], rot: [0, 0, side * -Math.PI / 2] }]) },
    ]),
    // 14-15. Storm collar + 3-panel hood (shell) & dark inner liner + chin guard + visor + drawcords (trim)
    {
      part: 'capucha', role: 'shell', explode: [0, 0.11, -0.03],
      gpu: uploadBatch([
        { geo: buildLathe([[0.102,0.858],[0.108,0.892],[0.112,0.942],[0.108,0.962],[0.099,0.962],[0.095,0.868]], 40) },
        { geo: buildStormHood({ scale: 1.0 }) },
      ]),
    },
    {
      part: 'capucha', role: 'trim', explode: [0, 0.11, -0.03],
      gpu: uploadBatch([
        { geo: buildLathe([[0.096,0.878],[0.100,0.958],[0.092,0.958],[0.090,0.878]], 32) },
        { geo: buildStormHood({ scale: 0.965, segU: 22, segV: 16 }) },
        { geo: buildTube([[0,0.905,-0.120],[0,1.015,-0.154],[0,1.114,-0.095],[0,1.124,0.008],[0,1.115,0.068]], 0.0034, 20, 8) },
        { geo: buildVisorArch() },
        ...[-1, 1].map((side) => ({
          geo: buildTube([[side*0.058,0.945,0.105],[side*0.066,0.865,0.142],[side*0.062,0.790,0.162]], 0.0036, 12, 8),
        })),
      ]),
    },
    // 16-18. Front storm placket, AquaGuard zip track, and merged hardware batch (pull + 6 snaps + 2 locks)
    { part: 'cierre', role: 'shell', explode: [0, 0, 0.12], gpu: uploadBatch([{ geo: buildSculptedSlab(0.048, 0.695, 0.016), pos: [0.005, 0.592, 0.156], rot: [-0.018, 0, 0] }]) },
    { part: 'cierre', role: 'trim', explode: [0, 0, 0.12], gpu: uploadBatch([{ geo: buildSculptedSlab(0.015, 0.705, 0.012), pos: [-0.022, 0.592, 0.156], rot: [-0.018, 0, 0] }]) },
    {
      part: 'cierre', role: 'hardware', explode: [0, 0, 0.12],
      gpu: uploadBatch([
        { geo: buildSculptedSlab(0.013, 0.038, 0.006), pos: [-0.022, 0.905, 0.164], rot: [0.22, 0, 0] },
        { geo: snapGeo, pos: [0.006, 0.910, 0.161], rot: [Math.PI / 2 - 0.04, 0, 0] },
        { geo: snapGeo, pos: [0.006, 0.790, 0.164], rot: [Math.PI / 2 - 0.02, 0, 0] },
        { geo: snapGeo, pos: [0.006, 0.665, 0.167], rot: [Math.PI / 2 - 0.01, 0, 0] },
        { geo: snapGeo, pos: [0.006, 0.540, 0.169], rot: [Math.PI / 2, 0, 0] },
        { geo: snapGeo, pos: [0.006, 0.415, 0.171], rot: [Math.PI / 2 + 0.01, 0, 0] },
        { geo: snapGeo, pos: [0.006, 0.295, 0.173], rot: [Math.PI / 2 + 0.02, 0, 0] },
        { geo: snapGeo, pos: [-0.062, 0.812, 0.164], rot: [Math.PI / 2, 0, 0], scl: [0.76, 1.35, 0.76] },
        { geo: snapGeo, pos: [0.062, 0.812, 0.164], rot: [Math.PI / 2, 0, 0], scl: [0.76, 1.35, 0.76] },
      ]),
    },
    // 19-22. Cargo pockets, chest laser zip surround, chest pull, and SIGNATURE MARITIME VERMILION BAR-TACK STITCH!
    {
      part: 'bolsillos', role: 'shell', explode: [0, 0, 0.11],
      gpu: uploadBatch([-1, 1].flatMap((side) => [
        { geo: pocketBodyGeo, pos: [side * 0.138, 0.412, 0.138], rot: [0, side * 0.46, 0] },
        { geo: pocketFlapGeo, pos: [side * 0.142, 0.470, 0.144], rot: [0.08, side * 0.46, 0] },
      ])),
    },
    {
      part: 'bolsillos', role: 'trim', explode: [0, 0, 0.11],
      gpu: uploadBatch([
        { geo: buildSculptedSlab(0.026, 0.138, 0.012), pos: [0.116, 0.692, 0.141], rot: [0, 0.44, -0.05] },
        ...[-1, 1].map((side) => ({
          geo: flapTrimGeo, pos: [side * 0.148, 0.452, 0.161], rot: [0, side * 0.46, 0],
        })),
      ]),
    },
    { part: 'bolsillos', role: 'hardware', explode: [0, 0, 0.11], gpu: uploadBatch([{ geo: buildSculptedSlab(0.010, 0.028, 0.006), pos: [0.122, 0.740, 0.149], rot: [0, 0.44, 0] }]) },
    // Signature Signal Vermilion bar-tack stitch & cord aglet accent (ties 3D directly to brand physical identity!)
    {
      part: 'bolsillos', role: 'accent', explode: [0, 0, 0.11],
      gpu: uploadBatch([
        { geo: buildSculptedSlab(0.022, 0.005, 0.006), pos: [0.115, 0.766, 0.146], rot: [0, 0.44, -0.04] },
        { geo: buildSculptedSlab(0.018, 0.004, 0.005), pos: [-0.145, 0.486, 0.162], rot: [0, -0.46, 0] },
      ]),
    },
  ];

  // Camera state (gentle 0.14 rad entrance glide)
  const cam = {
    az: reducedMotion() ? STEPS[0].az : STEPS[0].az + 0.14, azT: STEPS[0].az,
    el: STEPS[0].el, elT: STEPS[0].el,
    zoom: STEPS[0].zoom, zoomT: STEPS[0].zoom,
    tx: STEPS[0].target[0], txT: STEPS[0].target[0],
    ty: STEPS[0].target[1], tyT: STEPS[0].target[1],
    tz: STEPS[0].target[2], tzT: STEPS[0].target[2],
    explode: 0, explodeT: 0,
  };

  const matProj = new Float32Array(16), matView = new Float32Array(16), matVP = new Float32Array(16);
  const eyeVec = new Float32Array(3), tgtVec = new Float32Array(3), offVec = new Float32Array(3);
  const standMetalRgb = new Float32Array([0.16, 0.17, 0.19]);
  const neckCoreRgb = new Float32Array([0.08, 0.085, 0.092]);
  const whiteRgb = new Float32Array([1, 1, 1]);

  function getMatParams(role, fin) {
    if (role === 'shell') return { col: fin.rgb, rough: 0.76, metal: 0.04, weave: 1 };
    if (role === 'trim') return { col: fin.trimRgb, rough: 0.48, metal: 0.08, weave: 0 };
    if (role === 'lining') return { col: fin.liningRgb, rough: 0.66, metal: 0.12, weave: 0 };
    if (role === 'hardware') return { col: fin.hwRgb, rough: fin.hwRough, metal: fin.hwMetal, weave: 0 };
    if (role === 'accent') return { col: fin.accentRgb, rough: 0.62, metal: 0.0, weave: 0 };
    if (role === 'standMetal') return { col: standMetalRgb, rough: 0.32, metal: 0.86, weave: 0 };
    if (role === 'neckCore') return { col: neckCoreRgb, rough: 0.90, metal: 0.0, weave: 0 };
    return { col: whiteRgb, rough: 0.88, metal: 0.0, weave: 0 };
  }

  function resizeGL() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const cw = Math.max(1, Math.round(rect.width || stageFrame.clientWidth || 500));
    const ch = Math.max(1, Math.round(rect.height || stageFrame.clientHeight || 500));
    const w = Math.max(1, Math.floor(cw * dpr));
    const h = Math.max(1, Math.floor(ch * dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl.viewport(0, 0, canvas.width, canvas.height);
    return { cw, ch };
  }

  function isSettled() {
    return (
      Math.abs(cam.az - cam.azT) < 0.0008 &&
      Math.abs(cam.el - cam.elT) < 0.0008 &&
      Math.abs(cam.zoom - cam.zoomT) < 0.0008 &&
      Math.abs(cam.tx - cam.txT) < 0.0008 &&
      Math.abs(cam.ty - cam.tyT) < 0.0008 &&
      Math.abs(cam.tz - cam.tzT) < 0.0008 &&
      Math.abs(cam.explode - cam.explodeT) < 0.001
    );
  }

  const STRIDE = 32;
  let rafId = 0, lastTs = 0, dragging = false, disposed = false;

  function bindBatch(gpu) {
    gl.bindBuffer(gl.ARRAY_BUFFER, gpu.vb);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, STRIDE, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, STRIDE, 12);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 2, gl.FLOAT, false, STRIDE, 24);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gpu.ib);
  }

  function renderScene(ts) {
    rafId = 0;
    if (disposed || paused || canvas.hidden || gl.isContextLost?.()) { lastTs = 0; return; }
    const now = typeof ts === 'number' ? ts : performance.now();
    const dt = lastTs ? clamp((now - lastTs) / 1000, 0.001, 0.05) : 1 / 60;
    lastTs = now;

    if (spin && !reducedMotion()) cam.azT += dt * 0.40;
    if (reducedMotion()) {
      cam.az = cam.azT; cam.el = cam.elT; cam.zoom = cam.zoomT;
      cam.tx = cam.txT; cam.ty = cam.tyT; cam.tz = cam.tzT; cam.explode = cam.explodeT;
    } else {
      const k = 1 - Math.exp(-9.5 * dt);
      cam.az += (cam.azT - cam.az) * k;
      cam.el += (cam.elT - cam.el) * k;
      cam.zoom += (cam.zoomT - cam.zoom) * k;
      cam.tx += (cam.txT - cam.tx) * k;
      cam.ty += (cam.tyT - cam.ty) * k;
      cam.tz += (cam.tzT - cam.tz) * k;
      cam.explode += (cam.explodeT - cam.explode) * k;
    }

    const { cw, ch } = resizeGL();
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);

    const aspect = canvas.width / Math.max(1, canvas.height);
    const baseDist = aspect < 0.9 ? 2.95 : 2.72;
    const dist = baseDist * clamp(cam.zoom, 0.42, 1.48);
    eyeVec[0] = cam.tx + dist * Math.cos(cam.el) * Math.sin(cam.az);
    eyeVec[1] = cam.ty + dist * Math.sin(cam.el);
    eyeVec[2] = cam.tz + dist * Math.cos(cam.el) * Math.cos(cam.az);
    tgtVec[0] = cam.tx; tgtVec[1] = cam.ty; tgtVec[2] = cam.tz;

    m4.perspInto(matProj, (32 * Math.PI) / 180, aspect, 0.05, 40);
    m4.lookAtInto(matView, eyeVec, tgtVec);
    m4.mulInto(matVP, matProj, matView);

    gl.useProgram(prog);
    gl.uniformMatrix4fv(U.uVP, false, matVP);
    gl.uniform3fv(U.uCamPos, eyeVec);

    const fin = FINISHES[currentFinish];
    for (let i = 0; i < batches.length; i++) {
      const b = batches[i];
      offVec[0] = b.explode[0] * cam.explode;
      offVec[1] = b.explode[1] * cam.explode;
      offVec[2] = b.explode[2] * cam.explode;
      gl.uniform3fv(U.uOffset, offVec);
      bindBatch(b.gpu);

      if (b.shadow) {
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.depthMask(false);
        gl.uniform1f(U.uShadowPlane, 1.0);
        gl.uniform1f(U.uUseTex, 0.0);
        gl.bindTexture(gl.TEXTURE_2D, dummyTex);
        gl.drawElements(gl.TRIANGLES, b.gpu.count, gl.UNSIGNED_SHORT, 0);
        gl.depthMask(true);
        gl.disable(gl.BLEND);
        continue;
      }

      const mp = getMatParams(b.role, fin);
      gl.uniform1f(U.uShadowPlane, 0.0);
      gl.uniform3fv(U.uColor, mp.col);
      gl.uniform1f(U.uRough, mp.rough);
      gl.uniform1f(U.uMetal, mp.metal);
      gl.uniform1f(U.uWeave, mp.weave);
      gl.uniform1f(U.uHighlight, inspectPart && b.part === inspectPart ? 1.0 : 0.0);
      if (b.tex) {
        gl.bindTexture(gl.TEXTURE_2D, b.tex());
        gl.uniform1f(U.uUseTex, 1.0);
      } else {
        gl.bindTexture(gl.TEXTURE_2D, dummyTex);
        gl.uniform1f(U.uUseTex, 0.0);
      }
      gl.drawElements(gl.TRIANGLES, b.gpu.count, gl.UNSIGNED_SHORT, 0);
    }

    const topClear = cw < 440 ? 78 : 58;
    for (let i = 0; i < anchorEls.length; i++) {
      const btn = anchorEls[i];
      const spec = PART_SPECS[btn.dataset.part];
      const p = m4.project(matVP, spec.anchor, cw, ch);
      const safe = p.visible && p.x > 26 && p.x < cw - 26 && p.y > topClear && p.y < ch - 96;
      if (!safe) {
        btn.hidden = true;
      } else {
        btn.hidden = false;
        btn.style.left = `${p.x.toFixed(1)}px`;
        btn.style.top = `${p.y.toFixed(1)}px`;
      }
    }

    if ((spin && !reducedMotion()) || dragging || !isSettled()) {
      rafId = requestAnimationFrame(renderScene);
    } else {
      lastTs = 0;
    }
  }

  function requestRender() {
    if (!disposed && !rafId && !paused && !canvas.hidden) rafId = requestAnimationFrame(renderScene);
  }

  // Orbit pointer & keyboard controls (touch-action: pan-y safe)
  let ptrId = null, dragMode = 'idle', sx = 0, sy = 0, lx = 0, ly = 0;
  canvas.addEventListener('pointerdown', (e) => {
    if (e.isPrimary === false || e.button !== 0) return;
    dragging = true; ptrId = e.pointerId;
    dragMode = e.pointerType === 'touch' ? 'pending' : 'orbit';
    sx = lx = e.clientX; sy = ly = e.clientY;
    if (dragMode === 'orbit') { try { canvas.setPointerCapture(ptrId); } catch {} }
  }, { passive: true });

  canvas.addEventListener('pointermove', (e) => {
    if (!dragging || e.pointerId !== ptrId) return;
    const dx = e.clientX - lx, dy = e.clientY - ly;
    if (dragMode === 'pending') {
      if (Math.hypot(e.clientX - sx, e.clientY - sy) < 6) return;
      if (Math.abs(e.clientY - sy) > Math.abs(e.clientX - sx)) { dragging = false; dragMode = 'idle'; return; }
      dragMode = 'orbit';
      try { canvas.setPointerCapture(ptrId); } catch {}
    }
    lx = e.clientX; ly = e.clientY;
    cam.azT -= dx * 0.0085;
    cam.elT = clamp(cam.elT + dy * 0.006, -0.22, 0.72);
    requestRender();
  }, { passive: true });

  const endDrag = (e) => {
    if (!dragging || (e.pointerId !== undefined && e.pointerId !== ptrId)) return;
    dragging = false; dragMode = 'idle';
    try { canvas.releasePointerCapture(ptrId); } catch {}
  };
  canvas.addEventListener('pointerup', endDrag, { passive: true });
  canvas.addEventListener('pointercancel', endDrag, { passive: true });

  canvas.addEventListener('wheel', (e) => {
    if (!(e.ctrlKey || e.metaKey)) return;
    e.preventDefault();
    cam.zoomT = clamp(cam.zoomT * Math.exp(clamp(e.deltaY, -120, 120) * 0.002), 0.42, 1.45);
    requestRender();
  }, { passive: false });

  canvas.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); cam.azT -= 0.24; requestRender(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); cam.azT += 0.24; requestRender(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); cam.elT = clamp(cam.elT + 0.14, -0.22, 0.72); requestRender(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); cam.elT = clamp(cam.elT - 0.14, -0.22, 0.72); requestRender(); }
    else if (e.key === '+' || e.key === '=') { e.preventDefault(); cam.zoomT = clamp(cam.zoomT * 0.88, 0.42, 1.45); requestRender(); }
    else if (e.key === '-' || e.key === '_') { e.preventDefault(); cam.zoomT = clamp(cam.zoomT * 1.14, 0.42, 1.45); requestRender(); }
  });

  if ('ResizeObserver' in window) {
    new ResizeObserver(() => requestRender()).observe(stageFrame);
  }
  window.addEventListener('resize', requestRender, { passive: true });
  window.addEventListener('load', requestRender, { passive: true });
  window.addEventListener('pageshow', requestRender, { passive: true });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) requestRender(); });
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); onFallback?.('context-lost'); });

  renderScene(performance.now());
  requestRender();

  onReady?.({ glVersion, drawCalls: batches.length, triangles: Math.round(triTotal) });

  return {
    setFinish(id) {
      if (!FINISHES[id]) return;
      currentFinish = id;
      refreshLabelTexture();
      requestRender();
    },
    setSize(nextSize) {
      if (!nextSize) return;
      currentSize = String(nextSize).toUpperCase();
      refreshLabelTexture();
      requestRender();
    },
    setHighlight(partId) {
      inspectPart = partId || null;
      requestRender();
    },
    setSpin(next) {
      spin = Boolean(next);
      requestRender();
    },
    setPaused(next) {
      paused = Boolean(next);
      if (!paused) requestRender();
    },
    setPose(pose = {}, instant = false) {
      if (pose.az !== undefined) cam.azT = pose.az;
      if (pose.el !== undefined) cam.elT = pose.el;
      if (pose.zoom !== undefined) cam.zoomT = pose.zoom;
      if (pose.target) { cam.txT = pose.target[0]; cam.tyT = pose.target[1]; cam.tzT = pose.target[2]; }
      if (pose.explode !== undefined) cam.explodeT = pose.explode;
      if (instant || reducedMotion()) {
        cam.az = cam.azT; cam.el = cam.elT; cam.zoom = cam.zoomT;
        cam.tx = cam.txT; cam.ty = cam.tyT; cam.tz = cam.tzT; cam.explode = cam.explodeT;
      }
      requestRender();
    },
    render: requestRender,
    dispose() { disposed = true; if (rafId) cancelAnimationFrame(rafId); },
  };
}
