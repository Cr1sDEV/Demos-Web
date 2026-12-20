import * as T from 'three'

// A press-on is a thin convex shell with a rounded cuticle and tapered free edge.
function heightAt(x, y) {
  return 0.27 * Math.sqrt(Math.max(0.015, 1 - (x / 0.594) ** 2)) - 0.16 * (y + 0.14) ** 2
}
function nailGeometry() {
  const n = 42,
    m = 68,
    grid = (n + 1) * (m + 1)
  const vertices = [],
    uvs = [],
    indices = []
  for (let layer = 0; layer < 2; layer++) {
    for (let row = 0; row <= m; row++) {
      const v = row / m
      const w =
        0.58 *
        Math.sqrt(Math.max(0.001, 1 - Math.pow(Math.abs(2 * v - 1), v < 0.5 ? 6 : 2.6))) *
        (1 - 0.28 * Math.pow(v, 1.6))
      for (let col = 0; col <= n; col++) {
        const x = ((2 * col) / n - 1) * w,
          y = 2.42 * (v - 0.5)
        vertices.push(x, y, heightAt(x, y) - layer * 0.045)
        uvs.push(x / 1.2 + 0.5, v)
        const k = layer * grid + row * (n + 1) + col,
          b = k + n + 1
        if (col < n && row < m)
          indices.push(...(layer ? [k, b, k + 1, b, b + 1, k + 1] : [k, k + 1, b, b, k + 1, b + 1]))
      }
    }
  }
  function join(a, b) {
    indices.push(a, a + grid, b, b, a + grid, b + grid)
  }
  for (let i = 0; i < n; i++) {
    join(i, i + 1)
    join(grid - n + i, grid - n + i - 1)
  }
  for (let i = 0; i < m; i++) {
    const k = i * (n + 1)
    join(k + n, k + n * 2 + 1)
    join(k + n + 1, k)
  }
  const shell = new T.BufferGeometry()
  shell.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
  shell.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2))
  shell.setIndex(indices)
  shell.computeVertexNormals()
  return shell
}

function polish(id) {
  const surface = document.createElement('canvas')
  surface.width = 384
  surface.height = 768
  const ctx = surface.getContext('2d')
  const pearl = id === 9,
    wine = id === 10,
    bow = id === 4
  const gradient = ctx.createLinearGradient(0, 0, 384, wine ? 195 : 52)
  const palette = pearl
    ? ['#b43859', '#e26078', '#ff9aa9', '#f57b90', '#c84c70', '#ffc5ce']
    : wine
      ? ['#490217', '#90021d', '#cf0029', '#f13a4b', '#920018', '#480419']
      : bow
        ? ['#e58699', '#f399ac', '#ffacb3', '#ed96af', '#f696ab', '#cc6778']
        : ['#ce8d79', '#edb498', '#ffdbc7', '#f9c8ae', '#d89a86', '#fbcbb3']
  palette.forEach((c, i) => gradient.addColorStop(i / (palette.length - 1), c))
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 384, 768)
  if (bow) {
    ctx.fillStyle = '#fff7ed'
    ctx.beginPath()
    ctx.moveTo(0, 352)
    ctx.quadraticCurveTo(192, 22, 384, 352)
    ctx.lineTo(384, 0)
    ctx.lineTo(0, 0)
    ctx.fill()
    ctx.strokeStyle = '#d9a16d'
    ctx.lineWidth = 6
    ctx.beginPath()
    ctx.moveTo(0, 378)
    ctx.quadraticCurveTo(192, 43, 384, 378)
    ctx.stroke()
  }
  if (pearl || wine || bow) {
    let seed = 1
    const sample = () => {
      seed = (seed * 16807) % 2147483647
      return seed / 2147483647
    }
    for (let i = 0; i < 17000; i++) {
      const x = sample() * 384,
        y = sample() * 768
      const highlight = Math.exp(-((y * 0.44 + x - 352) ** 2) / 3600)
      ctx.fillStyle = 'rgba(255,222,200,' + sample() * (0.12 + highlight * 0.62) + ')'
      ctx.fillRect(x, y, 1 + sample() * 1.5, 1 + sample())
    }
  }
  const map = new T.CanvasTexture(surface)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  return new T.MeshPhysicalMaterial({
    map,
    color: 0xffffff,
    roughness: 0.31,
    clearcoat: 1,
    clearcoatRoughness: 0.115,
    metalness: wine ? 0.32 : pearl ? 0.22 : 0.055,
    iridescence: pearl ? 0.35 : 0,
    iridescenceIOR: 1.33,
  })
}

function decorate(nail, id, position) {
  const pearl = new T.MeshStandardMaterial({ color: '#fff6ed', roughness: 0.2, metalness: 0.23 })
  const gold = new T.MeshStandardMaterial({ color: '#de8e44', roughness: 0.17, metalness: 0.83 })
  function stone(x, y, r, material, depth = 1) {
    const dot = new T.Mesh(new T.SphereGeometry(r, 20, 14), material)
    dot.position.set(x, y, heightAt(x, y) + 0.005)
    dot.scale.z = depth
    dot.rotation.y = 0.9 * x
    dot.rotation.x = -0.32 * (y + 0.14)
    nail.add(dot)
  }
  if (id === 0) {
    const burgundy = new T.MeshStandardMaterial({ color: '#510b22', roughness: 0.17, metalness: 0.12 })
    for (let j = 0; j < 6; j++) {
      const offset = (j + position) % 2 === 0
      for (const x of offset ? [-0.29, 0.27] : [0]) {
        stone(x, -0.92 + j * 0.345, 0.047, burgundy, 0.42)
      }
    }
  }
  if (id !== 4) return
  if (position === 1 || position === 3) {
    stone(0.21, 0.49, 0.075, pearl)
    stone(0.085, 0.54, 0.034, gold)
    stone(0.285, 0.385, 0.028, gold)
    return
  }
  if (position !== 2) {
    for (const [x, y] of [
      [-0.24, 0.47],
      [0.13, 0.15],
      [-0.18, -0.19],
      [0.24, -0.45],
      [-0.09, -0.82],
    ]) {
      stone(x, y, 0.037, pearl)
    }
    return
  }
  // Two satin loops and tails follow the curvature of the nail.
  const satin = new T.MeshPhysicalMaterial({
    color: '#fff2e8',
    metalness: 0.1,
    roughness: 0.28,
    clearcoat: 0.6,
  })
  function ribbon(points, radius) {
    const path = new T.CatmullRomCurve3(points.map(([x, y, z]) => new T.Vector3(x, y, heightAt(x, y) + z)))
    nail.add(new T.Mesh(new T.TubeGeometry(path, 38, radius, 12, false), satin))
  }
  for (const sign of [-1, 1]) {
    ribbon(
      [
        [0, 0.15, 0.06],
        [0.23 * sign, 0.32, 0.093],
        [0.36 * sign, 0.27, 0.065],
        [0.37 * sign, 0.06, 0.058],
        [0.22 * sign, 0.02, 0.11],
        [0, 0.15, 0.065],
      ],
      0.055,
    )
    ribbon(
      [
        [0, 0.13, 0.055],
        [0.11 * sign, -0.09, 0.052],
        [0.24 * sign, -0.24, 0.044],
        [0.25 * sign, -0.44, 0.058],
      ],
      0.039,
    )
  }
  stone(0, 0.14, 0.118, gold)
  stone(0, -0.76, 0.048, pearl)
}

export function createNails(id, single) {
  const root = new T.Group(),
    geometry = nailGeometry(),
    pigment = polish(id)
  for (const i of single ? [2] : [0, 1, 2, 3, 4]) {
    const nail = new T.Mesh(geometry, pigment)
    decorate(nail, id, i)
    const offset = i - 2
    const scale = single ? 1.65 : [0.91, 0.98, 1.06, 0.98, 0.86][i]
    nail.scale.setScalar(scale)
    nail.position.set(offset * 1.27, -0.108 * offset ** 2, -0.11 * offset ** 2)
    nail.rotation.set(-0.07, offset * -0.12, -offset * 0.105)
    root.add(nail)
  }
  root.position.y = single ? 0 : 0.14
  root.rotation.x = 0.09
  return { root, pigment }
}
