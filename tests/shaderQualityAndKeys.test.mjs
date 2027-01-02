import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { createMicroQuality, withMicroDetail } from '../src/core/microDetail.js';
import { vistaMaterial, valleyFog } from '../src/core/vistaAtmosphere.js';
import { materials, workshop } from '../src/scenes/valleyCraft.js';
import { buildLandscape } from '../src/scenes/valley.js';

function compileMockShader(material) {
  const shader = {
    uniforms: {},
    vertexShader: `
      void main() {
        #include <beginnormal_vertex>
        #include <normal_vertex>
        #include <begin_vertex>
        #include <worldpos_vertex>
        #include <project_vertex>
      }
    `,
    fragmentShader: `
      void main() {
        #include <map_fragment>
        #include <color_fragment>
        #include <alphamap_fragment>
        #include <roughnessmap_fragment>
        #include <metalnessmap_fragment>
        #include <normal_fragment_begin>
        #include <normal_fragment_maps>
        #include <emissivemap_fragment>
        #include <lights_physical_fragment>
        #include <aomap_fragment>
        #include <opaque_fragment>
        #include <fog_fragment>
        #include <tonemapping_fragment>
      }
    `
  };
  material.onBeforeCompile(shader, {});
  return shader;
}

function collectMaterialsByName(root) {
  const byName = new Map();
  root.traverse(obj => {
    const mats = Array.isArray(obj.material) ? obj.material : obj.material ? [obj.material] : [];
    for (const mat of mats) {
      if (mat?.name && !byName.has(mat.name)) byName.set(mat.name, mat);
    }
  });
  return byName;
}

test('vistaMaterial composes atmosphere key with existing own material shader key', () => {
  const plain = new THREE.MeshStandardMaterial();
  vistaMaterial(plain, 'v14-shade', null, 'vVistaWorld', valleyFog);
  assert.equal(plain.customProgramCacheKey(), 'v14-shade');

  const custom = new THREE.MeshStandardMaterial();
  custom.customProgramCacheKey = () => 'custom-shader-a';
  vistaMaterial(custom, 'v14-shade', null, 'vVistaWorld', valleyFog);
  assert.equal(custom.customProgramCacheKey(), 'v14-shade/custom-shader-a');

  const sameKey = new THREE.MeshStandardMaterial();
  sameKey.customProgramCacheKey = () => 'v15-mudhammatan';
  vistaMaterial(sameKey, 'v15-mudhammatan', null, 'vVistaWorld', valleyFog);
  assert.equal(sameKey.customProgramCacheKey(), 'v15-mudhammatan');
});

function stubDocument(t) {
  const noop = () => {};
  const paint = new Proxy({ createLinearGradient: () => ({ addColorStop: noop }) }, { get: (obj, key) => obj[key] ?? noop });
  const prev = globalThis.document;
  globalThis.document = { createElement: () => ({ getContext: () => paint }) };
  t.after(() => {
    if (prev === undefined) delete globalThis.document;
    else globalThis.document = prev;
  });
}

test('identical GLSL valley materials share program cache keys while preserving display names', t => {
  stubDocument(t);
  const root = new THREE.Group();
  const palette = {
    fog: valleyFog,
    sun: '-.54,.79,-.31',
    light: { uniforms: {} },
    shadow: '.023,.064,.068',
    highlight: '.428,.448,.349'
  };
  buildLandscape(root, palette, { value: 0 }, false);
  const byName = collectMaterialsByName(root);

  // Brushed gold and Silver share identical GLSL
  const gold = byName.get('Brushed gold');
  const silver = byName.get('Silver');
  assert.ok(gold && silver, 'Brushed gold and Silver materials should exist');
  assert.equal(gold.name, 'Brushed gold');
  assert.equal(silver.name, 'Silver');
  assert.equal(gold.customProgramCacheKey(), silver.customProgramCacheKey());

  // Sidr leaves and Talh leaves share identical GLSL
  const sidr = byName.get('Sidr leaves');
  const talh = byName.get('Talh leaves');
  assert.ok(sidr && talh, 'Sidr leaves and Talh leaves materials should exist');
  assert.equal(sidr.customProgramCacheKey(), talh.customProgramCacheKey());

  // Plain shaded MeshStandardMaterial instances share one cache key
  const plainNames = [
    'Malachite',
    'Orchard fruit',
    'Henna • gold twigs',
    'Henna • emerald leaves',
    'Henna • faghiyah',
    'Gate collars',
    'Halqah • gate rings'
  ];
  const plainKeys = new Set(plainNames.map(name => {
    const mat = byName.get(name);
    assert.ok(mat, `material "${name}" should exist`);
    return mat.customProgramCacheKey();
  }));
  assert.equal(plainKeys.size, 1, `Expected plain shaded materials to share 1 key, got ${[...plainKeys]}`);

  // Plain Darajat materials share one cache key
  const darajatNames = ['Terrace stone and cornices', 'Ivory arcade', 'Gilded roofs', 'DarajatCitadels'];
  const darajatKeys = new Set(darajatNames.map(name => {
    const mat = byName.get(name);
    assert.ok(mat, `material "${name}" should exist`);
    return mat.customProgramCacheKey();
  }));
  assert.equal(darajatKeys.size, 1, `Expected Darajat materials to share 1 key, got ${[...darajatKeys]}`);
});

test('materials with distinct custom onBeforeCompile shaders produce distinct program cache keys', t => {
  stubDocument(t);
  const root = new THREE.Group();
  const palette = {
    fog: valleyFog,
    sun: '-.54,.79,-.31',
    light: { uniforms: {} },
    shadow: '.023,.064,.068',
    highlight: '.428,.448,.349'
  };
  const { leaves } = buildLandscape(root, palette, { value: 0 }, false);
  const byName = collectMaterialsByName(root);

  const distinctNames = [
    'West garden gold • East garden silver',
    'Inlaid marble',
    'Darmak and saffron',
    'Carved alabaster',
    'Pearl shell',
    'Brushed gold',
    'Pearls and rubies',
    'Pearl gravel',
    'Qusur • chamfered gold and silver',
    'Sidr leaves',
    'Pomegranate and date skins',
    'Orchard wood',
    'Talh • stacked hands',
    'Istabraq • woven metal and silk',
    'Sundus • gathered emerald silk',
    'Zarabi • emerald and ivory rafraf',
    "Ka's dihaqan • brimming white cups",
    'Hollowed pearl • Khiyam and Janabidh',
    'Shade tree • chased gold'
  ];

  const seen = new Map();
  for (const name of distinctNames) {
    const mat = byName.get(name);
    assert.ok(mat, `Expected material "${name}" in scene`);
    const key = mat.customProgramCacheKey();
    assert.ok(key && typeof key === 'string', `Expected non-empty cache key for "${name}"`);
    assert.equal(seen.has(key), false, `Cache key "${key}" collided between "${seen.get(key)}" and "${name}"`);
    seen.set(key, name);
  }
  const canopyKey = leaves.material.customProgramCacheKey();
  assert.equal(canopyKey, 'v15-mudhammatan');
  assert.equal(seen.has(canopyKey), false, `Canopy key "${canopyKey}" collided with "${seen.get(canopyKey)}"`);
});

test('mobile quality mode omits high-frequency stone octaves, caps microTrace steps, and disables radial incisionShadow', () => {
  const desktopMat = withMicroDetail(new THREE.MeshStandardMaterial(), 'terrace', { mobile: false });
  const mobileMat = withMicroDetail(new THREE.MeshStandardMaterial(), 'terrace', { mobile: true });

  assert.notEqual(desktopMat.customProgramCacheKey(), mobileMat.customProgramCacheKey());

  const desktopShader = compileMockShader(desktopMat);
  const mobileShader = compileMockShader(mobileMat);

  // Desktop preserves full 5-octave stone math, 8-step microTrace, and 5-step incisionShadow
  assert.match(desktopShader.fragmentShader, /microOctave\(rock,\s*186\.0/);
  assert.match(desktopShader.fragmentShader, /microOctave\(rock,\s*720\.0/);
  assert.match(desktopShader.fragmentShader, /for\s*\(int i = 1; i <= 8; \+\+i\)/);
  assert.match(desktopShader.fragmentShader, /for\s*\(int i=1; i<=5; \+\+i\)/);
  assert.equal(desktopShader.uniforms.uFadeStart.value, 12.0);
  assert.equal(desktopShader.uniforms.uFadeEnd.value, 28.0);
  assert.equal(desktopShader.uniforms.uDetailScale.value, 1.0);

  // Mobile omits pore/crystal octaves, transfers variance to extraAlpha2, caps microTrace at 4, omits incisionShadow
  assert.doesNotMatch(mobileShader.fragmentShader, /microOctave\(rock,\s*186\.0/);
  assert.doesNotMatch(mobileShader.fragmentShader, /microOctave\(rock,\s*720\.0/);
  assert.match(mobileShader.fragmentShader, /extraAlpha2 \+= pow2\(0\.00032 \* 186\.0\) \+ pow2\(0\.000063 \* 720\.0\)/);
  assert.match(mobileShader.fragmentShader, /for\s*\(int i = 1; i <= 4; \+\+i\)/);
  assert.doesNotMatch(mobileShader.fragmentShader, /for\s*\(int i = 1; i <= 8; \+\+i\)/);
  assert.doesNotMatch(mobileShader.fragmentShader, /for\s*\(int i=1; i<=5; \+\+i\)/);
  assert.equal(mobileShader.uniforms.uFadeStart.value, 8.0);
  assert.equal(mobileShader.uniforms.uFadeEnd.value, 18.0);
  assert.equal(mobileShader.uniforms.uDetailScale.value, 1.0);
});

test('toggling quality updates shared microdetail uniforms at runtime without changing cache keys', () => {
  const quality = createMicroQuality({ mobile: true, high: true });
  const m = materials({ uniforms: {} }, { value: 0 }, quality);
  const keyBefore = m.paving.customProgramCacheKey();
  const shader = compileMockShader(m.paving);

  assert.equal(shader.uniforms.uFadeStart.value, 8.0);
  assert.equal(shader.uniforms.uFadeEnd.value, 18.0);
  assert.equal(shader.uniforms.uDetailScale.value, 1.0);

  quality.setQuality(false);
  assert.equal(shader.uniforms.uFadeStart.value, 5.0);
  assert.equal(shader.uniforms.uFadeEnd.value, 12.0);
  assert.equal(shader.uniforms.uDetailScale.value, 0.5);
  assert.equal(m.paving.customProgramCacheKey(), keyBefore);

  quality.setQuality(true);
  assert.equal(shader.uniforms.uFadeStart.value, 8.0);
  assert.equal(shader.uniforms.uFadeEnd.value, 18.0);
  assert.equal(shader.uniforms.uDetailScale.value, 1.0);
  assert.equal(m.paving.customProgramCacheKey(), keyBefore);
});

test('default signatures remain backward compatible with full desktop detail', () => {
  const mat = withMicroDetail(new THREE.MeshStandardMaterial(), 'paving');
  const shader = compileMockShader(mat);
  assert.equal(shader.uniforms.uFadeStart.value, 12.0);
  assert.equal(shader.uniforms.uFadeEnd.value, 28.0);
  assert.equal(shader.uniforms.uDetailScale.value, 1.0);
  assert.match(shader.fragmentShader, /microOctave\(rock,\s*186\.0/);
  assert.match(shader.fragmentShader, /for\s*\(int i = 1; i <= 8; \+\+i\)/);
});
