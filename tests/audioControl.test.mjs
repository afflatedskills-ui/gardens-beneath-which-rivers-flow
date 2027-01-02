import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createSoundscape } from '../src/core/audio.js';

const root = resolve(import.meta.dirname, '..');
const html = readFileSync(resolve(root, 'index.html'), 'utf8');
const mainSource = readFileSync(resolve(root, 'src/main.js'), 'utf8');
const cssSource = readFileSync(resolve(root, 'src/style.css'), 'utf8');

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

function createMockEnv(t, { withAudio = true } = {}) {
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
  const masterGainCalls = [];

  class FakeAudioContext {
    constructor() {
      this.sampleRate = 48000;
      this.currentTime = 1.5;
      this.state = 'running';
      this.destination = {};
      this.gainIndex = 0;
    }
    createBuffer(channels, length) {
      const data = new Float32Array(length);
      return { getChannelData: () => data };
    }
    createBufferSource() {
      return {
        buffer: null,
        loop: false,
        connect(target) { return target; },
        start() {},
        stop() {}
      };
    }
    createStereoPanner() {
      return { pan: { value: 0 }, connect(target) { return target; } };
    }
    createBiquadFilter() {
      return {
        type: '',
        frequency: { value: 0 },
        Q: { value: 0 },
        connect(target) { return target; }
      };
    }
    createOscillator() {
      return {
        frequency: { value: 0 },
        connect(target) { return target; },
        start() {},
        stop() {}
      };
    }
    createGain() {
      const isMaster = this.gainIndex++ === 0;
      return {
        gain: {
          value: 0,
          setTargetAtTime(target, time, tau) {
            if (isMaster) masterGainCalls.push({ target, time, tau });
          }
        },
        connect(target) { return target; }
      };
    }
    resume() { return Promise.resolve(); }
    close() {}
  }

  const prevWindow = globalThis.window;
  const prevDocument = globalThis.document;
  globalThis.window = {
    AudioContext: withAudio ? FakeAudioContext : undefined,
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

  return { controls, button, slider, masterGainCalls };
}

test('index.html places #audio-controls outside #interface with accessible mute and volume controls', () => {
  const interfaceMatch = html.match(/<div id="interface"[^>]*>([\s\S]*?)<\/div>\s*<div id="audio-controls"/);
  assert.ok(interfaceMatch, '#audio-controls must be a sibling container outside #interface');
  assert.doesNotMatch(interfaceMatch[1], /id="sound"/, '#sound must not remain inside #interface');

  const controlsMatch = html.match(/<div id="audio-controls"[^>]*>([\s\S]*?)<\/div>/);
  assert.ok(controlsMatch, '#audio-controls container must exist');
  assert.match(controlsMatch[0], /\bhidden\b/, '#audio-controls must start hidden before valley entry');
  assert.match(
    controlsMatch[1],
    /<button[^>]*id="sound"[^>]*aria-pressed="false"[^>]*aria-label="Mute sound"[^>]*>/,
    '#sound must declare aria-pressed="false" and a stable aria-label'
  );
  assert.match(
    controlsMatch[1],
    /<input[^>]*id="volume"[^>]*type="range"[^>]*min="0"[^>]*max="100"[^>]*value="100"[^>]*aria-label="Audio volume"[^>]*>/,
    '#volume range slider must declare min/max/value and aria-label'
  );
  assert.match(mainSource, /byId\('audio-controls'\)\.hidden\s*=\s*false/, 'enter handler must unhide #audio-controls');
  assert.match(cssSource, /#audio-controls\[hidden\]\s*\{\s*display\s*:\s*none\s*\}/, 'CSS must respect hidden attribute on #audio-controls');
});

test('toggle updates aria-pressed without swapping button text and ramps master gain', t => {
  const { button, slider, masterGainCalls } = createMockEnv(t);
  const soundscape = createSoundscape(false);
  try {
    assert.equal(button.textContent, 'Mute (M)');
    assert.equal(button.getAttribute('aria-pressed'), 'false');

    soundscape.onEnter();
    assert.equal(masterGainCalls.at(-1).target, 1);

    // Lower volume to 60%, then mute and unmute.
    slider.value = '60';
    slider.dispatch('input');
    assert.equal(masterGainCalls.at(-1).target, 0.6);
    assert.equal(button.getAttribute('aria-pressed'), 'false');

    button.dispatch('click');
    assert.equal(button.getAttribute('aria-pressed'), 'true');
    assert.equal(button.textContent, 'Mute (M)');
    assert.equal(masterGainCalls.at(-1).target, 0);

    button.dispatch('click');
    assert.equal(button.getAttribute('aria-pressed'), 'false');
    assert.equal(button.textContent, 'Mute (M)');
    assert.equal(masterGainCalls.at(-1).target, 0.6);

    // Keyboard M toggles mute state as well.
    globalThis.window.dispatch('keydown', { code: 'KeyM' });
    assert.equal(button.getAttribute('aria-pressed'), 'true');
    assert.equal(masterGainCalls.at(-1).target, 0);
  } finally {
    soundscape.dispose();
  }
});

test('volume slider unmutes above zero and unmuting from zero restores default audible volume', t => {
  const { button, slider, masterGainCalls } = createMockEnv(t);
  const soundscape = createSoundscape(true);
  try {
    assert.equal(button.textContent, 'Mute');
    soundscape.onEnter();

    // Dragging volume to 0 marks mute pressed.
    slider.value = '0';
    slider.dispatch('input');
    assert.equal(button.getAttribute('aria-pressed'), 'true');
    assert.equal(masterGainCalls.at(-1).target, 0);

    // Unmuting while volume is 0 restores default audible level and syncs #volume.
    button.dispatch('click');
    assert.equal(button.getAttribute('aria-pressed'), 'false');
    assert.equal(slider.value, '100');
    assert.equal(masterGainCalls.at(-1).target, 1);

    // Muting then dragging slider above 0 unmutes automatically.
    button.dispatch('click');
    assert.equal(button.getAttribute('aria-pressed'), 'true');
    slider.value = '45';
    slider.dispatch('input');
    assert.equal(button.getAttribute('aria-pressed'), 'false');
    assert.equal(masterGainCalls.at(-1).target, 0.45);
  } finally {
    soundscape.dispose();
  }
});

test('early input before ctx initialization does not throw and missing AudioContext keeps controls hidden', t => {
  const { button, slider, masterGainCalls } = createMockEnv(t);
  const soundscape = createSoundscape(false);
  try {
    assert.doesNotThrow(() => button.dispatch('click'));
    assert.equal(button.getAttribute('aria-pressed'), 'true');
    assert.doesNotThrow(() => {
      slider.value = '50';
      slider.dispatch('input');
    });
    assert.equal(button.getAttribute('aria-pressed'), 'false');
    assert.equal(masterGainCalls.length, 0);

    soundscape.onEnter();
    assert.equal(masterGainCalls.at(-1).target, 0.5);
  } finally {
    soundscape.dispose();
  }

  // Missing AudioContext keeps #audio-controls hidden even after onEnter().
  const noAudio = createMockEnv(t, { withAudio: false });
  const fallback = createSoundscape(false);
  assert.equal(noAudio.controls.hidden, true);
  assert.equal(noAudio.button.hidden, true);
  noAudio.controls.hidden = false;
  fallback.onEnter();
  assert.equal(noAudio.controls.hidden, true);
});
