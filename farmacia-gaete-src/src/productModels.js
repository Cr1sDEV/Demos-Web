import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

const pi = Math.PI
const white = '#fff8ec',
  ivory = '#f4e6d0',
  mint = '#25c1ae',
  sea = '#099482',
  blue = '#6bc6eb',
  apricot = '#ff996b',
  coral = '#fa7866',
  sun = '#ffbb26',
  leaf = '#55ac36'
const plastic = (color, roughness = 0.27, metalness = 0.02, options = {}) =>
  new T.MeshStandardMaterial({ color, roughness, metalness, ...options })
const clear = (color, opacity) =>
  plastic(color, 0.14, 0.09, { transparent: true, opacity, side: T.DoubleSide, depthWrite: false })
const steel = () => plastic('#c7d4dd', 0.22, 0.83)
function add(parent, geometry, finish, x = 0, y = 0, z = 0) {
  const part = new T.Mesh(geometry, typeof finish === 'string' ? plastic(finish) : finish)
  part.position.set(x, y, z)
  parent.add(part)
  return part
}
function group(parent, x = 0, y = 0, z = 0) {
  const node = new T.Group()
  node.position.set(x, y, z)
  parent.add(node)
  return node
}
function block(p, c, x, y, z, w, h, d, r = 0.06) {
  return add(p, new RoundedBoxGeometry(w, h, d, 3, r), c, x, y, z)
}
function oval(p, c, x, y, z, w, h, d) {
  const shape = add(p, new T.SphereGeometry(1, 40, 24), c, x, y, z)
  shape.scale.set(w, h, d)
  return shape
}
function path(p, c, points, r) {
  const spline = new T.CatmullRomCurve3(points.map((v) => new T.Vector3(...v)))
  return add(p, new T.TubeGeometry(spline, Math.max(24, points.length * 5), r, 14, false), c)
}
function ring(p, c, x, y, z, r, width) {
  return add(p, new T.TorusGeometry(r, width, 16, 72), c, x, y, z)
}
function turned(p, c, points, x = 0, y = 0, z = 0) {
  return add(
    p,
    new T.LatheGeometry(
      points.map(([r, h]) => new T.Vector2(r, h)),
      80,
    ),
    c,
    x,
    y,
    z,
  )
}
function cylinder(p, c, x, y, z, r, height, fillet = 0.025) {
  const f = Math.min(fillet, height * 0.49, r * 0.8),
    h = height / 2
  return turned(
    p,
    c,
    [
      [0, -h],
      [r - f, -h],
      [r - f * 0.29, -h + f * 0.29],
      [r, -h + f],
      [r, h - f],
      [r - f * 0.29, h - f * 0.29],
      [r - f, h],
      [0, h],
    ],
    x,
    y,
    z,
  )
}
function basRelief(p, shape, finish, x, y, z, depth = 0.04, bevel = 0.015) {
  return add(
    p,
    new T.ExtrudeGeometry(shape, {
      depth,
      bevelSegments: 4,
      bevelSize: bevel,
      bevelThickness: bevel,
      curveSegments: 22,
    }),
    finish,
    x,
    y,
    z,
  )
}
function decal(p, c, kind, x, y, z, scale = 1) {
  const curve = new T.Shape()
  if (kind === 'heart') {
    curve.moveTo(0, 0.18)
    curve.bezierCurveTo(-0.28, 0.61, -0.82, 0.11, 0, -0.42)
    curve.bezierCurveTo(0.82, 0.11, 0.28, 0.61, 0, 0.18)
  } else if (kind === 'drop') {
    curve.moveTo(0, 0.54)
    curve.bezierCurveTo(-0.05, 0.34, -0.7, -0.39, 0, -0.41)
    curve.bezierCurveTo(0.7, -0.39, 0.05, 0.34, 0, 0.54)
  } else if (kind === 'tooth') {
    curve.moveTo(0, 0.32)
    curve.bezierCurveTo(-0.48, 0.54, -0.4, 0.12, -0.3, -0.1)
    curve.bezierCurveTo(-0.22, -0.61, -0.13, -0.45, -0.075, -0.2)
    curve.bezierCurveTo(0, 0.1, 0.08, -0.18, 0.11, -0.31)
    curve.bezierCurveTo(0.24, -0.71, 0.28, -0.15, 0.36, 0.06)
    curve.bezierCurveTo(0.46, 0.45, 0.25, 0.42, 0, 0.32)
  } else {
    curve.moveTo(0, -0.43)
    curve.quadraticCurveTo(-0.46, -0.06, 0, 0.58)
    curve.quadraticCurveTo(0.43, -0.06, 0, -0.43)
  }
  const piece = basRelief(p, curve, c, x, y, z, 0.026, 0.012)
  piece.scale.setScalar(scale)
  return piece
}

// A continuous shell with elliptical cross-sections, including the flat sealed ends of tubes.
function shell(p, material, profile) {
  const vertices = [],
    indices = [],
    sides = 64
  for (let i = 0; i < profile.length; i++) {
    const [y, rx, rz] = profile[i]
    for (let j = 0; j < sides; j++) {
      const angle = (j * 2 * pi) / sides
      vertices.push(rx * Math.sin(angle), y, rz * Math.cos(angle))
      if (i === 0) continue
      const a = (i - 1) * sides + j,
        b = (i - 1) * sides + ((j + 1) % sides)
      indices.push(a, b, a + sides, b, b + sides, a + sides)
    }
  }
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return add(p, geometry, material)
}
function caseModel(p) {
  block(p, sea, 0, 0.45, 0, 3.47, 0.13, 1.19)
  block(p, mint, 0, -0.47, 0, 3.6, 1.83, 1.32, 0.27)
  block(p, mint, 0, 0.82, 0, 3.6, 0.72, 1.32, 0.26)
  path(
    p,
    white,
    [
      [-0.71, 1.13, 0],
      [-0.69, 1.53, 0],
      [-0.56, 1.68, 0],
      [0, 1.71, 0],
      [0.56, 1.68, 0],
      [0.69, 1.53, 0],
      [0.71, 1.13, 0],
    ],
    0.115,
  )
  for (const sign of [-1, 1]) {
    block(p, ivory, sign * 1.09, 0.41, 0.68, 0.39, 0.6, 0.17, 0.075)
    block(p, white, sign * 1.09, 0.54, 0.728, 0.4, 0.31, 0.16, 0.065)
    block(p, sea, sign * 1.09, 0.46, -0.67, 0.58, 0.24, 0.13, 0.06)
    block(p, sea, sign * 0.71, 1.18, 0, 0.38, 0.09, 0.4, 0.04)
  }
  block(p, white, 0, -0.31, 0.665, 1.21, 0.414, 0.082, 0.04)
  block(p, white, 0, -0.31, 0.666, 0.414, 1.21, 0.08, 0.04)
  p.rotation.set(0.19, -0.44, 0)
}
function weave() {
  const n = 128,
    data = new Uint8Array(n * n * 4)
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const t = x % 12 < 4 || y % 12 < 4 ? 141 : 248
      data.set([t, t, t, 255], (x + y * n) * 4)
    }
  const tex = new T.DataTexture(data, n, n)
  tex.wrapS = tex.wrapT = T.RepeatWrapping
  tex.repeat.set(11, 6)
  tex.colorSpace = T.SRGBColorSpace
  tex.magFilter = T.LinearFilter
  tex.minFilter = T.LinearMipmapLinearFilter
  tex.generateMipmaps = true
  tex.needsUpdate = true
  return tex
}
function gauze(p) {
  const fabric = plastic('#ffeed4', 0.94, 0, { map: weave(), side: T.DoubleSide })
  const roll = group(p, -0.64, 0.1, 0)
  const coil = [],
    indices = []
  for (let i = 0; i <= 840; i++) {
    const t = i / 840,
      angle = (t - 1) * 14 * pi,
      r = 0.31 + t * 0.82
    for (const z of [-0.83, 0.83]) coil.push(r * Math.sin(angle), -r * Math.cos(angle), z)
  }
  for (let i = 1; i <= 70; i++) {
    const t = i / 70
    for (const z of [-0.83, 0.83])
      coil.push(t * 2.48, -1.13 + 0.13 * Math.sin(t * 6) ** 2 + 0.075 * t ** 6, z + t * t * 0.23)
  }
  const uv = []
  for (let i = 0; i < coil.length / 6; i++) {
    uv.push(i / 910, 0, i / 910, 1)
    const k = i * 2
    if (i) indices.push(k - 2, k, k - 1, k - 1, k, k + 1)
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(coil, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  add(roll, geo, fabric)
  for (let i = 0; i < 7; i++) {
    const angle = 0
    const strand = []
    for (let j = 0; j <= 68; j++) {
      const a = angle + (2 * pi * j) / 68,
        r = 0.31 + (i + j / 68) * 0.117
      strand.push([Math.sin(a) * r, -Math.cos(a) * r, 0.823])
    }
    path(roll, ivory, strand, 0.057)
  }
  cylinder(roll, plastic('#cbb497', 1), 0, 0, 0, 0.34, 1.58).rotation.x = pi / 2
  p.rotation.set(0.34, 0.59, -0.06)
}
function patchPair(p) {
  for (const side of [-1, 1]) {
    const band = group(p, 0, 0, side * 0.095)
    const s = new T.Shape()
    s.moveTo(-0.54, -1.48)
    s.lineTo(-0.54, 1.48)
    s.absarc(0, 1.48, 0.54, pi, 0, true)
    s.lineTo(0.54, -1.48)
    s.absarc(0, -1.48, 0.54, 0, -pi, true)
    basRelief(band, s, plastic('#f8b475', 0.59), 0, 0, -0.045, 0.09, 0.025)
    block(band, '#f2a663', 0, 0, 0.061, 0.9, 1.05, 0.078, 0.038)
    block(band, ivory, 0, 0, -0.07, 0.87, 1, 0.064, 0.03)
    for (let j = -3; j <= 3; j++)
      for (const x of [-0.32, 0, 0.32]) {
        if (Math.abs(j) < 1) continue
        const y = Math.sign(j) * (0.53 + Math.abs(j) * 0.32)
        oval(band, '#b97746', x, y, 0.073, 0.036, 0.036, 0.01)
      }
    band.rotation.z = -side * 0.77
  }
  p.rotation.x = 0.17
}
function scissors(p) {
  const metal = steel()
  for (const side of [-1, 1]) {
    const arm = group(p, 0, 0, side * 0.052)
    const blade = new T.Shape()
    blade.moveTo(-0.15, 0.23)
    blade.lineTo(-0.148, -1.41)
    blade.quadraticCurveTo(-0.15, -1.64, 0, -1.64)
    blade.quadraticCurveTo(0.18, -1.64, 0.18, -1.43)
    blade.lineTo(0.15, 0.23)
    blade.closePath()
    basRelief(arm, blade, metal, 0, 0, -0.034, 0.068, 0.027)
    path(
      arm,
      mint,
      [
        [0, 0.04, 0],
        [0, 0.33, 0],
        [0.1 * side, 0.65, 0],
        [0.26 * side, 0.72, 0],
      ],
      0.149,
    )
    const handle = ring(arm, mint, 0.44 * side, 1.13, 0, 0.46, 0.135)
    handle.scale.y = 1.27
    arm.rotation.z = -side * 0.15
  }
  cylinder(p, metal, 0, 0, 0.093, 0.147, 0.25).rotation.x = pi / 2
  oval(p, sea, 0, 0, 0.213, 0.076, 0.076, 0.013)
  p.rotation.set(0.09, -0.17, -0.62)
}
function soap(p) {
  const bottle = turned(p, plastic('#2bc99b', 0.2), [
    [0, -1.7],
    [0.72, -1.7],
    [0.86, -1.64],
    [0.93, -1.48],
    [0.93, 0.36],
    [0.88, 0.57],
    [0.73, 0.75],
    [0.41, 0.92],
    [0.32, 0.96],
    [0.32, 1.09],
    [0, 1.09],
  ])
  bottle.scale.z = 0.77
  cylinder(p, ivory, 0, 1.06, 0, 0.413, 0.32, 0.055)
  cylinder(p, white, 0, 1.36, 0, 0.162, 0.35)
  block(p, white, 0.23, 1.56, 0, 1.34, 0.19, 0.45, 0.09)
  block(p, white, 0.842, 1.49, 0, 0.2, 0.22, 0.35, 0.065)
  decal(p, white, 'drop', 0, -0.44, 0.72, 1.04)
  p.rotation.set(0.13, -0.31, 0)
}
function brush(p) {
  block(p, ivory, 0, -0.8, 0, 0.47, 2.78, 0.32, 0.16)
  oval(p, mint, 0, -0.72, 0.142, 0.171, 0.91, 0.065)
  path(
    p,
    ivory,
    [
      [0, 0.18, 0],
      [0, 0.64, -0.04],
      [0, 1.12, -0.18],
      [0, 1.75, -0.15],
    ],
    0.14,
  )
  block(p, white, 0, 1.59, -0.17, 0.47, 1.16, 0.27, 0.13)
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 9; j++) {
      const x = (i - 1.5) * 0.102,
        y = 1.15 + j * 0.111
      const h = 0.4 + 0.07 * Math.cos(j * 0.85) + Math.abs(x) * 0.53
      const c = j % 4 < 2 ? mint : white
      cylinder(p, c, x, y, h * 0.5 - 0.059, 0.047, h, 0.02).rotation.x = pi / 2
    }
  p.rotation.set(0.11, -0.92, -0.65)
}
function tube(p, solar) {
  const hue = solar ? sun : '#41cabb'
  cylinder(p, solar ? '#f48d15' : ivory, 0, -1.45, 0, 0.57, 0.48, 0.071)
  cylinder(p, solar ? '#ff9f29' : white, 0, -1.185, 0, 0.545, 0.09)
  shell(p, hue, [
    [-1.16, 0, 0],
    [-1.16, 0.59, 0.57],
    [-1.08, 0.67, 0.58],
    [-0.75, 0.73, 0.57],
    [0.1, 0.857, 0.51],
    [0.99, 0.952, 0.26],
    [1.46, 1, 0.047],
    [1.48, 0, 0],
  ])
  block(p, hue, 0, 1.52, 0, 2.02, 0.2, 0.085, 0.024)
  for (let i = -20; i <= 20; i++)
    block(p, solar ? '#ffce4c' : '#61d5c6', i * 0.048, 1.52, 0, 0.016, 0.18, 0.103, 0.004)
  if (solar) {
    oval(p, white, 0, 0.004, 0.53, 0.259, 0.26, 0.032)
    for (let i = 0; i < 10; i++) {
      const a = (2 * pi * i) / 10,
        x = 0.413 * Math.cos(a),
        y = 0.42 * Math.sin(a)
      const beam = block(p, white, x, y, 0.529 - 0.33 * x * x - 0.13 * y, 0.05, 0.17, 0.043, 0.02)
      beam.rotation.set(0.136, 0.61 * x, a - pi / 2)
    }
  } else {
    decal(p, white, 'tooth', 0, 0.21, 0.512, 0.92).rotation.x = -0.17
    shell(p, white, [
      [-1.16, 0.598, 0.58],
      [-1.08, 0.676, 0.589],
      [-0.78, 0.738, 0.58],
      [-0.56, 0.77, 0.567],
    ])
  }
  p.rotation.set(0.1, -0.26, solar ? -0.075 : -0.32)
}
function shampoo(p) {
  const shape = turned(p, plastic('#bd92db', 0.32), [
    [0, -1.5],
    [0.72, -1.5],
    [0.87, -1.44],
    [0.99, -1.16],
    [1.07, -0.54],
    [1.02, 0.12],
    [0.89, 0.57],
    [0.6, 1.01],
    [0.55, 1.07],
    [0, 1.07],
  ])
  shape.scale.z = 0.66
  turned(p, ivory, [
    [0, 1.05],
    [0.6, 1.05],
    [0.62, 1.1],
    [0.517, 1.54],
    [0.46, 1.59],
    [0, 1.59],
  ]).scale.z = 0.85
  oval(p, white, 0, 1.58, 0.342, 0.22, 0.033, 0.119)
  for (let i = 0; i < 6; i++) {
    const a = (i * pi) / 3
    oval(p, white, 0.268 * Math.cos(a), 0.268 * Math.sin(a) - 0.18, 0.683, 0.19, 0.19, 0.04)
  }
  oval(p, sun, 0, -0.18, 0.702, 0.165, 0.165, 0.046)
  p.rotation.set(0.105, -0.19, 0)
}
function bottle(p) {
  const glass = clear('#deeff4', 0.43)
  turned(p, glass, [
    [0, -1.8],
    [0.78, -1.8],
    [0.92, -1.72],
    [0.95, -1.6],
    [0.906, -0.5],
    [0.937, -0.18],
    [0.892, 0.077],
    [0.72, 0.321],
    [0.68, 0.49],
    [0.612, 0.49],
    [0.677, 0.321],
    [0.846, 0.044],
    [0.873, -0.19],
    [0.84, -0.51],
    [0.86, -1.56],
    [0.8, -1.685],
    [0, -1.685],
  ])
  cylinder(p, apricot, 0, 0.529, 0, 0.802, 0.48, 0.082)
  ring(p, '#ffb58f', 0, 0.399, 0, 0.797, 0.013).rotation.x = pi / 2
  turned(p, plastic('#ffdea8', 0.38), [
    [0, 0.756],
    [0.623, 0.76],
    [0.62, 0.838],
    [0.55, 0.975],
    [0.319, 1.123],
    [0.231, 1.28],
    [0.23, 1.491],
    [0.257, 1.57],
    [0.235, 1.737],
    [0.159, 1.826],
    [0, 1.864],
  ])
  decal(p, '#ff853f', 'heart', 0, -0.79, 0.906, 0.906)
  for (let i = 0; i < 6; i++)
    block(p, white, 0.699, -1.39 + i * 0.201, 0.578, i % 2 ? 0.12 : 0.22, 0.026, 0.02, 0.009).rotation.y =
      0.877
  p.rotation.set(0.142, -0.233, 0)
}
function pacifier(p) {
  turned(p, plastic('#ffe2a9', 0.35), [
    [0, -0.16],
    [0.381, -0.15],
    [0.326, 0.173],
    [0.3, 0.513],
    [0.462, 0.9],
    [0.47, 1.246],
    [0.39, 1.43],
    [0.24, 1.55],
    [0, 1.61],
  ]).rotation.x = -pi / 2
  const guard = new T.Shape()
  guard.moveTo(0, 0.59)
  for (const side of [1, -1]) {
    if (side === 1) {
      guard.bezierCurveTo(1.88, 1.76, 2.08, -1.49, 0, -0.949)
    } else guard.bezierCurveTo(-2.08, -1.49, -1.88, 1.76, 0, 0.59)
    const hole = new T.Path()
    hole.absarc(0.949 * side, 0.202, 0.147, 0, 2 * pi, false)
    guard.holes.push(hole)
  }
  basRelief(p, guard, coral, 0, 0, 0, 0.18, 0.074)
  ring(p, white, 0, -0.647, 0.535, 0.69, 0.105).rotation.x = -0.16
  cylinder(p, apricot, 0, 0, 0.391, 0.58, 0.404, 0.091).rotation.x = pi / 2
  oval(p, coral, 0, 0, 0.588, 0.477, 0.477, 0.157)
  p.rotation.set(0.649, -0.704, -0.382)
}
function wipes(p) {
  block(p, white, 0, -0.48, 0, 3.2, 0.989, 1.994, 0.268)
  block(p, blue, 0, -0.16, 0, 3.25, 0.646, 2.033, 0.232)
  for (const s of [-1, 1]) {
    block(p, '#a2dff0', 1.72 * s, -0.403, 0, 0.307, 0.092, 1.972, 0.041)
    for (let j = 0; j < 17; j++)
      block(p, blue, s * 1.761, -0.398, -0.91 + j * 0.114, 0.25, 0.114, 0.033, 0.013)
  }
  block(p, mint, 0, 0.215, 0, 2.088, 0.151, 1.21, 0.074)
  block(p, sea, 0, 0.296, 0, 1.608, 0.062, 0.73, 0.029)
  const lid = group(p, 0, 0.244, -0.51)
  block(lid, mint, 0, 0.562, 0, 2.077, 1.19, 0.156, 0.078)
  block(lid, '#97e4da', 0, 0.567, 0.073, 1.862, 0.964, 0.108, 0.046)
  lid.rotation.x = -0.38
  const paper = new T.PlaneGeometry(1, 1, 48, 28),
    pos = paper.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i),
      v = pos.getY(i) + 0.5
    pos.setXYZ(
      i,
      u * (0.8 + v * 0.64),
      0.298 + v * (0.704 + 0.26 * Math.cos(u * 6 + 0.2)),
      0.076 * Math.sin(u * 14 + v * 3) + 0.18 * v * v,
    )
  }
  paper.computeVertexNormals()
  add(p, paper, plastic(white, 0.84, 0, { side: T.DoubleSide }))
  for (const [x, r] of [
    [-0.218, 0.16],
    [0, 0.212],
    [0.205, 0.144],
  ])
    oval(p, white, x, -0.19, 1.013, r, r, 0.018)
  p.rotation.set(0.36, -0.34, 0)
}
function diaper(p) {
  const cloth = plastic('#fff8ef', 0.91, 0)
  const body = new T.SphereGeometry(1, 80, 54),
    pos = body.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i),
      v = pos.getY(i),
      w = pos.getZ(i)
    const curve = (x) => Math.sign(x) * Math.abs(x) ** 0.52
    const y = curve(v),
      x = curve(u)
    pos.setXYZ(
      i,
      x * (1.38 + 0.4 * Math.tanh(y * 3)) + 0.031 * Math.sin(y * 33) * Math.abs(x),
      1.46 * y + 0.08 * x * x,
      curve(w) * (0.698 - 0.19 * y) + 0.02 * Math.sin(36 * x + 3 * y),
    )
  }
  body.computeVertexNormals()
  add(p, body, cloth)
  const waist = ring(p, ivory, 0, 1.303, 0, 1, 0.162)
  waist.scale.set(1.55, 0.51, 1.36)
  waist.rotation.x = pi / 2
  for (let i = 0; i < 30; i++) {
    const a = (i * pi) / 15
    oval(p, white, 1.59 * Math.cos(a), 1.292, 0.541 * Math.sin(a), 0.129, 0.223, 0.09)
  }
  for (const side of [-1, 1]) {
    const tab = block(p, '#7edbc9', side * 1.302, 0.623, 0.559, 0.831, 0.535, 0.164, 0.08)
    tab.rotation.y = side * 0.214
    for (let j = 0; j <= 12; j++) {
      const t = j / 12
      oval(
        p,
        white,
        (1.22 - 0.472 * t) * side,
        -0.168 - t * 1.08,
        0.475 + 0.067 * Math.sin(pi * t),
        0.149,
        0.151,
        0.167,
      )
    }
  }
  p.rotation.set(0.18, -0.266, 0)
}
function cream(p) {
  turned(p, blue, [
    [0, -1.06],
    [1.05, -1.06],
    [1.26, -1.017],
    [1.392, -0.844],
    [1.456, -0.196],
    [1.394, 0.23],
    [1.28, 0.394],
    [0, 0.394],
  ])
  cylinder(p, '#3987b8', 0, 0.393, 0, 1.295, 0.085)
  cylinder(p, white, 0, 0.743, 0, 1.371, 0.64, 0.115)
  oval(p, white, 0, -0.31, 1.429, 0.356, 0.133, 0.057)
  decal(p, white, 'drop', 0, -0.106, 1.449, 0.53).rotation.z = -0.32
  p.rotation.set(0.25, -0.166, 0)
}
function balm(p) {
  cylinder(p, '#f68191', -0.45, -0.56, 0, 0.493, 1.926, 0.066)
  cylinder(p, '#de6778', -0.45, -1.331, 0, 0.495, 0.049)
  cylinder(p, '#ffb6bb', -0.45, 0.621, 0, 0.438, 0.605, 0.052)
  cylinder(p, ivory, -0.45, 0.934, 0, 0.398, 0.099)
  cylinder(p, '#ffe1ab', -0.45, 1.223, 0, 0.357, 0.622, 0.13)
  oval(p, white, -0.45, -0.27, 0.497, 0.212, 0.066, 0.018)
  turned(
    p,
    '#ffadb7',
    [
      [0, -1.51],
      [0.446, -1.51],
      [0.481, -1.44],
      [0.481, 0.09],
      [0.452, 0.139],
      [0.395, 0.129],
      [0.381, -1.403],
      [0, -1.403],
    ],
    0.683,
    0,
    -0.04,
  )
  p.rotation.set(0.226, -0.27, 0)
}
function aloe(p) {
  block(p, clear('#67d64c', 0.52), 0, -0.19, 0, 1.982, 2.798, 1.217, 0.398)
  block(p, plastic('#68d13e', 0.18, 0.1), 0, -0.236, 0, 1.885, 2.608, 1.102, 0.384)
  cylinder(p, '#79d36b', 0, 1.438, 0, 0.593, 0.509, 0.09)
  cylinder(p, '#4eaf59', 0, 1.597, 0, 0.596, 0.03)
  oval(p, '#4eaa49', 0, 1.589, 0.565, 0.199, 0.088, 0.035)
  for (const side of [-1, 0, 1]) {
    const blade = decal(
      p,
      side === 0 ? leaf : '#3e9d39',
      'leaf',
      0.273 * side,
      -0.31 - 0.144 * Math.abs(side),
      0.619,
      0.974,
    )
    blade.rotation.z = -side * 0.665
    blade.scale.x *= 0.676
  }
  for (let i = 0; i < 26; i++) {
    const x = Math.sin(i * 5.3 + 4) * 0.746,
      y = Math.cos(i * 4.66) * 0.977 - 0.194
    if (Math.abs(x) < 0.58 && Math.abs(y + 0.32) < 0.57) continue
    const r = 0.023 + 0.03 * Math.cos(i * 5) ** 2
    oval(p, '#c0ff9e', x, y, 0.554, r, r, r)
  }
  p.rotation.set(0.116, -0.342, 0)
}

// Keep the builders keyed by the same stable IDs as the 16 catalog images.
const builders = [
  caseModel,
  gauze,
  patchPair,
  scissors,
  soap,
  brush,
  (p) => tube(p, false),
  shampoo,
  bottle,
  pacifier,
  wipes,
  diaper,
  (p) => tube(p, true),
  cream,
  balm,
  aloe,
]
export function productModel(id) {
  const source = new T.Group()
  builders[id](source)
  source.updateMatrixWorld(true)
  const batches = new Map(),
    model = new T.Group()
  source.traverse((part) => {
    if (!part.isMesh) return
    const m = part.material
    const key = m.transparent || m.map ? m.uuid : [m.color.getHex(), m.metalness, m.roughness].join('/')
    if (!batches.has(key)) batches.set(key, { mat: m, parts: [] })
    const batch = batches.get(key)
    const geo = part.geometry.index ? part.geometry.toNonIndexed() : part.geometry
    if (geo !== part.geometry) part.geometry.dispose()
    if (!m.map) geo.deleteAttribute('uv')
    batch.parts.push(geo.applyMatrix4(part.matrixWorld))
    if (batch.mat !== m) m.dispose()
  })
  for (const { mat, parts } of batches.values()) {
    const geometry = mergeGeometries(parts)
    for (const geo of parts) geo.dispose()
    add(model, geometry, mat)
  }
  const bounds = new T.Box3().setFromObject(model, true)
  const size = bounds.getSize(new T.Vector3())
  const factor = 3.44 / Math.max(size.x, size.y, size.z)
  model.scale.setScalar(factor)
  model.position.copy(bounds.getCenter(new T.Vector3())).multiplyScalar(-factor)
  return model
}
