import * as THREE from 'three';
import { MOVEMENT_CODES } from './shortcuts.js';

export function createFirstPersonControls(camera, domElement, constrain, shortcuts = null) {
  const state = {
    yaw: 0,
    pitch: 0.12, // slight upward sightline toward the monumental trunk & canopy
    keys: new Set(),
    dragging: false,
    lastX: 0,
    lastY: 0,
    speed: 6.2,
    sprint: 10.5,
    eyeHeight: 1.75
  };

  // Keep the walking position independent of the transient lens offsets.
  const body = camera.position.clone();
  let elapsed = 0, phase = 0, stride = 0, lean = 0, previousYaw = 0;
  const applyRotation = () => {
    camera.rotation.order = 'YXZ';
    camera.rotation.y = state.yaw;
    const breath = .0018 * (.72 * Math.sin(1.37 * elapsed) + .28 * Math.sin(2.21 * elapsed));
    camera.rotation.x = state.pitch + breath;
    camera.rotation.z = THREE.MathUtils.clamp(lean + .0012 * Math.sin(.93 * elapsed)
      + .0005 * Math.sin(1.83 * elapsed), -.028, .028);
  };
  applyRotation();

  function clearMovementKeys() {
    for (const code of MOVEMENT_CODES) state.keys.delete(code);
  }

  window.addEventListener('keydown', (e) => {
    if (shortcuts && shortcuts.isMovementCode(e.code)) {
      if (!shortcuts.matchesMovement(e)) return;
      if (shortcuts.getMode() === 'alt' && e.preventDefault) e.preventDefault();
    }
    state.keys.add(e.code);
  });
  window.addEventListener('keyup', (e) => {
    state.keys.delete(e.code);
    if (shortcuts && shortcuts.getMode() === 'alt' && (e.code === 'AltLeft' || e.code === 'AltRight')) {
      clearMovementKeys();
    }
  });
  if (shortcuts) shortcuts.onChange(clearMovementKeys);

  domElement.addEventListener('mousedown', (e) => {
    state.dragging = true;
    state.lastX = e.clientX;
    state.lastY = e.clientY;
  });
  window.addEventListener('mouseup', () => { state.dragging = false; });
  window.addEventListener('mousemove', (e) => {
    const locked = document.pointerLockElement === domElement;
    if (!locked && !state.dragging) return;
    const dx = locked ? e.movementX : e.clientX - state.lastX;
    const dy = locked ? e.movementY : e.clientY - state.lastY;
    state.lastX = e.clientX;
    state.lastY = e.clientY;
    state.yaw -= dx * 0.0022;
    state.pitch = THREE.MathUtils.clamp(state.pitch - dy * 0.0022, -1.15, 1.25);
    applyRotation();
  });

  const forward = new THREE.Vector3();
  const right = new THREE.Vector3();
  const move = new THREE.Vector3();

  const stick = new THREE.Vector2();
  let walking, looking;

  function releaseStick() {
    if (!walking) return;
    walking.knob.style.transform = '';
    walking = null;
    stick.set(0, 0);
  }

  function enableTouch(joy, beginGesture) {
    const knob = joy.firstElementChild;
    function steer(touch) {
      stick.set(touch.clientX - walking.x, touch.clientY - walking.y);
      stick.divideScalar(walking.radius).clampLength(0, 1);
      knob.style.transform = `translate(${stick.x * walking.radius}px, ${stick.y * walking.radius}px)`;
      // Remap the live range so crossing the deadzone doesn't cause a jump.
      stick.setLength(Math.max(0, (stick.length() - 0.12) / 0.88));
    }

    function handle(event) {
      if (event.cancelable) event.preventDefault();
      for (const touch of event.changedTouches) {
        const { identifier: id, clientX: x, clientY: y } = touch;
        if (event.type === 'touchstart') {
          const onRing = joy.contains(touch.target);
          if (onRing || (x < innerWidth / 2 && y > innerHeight / 2)) {
            if (walking || !beginGesture()) continue;
            const rect = joy.getBoundingClientRect();
            walking = {
              id, knob, radius: (rect.width - knob.offsetWidth) / 2,
              x: onRing ? rect.left + rect.width / 2 : x,
              y: onRing ? rect.top + rect.height / 2 : y
            };
            steer(touch);
          } else if (x >= innerWidth / 2 && !looking && beginGesture()) {
            looking = { id, x, y };
          }
        } else if (event.type === 'touchmove') {
          if (id === walking?.id) steer(touch);
          if (id === looking?.id) {
            state.yaw -= (x - looking.x) * 0.004;
            state.pitch = THREE.MathUtils.clamp(state.pitch - (y - looking.y) * 0.004, -1.15, 1.25);
            looking.x = x;
            looking.y = y;
            applyRotation();
          }
        } else {
          if (id === walking?.id) releaseStick();
          if (id === looking?.id) looking = null;
        }
      }
    }

    // Touch events stay on their starting element, leaving all UI gestures alone.
    for (const target of [domElement, joy]) {
      for (const type of ['touchstart', 'touchmove', 'touchend', 'touchcancel']) {
        target.addEventListener(type, handle, { passive: false });
      }
    }
    window.addEventListener('orientationchange', reset);
    document.addEventListener('visibilitychange', reset);
  }

  function reset() {
    releaseStick();
    looking = null;
    state.keys.clear();
    state.dragging = false;
  }
  window.addEventListener('blur', reset);
  return {
    reset, enableTouch,
    setPose(pos, yaw, pitch) {
      body.copy(pos);
      camera.position.copy(body);
      elapsed = phase = stride = lean = 0;
      previousYaw = yaw;
      state.yaw = yaw;
      state.pitch = pitch;
      applyRotation();
    },
    update(dt, getGroundY) {
      if (dt <= 0) return;
      elapsed += dt;
      const { x, z } = body;
      move.set(0, 0, 0);
      forward.set(-Math.sin(state.yaw), 0, -Math.cos(state.yaw));
      right.set(Math.cos(state.yaw), 0, -Math.sin(state.yaw));
      const allowWasd = !shortcuts || shortcuts.isCharacterKeyActive();
      if ((allowWasd && state.keys.has('KeyW')) || state.keys.has('ArrowUp')) move.add(forward);
      if ((allowWasd && state.keys.has('KeyS')) || state.keys.has('ArrowDown')) move.sub(forward);
      if ((allowWasd && state.keys.has('KeyD')) || state.keys.has('ArrowRight')) move.add(right);
      if ((allowWasd && state.keys.has('KeyA')) || state.keys.has('ArrowLeft')) move.sub(right);
      if (move.lengthSq() > 0) {
        move.normalize();
      }
      if (stick.lengthSq()) {
        move.addScaledVector(forward, -stick.y).addScaledVector(right, stick.x).clampLength(0, 1);
      }
      if (move.lengthSq() > 0) {
        const sprinting = state.keys.has('ShiftLeft') || state.keys.has('ShiftRight');
        move.multiplyScalar((sprinting ? state.sprint : state.speed) * dt);
        constrain(body, move);
      }
      const { damp, clamp } = THREE.MathUtils;
      body.y = damp(body.y, getGroundY(body.x, body.z) + state.eyeHeight, 19, dt);
      // Measure travel after collision response so pushing a wall stays quiet.
      const dx = body.x - x, dz = body.z - z;
      const speed = Math.hypot(dx, dz) / (dt * state.speed);
      stride = damp(stride, speed, 11, dt);
      phase += dt * (4.2 + 2.25 * stride);
      const strafe = (dx * right.x + dz * right.z) / (dt * state.speed);
      const turn = (state.yaw - previousYaw) / dt;
      previousYaw = state.yaw;
      lean = damp(lean, clamp(.009 * turn - .012 * strafe, -.028, .028), 8, dt);
      camera.position.copy(body).addScaledVector(right, .014 * stride * Math.sin(phase));
      camera.position.y += .032 * stride * Math.sin(2 * phase);
      applyRotation();
    }
  };
}
