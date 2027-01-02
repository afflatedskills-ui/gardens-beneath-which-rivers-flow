import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createSoundscape } from '../src/core/audio.js';

const root = resolve(import.meta.dirname, '..');
const mainSource = readFileSync(resolve(root, 'src/main.js'), 'utf8');

function createMockElement(id, initial = {}) {
  const listeners = new Map();
  const attrs = new Map(Object.entries(initial.attrs ?? {}));
  return {
    id,
    hidden: Boolean(initial.hidden),
    textContent: initial.textContent ?? '',
    value: initial.value ?? '',
    setAttribute(name, value) { attrs.set(name, String(value)); },
    getAttribute(name) { return attrs.has(name) ? attrs.get(name) : null; },
    removeAttribute(name) { attrs.delete(name); },
    addEventListener(type, fn) {
      if (!listeners.has(type)) listeners.set(type, new Set());
      listeners.get(type).add(fn);
    },
    removeEventListener(type, fn) {
      listeners.get(type)?.delete(fn);
    },
    dispatch(type, event = {}) {
      for (const fn of listeners.get(type) ?? []) fn(event);
    }
  };
}

function createAudioHarness(t) {
  const controls = createMockElement('audio-controls', { hidden: true });
  const button = createMockElement('sound', {
    attrs: { 'aria-pressed': 'false', 'aria-label': 'Mute sound' },
    textContent: 'Mute (M)'
  });
  const slider = createMockElement('volume', {
    attrs: { 'aria-label': 'Audio volume' },
    value: '100'
  });
  const elements = { 'audio-controls': controls, sound: button, volume: slider };
  const windowListeners = new Map();

  const stats = {
    ctx: null,
    nodeCount: 0,
    suspendCalls: 0,
    resumeCalls: 0,
    closeCalls: 0,
    stoppedSources: 0,
    masterGainCalls: [],
    layerGainCalls: [],
    layerLatest: new Map(),
    allSetTargetCalls: 0
  };

  class InstrumentedAudioContext {
    constructor() {
      this.sampleRate = 48000;
      this.currentTime = 2.0;
      this.state = 'running';
      this.destination = {};
      this.gainIndex = 0;
      stats.ctx = this;
    }
    createBuffer(channels, length) {
      const data = new Float32Array(length);
      return { getChannelData: () => data };
    }
    createBufferSource() {
      stats.nodeCount++;
      return {
        buffer: null,
        loop: false,
        connect(target) { return target; },
        start() {},
        stop() { stats.stoppedSources++; }
      };
    }
    createStereoPanner() {
      stats.nodeCount++;
      return { pan: { value: 0 }, connect(target) { return target; } };
    }
    createBiquadFilter() {
      stats.nodeCount++;
      return {
        type: '',
        frequency: { value: 0 },
        Q: { value: 0 },
        connect(target) { return target; }
      };
    }
    createOscillator() {
      stats.nodeCount++;
      return {
        frequency: { value: 0 },
        connect(target) { return target; },
        start() {},
        stop() { stats.stoppedSources++; }
      };
    }
    createGain() {
      stats.nodeCount++;
      const idx = this.gainIndex++;
      const isMaster = idx === 0;
      // Gain node allocation order per side: 5 pairs of (amp, lfoGain).
      // idx=0 is master; odd indices (1,3,5,7,9,11,13,15,17,19) are layer amps.
      const layerNames = ['wind', 'spring', 'water', 'falls', 'spray'];
      const isLayerAmp = !isMaster && idx % 2 === 1;
      const layerIndex = isLayerAmp ? Math.floor((idx - 1) / 2) : -1;
      const side = layerIndex < 5 ? -1 : 1;
      const layerKey = isLayerAmp ? `${side}:${layerNames[layerIndex % 5]}` : null;
      return {
        gain: {
          value: 0,
          setTargetAtTime(target, time, tau) {
            stats.allSetTargetCalls++;
            if (isMaster) {
              stats.masterGainCalls.push({ target, time, tau });
            } else if (isLayerAmp) {
              stats.layerGainCalls.push({ layerKey, target, time, tau });
              stats.layerLatest.set(layerKey, target);
            }
          }
        },
        connect(target) { return target; }
      };
    }
    suspend() {
      stats.suspendCalls++;
      this.state = 'suspended';
      return Promise.resolve();
    }
    resume() {
      stats.resumeCalls++;
      this.state = 'running';
      return Promise.resolve();
    }
    close() {
      stats.closeCalls++;
      this.state = 'closed';
      return Promise.resolve();
    }
  }

  const prevWindow = globalThis.window;
  const prevDocument = globalThis.document;
  globalThis.window = {
    AudioContext: InstrumentedAudioContext,
    addEventListener(type, fn) {
      if (!windowListeners.has(type)) windowListeners.set(type, new Set());
      windowListeners.get(type).add(fn);
    },
    removeEventListener(type, fn) {
      windowListeners.get(type)?.delete(fn);
    },
    dispatch(type, event = {}) {
      for (const fn of windowListeners.get(type) ?? []) fn(event);
    }
  };
  globalThis.document = {
    getElementById: id => elements[id] ?? null
  };
  t.after(() => {
    if (prevWindow === undefined) delete globalThis.window;
    else globalThis.window = prevWindow;
    if (prevDocument === undefined) delete globalThis.document;
    else globalThis.document = prevDocument;
  });

  return { controls, button, slider, stats };
}

function referenceSpatialGains({ x, y, z }, bankDistance, yaw) {
  const altitude = Math.min(1, Math.max(0, (y - 1.75) / 16.5));
  const near = (d, r) => 1 / (1 + (d / r) ** 2);
  const expected = new Map();
  for (const side of [-1, 1]) {
    const weight = (sx, sz, r) => {
      const dx = sx - x;
      const dz = sz - z;
      const d = Math.hypot(dx, dz);
      return near(d, r) * (1 + 0.62 * side * (dx * Math.cos(yaw) - dz * Math.sin(yaw)) / (d + 1));
    };
    const falls = weight(-7, -78, 15) + weight(7, -78, 15)
      + 0.56 * (weight(-18, -78, 13) + weight(18, -78, 13));
    expected.set(`${side}:wind`, 0.066 + 0.064 * altitude);
    expected.set(`${side}:water`, 0.05 + 0.16 * near(bankDistance, 4) + 0.038 * near(z + 7, 24));
    expected.set(`${side}:spring`, 0.23 * (weight(-7, 56, 8) + weight(7, 56, 8)));
    expected.set(`${side}:falls`, 0.117 * falls);
    expected.set(`${side}:spray`, 0.068 * falls + 0.024 * near(z + 48, 12));
  }
  return expected;
}

test('600 stationary muted frames suspend AudioContext once after 150ms with zero param/bankDistance work', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const { button, stats } = createAudioHarness(t);
  const audio = createSoundscape(false);
  try {
    audio.onEnter();
    assert.equal(stats.nodeCount, 45, 'soundscape must preserve all 45 Web Audio nodes');
    assert.equal(audio.isActive(), true);

    const pos = { x: 0, y: 1.75, z: 85 };
    const yaw = 0;
    let bankDistanceCalls = 0;
    const bankDistance = () => { bankDistanceCalls++; return 3.5; };

    if (audio.isActive() && audio.needsUpdate(pos, yaw)) {
      audio.update(pos, bankDistance(pos), yaw);
    }
    assert.equal(bankDistanceCalls, 1);
    assert.equal(stats.layerGainCalls.length, 10);

    // Mute via button click.
    button.dispatch('click');
    assert.equal(audio.isActive(), false);
    assert.equal(stats.masterGainCalls.at(-1).target, 0);
    assert.equal(stats.masterGainCalls.at(-1).tau, 0.025);

    // Before 150 ms, AudioContext is not yet suspended so the 0.025 s fade settles cleanly.
    t.mock.timers.tick(149);
    assert.equal(stats.suspendCalls, 0);
    t.mock.timers.tick(1);
    assert.equal(stats.suspendCalls, 1);
    assert.equal(stats.ctx.state, 'suspended');

    // Reset frame counters and run 600 stationary muted frames.
    const callsAfterMute = stats.allSetTargetCalls;
    bankDistanceCalls = 0;
    for (let i = 0; i < 600; i++) {
      if (audio.isActive() && audio.needsUpdate(pos, yaw)) {
        audio.update(pos, bankDistance(pos), yaw);
      }
      // Even a direct unguarded call to audio.update must be a no-op while muted.
      assert.equal(audio.update(pos, 3.5, yaw), false);
    }

    assert.equal(stats.suspendCalls, 1);
    assert.equal(stats.allSetTargetCalls - callsAfterMute, 0);
    assert.equal(bankDistanceCalls, 0);
  } finally {
    audio.dispose();
  }
});

test('600 stationary unmuted frames after initial update perform zero extra bankDistance or setTargetAtTime calls', t => {
  const { stats } = createAudioHarness(t);
  const audio = createSoundscape(false);
  try {
    audio.onEnter();
    const basePos = { x: 2.5, y: 3.1, z: 42.0 };
    const baseYaw = 0.25;
    let bankDistanceCalls = 0;
    const bankDistance = () => { bankDistanceCalls++; return 2.2; };

    // First frame applies the initial pose.
    assert.equal(audio.needsUpdate(basePos, baseYaw), true);
    if (audio.isActive() && audio.needsUpdate(basePos, baseYaw)) {
      audio.update(basePos, bankDistance(basePos), baseYaw);
    }
    assert.equal(bankDistanceCalls, 1);
    assert.equal(stats.layerGainCalls.length, 10);

    // 600 stationary frames with decaying stride-damping tail below (0.02 m, 0.01 rad).
    const callsAfterFirst = stats.allSetTargetCalls;
    bankDistanceCalls = 0;
    for (let i = 0; i < 600; i++) {
      const decay = 0.008 * Math.exp(-i * 0.15);
      const pos = {
        x: basePos.x + decay * Math.sin(i * 0.3),
        y: basePos.y + decay * Math.cos(i * 0.6),
        z: basePos.z
      };
      const yaw = baseYaw + 0.004 * Math.exp(-i * 0.2);
      if (audio.isActive() && audio.needsUpdate(pos, yaw)) {
        audio.update(pos, bankDistance(pos), yaw);
      }
    }
    assert.equal(bankDistanceCalls, 0);
    assert.equal(stats.allSetTargetCalls - callsAfterFirst, 0);

    // Rotating yaw beyond 0.01 rad triggers an update, but skips unchanged wind/water gains (< 1e-4).
    const rotatedYaw = baseYaw + 0.35;
    assert.equal(audio.needsUpdate(basePos, rotatedYaw), true);
    const beforeRotateCount = stats.layerGainCalls.length;
    audio.update(basePos, bankDistance(basePos), rotatedYaw);
    const rotateCalls = stats.layerGainCalls.slice(beforeRotateCount);
    assert.ok(rotateCalls.length > 0 && rotateCalls.length < 10,
      `expected unchanged wind/water layers to be skipped on pure yaw turn, got ${rotateCalls.length} calls`);
    assert.equal(rotateCalls.some(c => c.layerKey.endsWith(':wind')), false);
    assert.equal(rotateCalls.some(c => c.layerKey.endsWith(':water')), false);
  } finally {
    audio.dispose();
  }
});

test('movement keys and canvas pointer events while muted keep AudioContext suspended', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const { button, stats } = createAudioHarness(t);
  const audio = createSoundscape(false);
  try {
    audio.onEnter();
    button.dispatch('click');
    t.mock.timers.tick(150);
    assert.equal(stats.ctx.state, 'suspended');

    const resumesBefore = stats.resumeCalls;
    globalThis.window.dispatch('keydown', { type: 'keydown', code: 'KeyW' });
    globalThis.window.dispatch('keydown', { type: 'keydown', code: 'ArrowUp' });
    globalThis.window.dispatch('keydown', { type: 'keydown', code: 'KeyD' });
    globalThis.window.dispatch('pointerdown', { type: 'pointerdown' });

    assert.equal(stats.resumeCalls, resumesBefore);
    assert.equal(stats.ctx.state, 'suspended');
    assert.equal(audio.isActive(), false);
  } finally {
    audio.dispose();
  }
});

test('rapid mute and unmute within 150ms cancels pending suspend timer and keeps audio running', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const { button, stats } = createAudioHarness(t);
  const audio = createSoundscape(false);
  try {
    audio.onEnter();

    button.dispatch('click'); // mute
    t.mock.timers.tick(75);
    assert.equal(stats.suspendCalls, 0);

    button.dispatch('click'); // unmute before 150 ms
    t.mock.timers.tick(200);
    assert.equal(stats.suspendCalls, 0);
    assert.equal(stats.ctx.state, 'running');
    assert.equal(audio.isActive(), true);
    assert.equal(stats.masterGainCalls.at(-1).target, 1);
  } finally {
    audio.dispose();
  }
});

test('unmuting resumes AudioContext, forces one spatial-mix refresh, and volume slider 0 suspends', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const { button, slider, stats } = createAudioHarness(t);
  const audio = createSoundscape(false);
  try {
    audio.onEnter();
    const poseA = { x: 0, y: 1.75, z: 85 };
    const poseB = { x: 5, y: 8.2, z: -40 };

    audio.update(poseA, 4, 0);
    button.dispatch('click'); // mute
    t.mock.timers.tick(150);
    assert.equal(stats.ctx.state, 'suspended');

    // Moving while muted does not update audio.
    assert.equal(audio.isActive(), false);
    assert.equal(audio.needsUpdate(poseB, 0.7), false);

    // Unmute: resumes context, fades master back to 1, and forces refresh at poseB.
    const resumesBefore = stats.resumeCalls;
    button.dispatch('click');
    assert.equal(stats.resumeCalls, resumesBefore + 1);
    assert.equal(stats.ctx.state, 'running');
    assert.equal(stats.masterGainCalls.at(-1).target, 1);
    assert.equal(audio.needsUpdate(poseB, 0.7), true);

    assert.equal(audio.update(poseB, 1.5, 0.7), true);
    const expectedB = referenceSpatialGains(poseB, 1.5, 0.7);
    for (const [key, value] of expectedB) {
      assert.ok(Math.abs(stats.layerLatest.get(key) - value) < 1e-12, `mismatch for ${key}`);
    }
    assert.equal(audio.needsUpdate(poseB, 0.7), false);

    // Muting via volume slider to 0 also suspends after 150 ms; dragging above 0 resumes & refreshes.
    slider.value = '0';
    slider.dispatch('input');
    t.mock.timers.tick(150);
    assert.equal(stats.ctx.state, 'suspended');
    assert.equal(stats.suspendCalls, 2);

    slider.value = '50';
    slider.dispatch('input');
    assert.equal(stats.ctx.state, 'running');
    assert.equal(stats.masterGainCalls.at(-1).target, 0.5);
    // Even at the exact same poseB, unmuting forces one spatial-mix refresh.
    assert.equal(audio.needsUpdate(poseB, 0.7), true);
    const beforeRefresh = stats.layerGainCalls.length;
    assert.equal(audio.update(poseB, 1.5, 0.7), true);
    assert.equal(stats.layerGainCalls.length - beforeRefresh, 10);
    assert.equal(audio.needsUpdate(poseB, 0.7), false);
  } finally {
    audio.dispose();
  }
});

test('dispose cancels pending suspend timer before stopping sources and closing AudioContext', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const { button, stats } = createAudioHarness(t);
  const audio = createSoundscape(false);

  audio.onEnter();
  button.dispatch('click'); // mute schedules 150 ms timer
  t.mock.timers.tick(50);
  audio.dispose();
  t.mock.timers.tick(200);

  assert.equal(stats.suspendCalls, 0);
  assert.equal(stats.stoppedSources, 12); // 2 pink-noise sources + 10 LFOs
  assert.equal(stats.closeCalls, 1);
});

test('active movement produces identical spatial gain values across all 10 soundscape layers', t => {
  const { stats } = createAudioHarness(t);
  const audio = createSoundscape(false);
  try {
    audio.onEnter();
    const samples = [
      { pos: { x: 0, y: 1.75, z: 85 }, bank: 6.2, yaw: 0 },
      { pos: { x: -6.5, y: 4.1, z: 54 }, bank: 1.1, yaw: 0.8 },
      { pos: { x: 9.2, y: 11.4, z: -12 }, bank: 0.4, yaw: -1.35 },
      { pos: { x: -14, y: 18.25, z: -72 }, bank: 2.8, yaw: 2.95 },
      { pos: { x: 16, y: 6.0, z: -50 }, bank: 9.5, yaw: -3.05 }
    ];
    for (const { pos, bank, yaw } of samples) {
      assert.equal(audio.update(pos, bank, yaw), true);
      const expected = referenceSpatialGains(pos, bank, yaw);
      for (const [key, value] of expected) {
        const actual = stats.layerLatest.get(key);
        assert.ok(
          Math.abs(actual - value) < 1e-4,
          `layer ${key} at (${pos.x},${pos.y},${pos.z},yaw=${yaw}): expected ${value}, got ${actual}`
        );
      }
    }
  } finally {
    audio.dispose();
  }
});

test('src/main.js gates world.bankDistance and audio.update behind active and pose checks', () => {
  assert.match(
    mainSource,
    /if\s*\(\s*audio\.isActive\(\)\s*&&\s*audio\.needsUpdate\(camera\.position,\s*camera\.rotation\.y\)\s*\)\s*\{\s*audio\.update\(camera\.position,\s*world\.bankDistance\(camera\.position\),\s*camera\.rotation\.y\);/,
    'animate() in src/main.js must gate world.bankDistance and audio.update behind audio.isActive() and audio.needsUpdate()'
  );
});
