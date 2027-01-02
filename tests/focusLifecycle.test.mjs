import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createFocusManager, isElementFocusable } from '../src/core/focusManager.js';

const source = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

function createMockDom() {
  const doc = {
    body: { id: 'body' },
    documentElement: { id: 'html' },
    activeElement: null
  };
  doc.activeElement = doc.body;

  function makeElement(id, { parentElement = null, hidden = false, inert = false, disabled = false, isConnected = true } = {}) {
    const children = [];
    const el = {
      id,
      parentElement,
      hidden,
      inert,
      disabled,
      isConnected,
      focusCalls: [],
      focus(opts) {
        el.focusCalls.push(opts);
        doc.activeElement = el;
      },
      contains(other) {
        let cur = other;
        while (cur) {
          if (cur === el) return true;
          cur = cur.parentElement || null;
        }
        return false;
      }
    };
    if (parentElement && parentElement._children) parentElement._children.push(el);
    el._children = children;
    return el;
  }

  return { doc, makeElement };
}

test('isElementFocusable rejects disabled, hidden, inert, disconnected, or hidden/inert-ancestor elements', () => {
  const { makeElement } = createMockDom();
  const container = makeElement('interface');
  const btn = makeElement('first', { parentElement: container });

  assert.equal(isElementFocusable(btn), true);

  btn.disabled = true;
  assert.equal(isElementFocusable(btn), false);
  btn.disabled = false;

  btn.hidden = true;
  assert.equal(isElementFocusable(btn), false);
  btn.hidden = false;

  btn.inert = true;
  assert.equal(isElementFocusable(btn), false);
  btn.inert = false;

  btn.isConnected = false;
  assert.equal(isElementFocusable(btn), false);
  btn.isConnected = true;

  container.inert = true;
  assert.equal(isElementFocusable(btn), false);
  container.inert = false;

  container.hidden = true;
  assert.equal(isElementFocusable(btn), false);
  container.hidden = false;

  assert.equal(isElementFocusable(null), false);
  assert.equal(isElementFocusable({}), false);
});

test('focusManager handles focus handoff, fallback, previous-focus memory, and safe restore', () => {
  const { doc, makeElement } = createMockDom();
  const fm = createFocusManager({ document: doc });

  const ui = makeElement('interface');
  const first = makeElement('first', { parentElement: ui });
  const second = makeElement('second', { parentElement: ui });
  const hudToggle = makeElement('hud-toggle');

  // Focus handoff to primary target
  assert.equal(fm.focusElement(first, hudToggle), first);
  assert.equal(doc.activeElement, first);
  assert.deepEqual(first.focusCalls[0], { preventScroll: true });

  // Focus handoff falls back when primary target is inert
  ui.inert = true;
  assert.equal(fm.focusElement(first, hudToggle), hudToggle);
  assert.equal(doc.activeElement, hudToggle);
  ui.inert = false;

  // Remember focus inside container and restore after hide/show cycle
  fm.focusElement(second);
  assert.equal(fm.rememberFocus(ui), second);
  assert.equal(fm.getPreviousFocus(), second);

  ui.inert = true;
  fm.focusElement(hudToggle);
  assert.equal(doc.activeElement, hudToggle);

  ui.inert = false;
  assert.equal(fm.restoreFocus(first), second);
  assert.equal(doc.activeElement, second);
  assert.equal(fm.getPreviousFocus(), null);

  // If previously focused control becomes disabled/hidden, restore falls back to #first
  fm.focusElement(second);
  fm.rememberFocus(ui);
  second.disabled = true;
  assert.equal(fm.restoreFocus(first), first);
  assert.equal(doc.activeElement, first);

  // Remembering focus ignores document.body and elements outside container
  doc.activeElement = doc.body;
  assert.equal(fm.rememberFocus(ui), null);
  fm.focusElement(hudToggle);
  assert.equal(fm.rememberFocus(ui), null);
  assert.equal(fm.restoreFocus(first), first);
  assert.equal(doc.activeElement, first);
});

test('index.html places persistent #hud-toggle outside #interface with required ARIA attributes', () => {
  const html = source('index.html');
  const interfaceCloseIdx = html.indexOf('</div>\n  <button id="hud-toggle"');
  assert.ok(interfaceCloseIdx !== -1, '#hud-toggle must sit immediately outside #interface');
  assert.match(
    html,
    /<button id="hud-toggle"[^>]*aria-controls="interface"[^>]*aria-expanded="true"[^>]*aria-keyshortcuts="H"/
  );
});

test('src/style.css defines dual-ring :focus-visible, preserves #enter-btn glow, and keeps #hud-toggle clear of #mobile-joy', () => {
  const css = source('src/style.css');
  assert.match(
    css,
    /:focus-visible\s*\{\s*outline:2px solid var\(--gold\);\s*outline-offset:2px;\s*box-shadow:0 0 0 2px #041d19\s*\}/
  );
  assert.match(
    css,
    /#enter-btn:focus-visible\s*\{\s*box-shadow:0 0 0 2px #041d19,\s*0 0 36px #ffcd6921\s*\}/
  );
  assert.match(css, /\.is-mobile #hud-toggle\s*\{[^}]*bottom:calc\(var\(--stick\)\s*\+\s*36px\s*\+\s*var\(--bottom\)\)/);
  assert.match(css, /html\[data-reduced-motion="true"\] #hud-toggle/);
});

test('src/main.js transfers focus to #first before removing #overlay and wires KeyH and #hud-toggle', () => {
  const main = source('src/main.js');
  const enterHandler = main.slice(main.indexOf("byId('enter-btn').onclick"));
  const focusIdx = enterHandler.indexOf("focusManager.focusElement(byId('first')");
  const inertIdx = enterHandler.indexOf('overlay.inert = true');
  const removeIdx = enterHandler.indexOf('overlay.remove()');

  assert.ok(focusIdx !== -1, 'enter handler must call focusManager.focusElement for #first');
  assert.ok(focusIdx < inertIdx, 'focus must move to #first before overlay.inert = true');
  assert.ok(focusIdx < removeIdx, 'focus must move to #first before overlay.remove()');
  assert.match(main, /hudToggle\.onclick = toggleHud/);
  assert.match(main, /if \(e\.code === 'KeyH'\)\s*(?:\{\s*(?:if \(isAlt\) e\.preventDefault\(\);\s*)?)?toggleHud\(\)/);
});
