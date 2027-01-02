import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Color, DoubleSide, Group, Matrix4, Raycaster, Vector3 } from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { buildPrecincts } from '../src/scenes/valley.js';
import { hollowPearl } from '../src/scenes/valleyArchitecture.js';
import { fallsZ, gates, getGroundY, grade, pearlZ, sources } from '../src/scenes/valleyPlan.js';
import { materials, ribbon, workshop } from '../src/scenes/valleyCraft.js';
import { waterAndLand } from '../src/scenes/valleyWater.js';
import { seeded } from '../src/scenes/rootSpringSanctuary.js';
import { groves } from '../src/scenes/valleyTrees.js';

const site = new Group(), time = { value: 0 }, light = { uniforms: {} };
const shop = workshop(site), m = materials(light, time);
const { nav } = buildPrecincts(site, shop, m, time, groves(site, time, seeded(327), {}));
waterAndLand(site, shop, m, time, light, seeded(776), false);
shop.finish();
site.updateMatrixWorld();

test('the four currents, branches, Kafur channels and cross-rill share the surveyed bank height', () => {
  const streams = site.children.filter(mesh => mesh.material?.uniforms?.bedImage && !mesh.isInstancedMesh);
  assert.deepEqual(streams.map(mesh => mesh.name).sort(), ['Honey', 'Kafur', 'Milk', 'Water', 'Water', 'Wine']);
  for (const mesh of streams) {
    const { position } = mesh.geometry.attributes;
    for (let i = 0; i < (mesh.geometry.userData.rillVertices ?? position.count); i++) {
      assert.ok(Math.abs(position.getY(i) - (mesh.geometry.userData.rillVertices ? .02 : grade(position.getZ(i)))) < 1e-5);
    }
    assert.equal(mesh.material.uniforms.bedImage, streams[0].material.uniforms.bedImage);
  }
});

test('the falls, spray and foam keep their river identity and both springs stay fresh', () => {
  const falls = site.children.find(mesh => mesh.name === 'Falls');
  const matrix = new Matrix4();
  assert.equal(falls.count, sources.length * 3);
  for (let i = 0; i < falls.count; i++) {
    falls.getMatrixAt(i, matrix);
    const id = falls.geometry.attributes.river.getX(i);
    assert.ok(Math.abs(matrix.elements[12] - sources[id]) < 1);
  }
  for (const name of ['Sunlit spray', 'Plunge pools']) {
    const mesh = site.children.find(item => item.name === name);
    const counts = sources.map(() => 0);
    for (let i = 0; i < mesh.count; i++) {
      mesh.getMatrixAt(i, matrix);
      const id = mesh.geometry.attributes.river.getX(i);
      if (Math.abs(matrix.elements[14] - fallsZ) < 1) {
        assert.ok(Math.abs(matrix.elements[12] - sources[id]) < 1);
        counts[id]++;
      } else assert.equal(id, 0);
    }
    assert.deepEqual(counts, sources.map(() => name === 'Sunlit spray' ? 3 : 1));
    assert.equal(mesh.count, counts.reduce((a,b) => a+b));
  }
});

test('every pearl shell has two oppositely wound faces at every edge and a hollow centre', () => {
  const shells = site.children.filter(mesh => mesh.name.startsWith('Hollowed pearl'));
  assert.equal(shells.reduce((n, mesh) => n + mesh.count, 0), 7);
  for (const mesh of shells) {
    assert.ok(mesh.material.iridescence > 0);
    assert.equal(mesh.material.transparent, false);
    assert.equal(mesh.material.transmission, 0);
    const { index, attributes } = mesh.geometry;
    const edges = new Set(), n = attributes.position.count;
    for (let i = 0; i < index.count; i += 3) {
      for (let j = 0; j < 3; j++) {
        const a = index.getX(i + j), b = index.getX(i + (j + 1) % 3);
        assert.notEqual(a, b);
        assert.ok(!edges.has(a * n + b));
        edges.add(a * n + b);
      }
    }
    for (const key of edges) assert.ok(edges.has((key % n) * n + Math.floor(key / n)));
  }
  const origin = new Vector3(0, 7.6, pearlZ);
  const hits = (x, z) => new Raycaster(origin, new Vector3(x, 0, z), 0, 6).intersectObjects(shells);
  for (const sign of [-1, 1]) {
    assert.equal(hits(0, sign).length, 0);
    const [inner] = hits(sign, 0);
    assert.ok(inner.distance > 4.5 && inner.distance < 5);
    assert.equal(nav.free(inner.point.x, inner.point.z), false);
  }
});

test('open gates block their wings and closed gates block the whole span', () => {
  for (const [i,[x, z, yaw]] of gates.entries()) {
    const c = Math.cos(yaw), s = Math.sin(yaw);
    const free = (u, v) => nav.free(x + c * u + s * v, z - s * u + c * v);
    if (i !== 0) {
      for (let u=-4; u<=4; u+=.25) assert.equal(free(u,0),false);
      continue;
    }
    for (let v = -3; v <= 3; v += .25) assert.ok(free(0, v));
    for (const sign of [-1, 1]) {
      assert.equal(free(3.4 * sign, -2.8), false);
      assert.equal(free(1.5 * sign, -2.8), true);
    }
  }
});

test('both storeys of each gallery use a single draw of two-sided clear panes', () => {
  const panes = site.children.filter(mesh => mesh.name.startsWith('Ghuraf'));
  assert.equal(panes.length, 1);
  const [glass] = panes;
  assert.equal(glass.material.side, DoubleSide);
  assert.equal(glass.material.transparent, true);
  assert.equal(glass.count, 2 * (2 + 8 + 8));
  assert.equal(glass.material.depthWrite, false);
  assert.equal(glass.material.forceSinglePass, true);
  for (const x of [-12.5, 12.5]) for (const y of [24, 29.5]) {
    for (const sign of [-1, 1]) {
      const origin = new Vector3(x + 1.85, y, -65.3 - sign);
      const ray = new Raycaster(origin, new Vector3(0, 0, sign), 0, 2);
      assert.equal(ray.intersectObject(glass).length, 1);
    }
  }
});

test('the court walls alternate metal by course, including the half bricks', () => {
  const bricks = site.children.find(mesh => mesh.material === m.brick);
  const matrix = new Matrix4(), rgb = new Color(), courses = new Map();
  for (let i = 0; i < bricks.count; i++) {
    bricks.getMatrixAt(i, matrix);
    bricks.getColorAt(i, rgb);
    const height = matrix.elements[13];
    if (courses.has(height)) assert.equal(rgb.getHex(), courses.get(height));
    courses.set(height, rgb.getHex());
  }
  const rows = [...courses].sort(([a], [b]) => a - b).map(([, color]) => color);
  assert.equal(rows.length, 12);
  assert.equal(new Set(rows).size, 2);
  rows.slice(1).forEach((color, i) => assert.notEqual(color, rows[i]));
});

test('all fourteen settings have two brimming cups resting on a platter', () => {
  const cups = site.children.find(mesh => mesh.material?.uniforms?.bedImage && mesh.isInstancedMesh);
  const fill = site.children.find(mesh => mesh.name.startsWith("Ka's dihaqan"));
  const platters = site.children.find(mesh => mesh.material === m.gardenMetal && mesh.count === cups.count);
  assert.equal(cups.count, 14);
  assert.equal(fill.count, cups.count);
  const matrix = new Matrix4(), other = new Matrix4();
  let west = 0;
  cups.geometry.computeBoundingBox();
  const rim = cups.geometry.boundingBox.max.y;
  for (let i = 0; i < cups.count; i++) {
    cups.getMatrixAt(i, matrix);
    for (const batch of [fill, platters]) {
      batch.getMatrixAt(i, other);
      assert.ok(matrix.equals(other));
    }
    const base = new Vector3().setFromMatrixPosition(matrix);
    if (base.x < 0) west++;
    assert.ok(Math.abs(base.y - getGroundY(base.x, base.z)) < .016);
    for (const sign of [-1, 1]) {
      const point = new Vector3(sign * .214, rim, .158).applyMatrix4(matrix);
      const ray = new Raycaster(point, new Vector3(0, -1, 0), 0, .4);
      const [surface] = ray.intersectObject(fill);
      assert.ok(surface.distance < .005);
      const [deck] = ray.intersectObject(platters);
      assert.ok(Math.abs(deck.distance - .29 * matrix.elements[5]) < .001);
    }
  }
  assert.equal(west, cups.count / 2);
});

test('river coordinates measure the sloping centreline and agree at open branch mouths', () => {
  for (const mesh of site.children.filter(item => item.geometry?.attributes.bankFrame)) {
    const { position, uv, bankFrame, phaseOffset } = mesh.geometry.attributes;
    const banks = new Map();
    let shared = 0;
    for (let i = 0; i < (mesh.geometry.userData.rillVertices ?? position.count); i += 3) {
      const left = new Vector3().fromBufferAttribute(position, i);
      const right = new Vector3().fromBufferAttribute(position, i+2);
      const du = uv.getX(i+2)-uv.getX(i), dv = uv.getY(i+2)-uv.getY(i);
      assert.ok(Math.abs(Math.hypot(du,dv)-left.distanceTo(right)) < .00003);
      assert.ok(Math.abs(dv-du*bankFrame.getX(i)) < .00003);
      if (i) {
        const centre = new Vector3().fromBufferAttribute(position,i+1);
        const previous = new Vector3().fromBufferAttribute(position,i-2);
        const step = centre.distanceTo(previous);
        if (step < 1) assert.ok(Math.abs(uv.getY(i+1)-uv.getY(i-2)-step) < .00003);
      }
      for (const k of [i,i+2]) {
        const key = [position.getX(k),position.getZ(k)].join(',');
        const pair = [uv.getX(k)+phaseOffset.getX(k),uv.getY(k)+phaseOffset.getY(k)];
        if (banks.has(key)) {
          const [u,v] = banks.get(key);
          assert.ok(Math.hypot(pair[0]-u,pair[1]-v) < .00003);
          shared++;
        }
        banks.set(key,pair);
      }
    }
    if (mesh.name === 'Kafur') {
      const centres = new Set();
      for (let i = 1; i < position.count; i += 3) {
        centres.add(position.getX(i));
        assert.ok(position.getZ(i) >= fallsZ && position.getZ(i) <= -69);
      }
      assert.deepEqual(centres, new Set([-36, 36]));
      assert.equal(shared, 0);
    } else if (mesh.name !== 'Water') assert.ok(shared > 20);
  }
});

test('the gates and medallion share ruby inlay and the orchard has gold trunks', () => {
  const inlays = site.children.filter(mesh => mesh.material === m.yaqut);
  assert.equal(inlays.length, 2);
  assert.equal(inlays.find(mesh => mesh.isInstancedMesh).count, 2*gates.length);
  assert.equal(inlays.find(mesh => !mesh.isInstancedMesh).geometry.index.count, 8 * 8 * 3);
  const wood = site.getObjectByName('Orchard wood').material;
  assert.equal(wood.color.getHex(), 0xe6b450);
  assert.equal(wood.metalness, .72);
});

test('eight grounded censers share three instanced draws and leave the pavilion axis open', () => {
  const embers = site.getObjectByName('Oud embers'), wisps = site.getObjectByName('Oud wisps');
  const body = site.children.find(mesh => mesh.material === m.gardenMetal &&
    mesh.count === embers.count && mesh.instanceMatrix.array.every((v,i) => v === embers.instanceMatrix.array[i]));
  assert.equal(embers.count, 8);
  assert.equal(wisps.count, embers.count);
  assert.deepEqual(wisps.instanceMatrix.array, embers.instanceMatrix.array);
  assert.ok([body, embers, wisps].reduce((n, mesh) => n + mesh.geometry.index.count / 3, 0) < 450);
  assert.equal(wisps.material.depthWrite, false);
  assert.equal(wisps.material.forceSinglePass, true);
  const matrix = new Matrix4();
  for (let i = 0; i < embers.count; i++) {
    embers.getMatrixAt(i, matrix);
    const { x, y, z } = new Vector3().setFromMatrixPosition(matrix);
    assert.ok(Math.abs(y - getGroundY(x,z)) < .001);
    assert.equal(nav.free(x,z), false);
    assert.ok(nav.free(Math.abs(x) < 3 ? 0 : Math.sign(x)*15.43, z));
  }
});

test('hollowPearl indexes exact seam and pole counts and matches welded positions and normals', () => {
  const specs = [
    [{ radius: 3.19, height: 9.72, spring: 2.12, arch: 2.96, opening: .63, thickness: .4, squareness: 5 }, 19074],
    [{ radius: 2.83, height: 7.36, spring: 2.38, arch: 2.04, opening: .65, thickness: .36, squareness: 6 }, 19074],
    [{ radius: 5.42, height: 10.32, spring: 3.27, arch: 3.35, opening: .526, thickness: .54, doors: 2 }, 17794],
  ];
  for (const [spec, expectedVertices] of specs) {
    const shell = hollowPearl(spec);
    assert.equal(shell.attributes.position.count, expectedVertices);
    const unwelded = shell.toNonIndexed();
    unwelded.deleteAttribute('normal');
    const welded = mergeVertices(unwelded);
    welded.computeVertexNormals();
    assert.equal(welded.attributes.position.count, expectedVertices);
    assert.equal(welded.index.count, shell.index.count);
    const posA = shell.attributes.position, normA = shell.attributes.normal;
    const posB = welded.attributes.position, normB = welded.attributes.normal;
    const idxA = shell.index, idxB = welded.index;
    for (let i = 0; i < idxA.count; i++) {
      const a = idxA.getX(i), b = idxB.getX(i);
      assert.ok(Math.abs(posA.getX(a) - posB.getX(b)) < 1e-5);
      assert.ok(Math.abs(posA.getY(a) - posB.getY(b)) < 1e-5);
      assert.ok(Math.abs(posA.getZ(a) - posB.getZ(b)) < 1e-5);
      assert.ok(Math.abs(normA.getX(a) - normB.getX(b)) < 1e-5);
      assert.ok(Math.abs(normA.getY(a) - normB.getY(b)) < 1e-5);
      assert.ok(Math.abs(normA.getZ(a) - normB.getZ(b)) < 1e-5);
    }
  }
  const singleDoor = hollowPearl({ radius: 5.42, height: 10.32, spring: 3.27, arch: 3.35, opening: .526, thickness: .54, doors: 1 });
  const { index, attributes } = singleDoor;
  const edges = new Set(), n = attributes.position.count;
  for (let i = 0; i < index.count; i += 3) {
    for (let j = 0; j < 3; j++) {
      const a = index.getX(i + j), b = index.getX(i + (j + 1) % 3);
      assert.notEqual(a, b);
      assert.ok(!edges.has(a * n + b));
      edges.add(a * n + b);
    }
  }
  for (const key of edges) assert.ok(edges.has((key % n) * n + Math.floor(key / n)));
});

test('adaptive Z sampling reduces terrain and bed vertex counts and ribbon uses typed buffers', () => {
  assert.ok(site.getObjectByName('Pearl gravel').geometry.attributes.position.count < 16000);
  assert.ok(site.getObjectByName('Inlaid marble').geometry.attributes.position.count < 10000);
  assert.ok(site.getObjectByName('Darmak and saffron').geometry.attributes.position.count < 8000);

  const small = ribbon([[[0, 0, 0], [1, 0, 0]], [[0, 0, 1], [1, 0, 1]]]);
  assert.ok(small.attributes.position.array instanceof Float32Array);
  assert.ok(small.attributes.uv.array instanceof Float32Array);
  assert.ok(small.index.array instanceof Uint16Array);
  assert.equal(small.attributes.position.count, 4);
  assert.equal(small.index.count, 6);

  const largeRows = Array.from({ length: 32768 }, (_, r) => [[0, 0, r], [1, 0, r]]);
  const large = ribbon(largeRows);
  assert.ok(large.index.array instanceof Uint32Array);
  assert.equal(large.attributes.position.count, 65536);
  assert.equal(large.index.count, 32767 * 6);
  assert.equal(large.index.getX(large.index.count - 2), 65535);
});
