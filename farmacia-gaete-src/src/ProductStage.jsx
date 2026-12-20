import React, { useEffect, useRef } from 'react'
import * as T from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { ArrowLeft, ArrowRight, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react'
import { productModel } from './productModels'

function createStudio(canvas) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' })
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio))
  renderer.toneMapping = T.ACESFilmicToneMapping
  renderer.toneMappingExposure = 0.87
  const scene = new T.Scene()
  const room = new RoomEnvironment()
  const generator = new T.PMREMGenerator(renderer)
  const environment = generator.fromScene(room, 0.035)
  room.dispose()
  generator.dispose()
  scene.environment = environment.texture
  scene.environmentIntensity = 0.54
  const key = new T.DirectionalLight(0xfff4dc, 2.2)
  key.position.set(-3, 5, 4)
  const rim = new T.DirectionalLight(0xe2fcff, 1.85)
  rim.position.set(2, 2, -4)
  scene.add(key, rim, new T.HemisphereLight(0xfffdf4, 0xafbebe, 0.27))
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
    const scale = 2.23 / Math.min(w, h)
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
        o.geometry.dispose()
        o.material.map?.dispose()
        o.material.dispose()
      }
    })
    model = null
  }
  return {
    command,
    display(id) {
      clear()
      orbit.reset()
      model = productModel(id)
      model.rotation.y = motion.matches ? 0 : -0.68
      scene.add(model)
      request()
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
export default function ProductStage({ product, onFallback }) {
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
      studio.current?.display(product.id)
    } catch {
      onFallback(true)
    }
  }, [product.id, onFallback])
  return (
    <>
      <div className={'product-scene t' + product.category}>
        <canvas
          ref={ref}
          className="object-canvas"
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
      <div className="model-tools">
        {tools.map(([key, label, Icon]) => (
          <button
            key={key}
            className="circle"
            aria-label={label}
            onClick={() => studio.current?.command(key)}
          >
            <Icon size={21} />
          </button>
        ))}
      </div>
      <p className="muted">Arrastra para girar o usa dos dedos para acercar.</p>
    </>
  )
}
