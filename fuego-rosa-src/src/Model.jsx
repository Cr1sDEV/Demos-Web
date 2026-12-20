import React, { useEffect, useRef, useState } from 'react'
import * as T from 'three'
import { createNails } from './Nails'
import { photo } from './datos'

// A small studio environment gives the chrome separate strip and softbox reflections.
function studio() {
  const width = 512,
    height = 256,
    data = new Float32Array(width * height * 4)
  for (let j = 0; j < height; j++)
    for (let i = 0; i < width; i++) {
      const x = i / width,
        y = j / height,
        o = (j * width + i) * 4
      let light = 0.18 + 0.38 * y
      if (y < 0.28) light = 1.4
      if (y > 0.84) light = 2.5
      if ((x > 0.18 && x < 0.22) || (x > 0.54 && x < 0.68) || (x > 0.89 && x < 0.94)) light = 0.035
      if (y > 0.18 && y < 0.83) {
        if ((x > 0.04 && x < 0.14) || (x > 0.39 && x < 0.47) || (x > 0.69 && x < 0.77)) light = 5
        if ((x > 0.23 && x < 0.25) || (x > 0.81 && x < 0.83) || (x > 0.5 && x < 0.51)) light = 8
      }
      data.set([light, light * (y < 0.32 ? 0.63 : 0.91), light * (y < 0.32 ? 0.75 : 0.9), 1], o)
    }
  const map = new T.DataTexture(data, width, height, T.RGBAFormat, T.FloatType)
  map.mapping = T.EquirectangularReflectionMapping
  map.needsUpdate = true
  return map
}

function createProduct(type, color) {
  const root = new T.Group()
  const material = (color, metalness, roughness) =>
    new T.MeshStandardMaterial({ color, metalness, roughness })
  const gold = material('#f7b498', 1, 0.145),
    blush = material('#ffb2bc', 0.28, 0.22)
  const pigment = material(
    color,
    type === 'gloss' ? 0.33 : 0.1,
    type === 'blush' ? 0.65 : type === 'gloss' ? 0.19 : 0.39,
  )
  const seam = material('#602434', 0.5, 0.3)
  function mesh(geometry, mat, parent = root) {
    const part = new T.Mesh(geometry, mat)
    parent.add(part)
    return part
  }
  function lathe(points, mat, parent = root) {
    return mesh(
      new T.LatheGeometry(
        points.map((p) => new T.Vector2(...p)),
        96,
      ),
      mat,
      parent,
    )
  }
  function tube(r, bottom, top, mat, round = 0.02, parent = root) {
    return lathe(
      [
        [0, bottom],
        [r - round, bottom],
        [r - round * 0.28, bottom + round * 0.28],
        [r, bottom + round],
        [r, top - round],
        [r - round * 0.28, top - round * 0.28],
        [r - round, top],
        [0, top],
      ],
      mat,
      parent,
    )
  }
  function label(r, y, vertical = false) {
    const canvas = document.createElement('canvas')
    canvas.width = vertical ? 128 : 1024
    canvas.height = vertical ? 1024 : 128
    const ctx = canvas.getContext('2d')
    ctx.translate(canvas.width / 2, canvas.height / 2)
    if (vertical) ctx.rotate(Math.PI / 2)
    ctx.font = 'bold 98px Arial'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = vertical ? '#ffffff' : '#893d32'
    ctx.fillText('F L A M E N C O', 0, 4)
    const map = new T.CanvasTexture(canvas)
    map.colorSpace = T.SRGBColorSpace
    const theta = vertical ? 0.46 : 2.24
    const geom = new T.CylinderGeometry(r, r, vertical ? 1.56 : 0.18, 72, 1, true, -theta / 2, theta)
    mesh(geom, new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false })).position.y = y
  }
  if (type === 'lipstick') {
    tube(0.58, -2.12, -0.36, blush, 0.08)
    tube(0.55, -2.115, -2.055, gold, 0.014)
    label(0.583, -1.39)
    tube(0.54, -0.37, -0.19, gold)
    tube(0.532, -0.24, -0.205, seam, 0.008)
    tube(0.465, -0.22, 0.82, gold, 0.035)
    tube(0.443, 0.811, 0.836, seam, 0.009)
    const wax = lathe(
      [
        [0, 0.76],
        [0.402, 0.76],
        [0.402, 1.34],
        [0.4, 1.7],
        [0.385, 1.89],
        [0.368, 1.96],
        [0.335, 1.988],
        [0.305, 1.999],
        [0, 2],
      ],
      pigment,
    )
    const attr = wax.geometry.attributes.position
    for (let i = 0; i < attr.count; i++) {
      const y = attr.getY(i)
      attr.setY(i, y + Math.max(0, (y - 0.78) / 1.22) * (0.58 * attr.getX(i) - 0.32 * attr.getZ(i)))
    }
    wax.geometry.computeVertexNormals()
    root.rotation.z = -0.3
  } else if (type === 'gloss') {
    tube(0.485, -1.99, 0.44, pigment, 0.1)
    tube(0.515, -2.12, -1.995, gold, 0.05)
    const acrylic = material('#fff6ff', 0.25, 0.08)
    acrylic.transparent = true
    acrylic.opacity = 0.15
    acrylic.depthWrite = false
    tube(0.525, -2.11, 0.47, acrylic, 0.06)
    tube(0.525, 0.45, 2.08, gold, 0.055)
    tube(0.51, 0.43, 0.49, seam, 0.012)
    label(0.529, -0.76, true)
    root.rotation.z = 0.33
  } else {
    const compact = new T.Group()
    root.add(compact)
    tube(1.52, -0.33, 0.02, blush, 0.115, compact)
    tube(1.52, -0.095, 0.04, gold, 0.028, compact)
    tube(1.44, 0.025, 0.07, blush, 0.02, compact)
    tube(1.31, 0.06, 0.105, gold, 0.02, compact)
    const rings = [
      [0, 0.11],
      [1.26, 0.11],
      [1.26, 0.14],
      [1.23, 0.17],
    ]
    for (let i = 132; i >= 0; i--)
      rings.push([(1.22 * i) / 132, 0.175 + 0.016 * Math.sin(i * 0.59) + 0.02 * (1 - i / 132)])
    lathe(rings, pigment, compact)
    const lid = new T.Group()
    compact.add(lid)
    lid.position.set(0, 0.04, -1.39)
    lid.rotation.x = -2.05
    const face = new T.Group()
    lid.add(face)
    face.position.z = 1.4
    face.rotation.x = Math.PI
    tube(1.49, -0.05, 0.16, blush, 0.08, face)
    tube(1.495, 0.02, 0.13, gold, 0.02, face)
    tube(1.33, 0.125, 0.17, material('#bd8794', 0.86, 0.24), 0.015, face)
    const hinge = mesh(new T.CylinderGeometry(0.12, 0.12, 0.86, 32), gold, compact)
    hinge.rotation.z = Math.PI / 2
    hinge.position.copy(lid.position)
    compact.rotation.x = 0.67
    compact.position.set(0, -0.93, 0.6)
    root.rotation.z = 0.18
  }
  return { root, pigment }
}

export default function Model({ item, shade, view, adjust, setSupported, single }) {
  const ref = useRef(null),
    controls = useRef(),
    drag = useRef()
  const [error, setError] = useState(false)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    let renderer
    try {
      renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' })
    } catch {
      setError(true)
      setSupported(false)
      return
    }
    const scene = new T.Scene()
    const camera = new T.PerspectiveCamera(32, 1, 0.1, 60)
    camera.position.set(0, 0, 10)
    renderer.toneMapping = T.ACESFilmicToneMapping
    renderer.toneMappingExposure = 0.89
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
    const light = new T.DirectionalLight(0xfff2ef, 1.15)
    light.position.set(3, 5, 6)
    const soft = new T.HemisphereLight(0xfffbfc, 0xffc0cc, 0.4)
    const env = studio()
    scene.environment = env
    scene.environmentIntensity = 0.59
    const group = new T.Group()
    const nails = item.type === 'nails'
    if (nails) {
      scene.environmentIntensity = 0.36
      light.position.set(3, 4, 3)
      renderer.toneMappingExposure = 0.8
    }
    const { root, pigment } = nails ? createNails(item.id, single) : createProduct(item.type, item.colors[0])
    group.add(root)
    scene.add(group, light, soft)
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame,
      goal = { x: 0, y: 0 },
      tint = new T.Color()
    group.rotation.y = reduced ? 0 : -1.4
    group.position.y = reduced ? 0 : -0.42
    function draw() {
      const ease = reduced ? 1 : 0.16
      group.position.y += (0 - group.position.y) * ease
      group.rotation.x += (goal.x - group.rotation.x) * ease
      group.rotation.y += (goal.y - group.rotation.y) * ease
      pigment.color.lerp(tint, ease)
      renderer.render(scene, camera)
      const remaining =
        Math.abs(goal.x - group.rotation.x) +
        Math.abs(goal.y - group.rotation.y) +
        Math.abs(pigment.color.g - tint.g) +
        Math.abs(pigment.color.b - tint.b)
      frame = remaining > 0.0005 ? requestAnimationFrame(draw) : null
    }
    function refresh() {
      if (!frame) frame = requestAnimationFrame(draw)
    }
    const observer = new ResizeObserver(() => {
      const { clientWidth: w, clientHeight: h } = canvas
      if (!w || !h) return
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.position.z =
        nails && !single
          ? Math.max(8.5, 12.8 / camera.aspect)
          : (item.type === 'blush' ? 11.7 : 8.9) / Math.min(1, camera.aspect * 1.14)
      camera.updateProjectionMatrix()
      refresh()
    })
    observer.observe(canvas)
    controls.current = (view, color) => {
      goal = view
      tint.set(color)
      refresh()
    }
    return () => {
      controls.current = null
      cancelAnimationFrame(frame)
      observer.disconnect()
      group.traverse((o) => {
        if (o.isMesh) {
          o.geometry.dispose()
          o.material.map?.dispose()
          o.material.dispose()
        }
      })
      env.dispose()
      renderer.dispose()
    }
  }, [item, setSupported, single])
  useEffect(() => {
    controls.current?.(view, item.colors[shade])
  }, [view, shade, item, single])
  if (error)
    return (
      <>
        <img src={photo(item.id)} alt={item.name} style={{ height: 180, margin: 'auto' }} />
        <p>El visor necesita WebGL 2. Puedes ver la foto del catálogo.</p>
      </>
    )
  return (
    <canvas
      ref={ref}
      className="canvas"
      role="img"
      aria-label={
        'Modelo 3D de ' +
        (item.type === 'nails' ? 'uñas press on ' : '') +
        item.name +
        '. Usa las flechas para girar.'
      }
      tabIndex={0}
      onPointerDown={(e) => {
        drag.current = { x: e.clientX, y: e.clientY, view }
        e.currentTarget.setPointerCapture(e.pointerId)
      }}
      onPointerMove={(e) => {
        const d = drag.current
        if (!d) return
        adjust({ y: d.view.y + (e.clientX - d.x) * 0.014, x: d.view.x + (e.clientY - d.y) * 0.014 })
      }}
      onLostPointerCapture={() => {
        drag.current = null
      }}
      onKeyDown={(e) => {
        const delta = { ArrowLeft: [0, -0.3], ArrowRight: [0, 0.3], ArrowUp: [-0.3, 0], ArrowDown: [0.3, 0] }[
          e.key
        ]
        if (delta) {
          e.preventDefault()
          adjust((v) => ({ x: v.x + delta[0], y: v.y + delta[1] }))
        }
      }}
    />
  )
}
