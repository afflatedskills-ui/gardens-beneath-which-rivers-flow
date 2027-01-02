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

export function createSoundscape(isMobile = false, shortcuts = null) {
  const controls = document.getElementById('audio-controls');
  const button = document.getElementById('sound');
  const slider = document.getElementById('volume');
  const DEFAULT_VOLUME = 1;
  let ctx, master, muted = false;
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
      onEnter() { if (controls) controls.hidden = true; },
      update() {},
      dispose() {}
    };
  }
  const unsubscribeShortcuts = shortcuts ? shortcuts.onChange(syncButton) : null;
  const layers = [];
  const sources = [];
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
        spray:sound(2900,1.4,.54,630)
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
    applyGain(0.025);
  }
  function onVolume() {
    if (!slider) return;
    const next = Math.min(1, Math.max(0, Number(slider.value) / 100));
    if (Number.isNaN(next)) return;
    volume = next;
    if (volume === 0) {
      muted = true;
    } else if (muted) {
      muted = false;
    }
    syncButton();
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    applyGain(0.025);
  }
  function interact(event) {
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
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
    onEnter() {
      if (!ctx) start();
      interact({});
    },
    update({x,y,z},bankDistance,yaw) {
      if(!ctx) return;
      const altitude=Math.min(1,Math.max(0,(y-1.75)/16.5));
      const near=(d,r)=>1/(1+(d/r)**2);
      for(const l of layers) {
        const set=(node,value)=>node.setTargetAtTime(value,ctx.currentTime,.24);
        // Project each source onto the listener's right axis.
        const weight=(sx,sz,r)=>{
          const dx=sx-x,dz=sz-z,d=Math.hypot(dx,dz);
          return near(d,r)*(1+.62*l.side*(dx*Math.cos(yaw)-dz*Math.sin(yaw))/(d+1));
        };
        const falls=weight(-7,-78,15)+weight(7,-78,15)+.56*(weight(-18,-78,13)+weight(18,-78,13));
        set(l.wind,.066+.064*altitude);
        set(l.water,.05+.16*near(bankDistance,4)+.038*near(z+7,24));
        set(l.spring,.23*(weight(-7,56,8)+weight(7,56,8)));
        set(l.falls,.117*falls);
        set(l.spray,.068*falls+.024*near(z+48,12));
      }
    },
    dispose() {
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
