import React, { useEffect, useRef } from 'react'
import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import facade from './fachada.webp'

const green = '#086746',
  mint = '#93cbb0',
  cream = '#fff3d8',
  white = '#fffdf7',
  wood = '#b76c34',
  yellow = '#ffad09',
  black = '#243732'
function pharmacy() {
  const root = new T.Group()
  // Batch the repeated shelf, paving and foliage geometry by finish.
  const batches = new Map()
  function put(geo, x, y, z, color, rot = [0, 0, 0]) {
    if (geo.index) {
      const temp = geo
      geo = temp.toNonIndexed()
      temp.dispose()
    }
    geo.rotateX(rot[0]).rotateY(rot[1]).rotateZ(rot[2]).translate(x, y, z)
    geo.deleteAttribute('uv')
    if (!batches.has(color)) batches.set(color, [])
    batches.get(color).push(geo)
  }
  function box(x, y, z, w, h, d, c, r = 0, rot) {
    put(r ? new RoundedBoxGeometry(w, h, d, 1, r) : new T.BoxGeometry(w, h, d), x, y, z, c, rot)
  }
  function ball(x, y, z, r, c, stretch = 1) {
    put(new T.IcosahedronGeometry(r, 1).scale(1, stretch, 1), x, y, z, c)
  }
  function line(a, b, r, c) {
    const start = new T.Vector3(...a),
      end = new T.Vector3(...b),
      diff = end.clone().sub(start)
    const tube = new T.CylinderGeometry(r, r, diff.length(), 10)
    tube.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), diff.normalize()))
    put(tube, ...start.lerp(end, 0.5).toArray(), c)
  }
  function text(label, x, y, z, w, h) {
    const canvas = document.createElement('canvas')
    canvas.width = 1200
    canvas.height = Math.round((1200 * h) / w)
    const ctx = canvas.getContext('2d')
    ctx.font = 'bold ' + Math.floor(canvas.height * 0.8) + 'px Arial'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = green
    ctx.fillText(label, 600, canvas.height * 0.54, 1160)
    const map = new T.CanvasTexture(canvas)
    map.colorSpace = T.SRGBColorSpace
    map.anisotropy = 4
    const plate = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false }),
    )
    plate.position.set(x, y, z)
    root.add(plate)
  }
  function cross(x, y, z, sz, material) {
    box(x, y, z, 0.37 * sz, sz, 0.14 * sz, material, 0.045)
    box(x, y, z, sz, 0.37 * sz, 0.141 * sz, material, 0.045)
  }
  let seed = 247
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  box(0, -0.25, 0, 9.2, 0.42, 5.8, '#92ae65', 0.2)
  box(0, -0.13, 0, 9.12, 0.25, 5.74, '#e2cb9e', 0.12)
  for (let i = 0; i < 15; i++)
    for (let j = 0; j < 10; j++) {
      box(
        -4.2 + 0.6 * i,
        0.014,
        -2.52 + 0.56 * j,
        0.59,
        0.074,
        0.55,
        ['#ebd5aa', '#debd9b', '#f0debb', '#e3c7aa'][Math.floor(rand() * 4)],
        0.022,
      )
    }
  // Walls and tile skirting around the shop
  box(0, 1.94, -0.53, 5.8, 3.78, 3.61, cream, 0.06)
  box(0, 0.48, -0.49, 5.9, 0.9, 3.7, green, 0.035)
  for (let r = 0; r < 3; r++)
    for (let col = 0; col < 12; col++) {
      const tile = ['#89bc98', '#afd6b5', '#7db99e'][Math.floor(rand() * 3)]
      const x = -2.7 + col * 0.49
      if (x < 0.75 || x > 2.25) box(x, 0.22 + 0.29 * r, 1.375, 0.475, 0.273, 0.05, tile, 0.018)
      box(x, 0.22 + 0.29 * r, -2.355, 0.475, 0.273, 0.05, tile, 0.018)
      for (const side of [-1, 1])
        box(2.96 * side, 0.22 + 0.29 * r, -2.18 + col * 0.31, 0.04, 0.272, 0.294, tile, 0.012)
    }
  for (const [w, h, y, c] of [
    [6.1, 0.15, 3.8, green],
    [6.03, 0.19, 3.95, '#0b5437'],
    [6.22, 0.12, 4.07, green],
    [5.87, 0.07, 4.14, '#73a88b'],
  ])
    box(0, y, -0.5, w, h, 3.94, c, 0.04)
  box(0, 3.38, 1.38, 5.7, 0.91, 0.28, green, 0.065)
  box(0, 3.38, 1.53, 5.57, 0.8, 0.13, cream, 0.04)
  text('Farmacia Gaete', 0, 3.38, 1.602, 5.4, 0.75)
  cross(3.25, 3.35, 1.48, 1.09, green)
  cross(3.25, 3.35, 1.575, 0.85, white)
  box(-1.06, 1.83, 1.39, 3.37, 1.91, 0.19, green)
  box(-1.06, 1.83, 1.493, 3.21, 1.74, 0.06, '#76472d')
  const labels = ['#a4dfcb', '#fdb754', '#f3f9da', '#e9a198', '#abe1f7', white]
  for (let row = 0; row < 4; row++) {
    const y = 1.06 + 0.405 * row
    box(-1.06, y, 1.602, 3.27, 0.068, 0.24, wood)
    for (let i = 0; i < 16; i++) {
      const h = 0.18 + rand() * 0.148,
        x = -2.56 + i * 0.2
      box(x, y + 0.035 + h / 2, 1.577, 0.142, h, 0.106, labels[Math.floor(rand() * labels.length)], 0.012)
      box(x, y + 0.035 + h * 0.57, 1.635, 0.136, 0.048, 0.01, cream)
    }
  }
  for (const x of [-2.71, -1.56, -0.4, 0.59]) box(x, 1.81, 1.72, 0.068, 1.84, 0.05, green)
  box(-1.06, 0.96, 1.56, 3.52, 0.1, 0.44, green, 0.035)
  box(1.51, 1.46, 1.43, 1.56, 2.84, 0.2, green, 0.03)
  box(1.51, 1.41, 1.55, 1.33, 2.62, 0.11, '#42796b')
  box(1.51, 1.13, 1.61, 1.29, 2.04, 0.045, '#28584b')
  box(1.51, 2.2, 1.62, 1.39, 0.08, 0.09, green)
  box(1.51, 0.28, 1.65, 1.36, 0.44, 0.12, green)
  box(1.51, 0.094, 1.91, 1.35, 0.07, 0.52, '#bc9765', 0.02)
  line([1.95, 1.1, 1.71], [1.95, 1.57, 1.71], 0.035, '#ffc358')
  box(2.59, 2, 1.385, 0.56, 0.29, 0.15, white, 0.045)
  text('2464', 2.59, 2, 1.464, 0.51, 0.23)
  for (const side of [-1, 1]) {
    box(side * 2.92, 2, -0.53, 0.1, 2.08, 2.72, green)
    for (let i = 0; i < 3; i++) box(side * 2.98, 2, -1.38 + i * 0.85, 0.052, 1.88, 0.75, '#467568')
    box(side * 3.01, 2.5, -0.53, 0.08, 0.09, 2.7, green)
    box(side * 3.02, 0.95, -0.53, 0.2, 0.14, 2.94, green)
  }
  cross(0, 2.32, -2.38, 1.6, green)
  // Striped canvas awning with a scalloped edge
  for (let i = 0; i < 17; i++) {
    const x = -2.69 + i * 0.32,
      c = i % 2 ? cream : '#189866'
    box(x, 2.66, 1.93, 0.322, 0.087, 0.99, c, 0.025, [0.45, 0, 0])
    box(x, 2.37, 2.37, 0.32, 0.22, 0.086, c, 0.042)
    put(new T.CylinderGeometry(0.158, 0.158, 0.084, 16), x, 2.285, 2.37, c, [Math.PI / 2, 0, 0])
  }
  function tree(x, z) {
    line([x, 0, z], [x, 2.54, z], 0.142, wood)
    for (let i = 0; i < 5; i++) {
      const dx = Math.cos(i * 1.28) * 0.56,
        dz = Math.sin(i * 1.28) * 0.62
      line([x, 1.43, z], [x + dx, 2.68, z + dz], 0.074, wood)
    }
    for (let i = 0; i < 40; i++) {
      const a = i * 2.4,
        h = rand(),
        r = Math.sin(Math.PI * h) * 0.87
      ball(
        x + Math.sin(a) * r,
        2.45 + h * 1.69,
        z + Math.cos(a) * r,
        0.36 + rand() * 0.21,
        ['#84b940', '#5e9e4e', '#abc93c', '#639c39'][i % 4],
      )
    }
  }
  tree(-3.62, 0.11)
  tree(3.66, -1.74)
  function plant(x, z) {
    put(new T.CylinderGeometry(0.29, 0.21, 0.54, 16), x, 0.33, z, '#edc78b')
    for (let i = 0; i < 16; i++) {
      const a = 2.4 * i,
        dx = rand() * 0.3 * Math.cos(a),
        dz = rand() * 0.3 * Math.sin(a)
      ball(x + dx, 0.66 + rand() * 0.16, z + dz, 0.089, i % 3 ? '#629e3b' : '#ffc32e', i % 3 ? 2 : 1)
    }
  }
  for (const x of [-2.45, -1.87, -1.29, -0.71, 2.59]) plant(x, 1.98)
  for (const x of [-4.1, -3.41, 3.89]) plant(x, -0.96)
  box(-3.21, 0.66, 2, 0.76, 1.1, 0.13, wood, 0.05, [-0.13, 0, 0])
  box(-3.21, 0.67, 2.09, 0.65, 0.92, 0.06, black, 0.035, [-0.13, 0, 0])
  cross(-3.21, 0.72, 2.17, 0.43, white)
  for (const x of [-3.53, -2.89]) line([x, 0.05, 1.46], [x, 1.11, 1.98], 0.05, wood)
  // A bicycle against the side wall
  const bike = (a, b, c = yellow, r = 0.028) => line([3.37, ...a], [3.37, ...b], r, c)
  for (const z of [0.29, 1.65]) {
    put(new T.TorusGeometry(0.42, 0.045, 8, 36), 3.37, 0.54, z, black, [0, Math.PI / 2, 0])
    for (let j = 0; j < 10; j++)
      bike([0.54, z], [0.54 + 0.42 * Math.sin(0.628 * j), z + 0.42 * Math.cos(0.628 * j)], '#8d8874', 0.009)
  }
  for (const [a, b] of [
    [
      [0.54, 0.29],
      [0.99, 0.67],
    ],
    [
      [0.54, 0.29],
      [0.49, 0.92],
    ],
    [
      [0.49, 0.92],
      [1.2, 0.61],
    ],
    [
      [0.49, 0.92],
      [1.02, 1.51],
    ],
    [
      [0.99, 0.67],
      [1.07, 1.47],
    ],
    [
      [0.54, 1.65],
      [1.35, 1.42],
    ],
  ])
    bike(a, b)
  box(3.37, 1.23, 0.61, 0.21, 0.095, 0.3, black, 0.04)
  line([3.12, 1.35, 1.42], [3.62, 1.35, 1.42], 0.029, black)
  for (const [color, parts] of batches) {
    const geometry = mergeGeometries(parts)
    parts.forEach((g) => g.dispose())
    const mesh = new T.Mesh(geometry, new T.MeshStandardMaterial({ color, roughness: 0.72 }))
    mesh.castShadow = true
    mesh.receiveShadow = true
    root.add(mesh)
  }
  root.position.y = -1.93
  return root
}

export default function Shop({ camera, setCamera, available, setAvailable }) {
  const canvas = useRef(null),
    update = useRef(null),
    drag = useRef(null)
  useEffect(() => {
    const element = canvas.current
    if (!element) return
    let renderer
    try {
      renderer = new T.WebGLRenderer({
        canvas: element,
        antialias: true,
        alpha: true,
        powerPreference: 'low-power',
      })
    } catch {
      setAvailable(false)
      return
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = T.PCFShadowMap
    const scene = new T.Scene(),
      eye = new T.OrthographicCamera(-6, 6, 4, -4, 0.1, 70)
    const sun = new T.DirectionalLight(0xffefda, 2.28)
    sun.position.set(5, 10, 7)
    sun.castShadow = true
    sun.shadow.mapSize.set(1024, 1024)
    Object.assign(sun.shadow.camera, { top: 8, bottom: -8, left: -8, right: 8, near: 0.5, far: 32 })
    sun.shadow.normalBias = 0.018
    const model = pharmacy()
    scene.add(model, sun, new T.HemisphereLight(0xfffef9, 0xe6f5df, 1.87))
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    let current = { angle: reduced ? 0 : -0.68, zoom: 1 },
      goal = { angle: 0, zoom: 1 },
      frame
    function draw() {
      const ease = reduced ? 1 : 0.18
      current.angle += (goal.angle - current.angle) * ease
      current.zoom += (goal.zoom - current.zoom) * ease
      const a = current.angle + 0.49
      eye.position.set(16 * Math.sin(a), 5.2, 16 * Math.cos(a))
      eye.lookAt(0, 0, 0)
      eye.zoom = current.zoom
      eye.updateProjectionMatrix()
      renderer.render(scene, eye)
      frame =
        Math.abs(goal.angle - current.angle) + Math.abs(goal.zoom - current.zoom) > 0.0004
          ? requestAnimationFrame(draw)
          : 0
    }
    function refresh() {
      if (!frame) frame = requestAnimationFrame(draw)
    }
    const observer = new ResizeObserver(() => {
      const w = element.clientWidth,
        h = element.clientHeight
      if (!w || !h) return
      renderer.setSize(w, h, false)
      const aspect = w / h,
        scale = Math.max(3.98, 6.03 / aspect)
      Object.assign(eye, { left: -scale * aspect, right: scale * aspect, top: scale, bottom: -scale })
      refresh()
    })
    observer.observe(element)
    update.current = (value) => {
      goal = value
      refresh()
    }
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      update.current = null
      model.traverse((obj) => {
        if (obj.isMesh) {
          obj.geometry.dispose()
          obj.material.map?.dispose()
          obj.material.dispose()
        }
      })
      sun.shadow.dispose()
      renderer.dispose()
    }
  }, [setAvailable])
  useEffect(() => {
    update.current?.(camera)
  }, [camera])
  if (!available) return <img src={facade} alt="Fachada ilustrativa de Farmacia Gaete" />
  return (
    <canvas
      className="drawing"
      ref={canvas}
      tabIndex={0}
      aria-label="Maqueta de Farmacia Gaete. Usa las flechas para girar."
      role="img"
      onPointerDown={(e) => {
        drag.current = { x: e.clientX, angle: camera.angle }
        e.currentTarget.setPointerCapture(e.pointerId)
      }}
      onPointerMove={(e) => {
        const start = drag.current
        if (start) setCamera((c) => ({ ...c, angle: start.angle + (start.x - e.clientX) * 0.013 }))
      }}
      onLostPointerCapture={() => (drag.current = null)}
      onKeyDown={(e) => {
        if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
          e.preventDefault()
          setCamera((c) => ({ ...c, angle: c.angle + (e.key === 'ArrowLeft' ? -0.36 : 0.36) }))
        }
      }}
    />
  )
}
