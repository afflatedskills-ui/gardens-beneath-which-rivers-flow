import * as THREE from 'three';
import { createBodycamPass } from './bodycamOptics.js';
import { ambientShade } from './ambientShade.js';

import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { FXAAPass } from 'three/addons/postprocessing/FXAAPass.js';

const dawn = { exposure: .96, threshold: 1.32, strength: .14, radius: .34, fxaa: true };

// EffectComposer calls setSize on every pass on insertion and resize.
export class HalfResBloomPass extends UnrealBloomPass {
  setSize(width, height) {
    super.setSize(Math.max(2, width / 2), Math.max(2, height / 2));
  }
}

export function createEngine(container, isMobile = false) {
  const renderer = new THREE.WebGLRenderer({
    antialias: false,
    stencil: false,
    powerPreference: 'high-performance'
  });
  const pixelRatio = () => Math.min(window.devicePixelRatio, isMobile ? 1.15 : 1.5);
  renderer.setPixelRatio(pixelRatio());
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.AgXToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const canvas = renderer.domElement;
  canvas.setAttribute('role', 'img');
  canvas.setAttribute(
    'aria-label',
    'Interactive 3D view of the three-tier garden valley with four flowing rivers. Use the garden navigation bar or keyboard shortcuts to explore.'
  );
  canvas.textContent = 'Interactive 3D view of the three-tier garden valley with four flowing rivers.';
  container.appendChild(canvas);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(59, window.innerWidth / window.innerHeight, 0.12, 900);

  const timer = new THREE.Timer();
  const pmrem = new THREE.PMREMGenerator(renderer);

  const composer = new EffectComposer(renderer);
  const bloomSize = renderer.getSize(new THREE.Vector2()).multiplyScalar(0.5);
  bloomSize.set(Math.max(2, bloomSize.x), Math.max(2, bloomSize.y));
  const bloom = new HalfResBloomPass(bloomSize,
    dawn.strength, dawn.radius, dawn.threshold);
  const output = new OutputPass();
  const antialias = new FXAAPass();
  composer.addPass(new RenderPass(scene, camera));
  const shade=isMobile?null:ambientShade(composer,camera);
  if(shade)composer.addPass(shade);
  composer.addPass(bloom);
  composer.addPass(output);
  const optics = createBodycamPass();
  composer.addPass(optics);
  composer.addPass(antialias);

  // Keep the offscreen buffer single-sampled: water optics copies it mid-frame.
  // FXAA provides desktop antialiasing; the default canvas allocates no MSAA or stencil buffers.
  // Bloom reads scene-linear radiance. OutputPass applies exposure afterwards.
  function setPostProcessing({ exposure, threshold, strength, radius, fxaa = false } = dawn) {
    renderer.toneMappingExposure = exposure;
    bloom.threshold = threshold;
    bloom.strength = strength;
    bloom.radius = radius;
    antialias.enabled = !isMobile && fxaa;
  }
  setPostProcessing();

  function updateProjection() {
    camera.aspect = window.innerWidth / window.innerHeight;
    if (isMobile) camera.fov = THREE.MathUtils.clamp(58 / camera.aspect ** 0.32, 58, 74);
    camera.updateProjectionMatrix();
  }

  function setQuality(high) {
    bloom.enabled = high;
    const ratio = high ? pixelRatio() : .82;
    renderer.setPixelRatio(ratio);
    composer.setPixelRatio(ratio);
  }

  let resizeFrame;
  function resize() {
    updateProjection();
    renderer.setSize(window.innerWidth, window.innerHeight);
    composer.setSize(window.innerWidth, window.innerHeight);
  }
  function onResize() {
    if (!isMobile) return resize();
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(resize);
  }
  window.addEventListener('resize', onResize);
  if (isMobile) {
    window.addEventListener('orientationchange', onResize);
    window.visualViewport?.addEventListener('resize', onResize);
  }

  function dispose() {
    cancelAnimationFrame(resizeFrame);
    window.removeEventListener('resize', onResize);
    window.removeEventListener('orientationchange', onResize);
    window.visualViewport?.removeEventListener('resize', onResize);
    optics.dispose();
    antialias.dispose();
    shade?.dispose();
    bloom.dispose();
    output.dispose();
    composer.dispose();
    pmrem.dispose();
    renderer.dispose();
  }

  async function warmup() {
    // Compile against the same HDR target the RenderPass actually uses.
    // Otherwise r186 builds an extra set of display-transformed shaders.
    renderer.setRenderTarget(composer.readBuffer);
    try {
      if(renderer.extensions.has('KHR_parallel_shader_compile')) await renderer.compileAsync(scene,camera);
      else renderer.compile(scene,camera);
    } finally {
      renderer.setRenderTarget(null);
    }
  }

  return {
    warmup,renderer, scene, camera, timer, pmrem, setPostProcessing, updateProjection, setQuality, dispose,
    setBodycam(enabled) {
      optics.enabled = optics.uniforms.uEnabled.value = enabled;
    },
    updateOptics(time) { optics.uniforms.uTime.value = time; },
    render: () => composer.render()
  };
}
