import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const source = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('index.html exposes persistent main landmark, single active h1 strategy, dialog overlay, and named HUD landmarks', () => {
  const html = source('index.html');

  // Persistent <main id="app" tabindex="-1"> containing the sr-only h1 hidden before entry.
  assert.match(html, /<main id="app" tabindex="-1">/);
  assert.match(
    html,
    /<main id="app" tabindex="-1">[\s\S]*?<h1 id="app-title" class="sr-only" hidden>Gardens Beneath Which Rivers Flow<\/h1>[\s\S]*?<\/main>/
  );

  // Only one <main> element in the document; #overlay is a modal dialog container.
  assert.equal((html.match(/<main\b/g) || []).length, 1);
  assert.match(html, /<div id="overlay" role="dialog" aria-modal="true" aria-labelledby="overlay-title">/);
  assert.match(html, /id="overlay-title"/);

  // HUD controls and look controls sit inside named landmarks.
  assert.match(html, /<nav aria-label="Glide to a garden">/);
  assert.match(html, /<aside aria-label="Camera look controls">[\s\S]*?<div id="look-controls"/);
  assert.match(html, /<aside id="hud" aria-label="Scene controls">/);
});

test('src/core/engine.js assigns role="img", descriptive aria-label, and fallback text to the WebGL canvas', () => {
  const engine = source('src/core/engine.js');
  assert.match(engine, /setAttribute\(\s*'role'\s*,\s*'img'\s*\)/);
  assert.match(engine, /setAttribute\(\s*'aria-label'\s*,\s*'[^']{20,}'\s*\)/);
  assert.match(engine, /textContent\s*=\s*'[^']{10,}'/);
});

test('src/main.js activates main h1 and moves focus to #app before removing #overlay while keeping KeyH scoped to #interface', () => {
  const main = source('src/main.js');
  const enterStart = main.indexOf("byId('enter-btn').onclick");
  assert.ok(enterStart >= 0, 'enter-btn click handler must exist');
  const enterBody = main.slice(enterStart);

  const unhideTitleIdx = enterBody.indexOf("byId('app-title').hidden = false");
  const focusAppIdx = enterBody.indexOf("focusManager.focusElement(byId('first'), hudToggle)");
  const inertOverlayIdx = enterBody.indexOf('overlay.inert = true');
  const removeOverlayIdx = enterBody.indexOf('overlay.remove()');

  assert.ok(unhideTitleIdx >= 0, 'enter handler must unhide #app-title');
  assert.ok(focusAppIdx >= 0, 'enter handler must move focus via focusManager');
  assert.ok(focusAppIdx < inertOverlayIdx, 'focus must move before marking #overlay inert');
  assert.ok(focusAppIdx < removeOverlayIdx, 'focus must move before removing #overlay');

  // KeyH toggle remains scoped to #interface via toggleHud().
  assert.match(main, /function toggleHud\(\)[\s\S]*?const ui = byId\('interface'\);[\s\S]*?ui\.inert = ui\.classList\.toggle\('hud-hidden'\);/);
  assert.match(main, /e\.code === 'KeyH'[\s\S]*?toggleHud\(\);/);
});

test('src/style.css defines a reusable .sr-only utility class', () => {
  const css = source('src/style.css');
  assert.match(css, /\.sr-only\s*\{[^}]*position\s*:\s*absolute[^}]*clip-path\s*:\s*inset\(50%\)/s);
});
