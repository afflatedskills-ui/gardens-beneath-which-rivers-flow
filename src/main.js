import { createEngine } from './core/engine.js';
import { createSoundscape } from './core/audio.js';
import { createFirstPersonControls } from './core/controls.js';
import { startGlide } from './core/glide.js';
import { buildValley, bookmarks } from './scenes/valley.js';
import { tierAt } from './scenes/valleyPlan.js';

const byId = id => document.getElementById(id);
const isMobile = window.matchMedia('(pointer: coarse)').matches ||
  /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || navigator.maxTouchPoints > 1;
document.documentElement.classList.toggle('is-mobile', isMobile);
const engine = createEngine(byId('app'), isMobile);
const { renderer, camera, timer } = engine;
const audio = createSoundscape(isMobile);
const world = buildValley(engine, isMobile);
const controls = createFirstPersonControls(camera, renderer.domElement, world.constrain);
const drawer = byId('drawer');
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

function takeControl() {
  if (!entered || drawer.open) return false;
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
  byId('sources').textContent = 'Sources';
}

function travel(id) {
  if (!entered || drawer.open) return;
  controls.reset();
  glide=startGlide(camera,controls,world,bookmarks[id-1]);
}

function toggleDrawer() {
  controls.reset();
  if (drawer.open) drawer.close();
  else drawer.showModal();
}
byId('sources').onclick = byId('close').onclick = toggleDrawer;
drawer.onclick = e => { if (e.clientX < drawer.getBoundingClientRect().left) drawer.close(); };
drawer.onclose = controls.reset;
locations.forEach((button,i) => { button.onclick = () => travel(i+1); });
renderer.domElement.addEventListener('mousedown', takeControl);
window.addEventListener('keydown', e => {
  if (!entered || e.metaKey || e.altKey || e.ctrlKey || e.repeat) return;
  if (/^(Key[WASD]|Arrow)/.test(e.code)) takeControl();
  if (e.code === 'KeyC' && !drawer.open) toggleLens();
  if (e.code === 'KeyH' && !drawer.open) {
    const ui = byId('interface');
    ui.inert = ui.classList.toggle('hud-hidden');
  }
  if (e.code === 'KeyI') toggleDrawer();
  if (/^[123]$/.test(e.key)) travel(Number(e.key));
});

function animate(stamp) {
  requestAnimationFrame(animate);
  timer.update(stamp);
  const dt = Math.max(0,Math.min(timer.getDelta(), .075));
  if (entered && !drawer.open) {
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
