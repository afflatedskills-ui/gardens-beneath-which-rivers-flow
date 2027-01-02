import * as THREE from 'three';
import { MOVEMENT_CODES } from './shortcuts.js';

const MIN_PITCH = -1.15;
const MAX_PITCH = 1.25;
const DEFAULT_PITCH = 0.12;
const LOOK_YAW_SPEED = 1.5;
const LOOK_PITCH_SPEED = 1.15;
const LOOK_CODES = new Set(['KeyQ', 'KeyE', 'KeyR', 'KeyF']);

export function createFirstPersonControls(camera, domElement, constrain, motionPreference = null, shortcuts = null) {
  if (motionPreference && typeof motionPreference.isReduced !== 'function' && typeof motionPreference.matchesMovement === 'function') {
    shortcuts = motionPreference;
    motionPreference = null;
  }
  const state = {
    yaw: 0,
    pitch: DEFAULT_PITCH, // slight upward sightline toward the monumental trunk & canopy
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
  const isReducedMotion = () => Boolean(motionPreference?.isReduced?.());
  let elapsed = 0, phase = 0, stride = 0, lean = 0, previousYaw = 0;
  const applyRotation = () => {
    camera.rotation.order = 'YXZ';
    camera.rotation.y = state.yaw;
    if (isReducedMotion()) {
      camera.rotation.x = state.pitch;
      camera.rotation.z = 0;
      return;
    }
    const breath = .0018 * (.72 * Math.sin(1.37 * elapsed) + .28 * Math.sin(2.21 * elapsed));
    camera.rotation.x = state.pitch + breath;
    camera.rotation.z = THREE.MathUtils.clamp(lean + .0012 * Math.sin(.93 * elapsed)
      + .0005 * Math.sin(1.83 * elapsed), -.028, .028);
  };
  applyRotation();
  motionPreference?.subscribe?.((reduced) => {
    if (reduced) {
      elapsed = phase = stride = lean = 0;
      previousYaw = state.yaw;
      camera.position.copy(body);
      applyRotation();
    }
  });

  function clearCharacterKeys() {
    for (const code of MOVEMENT_CODES) state.keys.delete(code);
    for (const code of LOOK_CODES) state.keys.delete(code);
  }

  window.addEventListener('keydown', (e) => {
    const isCharKey = (shortcuts && shortcuts.isMovementCode(e.code)) || LOOK_CODES.has(e.code);
    if (shortcuts && isCharKey) {
      if (!shortcuts.matchesModifier(e)) return;
      if (shortcuts.getMode() === 'alt' && e.preventDefault) e.preventDefault();
    } else if (e.ctrlKey || e.altKey || e.metaKey) {
      return;
    }
    state.keys.add(e.code);
  });
  window.addEventListener('keyup', (e) => {
    state.keys.delete(e.code);
    if (shortcuts && shortcuts.getMode() === 'alt' && (e.code === 'AltLeft' || e.code === 'AltRight')) {
      clearCharacterKeys();
    }
  });
  if (shortcuts) shortcuts.onChange(clearCharacterKeys);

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
    state.pitch = THREE.MathUtils.clamp(state.pitch - dy * 0.0022, MIN_PITCH, MAX_PITCH);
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
            state.pitch = THREE.MathUtils.clamp(state.pitch - (y - looking.y) * 0.004, MIN_PITCH, MAX_PITCH);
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

  function rotateBy(deltaYaw = 0, deltaPitch = 0) {
    state.yaw += deltaYaw;
    state.pitch = THREE.MathUtils.clamp(state.pitch + deltaPitch, MIN_PITCH, MAX_PITCH);
    applyRotation();
  }

  function resetLook() {
    state.pitch = THREE.MathUtils.clamp(DEFAULT_PITCH, MIN_PITCH, MAX_PITCH);
    applyRotation();
  }

  function reset() {
    releaseStick();
    looking = null;
    state.keys.clear();
    state.dragging = false;
  }
  window.addEventListener('blur', reset);
  return {
    reset, enableTouch, rotateBy, resetLook,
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
      const allowCharKeys = !shortcuts || shortcuts.isCharacterKeyActive();
      const yawInput = allowCharKeys ? ((state.keys.has('KeyQ') ? 1 : 0) - (state.keys.has('KeyE') ? 1 : 0)) : 0;
      const pitchInput = allowCharKeys ? ((state.keys.has('KeyR') ? 1 : 0) - (state.keys.has('KeyF') ? 1 : 0)) : 0;
      if (yawInput) state.yaw += yawInput * LOOK_YAW_SPEED * dt;
      if (pitchInput) state.pitch = THREE.MathUtils.clamp(state.pitch + pitchInput * LOOK_PITCH_SPEED * dt, MIN_PITCH, MAX_PITCH);
      const { x, z } = body;
      move.set(0, 0, 0);
      forward.set(-Math.sin(state.yaw), 0, -Math.cos(state.yaw));
      right.set(Math.cos(state.yaw), 0, -Math.sin(state.yaw));
      if ((allowCharKeys && state.keys.has('KeyW')) || state.keys.has('ArrowUp')) move.add(forward);
      if ((allowCharKeys && state.keys.has('KeyS')) || state.keys.has('ArrowDown')) move.sub(forward);
      if ((allowCharKeys && state.keys.has('KeyD')) || state.keys.has('ArrowRight')) move.add(right);
      if ((allowCharKeys && state.keys.has('KeyA')) || state.keys.has('ArrowLeft')) move.sub(right);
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
      if (isReducedMotion()) {
        elapsed = phase = stride = lean = 0;
        previousYaw = state.yaw;
        camera.position.copy(body);
        applyRotation();
        return;
      }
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
