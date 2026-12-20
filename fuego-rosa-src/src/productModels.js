import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { createNails } from './Nails.js'

const pi = Math.PI
const paint = (color, roughness = 0.28, metalness = 0.03) =>
  new T.MeshStandardMaterial({ color, roughness, metalness })
function glass(color = '#ffeff5', opacity = 0.2) {
  return Object.assign(paint(color, 0.1, 0.26), { transparent: true, opacity, depthWrite: false })
}

function add(parent, geometry, material, x = 0, y = 0, z = 0) {
  const obj = new T.Mesh(geometry, material)
  obj.position.set(x, y, z)
  parent.add(obj)
  return obj
}
function box(g, m, w, h, d, r, x, y, z) {
  return add(g, new RoundedBoxGeometry(w, h, d, 4, r), m, x, y, z)
}
function ball(g, m, r, x, y, z) {
  return add(g, new T.SphereGeometry(r, 32, 22), m, x, y, z)
}
function wire(g, m, r, points) {
  const path = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)))
  return add(g, new T.TubeGeometry(path, Math.max(20, points.length * 7), r, 12, false), m)
}
function lathe(g, m, points, n = 80) {
  return add(
    g,
    new T.LatheGeometry(
      points.map((p) => new T.Vector2(...p)),
      n,
    ),
    m,
  )
}
function jar(g, m, r, lo, hi, bevel = 0.025, n = 80) {
  const b = Math.min(bevel, (hi - lo) * 0.49, r * 0.96)
  return lathe(
    g,
    m,
    [
      [0, lo],
      [r - b, lo],
      [r - b * 0.3, lo + b * 0.3],
      [r, lo + b],
      [r, hi - b],
      [r - b * 0.3, hi - b * 0.3],
      [r - b, hi],
      [0, hi],
    ],
    n,
  )
}
function gem(g, m, r, lo, hi, n = 10) {
  const obj = jar(g, m, r, lo, hi, 0.07, n)
  obj.rotation.y = pi / n
  obj.material.flatShading = true
  return obj
}
// Cylindrical labels follow the curvature of the glass. A zero radius prints on a flat surface.
function print(g, r, y, w, h, lines, ink, vertical = false, z = 0, bg = null) {
  const canvas = document.createElement('canvas')
  const ratio = vertical ? h / w : w / h
  canvas.width = vertical ? Math.round(896 / ratio) : 896
  canvas.height = vertical ? 896 : Math.round(896 / ratio)
  const c = canvas.getContext('2d')
  c.translate(canvas.width / 2, canvas.height / 2)
  if (vertical) c.rotate(-pi / 2)
  const height = 896 / ratio
  if (bg) {
    c.fillStyle = bg
    c.fillRect(-448, -height / 2, 896, height)
  }
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.fillStyle = ink
  const lineHeight = height / lines.length
  lines.forEach((s, i) => {
    const script = s.startsWith('~')
    c.font =
      (script ? 'italic bold ' : 'bold ') +
      Math.round(lineHeight * (script && vertical ? 1.14 : 0.82)) +
      'px ' +
      (script ? 'Georgia' : 'Arial')
    c.fillText(s.replace(/^~/, ''), 0, (i + 0.54) * lineHeight - height / 2, 854)
  })
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  const mat = new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false })
  const geometry = r
    ? new T.CylinderGeometry(r, r, h, 64, 1, true, -w / (2 * r), w / r)
    : new T.PlaneGeometry(w, h)
  const obj = add(g, geometry, mat, 0, y, z)
  obj.renderOrder = 2
  return obj
}
function bloom(g, m, x, y, z, r) {
  for (let i = 0; i < 5; i++) {
    const a = (2 * pi * i) / 5
    ball(g, m, r * 0.49, x + Math.sin(a) * r * 0.62, y + Math.cos(a) * r * 0.62, z).scale.z = 0.42
  }
  ball(g, paint('#ffd78b'), r * 0.36, x, y, z + 0.018).scale.z = 0.5
}
function shimmer(g, r, lo, hi) {
  const sparkles = new T.InstancedMesh(new T.OctahedronGeometry(0.01), paint('#ffefce', 0.12, 0.62), 450)
  const temp = new T.Object3D()
  for (let i = 0; i < sparkles.count; i++) {
    const a = i * 2.39996
    temp.position.set(r * Math.cos(a), lo + (hi - lo) * (((i * 143) % 449) / 449), r * Math.sin(a))
    temp.scale.setScalar(0.32 + Math.sin(i * 14) ** 2 * 1.35)
    temp.rotation.set(i, a, 0)
    temp.updateMatrix()
    sparkles.setMatrixAt(i, temp.matrix)
  }
  g.add(sparkles)
}

const creams = {
  402: ['#ff989f', '#ffc9be', 'Colágeno', 1.24, '#e8e4e4'],
  400: ['#fa4903', '#ff6511', 'VITAMINA C', 1.48, '#e1dce3'],
  401: ['#4aa2da', '#a1dcf8', 'ÁCIDO HIALURÓNICO', 1.55, '#e1e8f4'],
  403: ['#f2eeec', '#fffef8', 'EXTRACTO DE ARROZ', 1.65, '#fffefe'],
  111: ['#c29058', '#f4ecdf', 'EXTRACTO DE SOYA', 1.49, '#eddfcc'],
}
function cream(g, id) {
  const [base, fill, title, r, cap] = creams[id],
    soft = id === 402,
    milk = id === 403 || id === 111
  const radius = soft ? r * 0.78 : id === 403 ? r * 0.86 : r * 0.985
  const body = soft ? 1.12 : r
  jar(g, paint(base, 0.18, 0.12), body, -1.18, -0.86, 0.075)
  jar(g, paint(fill, 0.32), body, -1.01, 0.32, 0.09)
  const shell = soft
    ? [
        [0, -1.21],
        [r - 0.1, -1.21],
        [r, -1.12],
        [r, 0.05],
        [r - 0.03, 0.12],
        [radius, 0.37],
        [0, 0.37],
      ]
    : [
        [0, -1.21],
        [r - 0.09, -1.21],
        [r + 0.05, -1.14],
        [r + 0.05, 0.18],
        [r, 0.29],
        [radius, 0.35],
        [0, 0.35],
      ]
  lathe(g, glass(base, 0.29), shell)
  jar(g, paint('#583745', 0.34, 0.55), radius * 0.96, 0.32, 0.41)
  jar(g, paint(cap, milk ? 0.29 : 0.14, milk ? 0.1 : 0.95), radius, 0.38, 1.14, 0.065)
  jar(g, paint(cap, 0.18, milk ? 0.18 : 0.96), radius, 0.38, 0.425)
  const ink = milk ? '#462D2A' : '#ffffff'
  const front = r + (soft ? 0.009 : 0.061)
  if (id === 403) {
    print(g, front, -0.41, 3.72, 0.83, ['F L A M E N C O', 'CREMA FACIAL', title], ink, false, 0, '#fff8ea')
    print(g, front + 0.012, -0.14, 3.73, 0.3, ['F L A M E N C O'], '#ffffff', false, 0, '#c18a48')
  } else {
    print(
      g,
      front,
      -0.41,
      r * 1.93,
      0.82,
      soft ? ['~Colágeno', 'CREMA FACIAL', 'F L A M E N C O'] : ['F L A M E N C O', 'CREMA FACIAL', title],
      ink,
      false,
      0,
      id === 111 ? '#f9f1ea' : null,
    )
  }
  if (id === 111) jar(g, paint('#eabd80', 0.18, 0.72), r + 0.053, 0.085, 0.18)
  g.rotation.set(0.26, -0.16, -0.09)
}
function skincare(g, id) {
  if (creams[id]) return cream(g, id)
  if (id === 109) {
    lathe(g, paint('#ebe9e5', 0.48), [
      [0, -2],
      [0.58, -2],
      [0.65, -1.95],
      [0.67, -1.84],
      [0.67, 0.24],
      [0.63, 0.42],
      [0.48, 0.58],
      [0.35, 0.63],
      [0.35, 0.85],
      [0, 0.85],
    ])
    jar(g, paint('#fffdf9', 0.55), 0.683, -1.63, -0.04)
    print(
      g,
      0.69,
      -0.85,
      1.5,
      1.05,
      ['F L A M E N C O', '', 'Niacinamida 5 %', '+ Zinc 1 %', 'SÉRUM FACIAL'],
      '#33202a',
    )
    jar(g, paint('#fdfbf7'), 0.47, 0.72, 1.25, 0.05)
    jar(g, paint('#d3c8bd'), 0.45, 0.73, 0.81)
    jar(g, paint('#f4ede2', 0.6), 0.243, 1.2, 2.06, 0.23)
    jar(g, paint('#fff3e9'), 0.28, 1.22, 1.38, 0.06)
  } else {
    lathe(g, paint('#ffa5cf', 0.22), [
      [0, -1.94],
      [0.85, -1.94],
      [0.98, -1.89],
      [1.06, -1.71],
      [1.06, 0.5],
      [1.03, 0.73],
      [0.87, 0.95],
      [0.66, 1.08],
      [0.38, 1.1],
      [0.38, 1.3],
      [0, 1.3],
    ])
    jar(g, paint('#ea5884'), 0.43, 1.17, 1.83)
    jar(g, glass('#ffcbda', 0.55), 0.47, 1.14, 1.94, 0.06)
    for (let i = 0; i < 5; i++) jar(g, paint('#ff99b4'), 0.455, 1.23 + i * 0.1, 1.27 + i * 0.1)
    print(g, 1.068, -0.55, 2, 1.67, ['~Febble', '~Rose', '', 'CLEANSING WATER', 'MAKEUP REMOVER'], '#982752')
    bloom(g, paint('#fff1e8'), 0, -0.57, 1.07, 0.21)
  }
  g.rotation.set(0.14, 0.04, -0.15)
}
function lipstick(g, color, gold) {
  const pink = paint('#ffbfbd')
  gem(g, pink, 0.523, -2.08, -0.38, 8)
  print(g, 0, -1.24, 0.175, 1.28, ['F L A M E N C O'], '#965028', true, 0.488)
  jar(g, gold, 0.45, -0.39, -0.31)
  jar(g, paint('#ffcbbe'), 0.44, -0.32, -0.08)
  jar(g, paint('#ffdad5'), 0.38, -0.11, 0.75)
  jar(g, gold, 0.369, 0.735, 0.8)
  const wax = lathe(g, paint(color, 0.24, 0.12), [
    [0, 0.76],
    [0.321, 0.76],
    [0.32, 1.25],
    [0.317, 1.8],
    [0.29, 1.9],
    [0.247, 1.94],
    [0, 1.96],
  ])
  const v = wax.geometry.attributes.position
  for (let i = 0; i < v.count; i++)
    v.setY(i, v.getY(i) + Math.max(0, (v.getY(i) - 0.78) / 1.18) * (0.71 * v.getX(i) - 0.36 * v.getZ(i)))
  wax.geometry.computeVertexNormals()
  g.rotation.set(0.19, -0.08, -0.26)
}
function shimmerGloss(g, color, gold) {
  const pink = paint('#ff5384', 0.2, 0.18),
    bead = paint('#d90060', 0.12, 0.36)
  lathe(g, paint(color, 0.23, 0.16), [
    [0, -1.96],
    [0.31, -1.96],
    [0.43, -1.83],
    [0.39, 0.55],
    [0, 0.55],
  ])
  lathe(g, glass(), [
    [0, -2.13],
    [0.32, -2.13],
    [0.51, -1.93],
    [0.45, 0.54],
    [0, 0.54],
  ])
  shimmer(g, 0.421, -1.8, 0.46)
  print(g, 0.52, -0.72, 0.39, 2.05, ['~Shimmer', 'F L A M E N C O'], '#cd0056', true)
  jar(g, gold, 0.42, 0.5, 0.65)
  jar(g, pink, 0.37, 0.59, 1.65)
  for (let i = 0; i < 4; i++) jar(g, pink, 0.425, 0.63 + i * 0.19, 0.82 + i * 0.19, 0.094)
  for (let i = 0; i < 8; i++)
    ball(g, pink, 0.245, 0.31 * Math.cos((i * pi) / 4), 1.63, 0.31 * Math.sin((i * pi) / 4))
  ball(g, paint('#ff829c'), 0.355, 0, 1.73, 0)
  wire(g, gold, 0.038, [
    [0, 1.95, 0],
    [-0.49, 2.13, 0],
    [-0.91, 1.96, 0],
    [-1.03, 1.51, 0],
  ])
  wire(g, gold, 0.027, [
    [-1.03, 1.51, 0],
    [-1.12, 0.5, 0.06],
    [-0.94, -0.79, 0.1],
  ])
  bloom(g, paint('#fff6df'), -1.04, 1.48, 0.04, 0.32)
  for (let i = 0; i < 6; i++)
    ball(g, bead, 0.235, -1.06 - 0.085 * Math.sin(i * 0.92), 1 - i * 0.411, 0.12 * Math.cos(i * 2.3))
  g.rotation.set(0.14, -0.1, -0.11)
}
function makeupStick(g, id, color, gold) {
  const pigment = paint(color, 0.25, 0.16)
  if (id === 215) return lipstick(g, color, gold)
  if (id === 280) return shimmerGloss(g, color, gold)
  if (id === 72) {
    jar(g, pigment, 0.63, -1.95, 0.55, 0.102)
    jar(g, paint('#7f1631'), 0.596, 0.52, 0.58)
    jar(g, pigment, 0.64, 0.56, 1.95, 0.119)
    jar(g, glass('#ffced0', 0.09), 0.645, 0.56, 1.955, 0.13)
    print(g, 0.637, -0.73, 0.215, 1.85, ['F L A M E N C O'], '#ffdfac', true)
  } else if (id === 205) {
    jar(g, pigment, 0.61, -1.91, 0.43, 0.31)
    lathe(g, glass('#8a7787', 0.38), [
      [0, -2.1],
      [0.54, -2.1],
      [0.7, -1.85],
      [0.747, -1.48],
      [0.747, 0.05],
      [0.69, 0.3],
      [0.57, 0.39],
      [0, 0.39],
    ])
    jar(g, gold, 0.53, 0.3, 0.45)
    gem(g, paint('#fce3d3'), 0.61, 0.36, 2.05, 14)
    print(g, 0.755, -0.85, 0.76, 1.84, ['F L A M E N C O', '~Candy & Glow', 'L I P   I N K'], '#ffdcbb', true)
  } else if (id === 71) {
    jar(g, pigment, 0.44, -1.91, 0.28, 0.1)
    shimmer(g, 0.442, -1.74, 0.24)
    gem(g, glass('#f9e4ed', 0.2), 0.57, -2.08, 0.32, 8)
    gem(g, paint('#bfbac6', 0.23, 0.97), 0.57, 0.32, 2.06, 8)
    print(g, 0, -0.87, 0.464, 1.86, ['F L A M E N C O', '~Heat'], '#fffdfb', true, 0.533)
  } else {
    jar(g, pigment, 0.342, -1.77, 0.46, 0.22)
    shimmer(g, 0.346, -1.55, 0.4)
    jar(g, glass('#e6d9ec', 0.29), 0.5, -2.14, 0.48, 0.46)
    jar(g, paint('#dbd5df', 0.2, 0.89), 0.34, 0.44, 1.97, 0.32)
    jar(g, glass('#ddd9ff', 0.35), 0.5, 0.48, 2.15, 0.46)
    jar(g, gold, 0.493, 0.418, 0.498)
    print(g, 0.506, -0.74, 0.414, 1.72, ['~Twinkle', 'F L A M E N C O'], '#9b5f76', true)
  }
  g.rotation.set(0.16, -0.24, id === 71 ? 0.23 : -0.19)
}

function heart(g, m, half, depth, scale, z) {
  const s = new T.Shape()
  s.moveTo(0, 1.12)
  s.bezierCurveTo(-0.66, 1.56, -1.58, 1.25, -1.56, 0.12)
  s.bezierCurveTo(-1.55, -0.85, -0.59, -1.39, 0, -1.4)
  if (!half) {
    s.bezierCurveTo(0.59, -1.39, 1.55, -0.85, 1.56, 0.12)
    s.bezierCurveTo(1.58, 1.25, 0.66, 1.56, 0, 1.12)
  }
  s.closePath()
  const obj = add(
    g,
    new T.ExtrudeGeometry(s, {
      depth,
      bevelSegments: 4,
      bevelSize: 0.044,
      bevelThickness: 0.05,
      curveSegments: 40,
    }),
    m,
    0,
    0,
    z,
  )
  obj.scale.set(scale, scale, 1)
  return obj
}
function compact(g, id, shade, color, gold) {
  if (id === 27) {
    heart(g, paint('#e67763'), false, 0.51, 1, -0.32)
    heart(g, gold, false, 0.08, 0.955, 0.18)
    const left = heart(g, paint(color, 0.48), true, 0.11, 0.89, 0.265)
    left.position.x = -0.06
    const right = heart(g, paint(shade ? '#844732' : '#976050', 0.48), true, 0.11, 0.89, 0.265)
    right.position.x = 0.06
    right.scale.x *= -1
    box(g, gold, 0.65, 0.14, 0.23, 0.055, 0, 1.27, 0.05)
    g.rotation.set(0.23, -0.46, -0.12)
  } else if (id === 198) {
    box(g, paint('#ac0034'), 3.18, 2.8, 0.65, 0.32, 0, 0, -0.15)
    box(g, paint('#ff5482'), 3.1, 2.72, 0.54, 0.268, 0, 0, 0.045)
    box(g, paint(color, 0.36), 2.92, 2.54, 0.5, 0.24, 0, 0, 0.119)
    box(g, glass('#ff5b80', 0.19), 3.22, 2.85, 0.55, 0.27, 0, 0, 0.19)
    print(g, 0, 0, 2.21, 1.66, ['Mousse', 'B L U S H', '~Cream', 'F L A M E N C O'], '#fff3ee', false, 0.473)
    g.rotation.set(0.23, -0.43, 0.15)
  } else {
    const face = new T.Group()
    g.add(face)
    jar(face, paint('#ffabc0'), 1.54, -0.32, 0.08, 0.12)
    jar(face, gold, 1.49, 0.064, 0.14)
    jar(face, paint('#ffc3ce'), 1.45, 0.14, 0.25, 0.04)
    jar(face, paint(color, 0.63), 1.294, 0.24, 0.32, 0.04)
    const rim = add(face, new T.TorusGeometry(1.176, 0.016, 8, 90), paint(color, 0.33), 0, 0.319)
    rim.rotation.x = pi / 2
    // Peach motif pressed into the powder. Keep the relief in the selected shade.
    const relief = paint(new T.Color(color).multiplyScalar(0.84), 0.46)
    for (const path of [
      [
        [0, -0.33],
        [-0.49, -0.45],
        [-0.76, -0.02],
        [-0.51, 0.5],
        [0, 0.78],
        [0.54, 0.48],
        [0.74, -0.09],
        [0.49, -0.44],
        [0, -0.33],
        [0.21, 0.02],
        [0.17, 0.36],
      ],
      [
        [0, -0.33],
        [0.24, -0.74],
        [0.69, -0.79],
        [0.41, -0.54],
        [0, -0.33],
      ],
      [
        [0, -0.33],
        [-0.08, -0.59],
        [-0.23, -0.78],
      ],
    ])
      wire(
        face,
        relief,
        0.026,
        path.map(([x, z]) => [x, 0.321, z]),
      )
    const lid = new T.Group()
    face.add(lid)
    lid.position.set(0, 0.2, -1.45)
    lid.rotation.x = -2.09
    const cover = new T.Group()
    lid.add(cover)
    cover.position.z = 1.43
    jar(cover, glass('#ffa3b4', 0.34), 1.49, -0.09, 0.079, 0.075)
    const ring = add(cover, new T.TorusGeometry(1.43, 0.069, 12, 100), paint('#ff9fb3', 0.16))
    ring.rotation.x = pi / 2
    const logo = print(cover, 0, -0.095, 1.85, 1.2, ['~PEACH', 'BLUSH', 'F L A M E N C O'], '#ab204d')
    logo.rotation.x = pi / 2
    box(face, gold, 0.85, 0.21, 0.24, 0.076, 0, 0.2, -1.45)
    face.rotation.x = 0.69
    g.rotation.set(0.035, -0.3, 0.11)
  }
}
const palettes = [
  [
    'fff0d6',
    'd59889',
    'ff9850',
    'b46149',
    'e58153',
    'b9595d',
    '853432',
    '9a4146',
    'a44629',
    'ce583e',
    '8f2824',
    '5a1826',
  ],
  [
    'ffdec6',
    'd3a083',
    'ffbc80',
    'ad693a',
    'fc9660',
    'bd7351',
    'a77858',
    '8c5836',
    'e97846',
    'a84826',
    '814028',
    '51291a',
  ],
]
function palette(g, shade, gold) {
  const dark = paint('#412227', 0.23, 0.45)
  const frame = new T.Group()
  g.add(frame)
  box(frame, gold, 3.88, 0.36, 2.95, 0.145, 0, -0.12, 0)
  box(frame, dark, 3.81, 0.18, 2.85, 0.067, 0, 0.047, 0)
  palettes[shade].forEach((hex, i) => {
    const x = ((i % 4) - 1.5) * 0.913,
      z = (Math.floor(i / 4) - 1) * 0.895
    box(frame, gold, 0.891, 0.11, 0.872, 0.05, x, 0.12, z)
    box(frame, paint('#' + hex, 0.44, i % 3 === 1 ? 0.44 : 0.06), 0.815, 0.132, 0.792, 0.049, x, 0.13, z)
  })
  const lid = new T.Group()
  frame.add(lid)
  lid.position.set(0, 0.15, -1.433)
  lid.rotation.x = -2.07
  box(lid, gold, 3.87, 0.204, 2.88, 0.097, 0, 0, 1.44)
  box(lid, dark, 3.71, 0.12, 2.71, 0.056, 0, -0.085, 1.44)
  box(lid, paint('#ffe9e6', 0.19, 0.87), 3.56, 0.086, 2.57, 0.04, 0, -0.132, 1.44)
  const logo = print(lid, 0, -0.181, 1.44, 0.43, ['~Febble'], '#5e3d39', false, 1.44)
  logo.rotation.x = pi / 2
  const back = print(
    lid,
    0,
    0.106,
    3.42,
    2.37,
    ['F E B B L E', '~Clutch', 'E Y E S H A D O W'],
    '#fff4be',
    false,
    1.44,
    '#b9756a',
  )
  back.rotation.x = -pi / 2
  for (const s of [-1, 1]) box(frame, gold, 0.72, 0.23, 0.26, 0.1, s * 1.32, 0.14, -1.421)
  box(frame, gold, 0.58, 0.28, 0.18, 0.065, 0, -0.04, 1.503)
  frame.rotation.x = 0.67
  g.rotation.set(0.06, -0.23, -0.12)
}
function curler(g, silver) {
  const grip = paint('#ff9892'),
    cream = paint('#fff4ef')
  for (const s of [-1, 1]) {
    const pts = [
      [-0.835, 1.79, 0.05],
      [-0.91, 1.3, 0.05],
      [-0.69, 0.96, 0.16],
      [-0.48, 0.68, 0.22],
      [-0.41, 0.32, 0.24],
      [-0.42, 0.09, 0.22],
      [-0.49, -0.29, 0.14],
    ]
    wire(
      g,
      silver,
      0.059,
      pts.map(([x, y, z]) => [s * x, y, z]),
    )
    wire(g, silver, 0.06, [
      [s * 0.61, 1.33, 0.23],
      [s * 0.46, 0.88, 0.31],
      [s * 0.12, 0.59, 0.32],
      [-s * 0.29, 0.25, 0.36],
      [-s * 0.43, -0.32, 0.28],
    ])
    wire(g, grip, 0.179, [
      [s * 0.459, -0.21, 0.2],
      [s * 0.54, -0.96, 0.19],
      [s * 0.78, -1.48, 0.07],
      [s * 0.96, -1.76, 0.05],
      [s * 0.741, -1.92, 0.13],
      [s * 0.48, -1.77, 0.21],
      [s * 0.32, -1.3, 0.23],
      [s * 0.459, -0.28, 0.2],
    ])
    box(g, grip, 0.5, 1.27, 0.36, 0.18, s * 0.484, -0.861, 0.2).rotation.z = s * 0.112
    bloom(g, cream, s * 0.507, -1.08, 0.384, 0.133)
    ball(g, silver, 0.11, s * 0.41, 0.39, 0.3)
  }
  for (let i = 0; i < 2; i++) {
    const y = i ? 1.32 : 1.77
    const arch = box(g, silver, 1.77, 0.33, 0.149, 0.052, 0, y, 0)
    const p = arch.geometry.attributes.position
    for (let j = 0; j < p.count; j++) p.setZ(j, p.getZ(j) + 0.48 - 0.55 * p.getX(j) ** 2)
    arch.geometry.computeVertexNormals()
  }
  wire(g, paint('#632f3f'), 0.065, [
    [-0.82, 1.49, 0.116],
    [0, 1.49, 0.48],
    [0.82, 1.49, 0.116],
  ])
  ball(g, silver, 0.135, 0, 0.456, 0.366)
  g.rotation.set(0.34, -0.62, -0.2)
}
function tweezers(g, silver) {
  const enamel = paint('#ff7ca4', 0.3)
  for (const s of [-1, 1]) {
    const leg = new T.Group()
    g.add(leg)
    leg.position.set(0.041 * s, 2, 0)
    leg.rotation.z = 0.097 * s
    box(leg, enamel, 0.093, 3.91, 0.439, 0.046, 0, -1.899, 0)
    const tip = box(leg, silver, 0.078, 0.394, 0.269, 0.016, 0, -4, 0)
    const p = tip.geometry.attributes.position
    for (let i = 0; i < p.count; i++) {
      const t = p.getY(i)
      p.setXYZ(
        i,
        p.getX(i) - s * (0.19 - t) * 0.225,
        t + Math.min(1, (0.19 - t) * 3) * p.getZ(i) * 0.86,
        p.getZ(i),
      )
    }
    tip.geometry.computeVertexNormals()
    const logo = print(leg, 0, -1.05, 0.196, 1.275, ['F L A M E N C O'], '#471227', true)
    logo.rotation.y = (pi * s) / 2
    logo.position.x = s * 0.049
  }
  box(g, enamel, 0.246, 0.759, 0.447, 0.12, 0, 1.707, 0)
  g.rotation.set(0.14, -1.03, -0.4)
}
function mold(g, shade) {
  const top = paint(shade ? '#ff3312' : '#aa7bdf', 0.54),
    base = paint(shade ? '#ff8949' : '#713bc0', 0.5)
  for (const s of [-1, 1]) {
    const part = new T.Group()
    g.add(part)
    if (s < 0) part.rotation.z = pi
    const mat = s > 0 ? top : base
    jar(part, mat, 1.018, 0.011, 1.029, 0.025)
    ball(part, mat, 1.019, 0, 1.017, 0)
    jar(part, mat, 1.02, 0.015, 0.086, 0.035)
    for (let i = 0; i < 32; i++) {
      const angle = (i * pi) / 16
      const points = [0.026, 0.515, 1.016, 1.185, 1.365, 1.558, 1.733, 1.864, 1.948, 2.003].map((y) => {
        const radius = Math.sqrt(1.016 ** 2 - Math.max(0, y - 1.017) ** 2)
        return [radius * Math.cos(angle), y, radius * Math.sin(angle)]
      })
      wire(part, mat, 0.056, points)
    }
    box(part, mat, 0.424, 1.43, 0.257, 0.125, 0, 0.734, 1.001)
  }
  jar(g, paint('#581e48'), 1.008, -0.016, 0.016)
  jar(g, base, 0.226, 2.006, 2.096, 0.05)
  g.rotation.set(0.27, -0.46, -0.19)
}

export function productModel(product, tone, single) {
  const { id, category, colors } = product
  if (category === 2) return createNails(id, single).root
  const g = new T.Group(),
    shade = Math.max(tone - 1, 0),
    color = colors?.[shade]
  const gold = paint('#ffcc92', 0.151, 0.95),
    silver = paint('#f6e7dc', 0.161, 0.94)
  if (category === 1) skincare(g, id)
  else if ([197, 198, 27].includes(id)) compact(g, id, shade, color, gold)
  else if (id === 41) palette(g, shade, gold)
  else if (id === 125) curler(g, silver)
  else if (id === 132) tweezers(g, silver)
  else if (id === 107) mold(g, shade)
  else if ([215, 280, 72, 205, 71, 67].includes(id)) makeupStick(g, id, color, gold)
  else throw new Error('Modelo sin definir para el producto ' + id)
  return g
}
