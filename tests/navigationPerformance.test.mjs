import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Group } from 'three';
import { walkingPath } from '../src/core/glide.js';
import { buildPrecincts, bookmarks } from '../src/scenes/valley.js';
import { bridges, channel, gates, getGroundY, sections } from '../src/scenes/valleyPlan.js';
import { materials, workshop } from '../src/scenes/valleyCraft.js';
import { seeded } from '../src/scenes/rootSpringSanctuary.js';
import { groves } from '../src/scenes/valleyTrees.js';

const site = new Group();
const time = { value: 0 };
const { nav } = buildPrecincts(
  site,
  workshop(site),
  materials({ uniforms: {} }, time),
  time,
  groves(site, time, seeded(327), {})
);

function assertWalkablePath(path, start, target) {
  assert.ok(path && path.length >= 2, 'expected a valid path');
  assert.deepEqual(path[0], start);
  assert.deepEqual(path.at(-1), target);
  for (let i = 0; i < path.length - 1; i++) {
    const a = path[i];
    const b = path[i + 1];
    const n = Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / 0.17);
    for (let k = 0; k <= n; k++) {
      const x = a.x + (b.x - a.x) * (k / n);
      const z = a.z + (b.z - a.z) * (k / n);
      assert.ok(nav.free(x, z), `unwalkable sample at (${x.toFixed(2)}, ${z.toFixed(2)})`);
    }
  }
}

test('walkingPath stays within strict nav.free call budget on worst-case and representative bookmark routes', () => {
  const MAX_CALLS = 5000;
  const worstStart = { x: -22.6, z: -78.9 };
  let wcCalls = 0;
  const wcPath = walkingPath(worstStart, bookmarks[0], (x, z) => {
    wcCalls++;
    return nav.free(x, z);
  });
  assertWalkablePath(wcPath, worstStart, bookmarks[0]);
  assert.ok(
    wcCalls < MAX_CALLS,
    `worst-case (-22.6, -78.9) -> bookmark 1 exceeded budget: ${wcCalls} >= ${MAX_CALLS}`
  );

  const approaches = gates.map(([x, z, yaw], i) =>
    i === 0 ? { x, z } : { x: x + 1.5 * Math.sin(yaw), z: z + 1.5 * Math.cos(yaw) }
  );
  const representativeStarts = [
    ...approaches,
    { x: -12.5, z: -69 },
    { x: 12.5, z: -69 },
    { x: -36, z: -67 },
    { x: 36, z: -67 },
    { x: -15.43, z: -7 },
    { x: 15.43, z: -7 },
    { x: 20.15, z: 70.14 },
    worstStart
  ];

  for (const start of representativeStarts) {
    for (let b = 0; b < bookmarks.length; b++) {
      let calls = 0;
      const path = walkingPath(start, bookmarks[b], (x, z) => {
        calls++;
        return nav.free(x, z);
      });
      assertWalkablePath(path, start, bookmarks[b]);
      assert.ok(
        calls < MAX_CALLS,
        `route (${start.x.toFixed(1)}, ${start.z.toFixed(1)}) -> bookmark ${b + 1} exceeded budget: ${calls} >= ${MAX_CALLS}`
      );
    }
  }
});

test('walkingPath terminates deterministically on unreachable goals instead of running unbounded search', () => {
  // Infinite open plane except a closed ring surrounding the destination.
  let calls = 0;
  const start = { x: 0, z: 0 };
  const end = { x: 60, z: 0 };
  const enclosedFree = (x, z) => {
    calls++;
    const d = Math.hypot(x - end.x, z - end.z);
    return d < 1.2 || d > 3.5;
  };
  const path = walkingPath(start, end, enclosedFree);
  assert.equal(path, null);
  assert.ok(calls < 15000, `unbounded search detected on unreachable goal: ${calls} calls`);
});

test('walkingPath preserves narrow corridor fallback at scale=2', () => {
  // Wall at x = 5 with a 0.65m gap centred at z = 0.5 (not aligned with 2m or 1m integer grid).
  const narrowFree = (x, z) => {
    if (Math.abs(x - 5) < 0.4 && Math.abs(z - 0.5) > 0.325) return false;
    return Math.abs(x) < 20 && Math.abs(z) < 20;
  };
  const start = { x: 0, z: 0 };
  const end = { x: 10, z: 0 };
  const path = walkingPath(start, end, narrowFree);
  assert.ok(path && path.length >= 2, 'expected narrow corridor fallback to find route');
  assert.deepEqual(path[0], start);
  assert.deepEqual(path.at(-1), end);
});

test('channel binary search and bridge z-band indexing preserve exact return shapes and boundaries', () => {
  for (const s of sections) {
    for (const dz of [-0.5, 0, 0.5]) {
      const z = s[0] + dz;
      for (let id = 0; id < 4; id++) {
        const c = channel(id, z);
        assert.deepEqual(Object.keys(c).sort(), ['branch', 'island', 'sign', 'w', 'width', 'x']);
        assert.equal(c.sign, id < 2 ? -1 : 1);
        assert.ok(Number.isFinite(c.x) && Number.isFinite(c.w) && c.w > 0);
      }
    }
  }
  for (const b of bridges) {
    const midY = getGroundY(b.x, b.z);
    assert.ok(midY > 0 || b.rise > 0);
    assert.equal(nav.free(b.x, b.z), true);
  }
});
