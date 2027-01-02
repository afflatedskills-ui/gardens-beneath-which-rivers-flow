import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PerspectiveCamera, Vector3 } from 'three';
import { createFirstPersonControls } from '../src/core/controls.js';

const source = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

function setupControls(t) {
  const win = new EventTarget();
  const prevWindow = globalThis.window;
  const prevDocument = globalThis.document;
  globalThis.window = win;
  globalThis.document = { pointerLockElement: null };
  t.after(() => {
    if (prevWindow === undefined) delete globalThis.window;
    else globalThis.window = prevWindow;
    if (prevDocument === undefined) delete globalThis.document;
    else globalThis.document = prevDocument;
  });
  const cam = new PerspectiveCamera();
  const dom = new EventTarget();
  const controls = createFirstPersonControls(cam, dom, (pos, move) => pos.add(move));
  controls.setPose(new Vector3(0, 1.75, 72), 0, 0.12);
  return { win, dom, cam, controls };
}

test('rotateBy updates yaw/pitch with clamping and resetLook restores default 0.12 pitch', (t) => {
  const { cam, controls } = setupControls(t);

  controls.rotateBy(0.25, 0.3);
  assert.ok(Math.abs(cam.rotation.y - 0.25) < 1e-6);
  assert.ok(Math.abs(cam.rotation.x - 0.42) < 1e-6);

  // Clamp upper pitch bound to 1.25
  controls.rotateBy(0, 5);
  assert.ok(Math.abs(cam.rotation.x - 1.25) < 1e-6);

  // Clamp lower pitch bound to -1.15
  controls.rotateBy(0, -10);
  assert.ok(Math.abs(cam.rotation.x - (-1.15)) < 1e-6);

  // resetLook levels pitch to 0.12 while preserving yaw
  controls.rotateBy(-0.5, 0);
  const expectedYaw = cam.rotation.y;
  controls.resetLook();
  assert.ok(Math.abs(cam.rotation.y - expectedYaw) < 1e-6);
  assert.ok(Math.abs(cam.rotation.x - 0.12) < 1e-6);
});

test('holding Q/E/R/F rotates smoothly across full 360 yaw and clamped pitch range', (t) => {
  const { win, cam, controls } = setupControls(t);
  const dispatchKey = (type, code, mods = {}) =>
    win.dispatchEvent(Object.assign(new Event(type), { code, ...mods }));

  // Full 360-degree pan left with KeyQ
  dispatchKey('keydown', 'KeyQ');
  for (let i = 0; i < 300; i++) controls.update(1 / 60, () => 0);
  dispatchKey('keyup', 'KeyQ');
  assert.ok(cam.rotation.y > Math.PI * 2, `expected > 2*PI yaw, got ${cam.rotation.y}`);

  // Pan right with KeyE
  const yawBeforeRight = cam.rotation.y;
  dispatchKey('keydown', 'KeyE');
  for (let i = 0; i < 60; i++) controls.update(1 / 60, () => 0);
  dispatchKey('keyup', 'KeyE');
  assert.ok(cam.rotation.y < yawBeforeRight - 1.0);

  // Tilt up with KeyR clamps at 1.25
  dispatchKey('keydown', 'KeyR');
  for (let i = 0; i < 120; i++) controls.update(1 / 60, () => 0);
  dispatchKey('keyup', 'KeyR');
  assert.ok(cam.rotation.x <= 1.25 + 0.003 && cam.rotation.x >= 1.24);

  // Tilt down with KeyF clamps at -1.15
  dispatchKey('keydown', 'KeyF');
  for (let i = 0; i < 200; i++) controls.update(1 / 60, () => 0);
  dispatchKey('keyup', 'KeyF');
  assert.ok(cam.rotation.x >= -1.15 - 0.003 && cam.rotation.x <= -1.14);
});

test('keyboard look ignores events with ctrl, alt, or meta modifiers', (t) => {
  const { win, cam, controls } = setupControls(t);
  const startYaw = cam.rotation.y;
  const startPitch = cam.rotation.x;

  win.dispatchEvent(Object.assign(new Event('keydown'), { code: 'KeyQ', ctrlKey: true }));
  win.dispatchEvent(Object.assign(new Event('keydown'), { code: 'KeyR', altKey: true }));
  win.dispatchEvent(Object.assign(new Event('keydown'), { code: 'KeyE', metaKey: true }));
  for (let i = 0; i < 30; i++) controls.update(1 / 60, () => 0);

  assert.equal(cam.rotation.y, startYaw);
  assert.ok(Math.abs(cam.rotation.x - startPitch) < 0.003);
});

test('HUD look controls markup and wiring satisfy accessibility requirements', () => {
  const html = source('index.html');
  assert.match(html, /<div id="look-controls" role="group" aria-label="Camera look controls">/);
  for (const [id, label, shortcut] of [
    ['look-up', 'Look Up', 'R'],
    ['look-left', 'Look Left', 'Q'],
    ['look-center', 'Center View', 'X'],
    ['look-right', 'Look Right', 'E'],
    ['look-down', 'Look Down', 'F']
  ]) {
    assert.match(
      html,
      new RegExp(`<button id="${id}"[^>]*aria-label="${label}"[^>]*aria-keyshortcuts="${shortcut}"`)
    );
  }
  assert.match(html, /Drag \/ QERF · Look/);

  const main = source('src/main.js');
  assert.match(main, /e\.code === 'KeyQ'/);
  assert.match(main, /e\.code === 'KeyE'/);
  assert.match(main, /e\.code === 'KeyR'/);
  assert.match(main, /e\.code === 'KeyF'/);
  assert.match(main, /e\.code === 'KeyX'/);
  assert.doesNotMatch(main, /\.blur\(/);
});
