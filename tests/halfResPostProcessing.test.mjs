import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { PerspectiveCamera, Vector2, WebGLRenderTarget } from 'three';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { HalfResBloomPass } from '../src/core/engine.js';
import { ambientShade } from '../src/core/ambientShade.js';

const root = resolve(import.meta.dirname, '..');
const engineSource = readFileSync(resolve(root, 'src/core/engine.js'), 'utf8');

test('createEngine disables unused MSAA and stencil backbuffers and uses HalfResBloomPass for desktop and mobile', () => {
  const rendererCall = engineSource.match(/new\s+THREE\.WebGLRenderer\s*\(\s*\{([\s\S]*?)\}\s*\)/);
  assert.ok(rendererCall, 'WebGLRenderer constructor call must exist in src/core/engine.js');
  assert.match(rendererCall[1], /\bantialias\s*:\s*false\b/, 'WebGLRenderer must disable MSAA (antialias: false)');
  assert.match(rendererCall[1], /\bstencil\s*:\s*false\b/, 'WebGLRenderer must disable stencil buffer (stencil: false)');

  assert.match(engineSource, /new\s+HalfResBloomPass\s*\(/, 'createEngine must instantiate HalfResBloomPass');
  assert.doesNotMatch(engineSource, /\bMobileBloomPass\b/, 'MobileBloomPass must be generalized into HalfResBloomPass');
  assert.doesNotMatch(
    engineSource,
    /isMobile\s*\?\s*\w+\s*:\s*UnrealBloomPass/,
    'desktop must not fall back to full-resolution UnrealBloomPass'
  );
});

test('HalfResBloomPass allocates 75% fewer pixels per mip level than UnrealBloomPass', () => {
  const width = 2880;
  const height = 1620;
  const fullBloom = new UnrealBloomPass(new Vector2(width, height), 0.14, 0.34, 1.32);
  const halfBloom = new HalfResBloomPass(new Vector2(width / 2, height / 2), 0.14, 0.34, 1.32);

  fullBloom.setSize(width, height);
  halfBloom.setSize(width, height);

  assert.equal(halfBloom.renderTargetBright.width, Math.round(fullBloom.renderTargetBright.width / 2));
  assert.equal(halfBloom.renderTargetBright.height, Math.round(fullBloom.renderTargetBright.height / 2));

  for (let i = 0; i < halfBloom.nMips; i++) {
    const fullH = fullBloom.renderTargetsHorizontal[i];
    const halfH = halfBloom.renderTargetsHorizontal[i];
    const fullPixels = fullH.width * fullH.height;
    const halfPixels = halfH.width * halfH.height;
    assert.ok(
      halfPixels <= Math.ceil(fullPixels * 0.25) + fullH.width,
      `mip ${i}: expected ~75% fewer pixels (${halfPixels} vs ${fullPixels})`
    );
  }

  halfBloom.setSize(1280, 720);
  assert.equal(halfBloom.renderTargetBright.width, 320);
  assert.equal(halfBloom.renderTargetBright.height, 180);

  fullBloom.dispose();
  halfBloom.dispose();
});

test('ambientShade renders half-res SSAO with early-outs, bilateral upsample, resize, and dispose', () => {
  const composer = {
    readBuffer: new WebGLRenderTarget(2880, 1620),
    writeBuffer: new WebGLRenderTarget(2880, 1620)
  };
  const camera = new PerspectiveCamera(59, 16 / 9, 0.12, 900);
  camera.updateProjectionMatrix();

  const pass = ambientShade(composer, camera);

  // Depth textures attached to both composer targets
  assert.ok(composer.readBuffer.depthTexture, 'readBuffer must have a depthTexture');
  assert.ok(composer.writeBuffer.depthTexture, 'writeBuffer must have a depthTexture');

  // Half-resolution offscreen AO target
  assert.equal(pass.aoTarget.width, 1440);
  assert.equal(pass.aoTarget.height, 810);
  assert.equal(pass.aoTarget.depthBuffer, false);
  assert.equal(pass.aoTarget.stencilBuffer, false);

  // Resizing tracks half composer dimensions cleanly
  pass.setSize(1920, 1080);
  assert.equal(pass.aoTarget.width, 960);
  assert.equal(pass.aoTarget.height, 540);

  pass.setSize(1, 1);
  assert.equal(pass.aoTarget.width, 1);
  assert.equal(pass.aoTarget.height, 1);

  // Shader contracts: early-outs in SSAO and bilateral upsample in composite
  const ssaoFrag = pass.ssaoMaterial.fragmentShader;
  const compFrag = pass.compositeMaterial.fragmentShader;
  assert.match(ssaoFrag, /rawDepth\s*>=\s*0\.9999/, 'SSAO shader must early-out on far plane / sky');
  assert.match(ssaoFrag, /eye\.z\s*<=\s*-125\./, 'SSAO shader must early-out beyond 125m');
  assert.match(ssaoFrag, /for\s*\(\s*int\s+i\s*=\s*1\s*;\s*i\s*<=\s*14\s*;\s*i\+\+\s*\)/, 'SSAO shader keeps 14-tap spiral');
  assert.match(compFrag, /rawDepth\s*>=\s*0\.9999/, 'Composite shader must skip sky pixels');
  assert.match(compFrag, /depthWeight/, 'Composite shader must perform depth-aware bilateral upsample');

  // Render invokes two fullscreen draws: half-res SSAO -> aoTarget, then bilateral composite -> writeBuffer
  const renderTargets = [];
  const mockRenderer = {
    setRenderTarget(target) { renderTargets.push(target); },
    render() {},
    clear() {}
  };
  pass.render(mockRenderer, composer.writeBuffer, composer.readBuffer);
  assert.equal(renderTargets.length, 2);
  assert.equal(renderTargets[0], pass.aoTarget);
  assert.equal(renderTargets[1], composer.writeBuffer);

  // Dispose releases AO target and materials
  let aoDisposed = false;
  let ssaoDisposed = false;
  let compDisposed = false;
  const origAoDispose = pass.aoTarget.dispose.bind(pass.aoTarget);
  const origSsaoDispose = pass.ssaoMaterial.dispose.bind(pass.ssaoMaterial);
  const origCompDispose = pass.compositeMaterial.dispose.bind(pass.compositeMaterial);
  pass.aoTarget.dispose = () => { aoDisposed = true; origAoDispose(); };
  pass.ssaoMaterial.dispose = () => { ssaoDisposed = true; origSsaoDispose(); };
  pass.compositeMaterial.dispose = () => { compDisposed = true; origCompDispose(); };

  pass.dispose();
  assert.equal(aoDisposed, true, 'dispose() must dispose aoTarget');
  assert.equal(ssaoDisposed, true, 'dispose() must dispose ssaoMaterial');
  assert.equal(compDisposed, true, 'dispose() must dispose compositeMaterial');

  composer.readBuffer.dispose();
  composer.writeBuffer.dispose();
});
