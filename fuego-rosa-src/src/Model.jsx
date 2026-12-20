import React, { useEffect, useRef } from 'react'
import * as T from 'three'
import { productModel } from './productModels'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { ArrowLeft, ArrowRight, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react'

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

function createStudio(canvas) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' })
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio))
  renderer.toneMapping = T.ACESFilmicToneMapping
  renderer.toneMappingExposure = 0.87
  const scene = new T.Scene()
  const environment = studio()
  scene.environment = environment
  const key = new T.DirectionalLight(0xfff2ef, 1.15)
  scene.add(key, new T.HemisphereLight(0xfffbfc, 0xffc0cc, 0.4))
  const camera = new T.OrthographicCamera(-3, 3, 3, -3, 0.1, 40)
  camera.position.z = 10
  const orbit = new OrbitControls(camera, canvas)
  orbit.enablePan = false
  orbit.minZoom = 0.7
  orbit.maxZoom = 2.4
  orbit.rotateSpeed = 0.67
  orbit.enableDamping = false
  orbit.touches.TWO = T.TOUCH.DOLLY_PAN
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  let model,
    previous,
    extent = new T.Vector3(4, 4, 4),
    frame = 0
  function draw() {
    frame = 0
    if (!model) return
    model.rotation.y = motion.matches ? 0 : model.rotation.y * 0.84
    if (Math.abs(model.rotation.y) < 0.001) model.rotation.y = 0
    renderer.render(scene, camera)
    if (model.rotation.y) request()
  }
  function request() {
    if (!frame) frame = requestAnimationFrame(draw)
  }
  orbit.addEventListener('change', request)
  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas
    if (!w || !h) return
    renderer.setSize(w, h, false)
    const scale = 0.595 * Math.max(extent.x / w, extent.y / h, extent.z / Math.min(w, h))
    Object.assign(camera, { left: -w * scale, right: w * scale, top: h * scale, bottom: -h * scale })
    camera.updateProjectionMatrix()
    request()
  }
  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  resize()
  function changeZoom(amount) {
    camera.zoom = T.MathUtils.clamp(camera.zoom * amount, orbit.minZoom, orbit.maxZoom)
    camera.updateProjectionMatrix()
    orbit.update()
    request()
  }
  function command(key) {
    switch (key) {
      case 'ArrowLeft':
        orbit.rotateLeft(0.55)
        break
      case 'ArrowRight':
        orbit.rotateLeft(-0.55)
        break
      case 'ArrowUp':
        orbit.rotateUp(0.4)
        break
      case 'ArrowDown':
        orbit.rotateUp(-0.4)
        break
      case '+':
      case '=':
        changeZoom(1.24)
        break
      case '-':
        changeZoom(1 / 1.24)
        break
      case '0':
        orbit.reset()
        break
      default:
        return false
    }
    orbit.update()
    request()
    return true
  }
  function clear() {
    if (!model) return
    scene.remove(model)
    model.traverse((o) => {
      if (o.isMesh) {
        if (o.isInstancedMesh) o.dispose()
        o.geometry.dispose()
        o.material.map?.dispose()
        o.material.dispose()
      }
    })
    model = null
  }
  return {
    command,
    display(product, tone, single) {
      const identity = product.id + '-' + single
      const changed = identity !== previous
      previous = identity
      clear()
      if (changed) orbit.reset()
      const nails = product.category === 2
      scene.environmentIntensity = nails ? 0.36 : 0.56
      key.position.set(3, nails ? 4 : 5, nails ? 3 : 6)
      renderer.toneMappingExposure = nails ? 0.8 : 0.89
      const root = productModel(product, tone, single)
      const bounds = new T.Box3().setFromObject(root, true)
      root.position.sub(bounds.getCenter(new T.Vector3()))
      bounds.getSize(extent)
      model = new T.Group()
      model.add(root)
      model.rotation.y = !changed || motion.matches ? 0 : -0.68
      scene.add(model)
      resize()
    },
    dispose() {
      observer.disconnect()
      cancelAnimationFrame(frame)
      orbit.removeEventListener('change', request)
      orbit.dispose()
      clear()
      environment.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
    },
  }
}

const tools = [
  ['ArrowLeft', 'Girar a la izquierda', ArrowLeft],
  ['-', 'Alejar', ZoomOut],
  ['0', 'Restablecer vista', RotateCcw],
  ['+', 'Acercar', ZoomIn],
  ['ArrowRight', 'Girar a la derecha', ArrowRight],
]
export default function Model({ product, tone, single, onFallback }) {
  const ref = useRef(null)
  const studio = useRef(null)
  useEffect(() => {
    const element = ref.current
    const lost = () => onFallback(true)
    element.addEventListener('webglcontextlost', lost)
    try {
      studio.current = createStudio(element)
    } catch {
      lost()
    }
    return () => {
      element.removeEventListener('webglcontextlost', lost)
      studio.current?.dispose()
      studio.current = null
    }
  }, [onFallback])
  useEffect(() => {
    try {
      studio.current?.display(product, tone, single)
    } catch {
      onFallback(true)
    }
  }, [product, tone, single, onFallback])
  return (
    <>
      <div className="product-scene">
        <canvas
          ref={ref}
          className="canvas"
          role="img"
          tabIndex={0}
          aria-label={
            product.name +
            ' en 3D. Usa las flechas para girar, más y menos para el zoom y cero para restablecer.'
          }
          onKeyDown={(e) => {
            if (!e.ctrlKey && !e.metaKey && studio.current?.command(e.key)) e.preventDefault()
          }}
        />
      </div>
      <div className="turn">
        {tools.map(([key, label, Icon]) => (
          <button key={key} className="icon" aria-label={label} onClick={() => studio.current?.command(key)}>
            <Icon size={21} />
          </button>
        ))}
      </div>
    </>
  )
}
