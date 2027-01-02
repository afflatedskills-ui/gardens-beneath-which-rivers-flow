import { createEngine } from './core/engine.js';
import { createSoundscape } from './core/audio.js';
import { createFirstPersonControls } from './core/controls.js';
import { startGlide } from './core/glide.js';
import { createShortcutManager } from './core/shortcuts.js';
import { createMotionPreference } from './core/motionPreference.js';
import { createFocusManager } from './core/focusManager.js';
import { buildValley, bookmarks } from './scenes/valley.js';
import { tierAt } from './scenes/valleyPlan.js';

const byId = id => document.getElementById(id);
const statusAnnouncer = byId('status-announcer');
let announceFrame = 0;
function announce(message) {
  if (!statusAnnouncer) return;
  if (announceFrame) {
    cancelAnimationFrame(announceFrame);
    announceFrame = 0;
  }
  statusAnnouncer.textContent = '';
  announceFrame = requestAnimationFrame(() => {
    announceFrame = 0;
    statusAnnouncer.textContent = message;
  });
}
const motionPreference = createMotionPreference();
const focusManager = createFocusManager();
const hudToggle = byId('hud-toggle');
const isMobile = window.matchMedia('(pointer: coarse)').matches ||
  /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || navigator.maxTouchPoints > 1;
document.documentElement.classList.toggle('is-mobile', isMobile);
const shortcuts = createShortcutManager();
const engine = createEngine(byId('app'), isMobile);
const { renderer, camera, timer } = engine;
const audio = createSoundscape(isMobile, shortcuts);
const world = buildValley(engine, isMobile);
const controls = createFirstPersonControls(camera, renderer.domElement, world.constrain, motionPreference, shortcuts);
const locations = ['first','second','third'].map(byId);
let current=1, entered=false, glide=null;
camera.position.set(0,1.75,85);
controls.setPose(camera.position,0,.14);
engine.updateProjection();

const lens = byId('lens');
const shortcutsBtn = byId('shortcuts');
const hudHint = document.querySelector('#hud > span');
let bodycam = true;
function toggleLens() {
  bodycam = !bodycam;
  engine.setBodycam(bodycam);
  lens.setAttribute('aria-pressed', String(bodycam));
  lens.textContent = bodycam ? 'Lens: Bodycam' : 'Lens: Clean';
}
lens.onclick = toggleLens;

const motionButton = byId('motion');
function syncMotionButton(reduced) {
  motionButton.setAttribute('aria-pressed', String(reduced));
  if (reduced) glide = null;
}
syncMotionButton(motionPreference.isReduced());
motionPreference.subscribe(syncMotionButton);
function toggleMotion() {
  motionPreference.toggle();
}
motionButton.onclick = toggleMotion;

const lookButtons = [
  ['look-up', 'Look Up', 'R'],
  ['look-left', 'Look Left', 'Q'],
  ['look-center', 'Center View', 'X'],
  ['look-right', 'Look Right', 'E'],
  ['look-down', 'Look Down', 'F']
];

function syncShortcutUI(mode) {
  if (shortcutsBtn) {
    shortcutsBtn.textContent = shortcuts.getButtonLabel();
    shortcutsBtn.dataset.mode = mode;
    shortcutsBtn.setAttribute('aria-label', shortcuts.getAriaLabel());
    shortcutsBtn.title = shortcuts.getButtonTitle();
  }
  const lensKey = isMobile ? null : shortcuts.formatKey('C');
  if (lensKey) {
    lens.setAttribute('aria-keyshortcuts', lensKey);
    lens.title = `Toggle lens (${lensKey})`;
  } else {
    lens.removeAttribute('aria-keyshortcuts');
    lens.title = 'Toggle lens';
  }
  if (motionButton) {
    const motionKey = isMobile ? null : shortcuts.formatKey('R');
    if (motionKey) {
      motionButton.setAttribute('aria-keyshortcuts', motionKey);
      motionButton.title = `Toggle reduced motion (${motionKey})`;
    } else {
      motionButton.removeAttribute('aria-keyshortcuts');
      motionButton.title = 'Toggle reduced motion';
    }
  }
  for (const [id, label, key] of lookButtons) {
    const btn = byId(id);
    if (!btn) continue;
    const formatted = isMobile ? null : shortcuts.formatKey(key);
    if (formatted) {
      btn.setAttribute('aria-keyshortcuts', formatted);
      btn.title = `${label} (${formatted})`;
    } else {
      btn.removeAttribute('aria-keyshortcuts');
      btn.title = label;
    }
  }
  locations.forEach((button, index) => {
    const digitKey = isMobile ? null : shortcuts.formatKey(String(index + 1));
    if (digitKey) button.setAttribute('aria-keyshortcuts', digitKey);
    else button.removeAttribute('aria-keyshortcuts');
  });
  if (hudHint) {
    if (mode === 'single') {
      hudHint.innerHTML = 'WASD / Arrows · Walk &nbsp; Shift · Sprint &nbsp; Drag / QERF · Look &nbsp; X · Level &nbsp; <small title="Press H to hide or restore all controls">H · Hide HUD</small>';
    } else if (mode === 'alt') {
      hudHint.innerHTML = 'Alt+WASD / Arrows · Walk &nbsp; Shift · Sprint &nbsp; Drag / Alt+QERF · Look &nbsp; Alt+X · Level &nbsp; <small title="Press Alt+H to hide or restore all controls">Alt+H · Hide HUD</small>';
    } else {
      hudHint.innerHTML = 'Arrows · Walk &nbsp; Shift · Sprint &nbsp; Drag · Look &nbsp; <small title="Character key shortcuts are off">Shortcuts off</small>';
    }
  }
  if (mode === 'off') {
    const ui = byId('interface');
    if (ui.classList.contains('hud-hidden')) {
      ui.classList.remove('hud-hidden');
      ui.inert = false;
    }
  }
}
if (shortcutsBtn) shortcutsBtn.onclick = () => shortcuts.cycleMode();
shortcuts.onChange(syncShortcutUI);
syncShortcutUI(shortcuts.getMode());

function takeControl() {
  if (!entered) return false;
  glide=null;
  return true;
}
if (isMobile) {
  controls.enableTouch(byId('mobile-joy'), takeControl);
  const quality = byId('quality');
  quality.onclick = () => {
    const high = quality.getAttribute('aria-pressed') !== 'true';
    engine.setQuality(high);
    world.setQuality(high);
    quality.setAttribute('aria-pressed', String(high));
  };
}

function travel(id) {
  if (!entered) return;
  controls.reset();
  glide=startGlide(camera,controls,world,bookmarks[id-1],motionPreference);
}

const LOOK_YAW_STEP = 0.22;
const LOOK_PITCH_STEP = 0.16;

function lookBy(deltaYaw, deltaPitch) {
  if (!takeControl()) return;
  controls.rotateBy(deltaYaw, deltaPitch);
}

function centerLook() {
  if (!takeControl()) return;
  controls.resetLook();
}

function syncHudToggle(hidden) {
  hudToggle.hidden = false;
  hudToggle.setAttribute('aria-expanded', String(!hidden));
  hudToggle.textContent = hidden ? 'Show HUD' : 'Hide HUD';
}

function toggleHud() {
  if (!entered) return;
  const activeBefore = document.activeElement;
  const ui = byId('interface');
  ui.inert = ui.classList.toggle('hud-hidden');
  syncHudToggle(ui.inert);
  announce(ui.inert ? 'HUD hidden. Press H to show controls.' : 'HUD shown.');
  if (ui.inert) {
    focusManager.rememberFocus(ui, activeBefore);
    focusManager.focusElement(hudToggle);
  } else {
    focusManager.restoreFocus(byId('first'));
  }
}
hudToggle.onclick = toggleHud;

byId('look-left').addEventListener('click', () => lookBy(LOOK_YAW_STEP, 0));
byId('look-right').addEventListener('click', () => lookBy(-LOOK_YAW_STEP, 0));
byId('look-up').addEventListener('click', () => lookBy(0, LOOK_PITCH_STEP));
byId('look-down').addEventListener('click', () => lookBy(0, -LOOK_PITCH_STEP));
byId('look-center').addEventListener('click', centerLook);

locations.forEach((button,i) => { button.onclick = () => travel(i+1); });
renderer.domElement.addEventListener('mousedown', takeControl);
window.addEventListener('keydown', e => {
  if (!entered || e.repeat) return;
  if (/^Arrow/.test(e.code) || shortcuts.matchesMovement(e)) takeControl();
  if (!shortcuts.matchesModifier(e)) return;
  const isAlt = shortcuts.getMode() === 'alt';
  if (e.code === 'KeyQ') {
    if (isAlt) e.preventDefault();
    lookBy(LOOK_YAW_STEP, 0);
  }
  if (e.code === 'KeyE') {
    if (isAlt) e.preventDefault();
    lookBy(-LOOK_YAW_STEP, 0);
  }
  if (e.code === 'KeyR') {
    if (isAlt) e.preventDefault();
    lookBy(0, LOOK_PITCH_STEP);
    toggleMotion();
  }
  if (e.code === 'KeyF') {
    if (isAlt) e.preventDefault();
    lookBy(0, -LOOK_PITCH_STEP);
  }
  if (e.code === 'KeyX') {
    if (isAlt) e.preventDefault();
    centerLook();
  }
  if (e.code === 'KeyC') {
    if (isAlt) e.preventDefault();
    toggleLens();
  }
  if (e.code === 'KeyH') {
    if (isAlt) e.preventDefault();
    toggleHud();
  }
  const tier = shortcuts.matchesDigit(e);
  if (tier) {
    if (isAlt) e.preventDefault();
    travel(tier);
  }
});

function animate(stamp) {
  requestAnimationFrame(animate);
  timer.update(stamp);
  const dt = Math.max(0,Math.min(timer.getDelta(), .075));
  if (entered) {
    if (glide) {
      if(glide(dt)) glide=null;
    } else controls.update(dt, world.getGroundY);
    const tier=tierAt(camera.position.z);
    if(tier!==current) {
      locations[current-1].removeAttribute('aria-current');
      locations[tier-1].setAttribute('aria-current','location');
      current=tier;
      const gardenName = locations[tier-1].textContent.replace(/^\d+\s*·\s*/, '').trim();
      announce(`Entered ${gardenName}.`);
    }
    if (audio.isActive() && audio.needsUpdate(camera.position, camera.rotation.y)) {
      audio.update(camera.position, world.bankDistance(camera.position), camera.rotation.y);
    }
  }
  world.update(timer.getElapsed());
  engine.updateOptics(timer.getElapsed());
  engine.render();
}
engine.warmup().then(() => {
  timer.connect(document);
  timer.reset();
  requestAnimationFrame(animate);
  byId('enter-btn').disabled = false;
  announce('Garden ready. Select Enter to begin.');
});
byId('enter-btn').onclick = () => {
  entered=true;
  controls.reset();
  byId('app-title').hidden = false;
  const ui = byId('interface');
  ui.hidden = false;
  byId('audio-controls').hidden = false;
  syncHudToggle(false);
  focusManager.focusElement(byId('first'), hudToggle);
  const overlay = byId('overlay');
  overlay.inert = true;
  overlay.classList.add('hidden');
  if (motionPreference.isReduced()) {
    overlay.remove();
  } else {
    setTimeout(() => overlay.remove(),550);
  }
  audio.onEnter();
};
