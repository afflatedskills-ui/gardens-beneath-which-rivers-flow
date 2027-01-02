import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import { createFirstPersonControls } from '../src/core/controls.js';
import { cullValleyInstances } from '../src/scenes/vistaBatch.js';

function makeBatch({ count = 32, colored = true, fineRelief = false, positions }) {
  const geo = new T.BoxGeometry(1, 1, 1);
  if (fineRelief) geo.userData.fineRelief = true;
  const mat = new T.MeshBasicMaterial();
  const mesh = new T.InstancedMesh(geo, mat, count);
  const m = new T.Matrix4();
  const q = new T.Quaternion();
  const s = new T.Vector3(1, 1, 1);
  const c = new T.Color();
  for (let i = 0; i < count; i++) {
    const p = positions(i);
    q.setFromEuler(new T.Euler(0, i * 0.25, 0));
    m.compose(p, q, s);
    mesh.setMatrixAt(i, m);
    if (colored) {
      c.setRGB(((i * 37) % 255) / 255, ((i * 73) % 255) / 255, ((i * 113) % 255) / 255);
      mesh.setColorAt(i, c);
    }
  }
  mesh.instanceMatrix.needsUpdate = false;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = false;
  return mesh;
}

function renderOnce(scene, camera) {
  camera.updateMatrixWorld();
  scene.onBeforeRender(null, scene, camera);
}

test('cullValleyInstances skips >= 99% of stationary breathing frames and re-culls on pose, projection, or detail changes', t => {
  const win = new EventTarget();
  const prevWin = globalThis.window;
  globalThis.window = win;
  t.after(() => {
    if (prevWin === undefined) delete globalThis.window;
    else globalThis.window = prevWin;
  });

  const scene = new T.Scene();
  const group = new T.Group();
  scene.add(group);

  // Place 16 instances near (z = -20) and 16 far (z = -70) with fineRelief enabled.
  const mesh = makeBatch({
    count: 32,
    colored: true,
    fineRelief: true,
    positions: i => new T.Vector3(((i % 4) - 1.5) * 3, 1.5, i < 16 ? -20 : -70)
  });
  group.add(mesh);

  const setDetail = cullValleyInstances(scene, group);
  const cam = new T.PerspectiveCamera(60, 16 / 9, 0.1, 200);
  const controls = createFirstPersonControls(cam, new EventTarget(), (pos, move) => pos.add(move));
  controls.setPose(new T.Vector3(0, 1.75, 0), 0, 0.05);

  let frustumCalls = 0;
  const origSet = T.Frustum.prototype.setFromProjectionMatrix;
  T.Frustum.prototype.setFromProjectionMatrix = function (...args) {
    frustumCalls++;
    return origSet.apply(this, args);
  };
  t.after(() => {
    T.Frustum.prototype.setFromProjectionMatrix = origSet;
  });

  // 600 idle frames with continuous breathing motion active.
  let initialMatVer;
  let initialColVer;
  for (let f = 0; f < 600; f++) {
    controls.update(1 / 60, () => 0);
    renderOnce(scene, cam);
    if (f === 0) {
      initialMatVer = mesh.instanceMatrix.version;
      initialColVer = mesh.instanceColor.version;
    }
  }
  const skipRate = (600 - frustumCalls) / 600;
  assert.ok(skipRate >= 0.99, `expected >= 99% skip rate, got ${(skipRate * 100).toFixed(2)}%`);
  assert.equal(mesh.instanceMatrix.version, initialMatVer);
  assert.equal(mesh.instanceColor.version, initialColVer);

  // 1. Translation beyond threshold immediately re-culls.
  const beforeTranslate = frustumCalls;
  cam.position.x += 0.25;
  renderOnce(scene, cam);
  assert.equal(frustumCalls, beforeTranslate + 1);

  // 2. Rotation beyond threshold immediately re-culls.
  const beforeRotate = frustumCalls;
  cam.rotation.y += 0.05;
  renderOnce(scene, cam);
  assert.equal(frustumCalls, beforeRotate + 1);

  // 3. Projection matrix change (e.g. viewport resize / fov change) immediately re-culls.
  const beforeProj = frustumCalls;
  cam.aspect = 4 / 3;
  cam.updateProjectionMatrix();
  renderOnce(scene, cam);
  assert.equal(frustumCalls, beforeProj + 1);

  // 4. setDetail(false) immediately bypasses hysteresis and culls distant fineRelief cells.
  const beforeDetail = frustumCalls;
  assert.equal(mesh.count, 32);
  setDetail(false);
  renderOnce(scene, cam);
  assert.equal(frustumCalls, beforeDetail + 1);
  assert.equal(mesh.count, 16);

  // Restoring setDetail(true) brings distant fineRelief cells back immediately.
  setDetail(true);
  renderOnce(scene, cam);
  assert.equal(mesh.count, 32);
});

test('cullValleyInstances sets exact updateRanges for visible prefix and skips uploads when count === 0', () => {
  const scene = new T.Scene();
  const group = new T.Group();
  scene.add(group);

  // Half in front (-z), half behind (+z), separated into distinct 9m cells.
  const mesh = makeBatch({
    count: 32,
    colored: true,
    positions: i => new T.Vector3((i % 2) * 2, 1, i < 16 ? -20 : 25)
  });
  group.add(mesh);

  cullValleyInstances(scene, group);
  const cam = new T.PerspectiveCamera(60, 16 / 9, 0.1, 200);
  cam.position.set(0, 1, 0);
  cam.lookAt(0, 1, -20);

  const verMat0 = mesh.instanceMatrix.version;
  const verCol0 = mesh.instanceColor.version;
  renderOnce(scene, cam);

  assert.equal(mesh.count, 16);
  assert.equal(mesh.instanceMatrix.version, verMat0 + 1);
  assert.equal(mesh.instanceColor.version, verCol0 + 1);
  assert.deepEqual(mesh.instanceMatrix.updateRanges, [{ start: 0, count: 16 * 16 }]);
  assert.deepEqual(mesh.instanceColor.updateRanges, [{ start: 0, count: 16 * 3 }]);

  // Look straight up so zero cells intersect the frustum.
  cam.lookAt(0, 50, 0);
  const verMatBeforeZero = mesh.instanceMatrix.version;
  const verColBeforeZero = mesh.instanceColor.version;
  renderOnce(scene, cam);

  assert.equal(mesh.count, 0);
  assert.equal(mesh.instanceMatrix.version, verMatBeforeZero, 'must not upload instanceMatrix when count === 0');
  assert.equal(mesh.instanceColor.version, verColBeforeZero, 'must not upload instanceColor when count === 0');
  assert.deepEqual(mesh.instanceMatrix.updateRanges, []);
  assert.deepEqual(mesh.instanceColor.updateRanges, []);
});

test('cell-contiguous packing compacts the exact set of visible matrices and colors as scattered IDs', () => {
  for (const colored of [true, false]) {
    const scene = new T.Scene();
    const group = new T.Group();
    scene.add(group);

    // Scatter 48 instances across 6 well-separated 9m cells in interleaved order.
    const cellCenters = [
      new T.Vector3(-40, 1, -30), // left-front
      new T.Vector3(0, 1, -30),   // center-front (visible)
      new T.Vector3(40, 1, -30),  // right-front
      new T.Vector3(-40, 1, 30),  // left-back
      new T.Vector3(0, 1, 30),    // center-back (behind)
      new T.Vector3(40, 1, 30)    // right-back
    ];
    const count = 48;
    const mesh = makeBatch({
      count,
      colored,
      positions: i => {
        const base = cellCenters[i % cellCenters.length];
        const lane = Math.floor(i / cellCenters.length);
        return new T.Vector3(base.x + (lane % 3) * 0.5, base.y + Math.floor(lane / 3) * 0.5, base.z);
      }
    });
    group.add(mesh);

    // Snapshot original per-instance matrices & colors before culling mutates buffers.
    const origMat = mesh.instanceMatrix.array.slice();
    const origCol = colored ? mesh.instanceColor.array.slice() : null;
    const keyOf = (matArr, colArr, idx) => {
      const m = Array.from(matArr.subarray(idx * 16, idx * 16 + 16), v => v.toFixed(5)).join(',');
      const c = colArr ? Array.from(colArr.subarray(idx * 3, idx * 3 + 3), v => v.toFixed(5)).join(',') : '';
      return `${m}|${c}`;
    };

    cullValleyInstances(scene, group);
    const cam = new T.PerspectiveCamera(45, 1, 0.1, 120);
    cam.position.set(0, 1, 0);
    cam.lookAt(0, 1, -30);
    renderOnce(scene, cam);

    // Only cell 1 (indices i % 6 === 1) is inside the narrow 45-deg frustum.
    const expected = [];
    for (let i = 0; i < count; i++) {
      if (i % cellCenters.length === 1) expected.push(keyOf(origMat, origCol, i));
    }
    const actual = [];
    for (let i = 0; i < mesh.count; i++) {
      actual.push(keyOf(mesh.instanceMatrix.array, colored ? mesh.instanceColor.array : null, i));
    }
    assert.equal(actual.length, expected.length);
    assert.deepEqual(actual.sort(), expected.sort());
  }
});

test('conservative frustum padding prevents edge cells from popping out during breathing', t => {
  const win = new EventTarget();
  const prevWin = globalThis.window;
  globalThis.window = win;
  t.after(() => {
    if (prevWin === undefined) delete globalThis.window;
    else globalThis.window = prevWin;
  });

  const scene = new T.Scene();
  const group = new T.Group();
  scene.add(group);

  const cam = new T.PerspectiveCamera(60, 16 / 9, 0.1, 200);
  const controls = createFirstPersonControls(cam, new EventTarget(), (pos, move) => pos.add(move));
  controls.setPose(new T.Vector3(0, 1.75, 0), 0, 0);

  // Place a batch right at the top frustum edge at z = -60 (half vertical fov = 30 deg -> y = 1.75 + 60 * tan(30 deg)).
  const edgeY = 1.75 + 60 * Math.tan(T.MathUtils.degToRad(30));
  const mesh = makeBatch({
    count: 16,
    colored: false,
    positions: i => new T.Vector3((i % 4) * 0.2, edgeY + 0.05, -60)
  });
  group.add(mesh);

  cullValleyInstances(scene, group);
  for (let f = 0; f < 180; f++) {
    controls.update(1 / 60, () => 0);
    renderOnce(scene, cam);
    assert.equal(mesh.count, 16, `edge cell popped out on frame ${f}`);
  }
});
