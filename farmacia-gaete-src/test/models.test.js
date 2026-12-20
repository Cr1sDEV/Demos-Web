import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Box3, Vector3 } from 'three'
import { productModel } from '../src/productModels.js'

// A missing index in a deformed mesh can leave a valid-looking object with a
// non-finite bounding sphere. Three.js then silently culls the product.
for (let id = 0; id < 16; id++) {
  test('Producto ' + id + ' tiene volumen y vértices válidos', () => {
    const root = productModel(id)
    const size = new Box3().setFromObject(root, true).getSize(new Vector3())
    assert.ok(size.toArray().every((n) => Number.isFinite(n) && n > 0.05))
    assert.ok(Math.abs(Math.max(...size.toArray()) - 3.44) < 0.001)
    root.traverse((part) => {
      if (!part.isMesh) return
      const { geometry, material } = part
      for (const attr of Object.values(geometry.attributes)) {
        assert.ok(attr.array.every(Number.isFinite))
      }
      geometry.computeBoundingSphere()
      assert.ok(Number.isFinite(geometry.boundingSphere.radius))
      geometry.dispose()
      material.map?.dispose()
      material.dispose()
    })
  })
}
