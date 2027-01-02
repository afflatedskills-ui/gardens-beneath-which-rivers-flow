import { createEngine } from './core/engine.js';
import { createSoundscape } from './core/audio.js';
import { createFirstPersonControls } from './core/controls.js';
import { startGlide } from './core/glide.js';
import { createMotionPreference } from './core/motionPreference.js';
import { createFocusManager } from './core/focusManager.js';
import { buildValley, bookmarks } from './scenes/valley.js';
import { tierAt } from './scenes/valleyPlan.js';

const byId = id => document.getElementById(id);
const motionPreference = createMotionPreference();
const focusManager = createFocusManager();
const hudToggle = byId('hud-toggle');
const isMobile = window.matchMedia('(pointer: coarse)').matches ||
  /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || navigator.maxTouchPoints > 1;
document.documentElement.classList.toggle('is-mobile', isMobile);
const engine = createEngine(byId('app'), isMobile);
const { renderer, camera, timer } = engine;
const audio = createSoundscape(isMobile);
const world = buildValley(engine, isMobile);
const controls = createFirstPersonControls(camera, renderer.domElement, world.constrain, motionPreference);
const locations = ['first','second','third'].map(byId);
let current=1, entered=false, glide=null;
camera.position.set(0,1.75,85);
controls.setPose(camera.position,0,.14);
engine.updateProjection();

const lens = byId('lens');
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
  if (!entered || e.metaKey || e.altKey || e.ctrlKey || e.repeat) return;
  if (/^(Key[WASD]|Arrow)/.test(e.code)) takeControl();
  if (e.code === 'KeyQ') lookBy(LOOK_YAW_STEP, 0);
  if (e.code === 'KeyE') lookBy(-LOOK_YAW_STEP, 0);
  if (e.code === 'KeyR') lookBy(0, LOOK_PITCH_STEP);
  if (e.code === 'KeyF') lookBy(0, -LOOK_PITCH_STEP);
  if (e.code === 'KeyX') centerLook();
  if (e.code === 'KeyC') toggleLens();
  if (e.code === 'KeyR') toggleMotion();
  if (e.code === 'KeyH') toggleHud();
  if (/^[123]$/.test(e.key)) travel(Number(e.key));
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
  controls.reset();
  const ui = byId('interface');
  ui.hidden = false;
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
