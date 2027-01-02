import { createEngine } from './core/engine.js';
import { createSoundscape } from './core/audio.js';
import { createFirstPersonControls } from './core/controls.js';
import { startGlide } from './core/glide.js';
import { createShortcutManager } from './core/shortcuts.js';
import { buildValley, bookmarks } from './scenes/valley.js';
import { tierAt } from './scenes/valleyPlan.js';

const byId = id => document.getElementById(id);
const isMobile = window.matchMedia('(pointer: coarse)').matches ||
  /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || navigator.maxTouchPoints > 1;
document.documentElement.classList.toggle('is-mobile', isMobile);
const shortcuts = createShortcutManager();
const engine = createEngine(byId('app'), isMobile);
const { renderer, camera, timer } = engine;
const audio = createSoundscape(isMobile, shortcuts);
const world = buildValley(engine, isMobile);
const controls = createFirstPersonControls(camera, renderer.domElement, world.constrain, shortcuts);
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
  locations.forEach((button, index) => {
    const digitKey = isMobile ? null : shortcuts.formatKey(String(index + 1));
    if (digitKey) button.setAttribute('aria-keyshortcuts', digitKey);
    else button.removeAttribute('aria-keyshortcuts');
  });
  if (hudHint) {
    if (mode === 'single') {
      hudHint.innerHTML = 'WASD / Arrows · Walk &nbsp; Shift · Sprint &nbsp; Drag · Look &nbsp; <small title="Press H to hide or restore all controls">H · Hide HUD</small>';
    } else if (mode === 'alt') {
      hudHint.innerHTML = 'Alt+WASD / Arrows · Walk &nbsp; Shift · Sprint &nbsp; Drag · Look &nbsp; <small title="Press Alt+H to hide or restore all controls">Alt+H · Hide HUD</small>';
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
    quality.textContent = high ? 'HQ' : 'Lite';
  };
}

function travel(id) {
  if (!entered) return;
  controls.reset();
  glide=startGlide(camera,controls,world,bookmarks[id-1]);
}

locations.forEach((button,i) => { button.onclick = () => travel(i+1); });
renderer.domElement.addEventListener('mousedown', takeControl);
window.addEventListener('keydown', e => {
  if (!entered || e.repeat) return;
  if (/^Arrow/.test(e.code) || shortcuts.matchesMovement(e)) takeControl();
  if (!shortcuts.matchesModifier(e)) return;
  const isAlt = shortcuts.getMode() === 'alt';
  if (e.code === 'KeyC') {
    if (isAlt) e.preventDefault();
    toggleLens();
  }
  if (e.code === 'KeyH') {
    if (isAlt) e.preventDefault();
    const ui = byId('interface');
    ui.inert = ui.classList.toggle('hud-hidden');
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
    }
    audio.update(camera.position,world.bankDistance(camera.position),camera.rotation.y);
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
});
byId('enter-btn').onclick = () => {
  entered=true;
  const overlay = byId('overlay');
  overlay.inert = true;
  overlay.classList.add('hidden');
  setTimeout(() => overlay.remove(),550);
  byId('interface').hidden = false;
  audio.onEnter();
};
