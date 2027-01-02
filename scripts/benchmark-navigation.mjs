import { performance } from 'node:perf_hooks';
import { Group } from 'three';
import { walkingPath } from '../src/core/glide.js';
import { buildPrecincts, bookmarks } from '../src/scenes/valley.js';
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

// 1. 300-run bookmark benchmark: 100 deterministic walkable starts to all 3 bookmarks
const rng = seeded(42);
const starts = [];
while (starts.length < 100) {
  const x = (rng() * 2 - 1) * 65;
  const z = (rng() * 2 - 1) * 85;
  if (nav.free(x, z)) starts.push({ x, z });
}

// Warmup JIT
for (let i = 0; i < 30; i++) {
  walkingPath(starts[i % starts.length], bookmarks[i % bookmarks.length], nav.free);
}

const times = [];
let maxCalls = 0;
let maxMs = 0;
let foundCount = 0;
let worstRoute = null;

for (const s of starts) {
  for (let b = 0; b < bookmarks.length; b++) {
    let calls = 0;
    const countedFree = (x, z) => {
      calls++;
      return nav.free(x, z);
    };
    const t0 = performance.now();
    const path = walkingPath(s, bookmarks[b], countedFree);
    const dt = performance.now() - t0;
    times.push(dt);
    if (path) foundCount++;
    if (calls > maxCalls) {
      maxCalls = calls;
      worstRoute = { start: s, bookmark: b + 1, calls, ms: dt, found: Boolean(path) };
    }
    if (dt > maxMs) maxMs = dt;
  }
}

times.sort((a, b) => a - b);
const pct = p => times[Math.min(times.length - 1, Math.floor(p * times.length))];

console.log('=== 300-run bookmark benchmark ===');
console.log({
  runs: times.length,
  found: foundCount,
  p50: `${pct(0.5).toFixed(2)} ms`,
  p90: `${pct(0.9).toFixed(2)} ms`,
  p95: `${pct(0.95).toFixed(2)} ms`,
  p99: `${pct(0.99).toFixed(2)} ms`,
  max: `${maxMs.toFixed(2)} ms`,
  maxCalls,
  worstRoute
});

// 2. Worst-case regression route: (-22.6, -78.9) -> bookmark 1
let wcCalls = 0;
const tWc0 = performance.now();
const wcPath = walkingPath({ x: -22.6, z: -78.9 }, bookmarks[0], (x, z) => {
  wcCalls++;
  return nav.free(x, z);
});
const wcMs = performance.now() - tWc0;

console.log('=== Worst-case route (-22.6, -78.9) -> bookmark 1 ===');
console.log({
  found: Boolean(wcPath),
  ms: `${wcMs.toFixed(2)} ms`,
  calls: wcCalls,
  waypoints: wcPath?.length ?? 0
});

// 3. 100,000-call nav.free microbenchmark
const pts = [];
const rng2 = seeded(99);
for (let i = 0; i < 10000; i++) {
  pts.push([(rng2() * 2 - 1) * 70, (rng2() * 2 - 1) * 88]);
}
let sink = 0;
// Warmup
for (let i = 0; i < 10000; i++) sink += nav.free(pts[i][0], pts[i][1]) ? 1 : 0;

const tFree0 = performance.now();
for (let r = 0; r < 10; r++) {
  for (let i = 0; i < 10000; i++) sink += nav.free(pts[i][0], pts[i][1]) ? 1 : 0;
}
const freeMs = performance.now() - tFree0;

console.log('=== 100,000-call nav.free microbenchmark ===');
console.log({
  totalMs: `${freeMs.toFixed(2)} ms`,
  usPerCall: `${(freeMs / 100).toFixed(3)} us/call`,
  freeCount: sink
});
