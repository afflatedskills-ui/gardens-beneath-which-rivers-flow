import * as THREE from 'three';

const textures = new Map();

export function pbrColorSpace(file) {
  return file.endsWith('_diff.jpg') ? THREE.SRGBColorSpace : THREE.NoColorSpace;
}

// Repeat is in tiles per UV unit (metres on the promenade and riverbed).
export function pbrTexture(file, repeat = 1) {
  if (typeof window === 'undefined' || typeof Image === 'undefined') return null;
  const key = file + '@' + repeat;
  if (textures.has(key)) return textures.get(key);

  // Keep the procedural finish visible during slow or failed image loads.
  const pixel = document.createElement('canvas');
  pixel.width = pixel.height = 1;
  const context = pixel.getContext('2d');
  context.fillStyle = file.endsWith('_nor_gl.jpg') ? '#8080ff' : '#ffffff';
  context.fillRect(0, 0, 1, 1);
  const texture = new THREE.Texture(pixel);
  texture.name = file;
  texture.colorSpace = pbrColorSpace(file);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 8;
  texture.repeat.setScalar(repeat);
  texture.needsUpdate = true;
  textures.set(key, texture);
  new THREE.ImageLoader().load('./assets/pbr/' + file, image => {
    texture.dispose();
    texture.image = image;
    texture.needsUpdate = true;
  });
  return texture;
}
