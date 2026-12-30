import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as T from 'three';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import { pbrTexture, pbrColorSpace } from '../src/core/pbrAssets.js';
import { buildLandscape, valleyEnvironment } from '../src/scenes/valley.js';
import { valleyFog } from '../src/core/vistaAtmosphere.js';

const source=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');

function globals(t,values) {
  for(const [key,value] of Object.entries(values)) {
    const previous=globalThis[key];
    globalThis[key]=value;
    t.after(()=>{ if(previous===undefined) delete globalThis[key]; else globalThis[key]=previous; });
  }
}

test('AgX dawn keeps the room until the HDR sky is filtered',async t=>{
  const engine=source('src/core/engine.js');
  assert.match(engine,/renderer\.toneMapping = THREE\.AgXToneMapping/);
  assert.match(engine,/exposure: \.96, threshold: 1\.32, strength: \.14, radius: \.34/);
  const scene=new T.Scene(), water={value:null};
  const room={texture:new T.Texture(),dispose:t.mock.fn()};
  const sky=new T.Texture(), hdr=new T.DataTexture();
  const pmrem={fromScene:()=>room,fromEquirectangular:t.mock.fn(()=>({texture:sky}))};
  const load=t.mock.method(HDRLoader.prototype,'loadAsync',async()=>hdr);
  await valleyEnvironment(scene,pmrem,water);
  assert.equal(load.mock.callCount(),0);
  assert.equal(scene.environment,room.texture);
  globals(t,{window:{},Image:class {}});
  const ready=valleyEnvironment(scene,pmrem,water);
  assert.equal(scene.environment,room.texture);
  await ready;
  assert.equal(load.mock.calls[0].arguments[0],'./assets/pbr/serene_sky_2k.hdr');
  assert.equal(pmrem.fromEquirectangular.mock.calls[0].arguments[0],hdr);
  assert.equal(scene.environment,sky);
  assert.equal(scene.environmentIntensity,.85);
  assert.equal(water.value,sky);
  assert.equal(room.dispose.mock.callCount(),1);
});

test('PBR maps skip Node, cache repeats and decode only diffuse as sRGB',t=>{
  assert.equal(pbrTexture('marble_diff.jpg'),null);
  globals(t,{window:{}});
  assert.equal(pbrTexture('marble_diff.jpg'),null);
  globals(t,{Image:class {},document:{createElement:()=>({getContext:()=>({fillRect(){}})})}});
  const load=t.mock.method(T.ImageLoader.prototype,'load',()=>{});
  for(const suffix of ['diff','nor_gl','rough']) {
    const file='marble_'+suffix+'.jpg';
    const texture=pbrTexture(file,.25);
    assert.equal(texture,pbrTexture(file,.25));
    assert.equal(pbrColorSpace(file),suffix==='diff'?T.SRGBColorSpace:T.NoColorSpace);
    assert.equal(texture.colorSpace,pbrColorSpace(file));
    assert.equal(texture.wrapS,T.RepeatWrapping);
    assert.equal(texture.wrapT,T.RepeatWrapping);
    assert.equal(texture.anisotropy,8);
    assert.deepEqual(texture.repeat.toArray(),[.25,.25]);
  }
  assert.equal(load.mock.callCount(),3);
});

function draws(root) {
  let n=0;
  root.traverse(o=>{
    if(!o.material)return;
    const mats=Array.isArray(o.material)?o.geometry.groups.map(g=>o.material[g.materialIndex]):[o.material];
    for(const m of mats)n+=m.transparent && m.side===T.DoubleSide && !m.forceSinglePass?2:1;
  });
  return n;
}

for(const mobile of [false,true])test('single-pass canopy light and draw limits on '+(mobile?'mobile':'desktop'),t=>{
  const noop=()=>{};
  const paint=new Proxy({createLinearGradient:()=>({addColorStop:noop})},{get:(obj,key)=>obj[key]??noop});
  globals(t,{document:{createElement:()=>({getContext:()=>paint})}});
  const group=new T.Group(),time={value:0};
  const palette={fog:valleyFog,sun:'-.54,.79,-.31',light:{uniforms:{}}};
  const {site,outer,air}=buildLandscape(group,palette,time,mobile);
  const totals=[site,outer,air,group].map(draws);
  t.diagnostic('site / outer / air / total = '+totals.join(' / '));
  totals.forEach((n,i)=>assert.ok(n<=[105,32,8,155][i]));
  const mesh=air.getObjectByName('lightShafts');
  assert.equal(group.getObjectsByProperty('name','lightShafts').length,1);
  assert.ok(mesh.isInstancedMesh && mesh.count>=8 && mesh.count<=10);
  assert.equal(draws(mesh),1);
  assert.equal(mesh.material.side,T.DoubleSide);
  assert.equal(mesh.material.depthWrite,false);
  assert.equal(mesh.material.blending,T.AdditiveBlending);
  assert.equal(mesh.material.uniforms.time,time);
});

test('H fades the entire interface only after entry with sources closed',()=>{
  const main=source('src/main.js');
  assert.match(main,/if \(!entered \|\| .*e\.repeat\) return;[^]*?e\.code === 'KeyH' && !drawer\.open/);
  assert.match(main,/byId\('interface'\);\s*ui\.inert = ui\.classList\.toggle\('hud-hidden'\)/);
  assert.match(source('src/style.css'),/#interface\.hud-hidden\s*\{\s*opacity:0/);
  assert.match(source('index.html'),/H · Hide HUD/);
});
