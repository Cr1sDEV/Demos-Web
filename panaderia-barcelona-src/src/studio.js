import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import marraqueta from '../../panaderia-freire/models/marraqueta.glb?url'
import hallulla from '../../panaderia-freire/models/hallulla.glb?url'
import empanada from '../../panaderia-freire/models/empanada.glb?url'
import torta from '../../panaderia-freire/models/torta.glb?url'
import { bread, kuchen } from './pastry'
import grainUrl from '../../panaderia-freire/assets/textures/marraqueta-albedo.webp'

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
  return scene
}

const textureStrength = {
  'marraqueta-pan': 0.86,
  'hallulla-pan': 0.51,
  'pan-amasado': 0.86,
  'empanada-pino': 0.59,
  'kuchen-frambuesa': 0.57,
  'torta-pasteleria': 0.28,
}

function toastedSurface(mat, id, grainMap) {
  mat.metalness = 0
  mat.color.multiplyScalar(id === 'hallulla-pan' ? 0.85 : 1)
  if (mat.map) mat.map.anisotropy = grainMap.anisotropy
  // Apply fine toasted pores in world space to avoid UV seams when zooming.
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.bakedGrain = { value: grainMap }
    shader.uniforms.grainStrength = { value: textureStrength[id] }
    shader.vertexShader =
      'varying vec3 crustPos;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vec4 localCrust=vec4(position,1.);
        #ifdef USE_INSTANCING
          localCrust=instanceMatrix*localCrust;
        #endif
        crustPos=(modelMatrix*localCrust).xyz;`,
      )
    shader.fragmentShader =
      `
        varying vec3 crustPos;
        uniform sampler2D bakedGrain;
        uniform float grainStrength;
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
        vec3 weight=pow(abs(normalize(cross(dFdx(crustPos),dFdy(crustPos)))),vec3(4.));
        weight/=max(.0001,weight.x+weight.y+weight.z);
        vec3 q=crustPos*.88;
        vec3 crust=texture2D(bakedGrain,q.yz).rgb*weight.x+
                   texture2D(bakedGrain,q.xz).rgb*weight.y+
                   texture2D(bakedGrain,q.xy).rgb*weight.z;
        vec3 pores=(crust-vec3(.80,.57,.38))*vec3(1.3,1.8,1.9);
        diffuseColor.rgb*=max(vec3(.22),1.+grainStrength*(pores+crumb*.17+toast*vec3(.15,.28,.45)));
      `,
      )
  }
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
  surface.width = surface.height = 256
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(3.6, 3.6),
    new THREE.MeshBasicMaterial({
      map: new THREE.CanvasTexture(surface),
      transparent: true,
      depthWrite: false,
    }),
  )
  shadow.rotation.x = -Math.PI / 2
  return shadow
}

// Bake a soft footprint once per item. The lower part of each mesh casts
// a tight shadow and the full silhouette contributes a wider penumbra.
function projectShadow(model, shadow) {
  const surface = shadow.material.map.image
  const ctx = surface.getContext('2d')
  ctx.clearRect(0, 0, 256, 256)
  const mask = document.createElement('canvas')
  mask.width = mask.height = 256
  const brush = mask.getContext('2d')
  const point = new THREE.Vector3()
  model.updateMatrixWorld(true)
  for (const contact of [false, true]) {
    brush.clearRect(0, 0, 256, 256)
    model.traverse((mesh) => {
      if (!mesh.isMesh || mesh.isInstancedMesh) return
      const positions = mesh.geometry.attributes.position
      const step = Math.max(1, Math.floor(positions.count / 6500))
      for (let i = 0; i < positions.count; i += step) {
        point.fromBufferAttribute(positions, i).applyMatrix4(mesh.matrixWorld)
        const h = point.y - shadow.position.y
        if (contact && h > 0.15) continue
        const offset = contact ? 0 : h * 0.22
        brush.fillRect(
          124 + 71 * (point.x + offset),
          124 + 71 * (point.z - offset * 0.6),
          8,
          8,
        )
      }
    })
    ctx.filter = contact ? 'blur(4px)' : 'blur(13px)'
    ctx.globalAlpha = contact ? 0.7 : 0.46
    ctx.drawImage(mask, 0, 0)
  }
  shadow.material.map.needsUpdate = true
}

// Measure the silhouette over a turn, including perspective foreshortening.
// One fixed fit per model keeps the scale steady while it rotates.
function envelope(root, angle, distance) {
  root.updateMatrixWorld(true)
  const point = new THREE.Vector3()
  const sin = Math.sin(angle),
    cos = Math.cos(angle)
  let halfWidth = 0,
    low = Infinity,
    high = -Infinity
  root.traverse((mesh) => {
    if (!mesh.isMesh || mesh.isInstancedMesh) return
    const vertices = mesh.geometry.attributes.position
    const stride = Math.max(1, Math.floor(vertices.count / 4500))
    for (let i = 0; i < vertices.count; i += stride) {
      const { x, y, z } = point
        .fromBufferAttribute(vertices, i)
        .applyMatrix4(mesh.matrixWorld)
      const r = Math.hypot(x, z)
      const depth = distance - y * sin
      halfWidth = Math.max(
        halfWidth,
        r / Math.sqrt(depth * depth - r * r * cos * cos),
      )
      high = Math.max(high, (y * cos + r * sin) / (depth + r * cos))
      low = Math.min(low, (y * cos - r * sin) / (depth - r * cos))
    }
  })
  return { halfWidth, low, high }
}

export function createStudio(
  canvas,
  report,
  onZoom,
  onPause,
  inline = false,
  onInteract,
) {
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
  const light = new THREE.DirectionalLight(0xffeed8, 2.55)
  light.position.set(-4.5, 5, 2.4)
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
  const rim = new THREE.DirectionalLight(0xffe1b9, 1.75)
  rim.position.set(2, 3, -4)
  const grainMap = new THREE.TextureLoader().load(grainUrl, () => invalidate())
  grainMap.wrapS = grainMap.wrapT = THREE.RepeatWrapping
  grainMap.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy())
  const shadow = contactShadow()
  shadow.visible = false
  scene.add(
    light,
    rim,
    new THREE.HemisphereLight(0xf1f3ff, 0xffcfac, 1.04),
    shadow,
  )
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let profile,
    restoring = false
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
    if (restoring) {
      const orbit = new THREE.Spherical().setFromVector3(camera.position)
      const targetPhi = Math.PI / 2 - angle
      orbit.radius = THREE.MathUtils.damp(orbit.radius, baseDistance, 6, dt)
      orbit.phi = THREE.MathUtils.damp(orbit.phi, targetPhi, 6, dt)
      restoring =
        Math.abs(orbit.radius - baseDistance) > 0.002 ||
        Math.abs(orbit.phi - targetPhi) > 0.001
      if (!restoring) {
        orbit.radius = baseDistance
        orbit.phi = targetPhi
      }
      camera.position.setFromSpherical(orbit)
    }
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
    restoring = false
    controls.autoRotate = false
    onPause()
  }
  controls.addEventListener('change', invalidate)
  controls.addEventListener('start', () => {
    pause()
    onInteract?.(true)
  })
  controls.addEventListener('end', () => onInteract?.(false))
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
    if (inline && profile) {
      const { low, high, halfWidth } = profile
      const safeWidth =
        width - (matchMedia('(max-width: 820px)').matches ? width * 0.065 : 100)
      const pixels = Math.min(
        (height * 0.89) / (high - low),
        safeWidth / (2 * halfWidth),
      )
      camera.fov =
        2 * THREE.MathUtils.radToDeg(Math.atan(height / (2 * pixels)))
      camera.setViewOffset(
        width,
        height,
        0,
        (-(high + low) * pixels) / 2,
        width,
        height,
      )
    }
    camera.updateProjectionMatrix()
    baseDistance = inline ? 6.5 : Math.max(4.05, 4.65 / camera.aspect)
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
            toastedSurface(n.material, id, grainMap)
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
        projectShadow(model, shadow)
        shadow.visible = true
        scene.add(model)
        renderer.shadowMap.needsUpdate = true
        angle =
          id === 'torta-pasteleria'
            ? 0.4
            : id === 'kuchen-frambuesa'
              ? 0.44
              : 0.58
        if (inline) {
          profile = envelope(model, angle, baseDistance)
          resize()
        }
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
      restoring = enabled && inline && !reduced.matches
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
      grainMap.dispose()
      release(scene)
      light.shadow.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
    },
  }
}
