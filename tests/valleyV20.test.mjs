import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DoubleSide, Group, Matrix4, PerspectiveCamera, Vector3 } from 'three';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { createBodycamPass } from '../src/core/bodycamOptics.js';
import { createFirstPersonControls } from '../src/core/controls.js';
import { valleyFog } from '../src/core/vistaAtmosphere.js';
import { bookmarks, buildLandscape } from '../src/scenes/valley.js';
import { bridges, channel, flights, rillZ, stairways, plantingMargin } from '../src/scenes/valleyPlan.js';

test('bodycam defaults to a live lens with a clean bypass',()=>{
  const pass=createBodycamPass();
  assert.ok(pass instanceof ShaderPass);
  assert.equal(pass.uniforms.uEnabled.value,true);
  assert.equal(pass.uniforms.uTime.value,0);
  assert.ok('tDiffuse' in pass.uniforms);
  const shader=pass.material.fragmentShader;
  assert.match(shader,/if \(!uEnabled\)/);
  assert.match(shader,/k1 = 0\.142, k2 = 0\.026/);
  assert.match(shader,/0\.905/);
  assert.match(shader,/0\.0068 .*pow\(r, 2\.1\)/);
  assert.match(shader,/smoothstep\(0\.32, 1\.0, r\) \* 0\.0040/);
  assert.match(shader,/vignette = 1\.0 - 0\.44 \* pow\(r, 2\.35\)/);
  assert.match(shader,/fract\(uTime/);
  assert.match(shader,/grain = 0\.021/);
  pass.dispose();
});

test('stride offsets decay without drifting and setPose clears all inertia',t=>{
  const win=new EventTarget();
  const prev=globalThis.window;
  globalThis.window=win;
  t.after(()=>{if(prev===undefined)delete globalThis.window; else globalThis.window=prev;});
  const cam=new PerspectiveCamera();
  const controls=createFirstPersonControls(cam,new EventTarget(),(pos,move)=>pos.add(move));
  const eye=new Vector3(0,1.75,72);
  controls.setPose(eye,0,.192);
  const step=()=>controls.update(1/60,()=>0);
  const key=type=>win.dispatchEvent(Object.assign(new Event(type),{code:'KeyD'}));
  key('keydown');
  for(let i=0;i<60;i++){
    step();
    assert.ok(Math.abs(cam.rotation.z)<=.028);
  }
  assert.ok(Math.abs(cam.position.y-1.75)>.001 && cam.rotation.z<-.005);
  key('keyup');
  for(let i=0;i<120;i++)step();
  assert.ok(cam.position.distanceTo(new Vector3(6.2,1.75,72))<1e-7);
  assert.ok(Math.abs(cam.rotation.z)<.002);
  controls.setPose(eye,.48,.192);
  assert.deepEqual(cam.position,eye);
  assert.deepEqual(cam.rotation.toArray(),[.192,.48,0,'YXZ']);
});

function draws(root) {
  let n=0;
  root.traverse(o=>{
    if(!o.material)return;
    const mats=Array.isArray(o.material)?o.geometry.groups.map(g=>o.material[g.materialIndex]):[o.material];
    for(const m of mats)n+=m.transparent && m.side===DoubleSide && !m.forceSinglePass?2:1;
  });
  return n;
}

for(const mobile of [false,true])test(`arrival meadow stays on free planting ground (${mobile?'mobile':'desktop'})`,t=>{
  const noop=()=>{};
  const paint=new Proxy({createLinearGradient:()=>({addColorStop:noop})},{get:(obj,key)=>obj[key]??noop});
  const prev=globalThis.document;
  globalThis.document={createElement:()=>({getContext:()=>paint})};
  t.after(()=>{if(prev===undefined)delete globalThis.document; else globalThis.document=prev;});
  const group=new Group(), time={value:0};
  const palette={fog:valleyFog,sun:'-.54,.79,-.31',light:{uniforms:{}}};
  const {site,outer,air,nav}=buildLandscape(group,palette,time,mobile);
  const totals=[site,outer,air,group].map(draws);
  t.diagnostic('site / outskirts / sky / total = '+totals.join(' / '));
  totals.forEach((n,i)=>assert.ok(n<=[105,32,8,155][i]));
  const mesh=outer.getObjectByName('meadowTufts');
  assert.equal(group.getObjectsByProperty('name','meadowTufts').length,1);
  assert.ok(mesh.isInstancedMesh && draws(mesh)===1);
  assert.equal(mesh.count,mobile?1600:3400);
  assert.equal(mesh.material.uniforms.vistaTime,time);
  group.updateMatrixWorld();
  const matrix=new Matrix4();
  for(let i=0;i<mesh.count;i++){
    mesh.getMatrixAt(i,matrix);
    const {x,z}=new Vector3().setFromMatrixPosition(matrix.premultiply(mesh.matrixWorld));
    assert.ok(nav.free(x,z));
    assert.ok(z>=30 && z<=78 && Math.abs(x)<=28 && Math.abs(x)>4.2);
    assert.ok(Math.abs(x)>plantingMargin(z));
    assert.ok(Math.abs(z-rillZ)>1.85 || Math.abs(x)>7);
    for(const b of bridges){
      const u=Math.abs(b.alongX?x-b.x:z-b.z),v=Math.abs(b.alongX?z-b.z:x-b.x);
      assert.ok(u>b.half+.5 || v>b.breadth+.5);
    }
    for(const [u,w] of stairways)for(const [s,n] of flights)
      assert.ok(Math.abs(x-u)>w/2+.5 || z<n-.5 || z>s+.5);
    for(const p of bookmarks)assert.ok(Math.hypot(x-p.x,z-p.z)>3);
    for(let id=0;id<4;id++){
      const c=channel(id,z);
      assert.ok(Math.abs(x-c.x)>c.w+.28);
      if(c.width)assert.ok(Math.abs(x-c.branch)>c.width+.28);
    }
  }
});
