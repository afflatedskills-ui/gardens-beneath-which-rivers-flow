import * as THREE from 'three';
import { KTX2Loader } from 'three/addons/loaders/KTX2Loader.js';

export const BASIS_TRANSCODER_PATH = './assets/basis/';
export const PBR_ASSET_ROOT = './assets/pbr/';

const textures = new Map();
const entries = new Map();

let activeTier = 'desktop';
let ktx2Loader = null;
let ownsKtx2Loader = false;
let ktx2Enabled = false;

function hasCompressedTextureSupport(config) {
  if (!config) return false;
  return Boolean(
    config.astcSupported ||
    config.bptcSupported ||
    config.etc2Supported ||
    config.etc1Supported ||
    config.dxtSupported ||
    config.pvrtcSupported
  );
}

export function pbrColorSpace(file) {
  return /_diff\.(jpg|ktx2)$/i.test(file) ? THREE.SRGBColorSpace : THREE.NoColorSpace;
}

export function pbrAssetPath(file, tier = activeTier) {
  const stem = file.replace(/\.(jpg|jpeg|png|ktx2)$/i, '');
  return `${PBR_ASSET_ROOT}${tier}/${stem}.ktx2`;
}

export function getPbrTier() {
  return activeTier;
}

export function configurePbrAssets({ renderer = null, mobile = false, loader = null } = {}) {
  activeTier = mobile ? 'mobile' : 'desktop';
  if (ownsKtx2Loader && ktx2Loader) {
    ktx2Loader.dispose();
  }
  ktx2Loader = null;
  ownsKtx2Loader = false;
  ktx2Enabled = false;

  if (typeof window === 'undefined' || typeof Image === 'undefined') {
    return { tier: activeTier, ktx2Enabled };
  }

  if (loader) {
    ktx2Loader = loader;
    ownsKtx2Loader = false;
    if (typeof loader.setTranscoderPath === 'function') {
      loader.setTranscoderPath(BASIS_TRANSCODER_PATH);
    }
    if (renderer && typeof loader.detectSupport === 'function') {
      loader.detectSupport(renderer);
    }
    ktx2Enabled = loader.workerConfig ? hasCompressedTextureSupport(loader.workerConfig) : true;
    return { tier: activeTier, ktx2Enabled };
  }

  if (!renderer || (!renderer.extensions && !renderer.isWebGPURenderer)) {
    return { tier: activeTier, ktx2Enabled };
  }

  const created = new KTX2Loader();
  created.setTranscoderPath(BASIS_TRANSCODER_PATH);
  created.detectSupport(renderer);
  if (hasCompressedTextureSupport(created.workerConfig)) {
    ktx2Loader = created;
    ownsKtx2Loader = true;
    ktx2Enabled = true;
  } else {
    created.dispose();
  }
  return { tier: activeTier, ktx2Enabled };
}

export function resetPbrAssets() {
  if (ownsKtx2Loader && ktx2Loader) {
    ktx2Loader.dispose();
  }
  ktx2Loader = null;
  ownsKtx2Loader = false;
  ktx2Enabled = false;
  activeTier = 'desktop';
  for (const texture of textures.values()) texture.dispose();
  textures.clear();
  entries.clear();
}

function createPlaceholderSource(file) {
  // Keep the procedural finish visible during slow or failed texture loads.
  const pixel = document.createElement('canvas');
  pixel.width = pixel.height = 1;
  const context = pixel.getContext('2d');
  context.fillStyle = /_nor_gl\.(jpg|ktx2)$/i.test(file) ? '#8080ff' : '#ffffff';
  context.fillRect(0, 0, 1, 1);
  return new THREE.Source(pixel);
}

function applyCompressedTexture(target, loaded, file) {
  target.isCompressedTexture = true;
  target.source = loaded.source;
  target.mipmaps = loaded.mipmaps;
  target.format = loaded.format;
  target.type = loaded.type;
  if (loaded.internalFormat !== undefined) target.internalFormat = loaded.internalFormat;
  target.minFilter = loaded.minFilter;
  target.magFilter = loaded.magFilter;
  target.generateMipmaps = false;
  target.flipY = false;
  target.unpackAlignment = loaded.unpackAlignment ?? 4;
  target.colorSpace = pbrColorSpace(file);
  target.needsUpdate = true;
}

function applyImageSource(target, source, file) {
  target.isCompressedTexture = false;
  target.source = source;
  target.colorSpace = pbrColorSpace(file);
  target.needsUpdate = true;
}

// Repeat is in tiles per UV unit (metres on the promenade and riverbed).
export function pbrTexture(file, repeat = 1) {
  if (typeof window === 'undefined' || typeof Image === 'undefined') return null;
  const mode = ktx2Enabled && ktx2Loader ? `ktx2:${activeTier}` : 'image';
  const key = `${mode}:${file}@${repeat}`;
  if (textures.has(key)) return textures.get(key);

  const entryKey = `${mode}:${file}`;
  let entry = entries.get(entryKey);
  const isNewEntry = !entry;
  if (isNewEntry) {
    entry = {
      source: createPlaceholderSource(file),
      subscribers: new Set(),
      compressed: null,
      imageSource: null
    };
    entries.set(entryKey, entry);
  }

  const texture = new THREE.Texture();
  texture.name = file;
  texture.colorSpace = pbrColorSpace(file);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 8;
  texture.repeat.setScalar(repeat);
  if (entry.compressed) {
    applyCompressedTexture(texture, entry.compressed, file);
  } else if (entry.imageSource) {
    applyImageSource(texture, entry.imageSource, file);
  } else {
    texture.source = entry.source;
    texture.needsUpdate = true;
  }
  textures.set(key, texture);
  entry.subscribers.add(texture);

  if (isNewEntry) {
    const loadFallback = () => {
      new THREE.ImageLoader().load(PBR_ASSET_ROOT + file, image => {
        for (const sub of entry.subscribers) {
          sub.dispose();
        }
        const sharedSource = new THREE.Source(image);
        entry.source = sharedSource;
        entry.imageSource = sharedSource;
        for (const sub of entry.subscribers) {
          applyImageSource(sub, sharedSource, file);
        }
      });
    };

    if (ktx2Enabled && ktx2Loader) {
      const ktx2Path = pbrAssetPath(file, activeTier);
      ktx2Loader.load(
        ktx2Path,
        loaded => {
          for (const sub of entry.subscribers) {
            sub.dispose();
          }
          entry.compressed = loaded;
          entry.source = loaded.source;
          for (const sub of entry.subscribers) {
            applyCompressedTexture(sub, loaded, file);
          }
        },
        undefined,
        error => {
          console.warn(`Falling back to standard image for ${ktx2Path}`, error);
          loadFallback();
        }
      );
    } else {
      loadFallback();
    }
  }

  return texture;
}
