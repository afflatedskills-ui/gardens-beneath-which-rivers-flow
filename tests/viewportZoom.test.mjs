import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const html = readFileSync(resolve(root, 'index.html'), 'utf8');
const css = readFileSync(resolve(root, 'src/style.css'), 'utf8');

test('index.html viewport meta allows pinch zoom without maximum-scale or user-scalable=no', () => {
  const match = html.match(/<meta\s+name=["']viewport["']\s+content=["']([^"']+)["']\s*\/?>/i);
  assert.ok(match, 'viewport meta tag must exist in index.html');
  const content = match[1];
  const directives = new Map(
    content.split(',').map(part => {
      const [key, value = ''] = part.trim().split('=');
      return [key.trim().toLowerCase(), value.trim().toLowerCase()];
    })
  );

  assert.equal(directives.get('width'), 'device-width');
  assert.equal(directives.get('initial-scale'), '1');
  assert.equal(directives.get('viewport-fit'), 'cover');
  assert.equal(directives.has('maximum-scale'), false, 'viewport must not set maximum-scale');
  assert.notEqual(directives.get('user-scalable'), 'no', 'viewport must not set user-scalable=no');
  assert.notEqual(directives.get('user-scalable'), '0', 'viewport must not set user-scalable=0');
});

test('src/style.css scopes mobile touch-action blocking to canvas and joystick and keeps zoomed UI reachable', () => {
  const mobileHtmlBlock = css.match(/html\.is-mobile\s*\{([^}]*)\}/);
  assert.ok(mobileHtmlBlock, 'html.is-mobile rule must exist');
  assert.doesNotMatch(
    mobileHtmlBlock[1],
    /\boverflow\s*:\s*hidden\b/,
    'html.is-mobile must not apply overflow: hidden'
  );

  assert.doesNotMatch(
    css,
    /\.is-mobile\s+#interface\s*\{[^}]*touch-action\s*:\s*none/,
    'touch-action: none must not be applied to .is-mobile #interface'
  );
  assert.match(
    css,
    /\.is-mobile\s+canvas\s*,\s*\.is-mobile\s+#mobile-joy\s*\{[^}]*touch-action\s*:\s*none/,
    'touch-action: none must be scoped to .is-mobile canvas and .is-mobile #mobile-joy'
  );

  assert.match(
    css,
    /nav\s*,\s*#hud\s*\{[^}]*flex-wrap\s*:\s*wrap/,
    'nav and #hud must allow flex wrapping'
  );
  assert.match(
    css,
    /nav\s*,\s*#hud\s*\{[^}]*max-width\s*:\s*calc\(100vw\s*-\s*32px\)/,
    'nav and #hud must have viewport-bounded max-width'
  );
  assert.match(
    css,
    /#overlay\s*\{[^}]*overflow\s*:\s*auto/,
    '#overlay must remain scrollable'
  );
});
