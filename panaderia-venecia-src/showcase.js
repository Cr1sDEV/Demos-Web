import * as THREE from 'three'
import { buildShot, grainUrl } from '../panaderia-barcelona-src/src/studio'

const interval = 6000
const travel = 680
const { sin, cos } = Math

// Una envolvente fija para toda la vuelta evita que el encuadre "respire"
// al pasar del canto de la empanada a su cara más ancha.
function measure(model) {
  const bounds = new THREE.Box3().setFromObject(model, true)
  let radius = 0
  const v = new THREE.Vector3()
  model.traverse((mesh) => {
    if (!mesh.isMesh || mesh.isInstancedMesh) return
    const points = mesh.geometry.attributes.position
    for (let i = 0; i < points.count; i++) {
      v.fromBufferAttribute(points, i).applyMatrix4(mesh.matrixWorld)
      radius = Math.max(radius, Math.hypot(v.x, v.z))
    }
  })
  return { radius, height: bounds.max.y - bounds.min.y }
}

// Una cámara y un contexto WebGL para la portada. Solo se prepara la pieza siguiente.
export function showcase(renderer, camera, intro, products, onChange) {
  const slides = [intro, ...products]
  let current = intro,
    outgoing = null,
    pending = null
  let age = 0,
    progress = 0,
    manual = false
  const grain = new THREE.TextureLoader().load(grainUrl)
  grain.wrapS = grain.wrapT = THREE.RepeatWrapping
  grain.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy())
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.autoClear = false

  function discard() {
    if (!pending) return
    pending.shot?.dispose?.()
    pending = null
  }
  function settle() {
    outgoing?.dispose?.()
    outgoing = null
    progress = 0
  }
  function interrupt() {
    const inTransition = Boolean(outgoing)
    age = 0
    manual = false
    settle()
    return inTransition
  }
  function prepare(index) {
    if (pending?.index === index && !pending.failed) return pending.promise
    discard()
    const entry = { index }
    pending = entry
    // La hogaza ya tiene escena y texturas propias. Se reutiliza en cada vuelta.
    if (slides[index] === intro) {
      entry.shot = intro
      entry.promise = Promise.resolve()
      return entry.promise
    }
    entry.promise = buildShot(slides[index].id, grain, false)
      .then(async (shot) => {
        if (pending !== entry) {
          shot.dispose()
          return
        }
        const { radius, height } = measure(shot.model)
        const tilt = shot.angle
        Object.assign(shot, {
          index,
          radius,
          height,
          tilt,
          initialTilt: tilt,
          angle: 0,
          initialAngle: 0,
        })
        try {
          await renderer.compileAsync(shot.scene, camera)
        } catch {
          /* Se compila al dibujar. */
        }
        if (pending === entry) entry.shot = shot
        else shot.dispose()
      })
      .catch(() => {
        if (pending === entry) entry.failed = true
      })
    return entry.promise
  }
  const nextIndex = (step = 1) => (current.index + step + slides.length) % slides.length

  function change(animate) {
    if (!pending?.shot) return
    settle()
    outgoing = current
    current = pending.shot
    current.angle = current.initialAngle
    current.tilt = current.initialTilt
    pending = null
    age = age >= interval && age < interval + 100 ? age - interval : 0
    manual = false
    if (!animate) settle()
    onChange(slides[current.index])
    prepare(nextIndex())
  }
  async function select(step) {
    const index = nextIndex(step)
    manual = true
    age = 0
    const loading = prepare(index)
    await loading
    if (!manual || pending?.promise !== loading) return
    // Un clic responde incluso con la presentación detenida.
    change(false)
    manual = false
  }

  function advance(elapsed, delta, animate) {
    current.angle += delta
    age += elapsed
    if (outgoing) {
      outgoing.angle += delta
      progress += elapsed / travel
      if (progress >= 1) settle()
    }
    if (manual) return
    if (!pending) prepare(nextIndex())
    if (pending?.failed && age >= interval) {
      const skip = (pending.index + 1) % slides.length
      age = 0
      prepare(skip)
    }
    if (age >= interval) change(animate)
  }
  function draw(shot, aspect, offset) {
    const { angle, tilt } = shot
    const loaf = shot === intro
    let width, middle
    if (loaf) {
      width = Math.max(2.25, aspect * (1.54 + 0.75 * sin(tilt)))
      middle = 0.025 - 0.055 * sin(tilt * 2)
      shot.bread.rotation.y = angle
      camera.position.set(0, 0.484 + 5 * sin(tilt), 5 * cos(tilt))
      camera.lookAt(0, 0.484, 0)
    } else {
      const extent = 2 * shot.radius * sin(tilt) + shot.height * cos(tilt)
      width = Math.max((2 * shot.radius) / 0.91, (aspect * extent) / 0.94)
      middle = 0
      const r = 5 * cos(tilt)
      camera.position.set(-sin(angle) * r, 5 * sin(tilt), cos(angle) * r)
      camera.lookAt(0, 0, 0)
    }
    // El producto que sale se aleja, y el siguiente se acerca sin dejar de girar.
    const half = width * (0.5 + 0.19 * Math.abs(offset))
    camera.left = -half * (1 + offset * 2)
    camera.right = half * (1 - offset * 2)
    camera.top = middle + half / aspect
    camera.bottom = middle - half / aspect
    camera.updateProjectionMatrix()
    renderer.render(shot.scene, camera)
  }
  function render(aspect) {
    renderer.clear()
    if (!outgoing) return draw(current, aspect, 0)
    const t = THREE.MathUtils.smootherstep(progress, 0, 1)
    draw(outgoing, aspect, -t)
    renderer.clearDepth()
    draw(current, aspect, 1 - t)
  }
  return {
    get current() {
      return current
    },
    advance,
    render,
    interrupt,
    select,
    dispose() {
      discard()
      settle()
      current.dispose?.()
      grain.dispose()
    },
  }
}
