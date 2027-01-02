import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import { buildPrecincts } from '../src/scenes/valley.js';
import { materials, workshop } from '../src/scenes/valleyCraft.js';
import { seeded } from '../src/scenes/rootSpringSanctuary.js';
import { groves } from '../src/scenes/valleyTrees.js';

const ORCHARD_MATERIALS = new Set([
  'Orchard wood',
  'Mudhammatan • orchard leaf',
  'Pomegranate and date skins',
  'Sidr leaves',
  'Talh leaves',
  'Talh • stacked hands',
  'Orchard fruit',
]);

const FRUIT_MATERIALS = new Set([
  'Pomegranate and date skins',
  'Talh • stacked hands',
  'Orchard fruit',
]);

test('orchard trees stay within retessellated triangle budgets and preserve prototypes, normals, and footprints', () => {
  const site = new T.Group(), time = { value: 0 }, light = { uniforms: {} };
  const shop = workshop(site), m = materials(light, time);
  const { nav } = buildPrecincts(site, shop, m, time, groves(site, time, seeded(327), {}));
  shop.finish();
  site.updateMatrixWorld();

  const orchardMeshes = site.children.filter(o => ORCHARD_MATERIALS.has(o.name));
  const seenNames = new Set(orchardMeshes.map(o => o.name));
  assert.deepEqual([...seenNames].sort(), [...ORCHARD_MATERIALS].sort());

  const woodMeshes = orchardMeshes.filter(o => o.name === 'Orchard wood');
  assert.equal(woodMeshes.length, 4, 'expected 4 orchard tree prototypes');
  const protoCounts = woodMeshes.map(o => o.count).sort((a, b) => a - b);
  assert.deepEqual(protoCounts, [6, 7, 12, 12], 'expected 6 dates, 7 pomegranates, 12 sidr, 12 talh');

  const totalTrees = protoCounts.reduce((a, b) => a + b, 0);
  assert.equal(totalTrees, 37);

  let totalTriangles = 0;
  let fruitTriangles = 0;
  for (const mesh of orchardMeshes) {
    assert.ok(mesh.isInstancedMesh, `${mesh.name} should be instanced`);
    const trisPerInstance = mesh.geometry.index
      ? mesh.geometry.index.count / 3
      : mesh.geometry.attributes.position.count / 3;
    const tris = trisPerInstance * mesh.count;
    totalTriangles += tris;
    if (FRUIT_MATERIALS.has(mesh.name)) fruitTriangles += tris;

    // Verify finite normals everywhere, and 100% unit-length normals on curved wood/fruit surfaces.
    const { normal } = mesh.geometry.attributes;
    assert.ok(normal && normal.count > 0, `${mesh.name} must have normals`);
    const requireAllUnit = mesh.name === 'Orchard wood' || FRUIT_MATERIALS.has(mesh.name);
    let unitCount = 0;
    for (let i = 0; i < normal.count; i++) {
      const nx = normal.getX(i), ny = normal.getY(i), nz = normal.getZ(i);
      const len = Math.hypot(nx, ny, nz);
      assert.ok(Number.isFinite(len), `${mesh.name} vertex ${i} normal must be finite`);
      if (Math.abs(len - 1) < 1e-3) unitCount++;
      else if (requireAllUnit) {
        assert.fail(`${mesh.name} vertex ${i} normal should be unit length (got ${len})`);
      }
    }
    assert.ok(unitCount / normal.count > 0.8,
      `${mesh.name} should have >80% unit-length normals (got ${unitCount}/${normal.count})`);
    mesh.geometry.computeBoundingBox();
    const size = mesh.geometry.boundingBox.getSize(new T.Vector3());
    assert.ok(size.x > 0 && size.y > 0 && size.z > 0, `${mesh.name} must have positive bounds`);
  }

  // Baseline before retessellation: 2,142,688 total orchard triangles and 1,270,944 fruit triangles.
  assert.ok(totalTriangles <= 950_000,
    `expected total orchard triangles <= 950,000, got ${totalTriangles}`);
  assert.ok(fruitTriangles <= 500_000,
    `expected orchard fruit triangles <= 500,000, got ${fruitTriangles}`);

  // Verify every orchard tree base is registered as a navigation obstacle disc.
  const matrix = new T.Matrix4(), pos = new T.Vector3();
  for (const wood of woodMeshes) {
    for (let i = 0; i < wood.count; i++) {
      wood.getMatrixAt(i, matrix);
      pos.setFromMatrixPosition(matrix);
      assert.equal(nav.free(pos.x, pos.z), false,
        `expected nav obstacle at orchard tree (${pos.x.toFixed(2)}, ${pos.z.toFixed(2)})`);
    }
  }
});
