import * as THREE from 'three'
import breadTexture from '../../panaderia-freire/assets/textures/hallulla-albedo.webp'
import pastryTexture from '../../panaderia-freire/assets/textures/hojarasca-albedo.webp'

const { sin, cos, PI } = Math
const tau = PI * 2
const grain = (x, z) =>
  sin(x * 13 + cos(z * 7)) * sin(z * 11) +
  0.42 * cos(x * 33 + sin(z * 40)) * cos(z * 32) +
  0.15 * sin(x * 87) * cos(z * 99)

async function crust(url) {
  const map = await new THREE.TextureLoader().loadAsync(url)
  map.colorSpace = THREE.SRGBColorSpace
  map.wrapS = map.wrapT = THREE.RepeatWrapping
  return new THREE.MeshStandardMaterial({
    map,
    bumpMap: map,
    bumpScale: 0.042,
    roughness: 0.88,
    vertexColors: true,
  })
}

// A flattened underside, irregular crown and four sets of fork impressions.
export async function bread() {
  const material = await crust(breadTexture)
  const geometry = new THREE.SphereGeometry(1, 224, 144)
  const { position, uv } = geometry.attributes
  const color = new THREE.Color()
  const colors = []
  const golden = new THREE.Color('#d6a370')
  const holes = []
  for (const cx of [-0.32, 0.32])
    for (const cz of [-0.25, 0.25]) {
      for (let k = -1.5; k <= 1.5; k++)
        holes.push([cx + k * 0.09, cz + k * 0.013])
    }
  for (let i = 0; i < position.count; i++) {
    let x = position.getX(i),
      y = position.getY(i),
      z = position.getZ(i)
    const noise = grain(x, z)
    let dent = 0
    if (y > 0)
      for (const [a, b] of holes) {
        const r = (x - a) ** 2 + (z - b) ** 2
        if (r < 0.02) dent += Math.exp(-r * 1150) + 0.12 * Math.exp(-r * 210)
      }
    const radius = 1 + 0.009 * noise + 0.024 * sin(6 * x) * cos(7 * z)
    const height =
      y > 0
        ? 0.52 * y +
          0.018 * noise * y +
          0.004 * grain(x * 2.7, z * 3.1) -
          0.065 * dent
        : Math.max(-0.24, y * 0.4) + 0.004 * noise
    position.setXYZ(i, x * radius, height, z * radius * 0.95)
    uv.setXY(i, x * 0.82 + y * 0.185, z * 0.82 + y * 0.31)
    const toasted = THREE.MathUtils.smoothstep(y + 0.32 * noise, 0.06, 0.88)
    color.set('#ffeddc').lerp(golden, toasted)
    if (y < -0.42) color.set('#b7784a')
    color.multiplyScalar((1 - 0.64 * Math.min(1, dent)) * (0.97 + 0.17 * noise))
    colors.push(color.r, color.g, color.b)
  }
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
  geometry.computeVertexNormals()
  return new THREE.Mesh(geometry, material)
}

// Warp a subdivided box into a circular sector. Separate layers keep the cut
// face, scalloped pastry rim and fruit visible even from below or very close.
function layer(material, inner, outer, base, top, tint) {
  const geometry = new THREE.BoxGeometry(1, 1, 1, 82, 12, 88)
  const { position, uv } = geometry.attributes
  const colors = []
  const color = new THREE.Color(tint)
  for (let i = 0; i < position.count; i++) {
    const t = position.getX(i) + 0.5,
      h = position.getY(i) + 0.5,
      a = position.getZ(i) * (inner > 1 ? 0.942 : 0.94)
    const radius = inner + (outer - inner) * t + 0.018 * cos(a * 79) * t ** 12
    const x = cos(a) * radius - 1,
      z = sin(a) * radius
    const n = grain(x, z)
    const fleck = grain(4 * x + h * 0.5, 5 * z - h * 0.6)
    const wave = grain(x * 2.1, z * 2.1)
    // Raspberry juice bleeds unevenly into the cream along the cut face.
    const stain =
      top === 0.352
        ? Math.max(0, h - 0.6) * (0.75 + 0.34 * wave + 0.11 * fleck)
        : 0
    const seam = top === 0.352 ? h : top === 0.445 ? 1 - h : 0
    const y =
      base +
      h * (top - base) +
      0.018 * n +
      0.007 * wave +
      0.003 * fleck +
      0.021 * wave * seam
    position.setXYZ(i, x, y, z)
    uv.setXY(i, x * 1.6 + y * 0.83, z * 1.6 + y * 1.35)
    const brightness = 0.89 + 0.09 * n + 0.08 * h + 0.06 * fleck
    colors.push(
      color.r * brightness,
      color.g * brightness * (1 - stain * 1.4),
      color.b * brightness * (1 - stain),
    )
  }
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
  geometry.computeVertexNormals()
  return new THREE.Mesh(geometry, material)
}

export async function kuchen() {
  const group = new THREE.Group()
  const pastry = await crust(pastryTexture)
  const cream = new THREE.MeshStandardMaterial({
    color: 0xffefd2,
    roughness: 0.77,
    vertexColors: true,
  })
  group.add(
    layer(pastry, 0.005, 2, 0, 0.145, '#efbe86'),
    layer(cream, 0.008, 1.91, 0.134, 0.352, '#ffedca'),
    layer(cream, 0.012, 1.91, 0.338, 0.445, '#c1535a'),
    layer(pastry, 1.89, 2, 0.135, 0.592, '#da9654'),
  )
  let seed = 71
  function rand() {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  const dummy = new THREE.Object3D()
  const fruit = new THREE.InstancedMesh(
    new THREE.IcosahedronGeometry(1, 1),
    new THREE.MeshStandardMaterial({ roughness: 0.42 }),
    1500,
  )
  const crumble = new THREE.IcosahedronGeometry(1, 1)
  const points = crumble.attributes.position
  for (let i = 0; i < points.count; i++) {
    const x = points.getX(i),
      y = points.getY(i),
      z = points.getZ(i)
    const scale = 1 + 0.24 * sin(x * 8 + z * 3) * cos(y * 7 - x * 3)
    points.setXYZ(i, x * scale, y * scale, z * scale)
  }
  crumble.computeVertexNormals()
  const crumbs = new THREE.InstancedMesh(
    crumble,
    new THREE.MeshStandardMaterial({ roughness: 1 }),
    2300,
  )
  fruit.count = crumbs.count = 0
  function piece(batch, x, y, z, size, color) {
    dummy.position.set(x, y, z)
    dummy.scale.set(
      size,
      size * (0.82 + 0.4 * rand()),
      size * (0.85 + 0.32 * rand()),
    )
    dummy.rotation.set(rand() * PI, rand() * PI, rand() * PI)
    dummy.updateMatrix()
    batch.setMatrixAt(batch.count, dummy.matrix)
    batch.setColorAt(
      batch.count++,
      new THREE.Color(color).multiplyScalar(0.65 + 0.54 * rand()),
    )
  }
  const berries = []
  for (let row = 0; row < 6; row++) {
    const radius = 0.26 + row * 0.287 + rand() * 0.058
    const count = row + 1
    for (let j = 0; j < count; j++) {
      const a =
        count === 1
          ? 0
          : (j / (count - 1) - 0.5) *
            (0.94 - 0.19 / radius + 0.05 * (rand() - 0.5))
      const x = cos(a) * radius - 1,
        z = sin(a) * radius
      berries.push([x, z])
      piece(fruit, x, 0.432, z, 0.117, '#810e2b')
      for (let k = 0; k < 5; k++) {
        const lat = (k - 2) * 0.54
        for (let m = 0; m < 10; m++) {
          const angle = (m * tau) / 10 + k * 0.31
          piece(
            fruit,
            x + 0.107 * cos(lat) * cos(angle),
            0.448 + 0.108 * sin(lat),
            z + 0.107 * cos(lat) * sin(angle),
            0.034 + rand() * 0.015,
            '#ad1131',
          )
        }
      }
    }
  }
  for (let i = 0; i < 2200; i++) {
    const r = 0.05 + Math.sqrt(rand()) * 1.84,
      a = (rand() - 0.5) * 0.94
    const x = cos(a) * r - 1,
      z = sin(a) * r
    const nearBerry = berries.some(
      ([bx, bz]) => (bx - x) ** 2 + (bz - z) ** 2 < 0.013,
    )
    if (nearBerry && rand() < 0.93) continue
    const size = 0.008 + 0.047 * rand() ** 3
    piece(
      crumbs,
      x,
      0.452 + size * 0.62 + rand() * 0.022 + 0.017 * grain(x, z),
      z,
      size,
      rand() < 0.3 ? '#ce883f' : '#ffda99',
    )
  }
  group.add(fruit, crumbs)
  return group
}
