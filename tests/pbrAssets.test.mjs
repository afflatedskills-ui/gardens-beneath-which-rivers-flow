import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import * as T from 'three';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import {
  BASIS_TRANSCODER_PATH,
  configurePbrAssets,
  getPbrTier,
  pbrAssetPath,
  pbrColorSpace,
  pbrTexture,
  resetPbrAssets
} from '../src/core/pbrAssets.js';

const ROOT = resolve(new URL('..', import.meta.url).pathname);

function globals(t, values) {
  for (const [key, value] of Object.entries(values)) {
    const previous = globalThis[key];
    globalThis[key] = value;
    t.after(() => {
      if (previous === undefined) delete globalThis[key];
      else globalThis[key] = previous;
    });
  }
}

function mockBrowser(t) {
  globals(t, {
    window: {},
    Image: class {},
    document: { createElement: () => ({ getContext: () => ({ fillRect() {} }) }) }
  });
}

function mockRenderer(supportedExtensions = ['WEBGL_compressed_texture_astc']) {
  const supported = new Set(supportedExtensions);
  return {
    extensions: {
      has: name => supported.has(name),
      get: name =>
        name === 'WEBGL_compressed_texture_astc' && supported.has(name)
          ? { getSupportedProfiles: () => ['ldr'] }
          : null
    }
  };
}

test('tier selection and KTX2 asset paths follow desktop and mobile modes', t => {
  t.after(resetPbrAssets);
  assert.equal(pbrAssetPath('marble_diff.jpg', 'desktop'), './assets/pbr/desktop/marble_diff.ktx2');
  assert.equal(pbrAssetPath('marble_nor_gl.jpg', 'mobile'), './assets/pbr/mobile/marble_nor_gl.ktx2');
  assert.equal(pbrColorSpace('marble_diff.ktx2'), T.SRGBColorSpace);
  assert.equal(pbrColorSpace('marble_nor_gl.ktx2'), T.NoColorSpace);
  assert.equal(pbrColorSpace('marble_rough.ktx2'), T.NoColorSpace);

  mockBrowser(t);
  const renderer = mockRenderer();
  const desktopCfg = configurePbrAssets({ renderer, mobile: false });
  assert.equal(desktopCfg.tier, 'desktop');
  assert.equal(desktopCfg.ktx2Enabled, true);
  assert.equal(getPbrTier(), 'desktop');

  const mobileCfg = configurePbrAssets({ renderer, mobile: true });
  assert.equal(mobileCfg.tier, 'mobile');
  assert.equal(mobileCfg.ktx2Enabled, true);
  assert.equal(getPbrTier(), 'mobile');
});

test('configurePbrAssets configures KTX2Loader transcoder path and detects renderer support', t => {
  t.after(resetPbrAssets);
  mockBrowser(t);
  const renderer = mockRenderer(['WEBGL_compressed_texture_etc']);
  const setTranscoderPath = t.mock.fn();
  const detectSupport = t.mock.fn();
  const loader = {
    workerConfig: { etc2Supported: true },
    setTranscoderPath,
    detectSupport,
    load: t.mock.fn()
  };

  const result = configurePbrAssets({ renderer, mobile: false, loader });
  assert.equal(result.ktx2Enabled, true);
  assert.equal(setTranscoderPath.mock.callCount(), 1);
  assert.equal(setTranscoderPath.mock.calls[0].arguments[0], BASIS_TRANSCODER_PATH);
  assert.equal(detectSupport.mock.callCount(), 1);
  assert.equal(detectSupport.mock.calls[0].arguments[0], renderer);
});

test('pbrTexture deduplicates KTX2 fetches and shares one GPU texture source across repeats', t => {
  t.after(resetPbrAssets);
  mockBrowser(t);

  const pending = [];
  const loader = {
    workerConfig: { bptcSupported: true },
    setTranscoderPath() {},
    detectSupport() {},
    load: t.mock.fn((url, onLoad) => {
      pending.push({ url, onLoad });
    })
  };
  configurePbrAssets({ renderer: mockRenderer(), mobile: false, loader });

  const pavingNor = pbrTexture('marble_nor_gl.jpg', 1 / 4.8);
  const stoneNor = pbrTexture('marble_nor_gl.jpg', 1);
  const pavingRough = pbrTexture('marble_rough.jpg', 1 / 4.8);
  const stoneRough = pbrTexture('marble_rough.jpg', 1);

  assert.notEqual(pavingNor, stoneNor);
  assert.notEqual(pavingRough, stoneRough);
  assert.deepEqual(pavingNor.repeat.toArray(), [1 / 4.8, 1 / 4.8]);
  assert.deepEqual(stoneNor.repeat.toArray(), [1, 1]);
  assert.equal(loader.load.mock.callCount(), 2);
  assert.equal(pending[0].url, './assets/pbr/desktop/marble_nor_gl.ktx2');
  assert.equal(pending[1].url, './assets/pbr/desktop/marble_rough.ktx2');

  const compressedNor = new T.CompressedTexture(
    [{ data: new Uint8Array(16), width: 4, height: 4 }],
    4,
    4,
    T.RGBA_BPTC_Format
  );
  compressedNor.minFilter = T.LinearMipmapLinearFilter;
  compressedNor.magFilter = T.LinearFilter;
  pending[0].onLoad(compressedNor);

  assert.equal(pavingNor.isCompressedTexture, true);
  assert.equal(stoneNor.isCompressedTexture, true);
  assert.equal(pavingNor.source, compressedNor.source);
  assert.equal(stoneNor.source, compressedNor.source);
  assert.equal(pavingNor.format, T.RGBA_BPTC_Format);
  assert.equal(stoneNor.format, T.RGBA_BPTC_Format);
  assert.equal(pavingNor.colorSpace, T.NoColorSpace);
  assert.equal(stoneNor.colorSpace, T.NoColorSpace);
  assert.deepEqual(pavingNor.repeat.toArray(), [1 / 4.8, 1 / 4.8]);
  assert.deepEqual(stoneNor.repeat.toArray(), [1, 1]);

  // Requesting another repeat after load completes reuses the same compressed source without refetching.
  const lateNor = pbrTexture('marble_nor_gl.jpg', 2);
  assert.equal(loader.load.mock.callCount(), 2);
  assert.equal(lateNor.isCompressedTexture, true);
  assert.equal(lateNor.source, compressedNor.source);
  assert.deepEqual(lateNor.repeat.toArray(), [2, 2]);
});

test('pbrTexture falls back to ImageLoader when compressed support is absent or KTX2 fails', t => {
  t.after(resetPbrAssets);
  mockBrowser(t);

  // Case 1: Renderer has no compressed texture extensions.
  const noSupport = configurePbrAssets({ renderer: mockRenderer([]), mobile: true });
  assert.equal(noSupport.ktx2Enabled, false);
  const imageLoad = t.mock.method(T.ImageLoader.prototype, 'load', () => {});
  pbrTexture('pebbles_diff.jpg', 0.5);
  assert.equal(imageLoad.mock.callCount(), 1);
  assert.equal(imageLoad.mock.calls[0].arguments[0], './assets/pbr/pebbles_diff.jpg');

  // Case 2: KTX2 fetch errors out -> falls back to ImageLoader.
  resetPbrAssets();
  const warn = t.mock.method(console, 'warn', () => {});
  const failingLoader = {
    workerConfig: { astcSupported: true },
    setTranscoderPath() {},
    detectSupport() {},
    load: t.mock.fn((_url, _onLoad, _onProgress, onError) => {
      onError(new Error('network error'));
    })
  };
  configurePbrAssets({ renderer: mockRenderer(), mobile: false, loader: failingLoader });
  pbrTexture('bark_nor_gl.jpg', 2);
  assert.equal(failingLoader.load.mock.callCount(), 1);
  assert.equal(warn.mock.callCount(), 1);
  assert.equal(imageLoad.mock.callCount(), 2);
  assert.equal(imageLoad.mock.calls[1].arguments[0], './assets/pbr/bark_nor_gl.jpg');
});

test('generated KTX2 tiers, 512x256 HDR sky, and Basis transcoder exist and cut payload sharply', () => {
  const stems = [
    'marble_diff',
    'marble_nor_gl',
    'marble_rough',
    'pebbles_diff',
    'pebbles_nor_gl',
    'pebbles_rough',
    'bark_nor_gl',
    'bark_rough'
  ];

  // Basis transcoder files bundled locally under public/assets/basis/
  const basisJs = resolve(ROOT, 'public/assets/basis/basis_transcoder.js');
  const basisWasm = resolve(ROOT, 'public/assets/basis/basis_transcoder.wasm');
  assert.ok(existsSync(basisJs), 'basis_transcoder.js must be bundled');
  assert.ok(existsSync(basisWasm), 'basis_transcoder.wasm must be bundled');
  const basisBytes = statSync(basisJs).size + statSync(basisWasm).size;

  // Downsized 512x256 HDR sky parses cleanly with Three.js HDRLoader
  const hdrPath = resolve(ROOT, 'public/assets/pbr/serene_sky_512.hdr');
  assert.ok(existsSync(hdrPath), 'serene_sky_512.hdr must exist');
  const hdrBuf = readFileSync(hdrPath);
  const parsedHdr = new HDRLoader().parse(
    hdrBuf.buffer.slice(hdrBuf.byteOffset, hdrBuf.byteOffset + hdrBuf.byteLength)
  );
  assert.equal(parsedHdr.width, 512);
  assert.equal(parsedHdr.height, 256);

  // KTX2 magic identifier (12 bytes): «KTX 20»\r\n\x1A\n
  const ktx2Magic = Buffer.from([0xab, 0x4b, 0x54, 0x58, 0x20, 0x32, 0x30, 0xbb, 0x0d, 0x0a, 0x1a, 0x0a]);
  const tierTotals = {};
  for (const [tier, expectedSize] of [['desktop', 1024], ['mobile', 512]]) {
    let total = 0;
    for (const stem of stems) {
      const filePath = resolve(ROOT, 'public/assets/pbr', tier, `${stem}.ktx2`);
      assert.ok(existsSync(filePath), `missing ${tier}/${stem}.ktx2`);
      const buf = readFileSync(filePath);
      assert.deepEqual(buf.subarray(0, 12), ktx2Magic, `invalid KTX2 magic in ${tier}/${stem}.ktx2`);
      const pixelWidth = buf.readUInt32LE(20);
      const pixelHeight = buf.readUInt32LE(24);
      const levelCount = buf.readUInt32LE(40);
      const supercompression = buf.readUInt32LE(44);
      assert.equal(pixelWidth, expectedSize, `${tier}/${stem}.ktx2 width`);
      assert.equal(pixelHeight, expectedSize, `${tier}/${stem}.ktx2 height`);
      assert.ok(levelCount > 1, `${tier}/${stem}.ktx2 should include mipmaps`);
      // Normal maps use UASTC + ZSTD supercompression (2); diffuse/roughness use ETC1S / BasisLZ (1).
      const expectedSuper = stem.endsWith('_nor_gl') ? 2 : 1;
      assert.equal(supercompression, expectedSuper, `${tier}/${stem}.ktx2 supercompression scheme`);
      total += buf.length;
    }
    tierTotals[tier] = total + hdrBuf.length + basisBytes;
  }

  const baselineBytes = 22_161_175;
  assert.ok(tierTotals.desktop < baselineBytes * 0.3, `desktop payload ${tierTotals.desktop} should be <30% of baseline`);
  assert.ok(tierTotals.mobile < baselineBytes * 0.15, `mobile payload ${tierTotals.mobile} should be <15% of baseline`);
});
