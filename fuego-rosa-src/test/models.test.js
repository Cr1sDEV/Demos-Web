import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Box3, Vector3 } from 'three'
import products from '../src/catalogo.json' with { type: 'json' }
import { productModel } from '../src/productModels.js'

// Only the geometry is tested here. Labels and nail polish are painted in the browser.
function noop() {}
const context = {
  fillRect: noop,
  fillText: noop,
  translate: noop,
  rotate: noop,
  beginPath: noop,
  moveTo: noop,
  lineTo: noop,
  quadraticCurveTo: noop,
  fill: noop,
  stroke: noop,
  createLinearGradient: () => ({ addColorStop: noop }),
}
globalThis.document = { createElement: () => ({ getContext: () => context }) }

function check(product, tone, single) {
  const model = productModel(product, tone, single)
  const size = new Box3().setFromObject(model, true).getSize(new Vector3())
  assert.ok(size.toArray().every((n) => Number.isFinite(n) && n > 0.05))
  model.traverse((part) => {
    if (!part.isMesh) return
    for (const attr of Object.values(part.geometry.attributes)) assert.ok(attr.array.every(Number.isFinite))
    if (part.isInstancedMesh) assert.ok(part.instanceMatrix.array.every(Number.isFinite))
    part.geometry.dispose()
    part.material.map?.dispose()
    part.material.dispose()
  })
  return size
}

for (const p of products) {
  test(p.name, () => {
    assert.equal(p.colors?.length ?? 0, p.tones.length)
    if (!p.tones.length) {
      const size = check(p, 0, false)
      if (p.category === 2) assert.ok(check(p, 0, true).x < size.x)
    }
    p.tones.forEach((_, index) => check(p, index + 1, false))
  })
}
