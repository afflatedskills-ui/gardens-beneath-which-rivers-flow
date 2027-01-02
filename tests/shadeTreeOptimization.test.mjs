import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import { buildShadeTree } from '../src/scenes/rootSpringSanctuary.js';
import { cullValleyInstances } from '../src/scenes/vistaBatch.js';
import { tree } from '../src/scenes/valleyPlan.js';

function withCanvasDocument(t) {
  const noop = () => {};
  const paint = new Proxy(
    { createLinearGradient: () => ({ addColorStop: noop }) },
    { get: (ctx, key) => ctx[key] ?? noop }
  );
  const previous = globalThis.document;
  globalThis.document = { createElement: () => ({ getContext: () => paint }) };
  t.after(() => {
    if (previous === undefined) delete globalThis.document;
    else globalThis.document = previous;
  });
}

function matrixKey(arr, offset) {
  let s = '';
  for (let j = 0; j < 16; j++) s += (j ? ',' : '') + arr[offset + j];
  return s;
}

test('shade tree wood and canopy meet triangle budgets, preserve attributes, curved spray profile, and buttress discs', t => {
  withCanvasDocument(t);
  const parent = new T.Group();
  const discs = [];
  const nav = { disc: (x, z, r) => discs.push({ x, z, r }) };
  const growCanopy = buildShadeTree(parent, { value: 0 }, nav);
  const leaves = growCanopy();

  const treeGroup = parent.getObjectByName('Mudhammatan • shade tree');
  assert.ok(treeGroup, 'expected hero shade tree group');

  const woodMeshes = treeGroup.children.filter(o => o.isMesh && !o.isInstancedMesh);
  const canopyMeshes = treeGroup.children.filter(o => o.isInstancedMesh);
  assert.equal(woodMeshes.length, 1, 'wood must remain a single merged mesh');
  assert.equal(canopyMeshes.length, 1, 'canopy must remain a single InstancedMesh');
  assert.equal(canopyMeshes[0], leaves);

  const wood = woodMeshes[0];
  for (const attr of ['position', 'normal', 'uv', 'bast', 'hollow', 'filament']) {
    assert.ok(wood.geometry.attributes[attr], `wood missing attribute ${attr}`);
  }
  const woodTris = wood.geometry.index.count / 3;
  assert.equal(woodTris, 99_512, `expected 99,512 wood triangles with 6x4 level-3 twigs, got ${woodTris}`);

  // Verify finite normals on wood geometry.
  const norm = wood.geometry.attributes.normal;
  for (let i = 0; i < norm.count; i += 29) {
    const len = Math.hypot(norm.getX(i), norm.getY(i), norm.getZ(i));
    assert.ok(Number.isFinite(len) && Math.abs(len - 1) < 1e-3, `wood vertex ${i} normal not unit length: ${len}`);
  }

  // Verify canopy spray card is 2x2 (8 triangles) and preserves midrib arch and margin curl.
  const sprayTris = leaves.geometry.index.count / 3;
  assert.equal(sprayTris, 8, `expected 8 triangles per 2x2 spray card, got ${sprayTris}`);
  const sprayPos = leaves.geometry.attributes.position;
  assert.equal(sprayPos.count, 9, 'expected 3x3 vertices for 2x2 spray card');
  const zBottomMid = sprayPos.getZ(1);
  const zCenter = sprayPos.getZ(4);
  const zTopMid = sprayPos.getZ(7);
  const zLeftMid = sprayPos.getZ(3);
  const zRightMid = sprayPos.getZ(5);
  assert.ok(zCenter > zBottomMid && zCenter > zTopMid, 'spray card must preserve midrib arch');
  assert.ok(zLeftMid < zCenter && zRightMid < zCenter, 'spray card must preserve margin curl');

  // Verify instance count, crownCenter attribute, and combined triangle budget.
  assert.equal(leaves.count, 18_317, 'all 18,317 leaf spray instances must remain available');
  const crownCenter = leaves.geometry.attributes.crownCenter;
  assert.ok(crownCenter?.isInstancedBufferAttribute && crownCenter.itemSize === 3);

  const canopyTris = sprayTris * leaves.count;
  const totalTris = woodTris + canopyTris;
  assert.equal(canopyTris, 146_536);
  assert.ok(totalTris < 250_000, `expected combined shade tree triangles < 250,000, got ${totalTris}`);

  // Verify buttress collision footprints were registered around the hero tree.
  assert.ok(discs.length > 100, `expected buttress nav discs, got ${discs.length}`);
  assert.deepEqual(discs[0], { x: tree.x, z: tree.z, r: 3.8 });
});

test('cullValleyInstances culls off-screen canopy leaves, preserves crownCenter alignment, and thins Lite mode to 68% per cell', t => {
  withCanvasDocument(t);
  const scene = new T.Scene();
  const site = new T.Group();
  scene.add(site);
  const growCanopy = buildShadeTree(site, { value: 0 }, { disc() {} });
  const leaves = growCanopy();

  // Snapshot original (matrix -> { color, crownCenter }) before culling mutates buffers.
  const origCount = leaves.count;
  const origMatrices = leaves.instanceMatrix.array.slice();
  const origColors = leaves.instanceColor.array.slice();
  const origCenters = leaves.geometry.attributes.crownCenter.array.slice();
  const lookup = new Map();
  for (let i = 0; i < origCount; i++) {
    lookup.set(matrixKey(origMatrices, i * 16), {
      color: [origColors[i * 3], origColors[i * 3 + 1], origColors[i * 3 + 2]],
      center: [origCenters[i * 3], origCenters[i * 3 + 1], origCenters[i * 3 + 2]],
    });
  }
  assert.equal(lookup.size, origCount, 'expected unique spray transforms');

  // Replicate cell partitioning to verify exact per-cell 68% Lite thinning.
  site.updateWorldMatrix(true, true);
  leaves.geometry.computeBoundingSphere();
  const cells = new Map();
  const tmpM = new T.Matrix4(), tmpS = new T.Sphere();
  for (let i = 0; i < origCount; i++) {
    leaves.getMatrixAt(i, tmpM);
    tmpM.premultiply(leaves.matrixWorld);
    tmpS.copy(leaves.geometry.boundingSphere).applyMatrix4(tmpM);
    const key = Math.floor(tmpS.center.x / 9) + 256 * Math.floor(tmpS.center.z / 9);
    if (!cells.has(key)) cells.set(key, { bounds: new T.Sphere(), count: 0 });
    const cell = cells.get(key);
    cell.bounds.union(tmpS);
    cell.count++;
  }
  for (const cell of cells.values()) cell.bounds.radius += 0.32;

  const setDetail = cullValleyInstances(scene, site, [], new Map([[leaves, 0.68]]));

  // 1. Camera facing away from the hero shade tree -> zero canopy leaf triangles.
  const awayCam = new T.PerspectiveCamera(60, 16 / 9, 0.1, 300);
  awayCam.position.set(0, 5, -50);
  awayCam.lookAt(0, 5, -80);
  awayCam.updateMatrixWorld();
  awayCam.updateProjectionMatrix();
  scene.onBeforeRender(null, scene, awayCam);
  assert.equal(leaves.count, 0, 'leaves.count must be 0 when camera faces away from the hero tree');

  // 2. Camera looking directly at the hero shade tree -> visible sprays remain aligned across all buffers.
  const treeCam = new T.PerspectiveCamera(60, 16 / 9, 0.1, 300);
  treeCam.position.set(tree.x, 12, tree.z + 32);
  treeCam.lookAt(tree.x, 15, tree.z);
  treeCam.updateMatrixWorld();
  treeCam.updateProjectionMatrix();
  scene.onBeforeRender(null, scene, treeCam);

  const highVisible = leaves.count;
  assert.ok(highVisible > 0 && highVisible <= origCount, `expected visible sprays, got ${highVisible}`);

  const clip = new T.Matrix4().multiplyMatrices(treeCam.projectionMatrix, treeCam.matrixWorldInverse);
  const frustum = new T.Frustum().setFromProjectionMatrix(clip);
  let expectedHigh = 0, expectedLite = 0;
  for (const cell of cells.values()) {
    if (!frustum.intersectsSphere(cell.bounds)) continue;
    expectedHigh += cell.count;
    expectedLite += Math.floor(cell.count * 0.68);
  }
  assert.equal(highVisible, expectedHigh);

  function assertAlignment(count) {
    const matArr = leaves.instanceMatrix.array;
    const colArr = leaves.instanceColor.array;
    const cenArr = leaves.geometry.attributes.crownCenter.array;
    for (let k = 0; k < count; k++) {
      const entry = lookup.get(matrixKey(matArr, k * 16));
      assert.ok(entry, `visible spray ${k} matrix not found in original snapshot`);
      for (let c = 0; c < 3; c++) {
        assert.equal(colArr[k * 3 + c], entry.color[c], `spray ${k} color[${c}] misaligned`);
        assert.equal(cenArr[k * 3 + c], entry.center[c], `spray ${k} crownCenter[${c}] misaligned`);
      }
    }
  }
  assertAlignment(highVisible);

  // 3. Switch to Lite mode without moving camera -> 68% per visible cell and aligned.
  setDetail(false);
  scene.onBeforeRender(null, scene, treeCam);
  assert.equal(leaves.count, expectedLite, 'Lite mode must thin visible canopy cells to 68%');
  assertAlignment(leaves.count);

  // 4. Restore High mode without moving camera -> 100% of visible sprays restored.
  setDetail(true);
  scene.onBeforeRender(null, scene, treeCam);
  assert.equal(leaves.count, highVisible, 'High mode must restore 100% of visible canopy sprays');
  assertAlignment(leaves.count);
});
