import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as T from 'three';
import { buildLandscape } from '../src/scenes/valley.js';
import { gates, gateMeta, grade, rillZ, springs } from '../src/scenes/valleyPlan.js';
import { valleyFog } from '../src/core/vistaAtmosphere.js';

function draws(root) {
  let count=0;
  root.traverse(o=>{
    if(!o.material)return;
    const mats=Array.isArray(o.material)?o.geometry.groups.map(g=>o.material[g.materialIndex]):[o.material];
    for(const m of mats)count+=m.transparent && m.side===T.DoubleSide && !m.forceSinglePass?2:1;
  });
  return count;
}

function landscape(t,mobile,browser) {
  const noop=()=>{};
  const paint=new Proxy({createLinearGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]??noop});
  const globals={document:{createElement:()=>({getContext:()=>paint})}};
  if(browser){
    Object.assign(globals,{window:{},Image:class {}});
    t.mock.method(T.ImageLoader.prototype,'load',noop);
  }
  for(const [key,value] of Object.entries(globals)){
    const old=globalThis[key];
    globalThis[key]=value;
    t.after(()=>{if(old===undefined)delete globalThis[key];else globalThis[key]=old;});
  }
  const group=new T.Group();
  const palette={fog:valleyFog,sun:'-.54,.79,-.31',light:{uniforms:{}}};
  const parts=buildLandscape(group,palette,{value:0},mobile);
  group.updateMatrixWorld();
  return {group,...parts};
}

for(const mobile of [false,true])test('v22 landscape on '+(mobile?'mobile':'desktop'),t=>{
  const browser=!mobile;
  const {site,outer,air,group,nav}=landscape(t,mobile,browser);
  const totals=[site,outer,air,group].map(draws);
  t.diagnostic('site / outer / air / total = '+totals.join(' / '));
  totals.forEach((n,i)=>assert.ok(n<=[105,32,8,155][i]));

  const trunks=site.getObjectsByProperty('name','Orchard wood');
  assert.equal(trunks.length,4);
  for(const {material:m} of trunks){
    assert.equal(m.metalness,.72);
    assert.equal(m.roughness,.72);
    assert.deepEqual(m.normalScale.toArray(),[.78,.78]);
    for(const [map,file] of [[m.normalMap,'bark_nor_gl.jpg'],[m.roughnessMap,'bark_rough.jpg']]){
      if(browser){
        assert.equal(map.name,file);
        assert.deepEqual(map.repeat.toArray(),[2,2]);
      }else assert.equal(map,null);
    }
  }

  const gold=site.children.filter(o=>o.name==='Brushed gold' && o.count===2*gates.length);
  for(const [i,[x,z,yaw]] of gates.entries()){
    const c=Math.cos(yaw),s=Math.sin(yaw),open=i===3||i===4;
    const at=(u,v)=>({x:x+c*u+s*v,z:z-s*u+c*v});
    const pos=at(0,2);
    nav.constrain(pos,{x:-4*s,z:-4*c});
    assert.equal((pos.x-x)*s+(pos.z-z)*c<0,open,gateMeta[i].name);
    for(const u of [-16,16]){
      const wall=at(u,0);
      assert.equal(nav.free(wall.x,wall.z),false);
    }
    const start=at(.1,2);
    const ray=new T.Raycaster(new T.Vector3(start.x,grade(z)+1.75,start.z),new T.Vector3(-s,0,-c),0,4);
    assert.equal(ray.intersectObjects(gold).length>0,!open,gateMeta[i].name);
  }

  const streams=site.children.filter(o=>o.geometry?.userData.rillVertices);
  assert.equal(streams.length,1);
  const [pool]=streams;
  assert.equal(pool.name,'Water');
  assert.ok(pool.material.uniforms.bedImage);
  const {position,normal}=pool.geometry.attributes;
  const n=pool.geometry.userData.rillVertices;
  assert.ok(Math.abs(position.getX(n-1)-5.45)<1e-5);
  for(const x of springs){
    const ray=new T.Raycaster(new T.Vector3(x,1,rillZ),new T.Vector3(0,-1,0));
    assert.ok(Math.abs(ray.intersectObject(pool)[0].point.y-.11)<1e-5);
    for(let j=0;j<16;j++){
      const a=j*Math.PI/8;
      ray.ray.origin.set(x+1.45*Math.cos(a),1,rillZ+1.45*Math.sin(a));
      const y=ray.intersectObject(pool)[0].point.y;
      assert.ok(Math.abs(y-(.02+.09*Math.exp(-1.8*1.45**2)))<.0002);
    }
    ray.ray.origin.set(x,1,rillZ);
    const bed=site.getObjectByName('Pearl gravel');
    assert.ok(Math.abs(ray.intersectObject(bed)[0].point.y+.20)<1e-5);
    for(const name of ['Inlaid marble','Darmak and saffron']){
      assert.equal(ray.intersectObject(site.getObjectByName(name)).length,0);
    }
  }
  for(let i=n;i<position.count;i++)assert.ok(normal.getY(i)>.98);
});

test('rayhan and springheads omit faceted spikes and cascade stamps',()=>{
  const part=(file,start,end)=>{
    const code=readFileSync(new URL('../src/scenes/'+file+'.js',import.meta.url),'utf8');
    const a=code.indexOf('function '+start+'('),b=code.indexOf('function '+end+'(',a);
    assert.ok(a>=0 && b>a);
    return code.slice(a,b);
  };
  const herbs=part('valleyTrees','hennaBeds','meadowTufts');
  assert.doesNotMatch(herbs,/TetrahedronGeometry|OctahedronGeometry/);
  assert.match(herbs,/ribbon\(/);
  assert.doesNotMatch(part('valley','springheads','gardens'),/OctahedronGeometry/);
  assert.doesNotMatch(part('valleyWater','cascades','lining'),/\bsprings\b/);
});
