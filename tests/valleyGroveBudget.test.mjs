import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import { buildLandscape } from '../src/scenes/valley.js';
import { valleyFog } from '../src/core/vistaAtmosphere.js';

const BASELINE_NEAR_TRIS = 2_586_708;

function triangleBreakdown(mesh) {
  const { index, attributes } = mesh.geometry;
  const part = attributes.aPart;
  let wood = 0, foliage = 0;
  for (let i = 0; i < index.count; i += 3) {
    if (part.getX(index.getX(i)) < 0.5) wood++;
    else foliage++;
  }
  return { wood, foliage, total: wood + foliage };
}

test('near-band grove prototypes stay within desktop triangle budgets without altering far bands or attributes', t => {
  const noop = () => {};
  const paint = new Proxy({ createLinearGradient: () => ({ addColorStop: noop }) }, { get: (o, k) => o[k] ?? noop });
  const oldDoc = globalThis.document;
  globalThis.document = { createElement: () => ({ getContext: () => paint }) };
  t.after(() => {
    if (oldDoc === undefined) delete globalThis.document;
    else globalThis.document = oldDoc;
  });

  const group = new T.Group();
  const palette = { fog: valleyFog, sun: '-.54,.79,-.31', light: { uniforms: {} } };
  const { site } = buildLandscape(group, palette, { value: 0 }, false);

  const byName = new Map();
  for (const child of site.children) {
    if (!child.isInstancedMesh) continue;
    if (!['Low myrtle', 'Ancient cedars', 'Orchards', 'Cypresses', 'Hanging gardens'].includes(child.name)) continue;
    if (!byName.has(child.name)) byName.set(child.name, []);
    byName.get(child.name).push(child);
  }

  const requiredAttrs = ['position', 'normal', 'uv', 'aAo', 'aPart'];
  for (const [name, meshes] of byName) {
    for (const mesh of meshes) {
      for (const attr of requiredAttrs) {
        assert.ok(mesh.geometry.attributes[attr], `${name} missing attribute ${attr}`);
      }
    }
  }

  // Each of the four grove types splits into [near, far] bands in groves.finish().
  const expected = {
    'Low myrtle': { nearCount: 1690, farCount: 627, farTris: 80 },
    'Ancient cedars': { nearCount: 115, farCount: 257, farTris: 136 },
    'Orchards': { nearCount: 93, farCount: 181, farTris: 136 },
    'Cypresses': { nearCount: 106, farCount: 395, farTris: 152 },
  };

  let nearTotal = 0;
  for (const [name, spec] of Object.entries(expected)) {
    const meshes = byName.get(name);
    assert.equal(meshes?.length, 2, `${name} should have near and far bands`);
    const [nearMesh, farMesh] = meshes;

    assert.equal(nearMesh.count, spec.nearCount, `${name} near instance count should be unchanged`);
    assert.equal(farMesh.count, spec.farCount, `${name} far instance count should be unchanged`);

    const farTris = triangleBreakdown(farMesh).total;
    assert.equal(farTris, spec.farTris, `${name} far prototype tessellation should be unchanged`);

    const near = triangleBreakdown(nearMesh);
    nearTotal += near.total * nearMesh.count;

    if (name === 'Ancient cedars' || name === 'Orchards') {
      assert.ok(near.wood <= 800, `${name} near wood triangles (${near.wood}) must be <= 800 per tree`);
    } else if (name === 'Low myrtle') {
      assert.ok(near.total <= 320, `${name} near triangles (${near.total}) must be <= 320 per shrub`);
    } else if (name === 'Cypresses') {
      assert.ok(near.total <= 1800, `${name} near triangles (${near.total}) must be <= 1800 per tree`);
    }
  }

  // Hanging gardens (TRAILING) must remain unchanged.
  const trailing = byName.get('Hanging gardens');
  assert.equal(trailing?.length, 1);
  assert.equal(trailing[0].count, 663);
  assert.equal(triangleBreakdown(trailing[0]).total, 160);

  // Combined near-band budget: <= 1,100,000 triangles and >= 55% drop from 2,586,708 baseline.
  assert.ok(
    nearTotal <= 1_100_000,
    `combined near-band grove triangles (${nearTotal}) must be <= 1,100,000`
  );
  const dropRatio = 1 - nearTotal / BASELINE_NEAR_TRIS;
  assert.ok(
    dropRatio >= 0.55,
    `near-band grove triangle drop (${(dropRatio * 100).toFixed(2)}%) must be >= 55%`
  );
});
