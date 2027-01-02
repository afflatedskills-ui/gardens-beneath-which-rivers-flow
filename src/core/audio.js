// Paul Kellet's pink-noise filter. Independent loops keep the stereo field diffuse.
function pinkNoise(ctx, seconds) {
  const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let a = 0, b = 0, c = 0, d = 0, e = 0, f = 0, g = 0;
  for (let i = 0; i < data.length; i++) {
    const w = 2 * Math.random() - 1;
    a = 0.99886 * a + w * 0.0555179;
    b = 0.99332 * b + w * 0.0750759;
    c = 0.969 * c + w * 0.153852;
    d = 0.8665 * d + w * 0.3104856;
    e = 0.55 * e + w * 0.5329522;
    f = -0.7616 * f - w * 0.016898;
    const fade = Math.min(1, i / 1024, (data.length - i - 1) / 1024);
    data[i] = (a + b + c + d + e + f + g + w * 0.5362) * 0.11 * fade;
    g = w * 0.115926;
  }
  return buffer;
}

const SUSPEND_DELAY_MS = 150;
const POSE_POS_EPS = 0.02;
const POSE_POS_EPS_SQ = POSE_POS_EPS * POSE_POS_EPS;
const POSE_YAW_EPS = 0.01;
const GAIN_EPS = 1e-4;
const TWO_PI = 2 * Math.PI;

function near(d, r) {
  return 1 / (1 + (d / r) ** 2);
}

// Project each source onto the listener's right axis.
function sourceWeight(sx, sz, r, x, z, side, cosYaw, sinYaw) {
  const dx = sx - x;
  const dz = sz - z;
  const d = Math.hypot(dx, dz);
  return near(d, r) * (1 + 0.62 * side * (dx * cosYaw - dz * sinYaw) / (d + 1));
}

function setLayerGain(param, next, prev, time, force) {
  if (!force && Math.abs(next - prev) < GAIN_EPS) return prev;
  param.setTargetAtTime(next, time, 0.24);
  return next;
}

export function createSoundscape(isMobile = false, shortcuts = null) {
  const controls = document.getElementById('audio-controls');
  const button = document.getElementById('sound');
  const slider = document.getElementById('volume');
  const DEFAULT_VOLUME = 1;
  let ctx, master, muted = false;
  let suspendTimer = null;
  let hasPose = false, needsRefresh = true;
  let lastX = 0, lastY = 0, lastZ = 0, lastYaw = 0;
  let volume = slider ? Math.min(1, Math.max(0, Number(slider.value) / 100)) : DEFAULT_VOLUME;
  if (Number.isNaN(volume)) volume = DEFAULT_VOLUME;
  function syncButton() {
    const key = isMobile ? null : (shortcuts ? shortcuts.formatKey('M') : 'M');
    button.textContent = 'Mute' + (key ? ` (${key})` : '');
    button.setAttribute('aria-pressed', String(muted));
    if (key) button.setAttribute('aria-keyshortcuts', key);
    else button.removeAttribute?.('aria-keyshortcuts');
  }
  syncButton();
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) {
    if (controls) controls.hidden = true;
    button.hidden = true;
    return {
      isActive() { return false; },
      needsUpdate() { return false; },
      onEnter() { if (controls) controls.hidden = true; },
      update() { return false; },
      dispose() {}
    };
  }
  const unsubscribeShortcuts = shortcuts ? shortcuts.onChange(syncButton) : null;
  const layers = [];
  const sources = [];
  function cancelSuspend() {
    if (suspendTimer !== null) {
      clearTimeout(suspendTimer);
      suspendTimer = null;
    }
  }
  function scheduleSuspend() {
    cancelSuspend();
    if (!ctx || !muted || ctx.state === 'suspended' || ctx.state === 'closed') return;
    suspendTimer = setTimeout(() => {
      suspendTimer = null;
      if (ctx && muted && ctx.state !== 'suspended' && ctx.state !== 'closed') {
        ctx.suspend?.()?.catch?.(() => {});
      }
    }, SUSPEND_DELAY_MS);
  }
  function hasPoseChanged(pos, yaw) {
    if (needsRefresh || !hasPose) return true;
    const dx = pos.x - lastX;
    const dy = pos.y - lastY;
    const dz = pos.z - lastZ;
    if (dx * dx + dy * dy + dz * dz >= POSE_POS_EPS_SQ) return true;
    let dyaw = Math.abs(yaw - lastYaw);
    if (dyaw > Math.PI) {
      dyaw = Math.abs(((yaw - lastYaw + Math.PI) % TWO_PI + TWO_PI) % TWO_PI - Math.PI);
    }
    return dyaw >= POSE_YAW_EPS;
  }
  function applyGain(timeConstant = 0.025) {
    if (!ctx || !master) return;
    master.gain.setTargetAtTime(muted ? 0 : volume, ctx.currentTime, timeConstant);
  }
  function gain(value, output) {
    const node = ctx.createGain();
    node.gain.value = value;
    node.connect(output);
    return node;
  }
  // All audible sources are broad, filtered noise. The low frequencies
  // below automate AudioParams only, never the audio output.
  function sway(hz,amount,param) {
    const lfo = ctx.createOscillator();
    lfo.frequency.value = hz;
    lfo.connect(gain(amount,param));
    lfo.start();
    sources.push(lfo);
  }
  function start() {
    ctx = new Audio();
    master = gain(0,ctx.destination);
    for(const side of [-1,1]) {
      const noise = ctx.createBufferSource();
      noise.buffer = pinkNoise(ctx,11+side*1.7);
      noise.loop = true;
      const pan = ctx.createStereoPanner();
      pan.pan.value = side*.69;
      pan.connect(master);
      function sound(hz,q,rate,spread) {
        const filter=ctx.createBiquadFilter();
        filter.type='bandpass';
        filter.frequency.value=hz;
        filter.Q.value=q;
        const amp=gain(0,pan);
        noise.connect(filter).connect(amp);
        sway(rate*(1+side*.17),spread,filter.frequency);
        return amp.gain;
      }
      layers.push({
        side, wind:sound(530,.64,.064,220), spring:sound(1870,2.7,2.56,620),
        water:sound(930,1.1,.34,240), falls:sound(290,.72,.13,69),
        spray:sound(2900,1.4,.54,630),
        lastWind: NaN, lastWater: NaN, lastSpring: NaN, lastFalls: NaN, lastSpray: NaN
      });
      noise.start();
      sources.push(noise);
    }
    applyGain(0.65);
  }
  function toggle() {
    muted = !muted;
    if (!muted && volume <= 0) {
      volume = DEFAULT_VOLUME;
      if (slider) slider.value = String(Math.round(volume * 100));
    }
    syncButton();
    if (muted) {
      applyGain(0.025);
      scheduleSuspend();
    } else {
      cancelSuspend();
      needsRefresh = true;
      if (ctx && ctx.state === 'suspended') ctx.resume?.()?.catch?.(() => {});
      applyGain(0.025);
    }
  }
  function onVolume() {
    if (!slider) return;
    const next = Math.min(1, Math.max(0, Number(slider.value) / 100));
    if (Number.isNaN(next)) return;
    const wasMuted = muted;
    volume = next;
    if (volume === 0) {
      muted = true;
    } else if (muted) {
      muted = false;
    }
    syncButton();
    if (muted) {
      applyGain(0.025);
      scheduleSuspend();
    } else {
      cancelSuspend();
      if (wasMuted) needsRefresh = true;
      if (ctx && ctx.state === 'suspended') ctx.resume?.()?.catch?.(() => {});
      applyGain(0.025);
    }
  }
  function interact(event) {
    if (!ctx) return;
    if (!muted && ctx.state === 'suspended') ctx.resume?.()?.catch?.(() => {});
    const isMuteKey = shortcuts
      ? shortcuts.matchesKey(event, 'KeyM')
      : (event.code === 'KeyM' && !event.ctrlKey && !event.metaKey && !event.altKey);
    if ((!event.type || event.type === 'keydown') && !event.repeat && isMuteKey) {
      if (shortcuts?.getMode() === 'alt' && event.preventDefault) event.preventDefault();
      toggle();
    }
  }
  window.addEventListener('pointerdown', interact);
  window.addEventListener('keydown', interact);
  button.addEventListener('click', interact);
  button.addEventListener('click', toggle);
  slider?.addEventListener('input', onVolume);
  return {
    isActive() {
      return Boolean(ctx && !muted);
    },
    needsUpdate(pos, yaw) {
      return Boolean(ctx && !muted) && hasPoseChanged(pos, yaw);
    },
    onEnter() {
      if (!ctx) start();
      if (muted) scheduleSuspend();
      else interact({});
    },
    update(pos, bankDistance, yaw) {
      if (!ctx || muted) return false;
      if (!hasPoseChanged(pos, yaw)) return false;
      const { x, y, z } = pos;
      const force = needsRefresh;
      const now = ctx.currentTime;
      const cosYaw = Math.cos(yaw);
      const sinYaw = Math.sin(yaw);
      const altitude = Math.min(1, Math.max(0, (y - 1.75) / 16.5));
      const windGain = 0.066 + 0.064 * altitude;
      const waterGain = 0.05 + 0.16 * near(bankDistance, 4) + 0.038 * near(z + 7, 24);
      const sprayBase = 0.024 * near(z + 48, 12);
      for (const l of layers) {
        const s = l.side;
        const falls = sourceWeight(-7, -78, 15, x, z, s, cosYaw, sinYaw)
          + sourceWeight(7, -78, 15, x, z, s, cosYaw, sinYaw)
          + 0.56 * (sourceWeight(-18, -78, 13, x, z, s, cosYaw, sinYaw)
            + sourceWeight(18, -78, 13, x, z, s, cosYaw, sinYaw));
        const springGain = 0.23 * (sourceWeight(-7, 56, 8, x, z, s, cosYaw, sinYaw)
          + sourceWeight(7, 56, 8, x, z, s, cosYaw, sinYaw));
        l.lastWind = setLayerGain(l.wind, windGain, l.lastWind, now, force);
        l.lastWater = setLayerGain(l.water, waterGain, l.lastWater, now, force);
        l.lastSpring = setLayerGain(l.spring, springGain, l.lastSpring, now, force);
        l.lastFalls = setLayerGain(l.falls, 0.117 * falls, l.lastFalls, now, force);
        l.lastSpray = setLayerGain(l.spray, 0.068 * falls + sprayBase, l.lastSpray, now, force);
      }
      lastX = x;
      lastY = y;
      lastZ = z;
      lastYaw = yaw;
      hasPose = true;
      needsRefresh = false;
      return true;
    },
    dispose() {
      cancelSuspend();
      unsubscribeShortcuts?.();
      window.removeEventListener('pointerdown', interact);
      window.removeEventListener('keydown', interact);
      button.removeEventListener('click', interact);
      button.removeEventListener('click', toggle);
      slider?.removeEventListener('input', onVolume);
      for (const source of sources) source.stop();
      ctx?.close();
    }
  };
}
