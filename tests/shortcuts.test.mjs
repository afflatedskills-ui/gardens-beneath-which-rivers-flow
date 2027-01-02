import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { PerspectiveCamera, Vector3 } from 'three';
import { createShortcutManager, SHORTCUT_STORAGE_KEY } from '../src/core/shortcuts.js';
import { createFirstPersonControls } from '../src/core/controls.js';
import { createSoundscape } from '../src/core/audio.js';

const root = resolve(import.meta.dirname, '..');

function makeMemoryStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem(key) { return map.has(key) ? map.get(key) : null; },
    setItem(key, value) { map.set(key, String(value)); }
  };
}

function makeThrowingStorage() {
  return {
    getItem() { throw new Error('Storage blocked'); },
    setItem() { throw new Error('Storage blocked'); }
  };
}

test('createShortcutManager cycles modes, persists to storage, and notifies subscribers', () => {
  const storage = makeMemoryStorage();
  const manager = createShortcutManager({ storage });
  const observed = [];
  const unsubscribe = manager.onChange(mode => observed.push(mode));

  assert.equal(manager.getMode(), 'single');
  assert.equal(manager.getButtonLabel(), 'Keys: On');
  assert.equal(manager.formatKey('C'), 'C');
  assert.equal(manager.isCharacterKeyActive(), true);

  assert.equal(manager.cycleMode(), 'alt');
  assert.equal(storage.getItem(SHORTCUT_STORAGE_KEY), 'alt');
  assert.equal(manager.getButtonLabel(), 'Keys: Alt');
  assert.equal(manager.formatKey('C'), 'Alt+C');
  assert.equal(manager.isCharacterKeyActive(), true);

  assert.equal(manager.cycleMode(), 'off');
  assert.equal(storage.getItem(SHORTCUT_STORAGE_KEY), 'off');
  assert.equal(manager.getButtonLabel(), 'Keys: Off');
  assert.equal(manager.formatKey('C'), null);
  assert.equal(manager.isCharacterKeyActive(), false);

  unsubscribe();
  assert.equal(manager.cycleMode(), 'single');
  assert.deepEqual(observed, ['alt', 'off']);

  // Reloading reads the saved mode from storage.
  storage.setItem(SHORTCUT_STORAGE_KEY, 'alt');
  const reloaded = createShortcutManager({ storage });
  assert.equal(reloaded.getMode(), 'alt');

  // Invalid stored values fall back to 'single'.
  const invalidStorage = makeMemoryStorage({ [SHORTCUT_STORAGE_KEY]: 'bogus' });
  assert.equal(createShortcutManager({ storage: invalidStorage }).getMode(), 'single');
});

test('createShortcutManager handles storage errors gracefully (private browsing)', () => {
  const manager = createShortcutManager({ storage: makeThrowingStorage() });
  assert.equal(manager.getMode(), 'single');
  assert.doesNotThrow(() => manager.setMode('off'));
  assert.equal(manager.getMode(), 'off');
});

test('shortcut matching respects single, alt, and off modes including macOS Alt+Digit events', () => {
  const manager = createShortcutManager({ storage: makeMemoryStorage() });

  // Single mode: unmodified keys match, Alt/Ctrl/Meta keys do not.
  assert.equal(manager.matchesKey({ code: 'KeyC' }, 'KeyC'), true);
  assert.equal(manager.matchesKey({ code: 'KeyC', altKey: true }, 'KeyC'), false);
  assert.equal(manager.matchesKey({ code: 'KeyC', ctrlKey: true }, 'KeyC'), false);
  assert.equal(manager.matchesKey({ code: 'KeyC', metaKey: true }, 'KeyC'), false);
  assert.equal(manager.matchesDigit({ code: 'Digit2', key: '2' }), 2);
  assert.equal(manager.matchesMovement({ code: 'KeyW', shiftKey: true }), true);

  // Alt mode: Alt+key matches (even if macOS transforms event.key), unmodified does not.
  manager.setMode('alt');
  assert.equal(manager.matchesKey({ code: 'KeyC' }, 'KeyC'), false);
  assert.equal(manager.matchesKey({ code: 'KeyC', altKey: true }, 'KeyC'), true);
  assert.equal(manager.matchesKey({ code: 'KeyC', altKey: true, ctrlKey: true }, 'KeyC'), false);
  assert.equal(manager.matchesDigit({ code: 'Digit1', key: '¡', altKey: true }), 1);
  assert.equal(manager.matchesDigit({ code: 'Digit3', key: '3' }), null);
  assert.equal(manager.matchesMovement({ code: 'KeyW' }), false);
  assert.equal(manager.matchesMovement({ code: 'KeyW', altKey: true, shiftKey: true }), true);

  // Off mode: nothing matches.
  manager.setMode('off');
  assert.equal(manager.matchesKey({ code: 'KeyC' }, 'KeyC'), false);
  assert.equal(manager.matchesKey({ code: 'KeyC', altKey: true }, 'KeyC'), false);
  assert.equal(manager.matchesDigit({ code: 'Digit1', key: '1', altKey: true }), null);
  assert.equal(manager.matchesMovement({ code: 'KeyW', altKey: true }), false);
});

test('controls gate WASD by shortcut mode while keeping Arrow and Shift keys active', t => {
  const win = new EventTarget();
  const prevWin = globalThis.window;
  globalThis.window = win;
  t.after(() => { if (prevWin === undefined) delete globalThis.window; else globalThis.window = prevWin; });

  const shortcuts = createShortcutManager({ storage: makeMemoryStorage() });
  const cam = new PerspectiveCamera();
  const controls = createFirstPersonControls(cam, new EventTarget(), (pos, move) => pos.add(move), shortcuts);
  const start = new Vector3(0, 1.75, 50);
  controls.setPose(start, 0, 0);

  const dispatchKey = (type, props) => win.dispatchEvent(Object.assign(new Event(type), props));

  // Single mode: W moves forward (negative z), and switching mode clears held W.
  dispatchKey('keydown', { code: 'KeyW' });
  controls.update(0.05, () => 0);
  assert.ok(cam.position.z < 50, 'W should move camera in single mode');

  shortcuts.setMode('off');
  const afterOffZ = cam.position.z;
  controls.update(0.05, () => 0);
  assert.equal(cam.position.z, afterOffZ, 'switching mode must clear held WASD movement keys');

  // Off mode: W and Alt+W do not move camera, but ArrowUp + ShiftLeft still sprint.
  dispatchKey('keydown', { code: 'KeyW' });
  dispatchKey('keydown', { code: 'KeyW', altKey: true });
  controls.update(0.05, () => 0);
  assert.equal(cam.position.z, afterOffZ, 'WASD must not move camera in off mode');

  dispatchKey('keydown', { code: 'ArrowUp' });
  dispatchKey('keydown', { code: 'ShiftLeft' });
  controls.update(0.05, () => 0);
  assert.ok(cam.position.z < afterOffZ - 0.4, 'ArrowUp + Shift must move at sprint speed in off mode');
  dispatchKey('keyup', { code: 'ArrowUp' });
  dispatchKey('keyup', { code: 'ShiftLeft' });

  // Alt mode: unmodified D does not move, Alt+D moves, releasing Alt clears held D.
  shortcuts.setMode('alt');
  controls.setPose(start, 0, 0);
  dispatchKey('keydown', { code: 'KeyD' });
  controls.update(0.05, () => 0);
  assert.equal(cam.position.x, 0, 'unmodified D must not move in alt mode');

  dispatchKey('keydown', { code: 'KeyD', altKey: true });
  controls.update(0.05, () => 0);
  assert.ok(cam.position.x > 0, 'Alt+D must move camera in alt mode');

  const afterAltD = cam.position.x;
  dispatchKey('keyup', { code: 'AltLeft' });
  controls.update(0.05, () => 0);
  assert.ok(Math.abs(cam.position.x - afterAltD) < 0.02, 'releasing Alt in alt mode must stop held WASD movement');
});

test('audio routes KeyM through shortcut manager, syncs #sound label/aria-keyshortcuts, and preserves AudioContext resume', t => {
  const win = new EventTarget();
  let resumeCalls = 0;
  let lastGainTarget = 1;
  class FakeAudioContext {
    constructor() {
      this.state = 'suspended';
      this.sampleRate = 8000;
      this.currentTime = 0;
      this.destination = {};
    }
    resume() {
      resumeCalls += 1;
      this.state = 'running';
      return Promise.resolve();
    }
    createGain() {
      return {
        gain: {
          value: 0,
          setTargetAtTime(v) { lastGainTarget = v; }
        },
        connect() { return this; }
      };
    }
    createBuffer(ch, len) {
      const data = new Float32Array(len);
      return { getChannelData: () => data };
    }
    createBufferSource() {
      return { buffer: null, loop: false, connect() { return this; }, start() {}, stop() {} };
    }
    createStereoPanner() {
      return { pan: { value: 0 }, connect() { return this; } };
    }
    createBiquadFilter() {
      return { type: '', frequency: { value: 0 }, Q: { value: 0 }, connect() { return this; } };
    }
    createOscillator() {
      return { frequency: { value: 0 }, connect() { return this; }, start() {}, stop() {} };
    }
    close() {}
  }

  const attrs = new Map();
  const button = Object.assign(new EventTarget(), {
    textContent: '',
    hidden: false,
    setAttribute(k, v) { attrs.set(k, v); },
    getAttribute(k) { return attrs.get(k) ?? null; },
    removeAttribute(k) { attrs.delete(k); }
  });

  const prevWin = globalThis.window;
  const prevDoc = globalThis.document;
  win.AudioContext = FakeAudioContext;
  globalThis.window = win;
  globalThis.document = { getElementById: id => (id === 'sound' ? button : null) };
  t.after(() => {
    if (prevWin === undefined) delete globalThis.window; else globalThis.window = prevWin;
    if (prevDoc === undefined) delete globalThis.document; else globalThis.document = prevDoc;
  });

  const shortcuts = createShortcutManager({ storage: makeMemoryStorage() });
  const sound = createSoundscape(false, shortcuts);

  assert.equal(button.textContent, 'Mute (M)');
  assert.equal(button.getAttribute('aria-keyshortcuts'), 'M');

  sound.onEnter();
  assert.equal(resumeCalls, 1);

  // Single mode: KeyM toggles mute (aria-pressed updates while visible label stays Mute).
  win.dispatchEvent(Object.assign(new Event('keydown'), { code: 'KeyM' }));
  assert.equal(button.textContent, 'Mute (M)');
  assert.equal(button.getAttribute('aria-pressed'), 'true');
  assert.equal(lastGainTarget, 0);

  // Alt mode: label updates, unmodified KeyM does nothing, Alt+KeyM unmutes.
  shortcuts.setMode('alt');
  assert.equal(button.textContent, 'Mute (Alt+M)');
  assert.equal(button.getAttribute('aria-pressed'), 'true');
  assert.equal(button.getAttribute('aria-keyshortcuts'), 'Alt+M');

  win.dispatchEvent(Object.assign(new Event('keydown'), { code: 'KeyM' }));
  assert.equal(button.textContent, 'Mute (Alt+M)');
  assert.equal(button.getAttribute('aria-pressed'), 'true');

  win.dispatchEvent(Object.assign(new Event('keydown'), { code: 'KeyM', altKey: true }));
  assert.equal(button.textContent, 'Mute (Alt+M)');
  assert.equal(button.getAttribute('aria-pressed'), 'false');
  assert.equal(lastGainTarget, 1);

  // Off mode: label drops suffix, aria-keyshortcuts removed, KeyM and Alt+KeyM do nothing, click still toggles.
  shortcuts.setMode('off');
  assert.equal(button.textContent, 'Mute');
  assert.equal(button.getAttribute('aria-keyshortcuts'), null);

  win.dispatchEvent(Object.assign(new Event('keydown'), { code: 'KeyM' }));
  win.dispatchEvent(Object.assign(new Event('keydown'), { code: 'KeyM', altKey: true }));
  assert.equal(button.textContent, 'Mute');

  button.dispatchEvent(new Event('click'));
  assert.equal(button.textContent, 'Mute');
  assert.equal(button.getAttribute('aria-pressed'), 'true');
  sound.dispose();
});

test('index.html and src/style.css expose #shortcuts in #hud and hide it on mobile', () => {
  const html = readFileSync(resolve(root, 'index.html'), 'utf8');
  const css = readFileSync(resolve(root, 'src/style.css'), 'utf8');

  assert.match(html, /<button id="shortcuts"[^>]*>Keys: On<\/button>/);
  assert.match(css, /\.is-mobile #hud span,\s*\.is-mobile #shortcuts\s*\{\s*display:none\s*\}/);
  assert.match(css, /#lens,\s*#shortcuts\s*\{/);
});
