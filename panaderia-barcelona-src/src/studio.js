import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import marraqueta from '../../panaderia-freire/models/marraqueta.glb?url'
import hallulla from '../../panaderia-freire/models/hallulla.glb?url'
import empanada from '../../panaderia-freire/models/empanada.glb?url'
import torta from '../../panaderia-freire/models/torta.glb?url'
import { bread, kuchen } from './pastry'

const assets = {
  'marraqueta-pan': [marraqueta, 0, -0.58],
  'hallulla-pan': [hallulla, 0, 0.82],
  'empanada-pino': [empanada, -Math.PI / 2, Math.PI + 0.24],
  'torta-pasteleria': [torta, 0, 0.22],
}
async function getObject(id) {
  if (id === 'pan-amasado') return bread()
  if (id === 'kuchen-frambuesa') return kuchen()
  const [url, x, y] = assets[id]
  const { scene } = await new GLTFLoader().loadAsync(url)
  scene.rotation.set(x, y, 0, 'YXZ')
  if (id !== 'torta-pasteleria')
    scene.traverse((node) => {
      if (!node.isMesh) return
      const mat = node.material
      mat.color.multiplyScalar(id === 'hallulla-pan' ? 0.78 : 0.97)
      // Apply fine toasted pores in world space to avoid UV seams when zooming.
      mat.onBeforeCompile = (shader) => {
        shader.vertexShader =
          'varying vec3 crustPos;\n' +
          shader.vertexShader.replace(
            '#include <begin_vertex>',
            `#include <begin_vertex>
        crustPos=(modelMatrix*vec4(position,1.)).xyz;`,
          )
        shader.fragmentShader =
          `
        varying vec3 crustPos;
        float speckle(vec3 p){
          p=fract(p*vec3(.1031,.1030,.0973));
          p+=dot(p,p.yxz+33.33);
          return fract((p.x+p.y)*p.z);
        }
        float surfaceNoise(vec3 v){
          vec3 a=floor(v), w=smoothstep(vec3(0.),vec3(1.),fract(v));
          vec3 x=vec3(1,0,0),y=vec3(0,1,0),z=vec3(0,0,1);
          return mix(mix(mix(speckle(a),speckle(a+x),w.x),mix(speckle(a+y),speckle(a+x+y),w.x),w.y),
                     mix(mix(speckle(a+z),speckle(a+z+x),w.x),mix(speckle(a+z+y),speckle(a+z+x+y),w.x),w.y),w.z);
        }
      ` +
          shader.fragmentShader.replace(
            '#include <map_fragment>',
            `#include <map_fragment>
        float crumb=surfaceNoise(crustPos*112.)-.5;
        float toast=surfaceNoise(crustPos*17.)-.5;
        diffuseColor.rgb*=1.+crumb*.37+toast*vec3(.13,.24,.38);
      `,
          )
      }
    })
  return scene
}

function release(root) {
  const resources = new Set()
  root.traverse((node) => {
    if (!node.isMesh) return
    if (node.isInstancedMesh) resources.add(node)
    resources.add(node.geometry)
    for (const material of [].concat(node.material)) {
      resources.add(material)
      for (const value of Object.values(material)) {
        if (value?.isTexture) resources.add(value)
      }
    }
  })
  for (const resource of resources) {
    resource.dispose()
    resource.image?.close?.()
  }
}

function contactShadow() {
  const surface = document.createElement('canvas')
  surface.width = surface.height = 128
  const ctx = surface.getContext('2d')
  const shade = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  shade.addColorStop(0, '#48160099')
  shade.addColorStop(0.55, '#48160055')
  shade.addColorStop(1, '#48160000')
  ctx.fillStyle = shade
  ctx.fillRect(0, 0, 128, 128)
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 2.6),
    new THREE.MeshBasicMaterial({
      map: new THREE.CanvasTexture(surface),
      transparent: true,
      depthWrite: false,
    }),
  )
  shadow.rotation.x = -Math.PI / 2
  return shadow
}

export function createStudio(canvas, report, onZoom, onPause, inline = false) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.shadowMap.autoUpdate = false
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(34, 1, 0.05, 40)
  camera.position.set(0, 0, 4)
  const controls = new OrbitControls(camera, canvas)
  controls.enablePan = false
  controls.enableDamping = true
  controls.dampingFactor = 0.12
  controls.autoRotateSpeed = inline ? 0.84 : 1.35
  // Let page scrolling pass over the hero until the visitor engages the model.
  function wheel(event) {
    if (document.activeElement !== canvas) event.stopImmediatePropagation()
  }
  if (inline)
    canvas.addEventListener('wheel', wheel, { capture: true, passive: true })
  controls.zoomSpeed = 0.8
  const light = new THREE.DirectionalLight(0xfff2de, 2.03)
  light.position.set(-3, 5, 4)
  light.castShadow = true
  light.shadow.mapSize.set(1024, 1024)
  Object.assign(light.shadow.camera, {
    left: -1.6,
    right: 1.6,
    bottom: -1.6,
    top: 1.6,
    near: 0.1,
    far: 12,
  })
  light.shadow.camera.updateProjectionMatrix()
  light.shadow.normalBias = 0.006
  const rim = new THREE.DirectionalLight(0xffedd3, 1.21)
  rim.position.set(2, 3, -4)
  const shadow = contactShadow()
  shadow.visible = false
  scene.add(
    light,
    rim,
    new THREE.HemisphereLight(0xfffaff, 0xffdbb6, 1.23),
    shadow,
  )
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let model,
    frame,
    previous = 0,
    version = 0,
    disposed = false,
    baseDistance = 4,
    zoom = 100,
    angle = 0.54

  function render(time) {
    frame = 0
    const dt = Math.min((time - previous) / 1000, 0.05)
    previous = time
    const moving = controls.update(dt)
    const percent = Math.round((100 * baseDistance) / controls.getDistance())
    if (percent !== zoom) {
      zoom = percent
      onZoom(zoom)
    }
    if (model) {
      shadow.material.opacity = THREE.MathUtils.smoothstep(
        camera.position.y / controls.getDistance(),
        0,
        0.38,
      )
      renderer.render(scene, camera)
      if (moving || controls.autoRotate) invalidate()
    }
  }
  function invalidate() {
    if (!disposed && !frame) frame = requestAnimationFrame(render)
  }
  function pause() {
    controls.autoRotate = false
    onPause()
  }
  controls.addEventListener('change', invalidate)
  controls.addEventListener('start', pause)
  function reset() {
    pause()
    controls.enableDamping = false
    controls.reset()
    controls.enableDamping = !reduced.matches
    camera.position
      .set(0, Math.sin(angle), Math.cos(angle))
      .multiplyScalar(baseDistance)
    controls.update()
    invalidate()
  }
  function resize() {
    const width = canvas.clientWidth,
      height = canvas.clientHeight
    if (!width || !height) return
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    baseDistance = inline
      ? Math.max(3.8, 4.85 / camera.aspect)
      : Math.max(4.05, 4.65 / camera.aspect)
    controls.minDistance = baseDistance * 0.4
    controls.maxDistance = baseDistance * 1.5
    camera.position.setLength((baseDistance * 100) / zoom)
    invalidate()
  }
  camera.position.set(0, 0.55, 1)
  resize()
  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  function lost() {
    pause()
    version++
    report('error')
  }
  canvas.addEventListener('webglcontextlost', lost)
  // Freeze the outgoing frame only during the dissolve, using one WebGL context.
  function fadeOut() {
    renderer.render(scene, camera)
    const frameCopy = document.createElement('canvas')
    frameCopy.width = canvas.width
    frameCopy.height = canvas.height
    frameCopy.className = 'outgoing'
    frameCopy.setAttribute('aria-hidden', 'true')
    frameCopy.getContext('2d').drawImage(canvas, 0, 0)
    canvas.after(frameCopy)
    const fade = frameCopy.animate(
      [
        { opacity: 1, transform: 'none' },
        { opacity: 0, transform: 'translateX(-6%) scale(.91)' },
      ],
      { duration: 530, easing: 'ease-out', fill: 'forwards' },
    )
    fade.onfinish = fade.oncancel = () => frameCopy.remove()
  }
  return {
    async load(id) {
      const token = ++version
      pause()
      report(inline && model ? 'swapping' : 'loading')
      try {
        const root = await getObject(id)
        if (token !== version) {
          release(root)
          return
        }
        const bounds = new THREE.Box3().setFromObject(root, true)
        const size = bounds.getSize(new THREE.Vector3())
        const factor = 2 / Math.max(size.x, size.z, size.y)
        const center = bounds.getCenter(new THREE.Vector3())
        root.position.sub(center)
        root.traverse((n) => {
          if (n.isMesh) {
            n.castShadow = true
            n.receiveShadow = true
          }
        })
        if (model) {
          if (inline && !reduced.matches) fadeOut()
          scene.remove(model)
          release(model)
        }
        model = new THREE.Group()
        model.add(root)
        model.scale.setScalar(factor)
        shadow.position.y = (-size.y * factor) / 2 - 0.018
        shadow.scale.set((size.x * factor) / 2, (size.z * factor) / 2, 1)
        shadow.visible = true
        scene.add(model)
        renderer.shadowMap.needsUpdate = true
        angle =
          id === 'torta-pasteleria'
            ? 0.4
            : id === 'kuchen-frambuesa'
              ? 0.44
              : 0.58
        reset()
        renderer.render(scene, camera)
        if (!reduced.matches)
          canvas.animate(
            [
              {
                opacity: 0,
                transform: inline ? 'translateX(6%) scale(.91)' : 'scale(.94)',
              },
              { opacity: 1, transform: 'none' },
            ],
            { duration: inline ? 640 : 350, easing: 'ease-out' },
          )
        report('ready')
      } catch {
        if (token === version) report('error')
      }
    },
    reset,
    spin(enabled) {
      controls.autoRotate = enabled
      invalidate()
    },
    zoomBy(factor) {
      camera.position.setLength(
        THREE.MathUtils.clamp(
          controls.getDistance() / factor,
          controls.minDistance,
          controls.maxDistance,
        ),
      )
      invalidate()
    },
    orbit(horizontal, vertical) {
      pause()
      const s = new THREE.Spherical().setFromVector3(camera.position)
      s.theta += horizontal * 0.22
      s.phi = THREE.MathUtils.clamp(
        s.phi + vertical * 0.22,
        0.01,
        Math.PI - 0.01,
      )
      camera.position.setFromSpherical(s)
      invalidate()
    },
    dispose() {
      disposed = true
      version++
      cancelAnimationFrame(frame)
      observer.disconnect()
      canvas.removeEventListener('webglcontextlost', lost)
      canvas.removeEventListener('wheel', wheel, true)
      controls.dispose()
      release(scene)
      light.shadow.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
    },
  }
}
