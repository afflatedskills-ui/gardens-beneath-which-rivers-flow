import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PerspectiveCamera, Vector3 } from 'three';
import { createMotionPreference, MOTION_STORAGE_KEY } from '../src/core/motionPreference.js';
import { createFirstPersonControls } from '../src/core/controls.js';
import { startGlide } from '../src/core/glide.js';
import { bookmarks } from '../src/scenes/valley.js';
import { getGroundY } from '../src/scenes/valleyPlan.js';

function createMockEnv({ systemMatches = false, initialStorage = {}, throwStorage = false } = {}) {
  const mediaListeners = new Set();
  const mediaQuery = {
    matches: systemMatches,
    addEventListener(type, fn) { if (type === 'change') mediaListeners.add(fn); },
    removeEventListener(type, fn) { if (type === 'change') mediaListeners.delete(fn); },
    dispatchChange(next) {
      mediaQuery.matches = next;
      for (const fn of mediaListeners) fn({ matches: next });
    }
  };
  const store = new Map(Object.entries(initialStorage));
  const storage = throwStorage ? {
    getItem() { throw new Error('SecurityError'); },
    setItem() { throw new Error('SecurityError'); },
    removeItem() { throw new Error('SecurityError'); }
  } : {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => { store.set(k, String(v)); },
    removeItem: (k) => { store.delete(k); }
  };
  const attrs = new Map();
  const doc = {
    documentElement: {
      setAttribute: (k, v) => attrs.set(k, String(v)),
      getAttribute: (k) => attrs.get(k) ?? null
    }
  };
  const win = {
    matchMedia: (q) => (q === '(prefers-reduced-motion: reduce)' ? mediaQuery : { matches: false }),
    localStorage: storage
  };
  return { win, doc, storage, store, mediaQuery, attrs };
}

test('motionPreference detects OS prefers-reduced-motion and listens for live change events', () => {
  const env = createMockEnv({ systemMatches: true });
  const pref = createMotionPreference({ window: env.win, document: env.doc });
  assert.equal(pref.isReduced(), true);
  assert.equal(pref.hasOverride(), false);
  assert.equal(env.attrs.get('data-reduced-motion'), 'true');

  const events = [];
  pref.subscribe(v => events.push(v));

  env.mediaQuery.dispatchChange(false);
  assert.equal(pref.isReduced(), false);
  assert.equal(env.attrs.get('data-reduced-motion'), 'false');
  assert.deepEqual(events, [false]);

  env.mediaQuery.dispatchChange(true);
  assert.equal(pref.isReduced(), true);
  assert.equal(env.attrs.get('data-reduced-motion'), 'true');
  assert.deepEqual(events, [false, true]);

  pref.dispose();
  env.mediaQuery.dispatchChange(false);
  assert.deepEqual(events, [false, true]);
});

test('motionPreference localStorage override takes priority over OS until cleared or toggled back', () => {
  const env = createMockEnv({ systemMatches: false });
  const pref = createMotionPreference({ window: env.win, document: env.doc });
  assert.equal(pref.isReduced(), false);

  pref.toggle();
  assert.equal(pref.isReduced(), true);
  assert.equal(pref.hasOverride(), true);
  assert.equal(env.store.get(MOTION_STORAGE_KEY), 'true');
  assert.equal(env.attrs.get('data-reduced-motion'), 'true');

  // OS changes do not override explicit user preference.
  env.mediaQuery.dispatchChange(true);
  env.mediaQuery.dispatchChange(false);
  assert.equal(pref.isReduced(), true);

  // Persists across reload (new controller reading same storage).
  const reloaded = createMotionPreference({ window: env.win, document: env.doc });
  assert.equal(reloaded.isReduced(), true);
  assert.equal(reloaded.hasOverride(), true);

  // Toggling back overrides OS reduce as well.
  env.mediaQuery.dispatchChange(true);
  reloaded.toggle();
  assert.equal(reloaded.isReduced(), false);
  assert.equal(env.store.get(MOTION_STORAGE_KEY), 'false');
  assert.equal(env.attrs.get('data-reduced-motion'), 'false');

  // Clearing override falls back to OS preference (currently true).
  reloaded.clearOverride();
  assert.equal(reloaded.hasOverride(), false);
  assert.equal(reloaded.isReduced(), true);
  assert.equal(env.store.has(MOTION_STORAGE_KEY), false);
  assert.equal(env.attrs.get('data-reduced-motion'), 'true');

  pref.dispose();
  reloaded.dispose();
});

test('motionPreference handles blocked localStorage gracefully in private browsing', () => {
  const env = createMockEnv({ systemMatches: false, throwStorage: true });
  const pref = createMotionPreference({ window: env.win, document: env.doc });
  assert.equal(pref.isReduced(), false);
  assert.doesNotThrow(() => pref.toggle());
  assert.equal(pref.isReduced(), true);
  assert.equal(env.attrs.get('data-reduced-motion'), 'true');
  assert.doesNotThrow(() => pref.clearOverride());
  assert.equal(pref.isReduced(), false);
  pref.dispose();
});

test('controls skip idle breathing sway, walking head-bob, and roll lean when reduced motion is active', (t) => {
  const win = new EventTarget();
  const prevWin = globalThis.window;
  globalThis.window = win;
  t.after(() => { if (prevWin === undefined) delete globalThis.window; else globalThis.window = prevWin; });

  const env = createMockEnv({ systemMatches: true });
  const pref = createMotionPreference({ window: env.win, document: env.doc });
  const cam = new PerspectiveCamera();
  const controls = createFirstPersonControls(cam, new EventTarget(), (pos, move) => pos.add(move), pref);
  const eye = new Vector3(0, 1.75, 72);
  controls.setPose(eye, 0, 0.192);

  // Standing still: camera.rotation.x and camera.rotation.z stay constant.
  for (let i = 0; i < 60; i++) {
    controls.update(1 / 60, () => 0);
    assert.equal(cam.rotation.x, 0.192);
    assert.equal(cam.rotation.z, 0);
    assert.equal(cam.position.y, 1.75);
  }

  // Walking with KeyD: moves smoothly with zero head-bob and zero roll lean.
  win.dispatchEvent(Object.assign(new Event('keydown'), { code: 'KeyD' }));
  for (let i = 0; i < 60; i++) {
    controls.update(1 / 60, () => 0);
    assert.equal(cam.position.y, 1.75);
    assert.equal(cam.rotation.z, 0);
    assert.equal(cam.rotation.x, 0.192);
  }
  assert.ok(cam.position.x > 5, 'camera should still translate horizontally while walking');
  win.dispatchEvent(Object.assign(new Event('keyup'), { code: 'KeyD' }));

  // Re-enabling full motion resumes cleanly without a jump on the first frame.
  pref.setReduced(false);
  controls.update(1 / 60, () => 0);
  assert.ok(Math.abs(cam.rotation.x - 0.192) < 0.001);
  assert.ok(Math.abs(cam.rotation.z) < 0.001);
  pref.dispose();
});

test('startGlide teleports immediately via controls.setPose when reduced motion is active', () => {
  const env = createMockEnv({ systemMatches: true });
  const pref = createMotionPreference({ window: env.win, document: env.doc });
  const cam = new PerspectiveCamera();
  cam.position.set(0, 1.75, 85);
  const calls = [];
  const controls = {
    setPose(pos, yaw, pitch) {
      calls.push({ pos: pos.clone(), yaw, pitch });
      cam.position.copy(pos);
      cam.rotation.set(pitch, yaw, 0, 'YXZ');
    }
  };
  const target = bookmarks[2];
  const tick = startGlide(cam, controls, { getGroundY, free: () => true }, target, pref);
  assert.equal(tick, null);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].pos.x, target.x);
  assert.equal(calls[0].pos.y, getGroundY(target.x, target.z) + 1.75);
  assert.equal(calls[0].pos.z, target.z);
  assert.equal(calls[0].yaw, target.yaw);
  assert.equal(calls[0].pitch, target.pitch);
  pref.dispose();
});

test('HUD markup and CSS include reduced-motion toggle and full transition/transform suppression', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const css = readFileSync(new URL('../src/style.css', import.meta.url), 'utf8');
  const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

  assert.match(html, /<button id="motion"[^>]*aria-keyshortcuts="R"[^>]*aria-pressed="false"/);
  assert.match(css, /@media \(prefers-reduced-motion:reduce\)/);
  assert.match(css, /html\[data-reduced-motion="true"\] #interface/);
  assert.match(css, /html\[data-reduced-motion="true"\] #overlay/);
  assert.match(css, /html\[data-reduced-motion="true"\] dialog/);
  assert.match(css, /html\[data-reduced-motion="true"\] button/);
  assert.match(main, /e\.code === 'KeyR'/);
  assert.match(main, /if \(motionPreference\.isReduced\(\)\) \{\s*overlay\.remove\(\);/);
});
