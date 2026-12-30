import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Group, PerspectiveCamera } from 'three';
import { walkingPath, startGlide } from '../src/core/glide.js';
import { buildPrecincts, bookmarks } from '../src/scenes/valley.js';
import { bridges, channel, flights, gates, getGroundY, grade, stairways, tierAt } from '../src/scenes/valleyPlan.js';
import { materials, workshop } from '../src/scenes/valleyCraft.js';
import { seeded } from '../src/scenes/rootSpringSanctuary.js';
import { groves } from '../src/scenes/valleyTrees.js';

// Exercise the footprints stamped by the real builders, including roots,
// pier bases, court walls, balustrades, lamps and planted groves.
const site = new Group(), time = { value: 0 };
const { nav } = buildPrecincts(site, workshop(site), materials({ uniforms: {} }, time), time,
  groves(site, time, seeded(327), {}));

test('walk the entire axis in both directions with no vertical discontinuities', () => {
  const start=gates[0][1]-.85; // Last full stride inside the closed south leaves.
  const pos = { x: 0, z: start };
  let y = 0;
  const visited = new Set();
  const landing=gates[4][1]+.85; // Last full stride before the closed north leaves.
  const steps=Math.round((pos.z-landing)/.05);
  for (let i = 0; i < steps; i++) {
    nav.constrain(pos, { x: 0, z: -.05 });
    const next = getGroundY(pos.x, pos.z);
    assert.ok(Math.abs(next - y) < .04, 'abrupt change at z ' + pos.z);
    y = next;
    visited.add(tierAt(pos.z));
  }
  assert.deepEqual([...visited], [1, 2, 3]);
  assert.ok(Math.abs(pos.z - landing) < .001 && pos.x === 0);
  assert.equal(y, 16.5);
  nav.constrain(pos, { x: 0, z: start-pos.z });
  assert.ok(Math.abs(pos.z - start) < .001 && pos.x === 0);
});

test('all stair flights have clear centre lines and match their landings', () => {
  for (const [x] of stairways) for (const [south, north, rise] of flights) {
    assert.equal(grade(north) - grade(south), rise);
    for (let z = north; z <= south; z += .125) {
      assert.ok(nav.free(x, z), 'blocked stair at ' + [x, z]);
      assert.equal(getGroundY(x, z), grade(z));
    }
  }
});

test('cross all 21 bridges smoothly end to end and stop at their rails', () => {
  assert.equal(bridges.length, 21);
  for (const { x, z, alongX, half, breadth, rise } of bridges) {
    let last = grade(z);
    for (let i = -100; i <= 100; i++) {
      const u = half * i / 100;
      const a = alongX ? x + u : x, b = alongX ? z : z + u;
      assert.ok(nav.free(a, b), 'blocked bridge at ' + [a, b]);
      const y = getGroundY(a, b);
      assert.ok(Math.abs(y - last) < .03);
      if (!i) assert.equal(y, grade(z) + rise);
      last = y;
    }
    assert.ok(Math.abs(last - grade(z)) < 1e-8);
    assert.equal(nav.free(alongX ? x : x + breadth, alongX ? z + breadth : z), false);
  }
});

test('all gates and both galleries have walkable paths to each bookmark', () => {
  assert.equal(gates.length, 8);
  const approaches=gates.map(([x,z,yaw],i)=>i===0?[x,z]:[x+1.5*Math.sin(yaw),z+1.5*Math.cos(yaw)]);
  const starts = [...approaches, [-12.5,-69], [12.5,-69], [-36,-67], [36,-67], [-15.43,-7], [15.43,-7]];
  for (const [x,z] of starts) {
    assert.ok(nav.free(x,z), 'blocked entrance at ' + [x,z]);
    bookmarks.forEach((target, i) => {
      assert.ok(nav.free(target.x,target.z));
      assert.equal(tierAt(target.z), i + 1);
      const path = walkingPath({x,z}, target, nav.free);
      assert.ok(path, 'no route from ' + [x,z] + ' to tier ' + (i + 1));
      assert.deepEqual(path.at(-1), target);
    });
  }
});

test('the four riverbeds stay distinct and cannot be entered from the banks', () => {
  for (let z = -80; z <= 88; z += .25) {
    const inner = channel(2,z), outer = channel(3,z);
    assert.ok(inner.branch + inner.width < outer.x - outer.w);
    for (let i = 0; i < 4; i++) {
      const {x, branch, width} = channel(i,z);
      if (!bridges.some(b => b.alongX && Math.abs(b.z - z) <= b.breadth))
        assert.equal(nav.free(x,z), false);
      if (width > .01) assert.equal(nav.free(branch,z), false);
    }
  }
});

test('a glide from a side bank crosses the bridges and lands at eye height', () => {
  const camera = new PerspectiveCamera();
  camera.position.set(20.15, 1.75, 70.14);
  const controls = { setPose: p => camera.position.copy(p) };
  const target = bookmarks[2];
  const tick = startGlide(camera, controls, { getGroundY, free: nav.free }, target);
  assert.ok(tick);
  const visited = new Set();
  for (let frame = 0; frame < 600; frame++) {
    const previous = camera.position.clone();
    const done = tick(1 / 60);
    const { x, y, z } = camera.position;
    assert.ok(nav.free(x, z), 'glide intersects an obstacle at ' + [x, z]);
    assert.ok(previous.distanceTo(camera.position) < .95);
    assert.ok(y >= getGroundY(x, z) + 1.749);
    visited.add(tierAt(z));
    if (done) break;
  }
  assert.deepEqual([...visited], [1, 2, 3]);
  assert.ok(Math.abs(camera.position.z - target.z) < 1e-8);
  assert.ok(Math.abs(camera.position.y - getGroundY(target.x, target.z) - 1.75) < 1e-8);
});
