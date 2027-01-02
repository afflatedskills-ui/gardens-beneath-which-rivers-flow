import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const html = readFileSync(resolve(root, 'index.html'), 'utf8');
const mainJs = readFileSync(resolve(root, 'src/main.js'), 'utf8');
const css = readFileSync(resolve(root, 'src/style.css'), 'utf8');

test('index.html #quality button starts its aria-label with visible text HQ and initializes aria-pressed="true"', () => {
  const match = html.match(/<button\b([^>]*\bid=["']quality["'][^>]*)>([^<]*)<\/button>/i);
  assert.ok(match, '#quality button must exist in index.html');

  const [, attrs, text] = match;
  const labelMatch = attrs.match(/\baria-label=["']([^"']+)["']/i);
  const pressedMatch = attrs.match(/\baria-pressed=["']([^"']+)["']/i);

  assert.equal(text.trim(), 'HQ', '#quality visible text must be HQ');
  assert.ok(labelMatch, '#quality must define aria-label');
  assert.match(
    labelMatch[1],
    /^HQ\b/i,
    `#quality aria-label must start with visible label "HQ", got "${labelMatch[1]}"`
  );
  assert.equal(labelMatch[1], 'HQ, high quality');
  assert.ok(pressedMatch, '#quality must define aria-pressed');
  assert.equal(pressedMatch[1], 'true', '#quality must initialize aria-pressed="true"');
});

test('src/main.js toggles aria-pressed on #quality without swapping textContent to Lite', () => {
  const handlerMatch = mainJs.match(/quality\.onclick\s*=\s*\(\)\s*=>\s*\{([\s\S]*?)\};/);
  assert.ok(handlerMatch, 'quality.onclick handler must exist in src/main.js');

  const handlerBody = handlerMatch[1];
  assert.match(
    handlerBody,
    /quality\.setAttribute\(\s*['"]aria-pressed['"]\s*,\s*String\(high\)\s*\)/,
    'quality.onclick must update aria-pressed'
  );
  assert.match(handlerBody, /engine\.setQuality\(high\)/, 'quality.onclick must call engine.setQuality');
  assert.match(handlerBody, /world\.setQuality\(high\)/, 'quality.onclick must call world.setQuality');
  assert.doesNotMatch(
    handlerBody,
    /quality\.textContent\s*=/,
    'quality.onclick must not mutate quality.textContent'
  );
  assert.doesNotMatch(
    handlerBody,
    /['"]Lite['"]/,
    'quality.onclick must not swap label text to Lite'
  );
});

test('src/style.css defines distinct pressed and unpressed styles for .is-mobile #quality', () => {
  assert.match(
    css,
    /#mobile-joy\s*,\s*#quality\s*\{\s*display\s*:\s*none\s*\}/,
    '#quality must remain hidden outside .is-mobile'
  );
  assert.match(
    css,
    /\.is-mobile\s+#quality\[aria-pressed="true"\]\s*\{[^}]*\}/,
    '.is-mobile #quality[aria-pressed="true"] rule must exist'
  );
  assert.match(
    css,
    /\.is-mobile\s+#quality\[aria-pressed="false"\]\s*\{[^}]*\}/,
    '.is-mobile #quality[aria-pressed="false"] rule must exist'
  );
});
