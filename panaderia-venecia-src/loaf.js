import * as THREE from 'three'
import { showcase } from './showcase'
import { turnDuration, resumeDelay, rampDuration } from './rotation'

const { sin, cos, exp, PI } = Math
const { clamp, smoothstep } = THREE.MathUtils
const startAngle = -0.26
const startTilt = 1.01

// Un solo atlas polar. La espiga no se repite en la pared lateral ni al dar una vuelta.
function crust(top, side) {
  const atlas = document.createElement('canvas')
  atlas.width = atlas.height = 2048
  const ctx = atlas.getContext('2d')
  ctx.drawImage(top, 448, 448, 1152, 1152)
  const fade = ctx.createRadialGradient(1024, 1024, 474, 1024, 1024, 575)
  fade.addColorStop(0, '#fff')
  fade.addColorStop(1, 'transparent')
  ctx.globalCompositeOperation = 'destination-in'
  ctx.fillStyle = fade
  ctx.fillRect(0, 0, 2048, 2048)
  ctx.globalCompositeOperation = 'destination-over'
  ctx.fillStyle = ctx.createPattern(side, 'repeat')
  ctx.fillRect(0, 0, 2048, 2048)
  const map = new THREE.CanvasTexture(atlas)
  map.colorSpace = THREE.SRGBColorSpace
  map.anisotropy = 4
  return map
}

// Bordes del greñado medidos sobre la textura (izquierda y derecha a cada altura).
const cut = [
  [0.46, 0.46],
  [0.55, 0.61],
  [0.604, 0.704],
  [0.61, 0.738],
  [0.536, 0.72],
  [0.5, 0.664],
  [0.48, 0.585],
  [0.466, 0.55],
  [0.446, 0.515],
  [0.42, 0.464],
  [0.398, 0.398],
]
function relief(u, v) {
  const t = clamp((v - 0.018) * 10.7, 0, 9.999)
  const i = Math.floor(t)
  const edge = (n) => THREE.MathUtils.lerp(cut[i][n], cut[i + 1][n], t - i)
  const l = edge(0) + 0.006 * sin(85 * v) + 0.003 * sin(277 * v)
  const r = edge(1) + 0.005 * sin(66 * v)
  const scale = smoothstep(t, 0, 1.8) * (1 - smoothstep(t, 8.2, 10))
  const hill = (x, width) => exp(-(((u - x) / width) ** 2))
  const split = hill((r + l) * 0.5, 0.45 * (r - l) + 0.004)
  const lip =
    (0.094 + 0.012 * cos(v * 72)) * hill(l - 0.015, 0.032) + 0.036 * hill(r + 0.008, 0.026)
  return scale * (lip - 0.094 * split)
}

export function loafGeometry(rings = 128, segments = 256) {
  // De la cúpula a la suela plana, con más volumen en un extremo de la hogaza.
  const curve = new THREE.SplineCurve(
    [
      [0, 1.09],
      [0.24, 1.076],
      [0.51, 1.01],
      [0.75, 0.89],
      [0.905, 0.73],
      [0.988, 0.53],
      [1, 0.345],
      [0.966, 0.18],
      [0.895, 0.076],
      [0.79, 0.019],
      [0.65, 0],
    ].map((pair) => new THREE.Vector2(...pair)),
  )
  const profile = curve.getSpacedPoints(rings)
  const position = [],
    uv = [],
    color = [],
    faces = []
  for (let j = 0; j <= rings; j++) {
    const { x: radius, y: height } = profile[j]
    const s = j / rings
    for (let k = 0; k < segments; k++) {
      const a = (2 * PI * k) / segments
      const x = cos(a) * radius,
        z = sin(a) * radius
      const u = 0.5 + 0.815 * s * cos(a),
        v = 0.45 + 0.87 * s * sin(a)
      const score = relief(u, v)
      const irregular =
        0.016 * sin(3 * a + 0.4) + 0.012 * sin(5 * a + 2 * height) + 0.009 * sin(9 * a - 2 * height)
      const grain =
        0.005 * sin(42 * x + 27 * z) * cos(49 * z - 5 * height) +
        0.003 * sin(105 * z + 88 * x + 17 * height)
      const rise =
        0.014 * sin(8 * x + z * 2) * sin(7 * z - 1) + 0.006 * sin(x * 22 + 2 * z) * cos(16 * z)
      const rim = smoothstep(height, 0, 0.22)
      const radial = 1 + irregular + grain + score * 0.24
      position.push(
        1.018 * x * radial,
        (height + rim * (rise + score + grain)) * 0.93,
        1.015 * z * radial,
      )
      uv.push(0.5 + (u - 0.5) * 0.5625, 0.5 - (v - 0.5) * 0.5625)
      const shade =
        (0.15 + 0.85 * smoothstep(height, 0.09, 0.77)) * (0.93 + 0.07 * cos(x * 6 - 1) * sin(z * 6))
      color.push(shade, shade, shade)
      const n = j * segments + k,
        next = j * segments + ((k + 1) % segments)
      if (j < rings) {
        if (j > 0) faces.push(n, next, n + segments)
        faces.push(next, next + segments, n + segments)
      } else if (k > 0 && k < segments - 1) faces.push(j * segments, n, next)
    }
  }
  const g = new THREE.BufferGeometry()
  g.setIndex(faces)
  for (const [name, values, size] of [
    ['position', position, 3],
    ['color', color, 3],
    ['uv', uv, 2],
  ]) {
    g.setAttribute(name, new THREE.Float32BufferAttribute(values, size))
  }
  g.computeVertexNormals()
  return g
}

function contact() {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const ctx = c.getContext('2d')
  const falloff = ctx.createRadialGradient(128, 128, 0, 128, 128, 128)
  for (const [x, a] of [
    [0, 1],
    [0.58, 0.99],
    [0.72, 0.82],
    [0.83, 0.33],
    [1, 0],
  ]) {
    falloff.addColorStop(x, 'rgba(0,0,0,' + a + ')')
  }
  ctx.fillStyle = falloff
  ctx.fillRect(0, 0, 256, 256)
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(2.56, 2.56),
    new THREE.MeshBasicMaterial({
      map: new THREE.CanvasTexture(c),
      transparent: true,
      depthWrite: false,
    }),
  )
  shadow.rotation.x = -PI / 2
  shadow.position.set(-0.052, -0.001, 0)
  shadow.userData.isContactShadow = true
  return shadow
}

export function assemble(map, compact) {
  const scene = new THREE.Scene()
  const geometry = compact ? loafGeometry(94, 176) : loafGeometry()
  const material = new THREE.MeshStandardMaterial({
    map,
    vertexColors: true,
    roughness: 0.81,
    bumpMap: map,
    bumpScale: 0.0022,
  })
  const bread = new THREE.Mesh(geometry, material)
  bread.userData.partId = 'hogaza'
  const shadow = contact()
  scene.add(bread, shadow, new THREE.HemisphereLight(0xffead7, 0xf0a779, 0.7))
  for (const [color, power, x, y, z] of [
    [0xfff0de, 3.75, 4, 3, 0.55],
    [0xffc88a, 2, 1, 1, -3],
    [0xffebdd, 0.28, -2, 2, 2],
  ]) {
    const light = new THREE.DirectionalLight(color, power)
    light.position.set(x, y, z)
    scene.add(light)
  }
  return { scene, bread, shadow }
}

export async function mount(stage, products, onProduct) {
  const canvas = stage.querySelector('canvas')
  const hero = stage.closest('.hero')
  const reset = stage.querySelector('.turn-label button')
  const toggle = stage.querySelector('.auto-turn')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const source = async (name) => {
    const img = new Image()
    img.src = import.meta.env.BASE_URL + 'assets/' + name + '.webp'
    await img.decode()
    return img
  }
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true })
  if (!context) return
  const [top, side] = await Promise.all([source('corteza'), source('costado'), source('meson')])
  if (context.isContextLost()) return
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true })
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 16)
  const map = crust(top, side)
  const { scene, bread, shadow } = assemble(map, canvas.clientWidth < 530)
  const intro = {
    scene,
    bread,
    index: 0,
    id: 'pan-de-campo',
    name: 'Pan de campo',
    angle: startAngle,
    tilt: startTilt,
    initialAngle: startAngle,
    initialTilt: startTilt,
  }
  const caption = stage.querySelector('.turn-label span')
  const gallery = showcase(renderer, camera, intro, products, (product) => {
    stage.classList.remove('turned')
    stage.dataset.product = product.id
    caption.textContent = product.name
    canvas.setAttribute(
      'aria-label',
      product.name +
        ' en 3D. Arrastra o usa las flechas para girar. Pulsa cero para volver a la vista inicial.',
    )
    onProduct(product === intro ? null : product)
  })
  let frame = 0,
    drag = null,
    lastW = 0,
    lastH = 0
  // El giro automático y el arrastre comparten el mismo ángulo. Al soltar,
  // la velocidad vuelve progresivamente sin corregir la posición elegida.
  let enabled = !reduced.matches
  let visible = false
  let timer = 0
  let animation = 0
  let previous = 0
  let started = 0

  function stop() {
    cancelAnimationFrame(animation)
    animation = 0
    if (gallery.interrupt()) draw()
  }
  function tick(now) {
    const elapsed = now - previous
    // Limitar los dibujos para no gastar GPU en pantallas de alta frecuencia.
    if (elapsed >= 32) {
      const speed = smoothstep(now - started, 0, rampDuration)
      const delta = (2 * PI * Math.min(elapsed, 100) * speed) / turnDuration
      gallery.advance(elapsed, delta, !reduced.matches)
      previous = now
      render()
    }
    animation = requestAnimationFrame(tick)
  }
  function sync() {
    if (
      !enabled ||
      !visible ||
      drag ||
      timer ||
      document.hidden ||
      context.isContextLost() ||
      document.querySelector('dialog[open]')
    ) {
      stop()
    } else if (!animation) {
      started = previous = performance.now()
      animation = requestAnimationFrame(tick)
    }
  }
  function rest() {
    stop()
    clearTimeout(timer)
    timer = 0
    if (enabled && !drag) {
      timer = setTimeout(() => {
        timer = 0
        sync()
      }, resumeDelay)
    }
  }
  function setEnabled(value) {
    enabled = value
    clearTimeout(timer)
    timer = 0
    const label = enabled ? 'Pausar presentación' : 'Reproducir presentación'
    toggle.setAttribute('aria-label', label)
    toggle.title = label
    toggle.classList.toggle('paused', !enabled)
    sync()
  }
  toggle.onclick = () => setEnabled(!enabled)
  for (const button of stage.querySelectorAll('[data-step]')) {
    button.onclick = async () => {
      if (drag) return
      clearTimeout(timer)
      timer = 0
      stop()
      await gallery.select(Number(button.dataset.step))
      draw()
      sync()
    }
  }
  const preferenceChanged = () => setEnabled(!reduced.matches)
  reduced.addEventListener('change', preferenceChanged)
  setEnabled(enabled)

  function render() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight
    if (!w || !h || context.isContextLost()) return
    const aspect = w / h
    if (w !== lastW || h !== lastH) {
      lastW = w
      lastH = h
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.8, 1350 / Math.max(w, h)))
      renderer.setSize(w, h, false)
    }
    gallery.render(aspect)
    if (canvas.tabIndex < 0) {
      hero.classList.add('interactive')
      canvas.tabIndex = 0
    }
  }
  function draw() {
    if (!frame)
      frame = requestAnimationFrame(() => {
        frame = 0
        render()
      })
  }
  function rotate(a, t) {
    rest()
    const shot = gallery.current
    shot.angle = a
    shot.tilt = clamp(t, 0.16, 1.51)
    stage.classList.toggle('turned', a !== shot.initialAngle || shot.tilt !== shot.initialTilt)
    draw()
  }
  function restore() {
    rotate(gallery.current.initialAngle, gallery.current.initialTilt)
    canvas.focus({ preventScroll: true })
  }
  reset.onclick = restore
  canvas.ondblclick = restore
  canvas.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return
    canvas.setPointerCapture(e.pointerId)
    const { angle, tilt } = gallery.current
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, angle, tilt }
    rest()
  }
  canvas.onpointermove = (e) => {
    if (!drag && e.pointerType === 'mouse') rest()
    if (drag?.id !== e.pointerId) return
    const scale = (PI * 1.48) / Math.min(canvas.clientWidth, canvas.clientHeight * 1.25)
    rotate(
      drag.angle + (e.clientX - drag.x) * scale,
      drag.tilt + (e.clientY - drag.y) * scale * 0.49,
    )
  }
  function release(e) {
    if (e.pointerId !== drag?.id) return
    drag = null
    rest()
  }
  canvas.onpointerup = canvas.onpointercancel = canvas.onlostpointercapture = release
  canvas.onkeydown = (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return
    const { angle, tilt } = gallery.current
    switch (e.key) {
      case 'ArrowLeft':
        rotate(angle - 0.26, tilt)
        break
      case 'ArrowRight':
        rotate(angle + 0.26, tilt)
        break
      case 'ArrowUp':
        rotate(angle, tilt - 0.18)
        break
      case 'ArrowDown':
        rotate(angle, tilt + 0.18)
        break
      case 'Home':
      case '0':
        restore()
        break
      default:
        return
    }
    e.preventDefault()
  }
  const observer = new ResizeObserver(draw)
  observer.observe(canvas)
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    sync()
  })
  visibility.observe(canvas)
  const dialogs = new MutationObserver(sync)
  for (const dialog of document.querySelectorAll('dialog')) {
    dialogs.observe(dialog, { attributes: true, attributeFilter: ['open'] })
  }
  document.addEventListener('visibilitychange', sync)
  function fallback() {
    stop()
    drag = null
    hero.classList.remove('interactive')
    canvas.tabIndex = -1
  }
  canvas.addEventListener('webglcontextlost', fallback)
  canvas.addEventListener('webglcontextrestored', () => {
    draw()
    sync()
  })
  window.addEventListener('pagehide', (e) => {
    if (e.persisted) return
    stop()
    clearTimeout(timer)
    reduced.removeEventListener('change', preferenceChanged)
    document.removeEventListener('visibilitychange', sync)
    visibility.disconnect()
    dialogs.disconnect()
    observer.disconnect()
    cancelAnimationFrame(frame)
    gallery.dispose()
    map.dispose()
    shadow.material.map.dispose()
    for (const mesh of [bread, shadow]) {
      mesh.material.dispose()
      mesh.geometry.dispose()
    }
    renderer.dispose()
  })
  render()
}
