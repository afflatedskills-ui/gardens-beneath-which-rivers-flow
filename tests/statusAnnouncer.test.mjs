import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import vm from 'node:vm';

const root = resolve(import.meta.dirname, '..');
const html = readFileSync(resolve(root, 'index.html'), 'utf8');
const css = readFileSync(resolve(root, 'src/style.css'), 'utf8');
const mainSource = readFileSync(resolve(root, 'src/main.js'), 'utf8');

function extractAnnouncerHarness(announcerEl) {
  const match = mainSource.match(
    /const statusAnnouncer = byId\('status-announcer'\);[\s\S]*?function announce\(message\)\s*\{[\s\S]*?\n\}/
  );
  assert.ok(match, 'announce(message) helper must be defined in src/main.js');

  let nextId = 1;
  const pending = new Map();
  const cancelled = [];

  const context = {
    byId: id => (id === 'status-announcer' ? announcerEl : null),
    requestAnimationFrame(cb) {
      const id = nextId++;
      pending.set(id, cb);
      return id;
    },
    cancelAnimationFrame(id) {
      cancelled.push(id);
      pending.delete(id);
    }
  };

  vm.runInNewContext(`${match[0]}\nthis.announce = announce;`, context);

  return {
    announce: context.announce,
    pending,
    cancelled,
    flushFrames() {
      const callbacks = [...pending.entries()];
      pending.clear();
      for (const [, cb] of callbacks) cb();
    }
  };
}

test('index.html mounts #status-announcer as a direct child of <body> outside #overlay and #interface', () => {
  const tagMatch = html.match(/<div\b[^>]*\bid="status-announcer"[^>]*>([\s\S]*?)<\/div>/);
  assert.ok(tagMatch, '#status-announcer element must exist in index.html');
  assert.equal(tagMatch[1].trim(), '', '#status-announcer must start empty');

  const tag = tagMatch[0];
  assert.match(tag, /\bclass="[^"]*\bsr-only\b[^"]*"/, '#status-announcer must have class="sr-only"');
  assert.match(tag, /\brole="status"/, '#status-announcer must have role="status"');
  assert.match(tag, /\baria-live="polite"/, '#status-announcer must have aria-live="polite"');
  assert.match(tag, /\baria-atomic="true"/, '#status-announcer must have aria-atomic="true"');

  const overlayMatch = html.match(/<(?:main|div) id="overlay"[^>]*>([\s\S]*?)<\/(?:main|div)>/);
  assert.ok(overlayMatch, '#overlay must exist');
  assert.doesNotMatch(overlayMatch[1], /id="status-announcer"/, '#status-announcer must live outside #overlay');

  const interfaceMatch = html.match(/<div id="interface"[^>]*>([\s\S]*?)<\/div>\s*<div id="audio-controls"/);
  assert.ok(interfaceMatch, '#interface must exist');
  assert.doesNotMatch(interfaceMatch[1], /id="status-announcer"/, '#status-announcer must live outside #interface');

  const bodyMatch = html.match(/<body>([\s\S]*?)<\/body>/);
  assert.ok(bodyMatch, '<body> must exist');
  assert.match(
    bodyMatch[1],
    /<\/div>\s*<div id="status-announcer"[^>]*><\/div>\s*<script/,
    '#status-announcer must be a direct child of <body>'
  );
});

test('src/style.css defines .sr-only with visual clipping and without display:none or visibility:hidden', () => {
  const ruleMatch = css.match(/\.sr-only\s*\{([^}]*)\}/);
  assert.ok(ruleMatch, '.sr-only rule must exist in src/style.css');

  const body = ruleMatch[1];
  assert.match(body, /position\s*:\s*absolute/, '.sr-only must use position: absolute');
  assert.match(body, /width\s*:\s*1px/, '.sr-only must clip width to 1px');
  assert.match(body, /height\s*:\s*1px/, '.sr-only must clip height to 1px');
  assert.match(body, /overflow\s*:\s*hidden/, '.sr-only must hide overflow');
  assert.match(body, /clip-path\s*:\s*inset\(50%\)/, '.sr-only must clip visually with clip-path: inset(50%)');
  assert.doesNotMatch(body, /display\s*:\s*none/, '.sr-only must not use display: none');
  assert.doesNotMatch(body, /visibility\s*:\s*hidden/, '.sr-only must not use visibility: hidden');
});

test('announce() clears textContent, writes on next frame, cancels stale frames, and repeats identical messages', () => {
  const announcer = { textContent: 'previous' };
  const { announce, pending, cancelled, flushFrames } = extractAnnouncerHarness(announcer);

  // Clears immediately and writes on the next animation frame
  announce('Garden ready. Select Enter to begin.');
  assert.equal(announcer.textContent, '');
  assert.equal(pending.size, 1);

  flushFrames();
  assert.equal(announcer.textContent, 'Garden ready. Select Enter to begin.');
  assert.equal(pending.size, 0);

  // Repeated identical message clears first so screen readers re-announce
  announce('Garden ready. Select Enter to begin.');
  assert.equal(announcer.textContent, '');
  flushFrames();
  assert.equal(announcer.textContent, 'Garden ready. Select Enter to begin.');

  // Rapid updates cancel stale pending frames and announce only the latest state
  announce('Entered al-Kawthar Terrace.');
  const firstFrameId = [...pending.keys()][0];
  announce('Entered al-Firdaws & Ghuraf.');
  assert.deepEqual(cancelled, [firstFrameId]);
  assert.equal(pending.size, 1);

  flushFrames();
  assert.equal(announcer.textContent, 'Entered al-Firdaws & Ghuraf.');
});

test('announce() safely no-ops when #status-announcer is missing', () => {
  const { announce, pending } = extractAnnouncerHarness(null);
  assert.doesNotThrow(() => announce('HUD hidden. Press H to show controls.'));
  assert.equal(pending.size, 0);
});

test('src/main.js announces warmup readiness, garden tier changes, and KeyH HUD toggles', () => {
  assert.match(
    mainSource,
    /engine\.warmup\(\)\.then\(\(\)\s*=>\s*\{[\s\S]*?byId\('enter-btn'\)\.disabled\s*=\s*false;\s*announce\('Garden ready\. Select Enter to begin\.'\);/,
    'warmup completion must announce readiness after enabling #enter-btn'
  );

  assert.match(
    mainSource,
    /if\s*\(tier\s*!==\s*current\)\s*\{[\s\S]*?locations\[tier-1\]\.setAttribute\('aria-current',\s*'location'\);[\s\S]*?current\s*=\s*tier;[\s\S]*?announce\(/,
    'tier transitions must announce the active garden name inside tier !== current'
  );

  assert.match(
    mainSource,
    /function toggleHud\(\)[\s\S]*?const ui = byId\('interface'\);\s*ui\.inert = ui\.classList\.toggle\('hud-hidden'\);[\s\S]*?announce\(ui\.inert \? 'HUD hidden\. Press H to show controls\.' : 'HUD shown\.'\);/,
    'toggleHud must announce HUD hidden and shown states'
  );
  assert.match(
    mainSource,
    /if\s*\(e\.code === 'KeyH'\)\s*\{(?:\s*if\s*\(isAlt\)\s*e\.preventDefault\(\);)?\s*toggleHud\(\);\s*\}/,
    'KeyH handler must invoke toggleHud'
  );
});
