import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DoubleSide, Group, Matrix4, Raycaster, Vector3 } from 'three';
import { bookmarks, buildLandscape } from '../src/scenes/valley.js';
import { bridges, fallsZ, flights, sources, gateMeta, gates, getGroundY, grade, stairways } from '../src/scenes/valleyPlan.js';
import { valleyFog } from '../src/core/vistaAtmosphere.js';

// Exercise the production geometry, including the canopy. Only the canvas
// paint operations for the procedurally generated alpha maps need a DOM.
function landscape(mobile) {
  const noop=()=>{};
  const paint=new Proxy({createLinearGradient:()=>({addColorStop:noop})},{
    get:(ctx,key)=>ctx[key] ?? noop
  });
  const previous=globalThis.document;
  globalThis.document={createElement:()=>({getContext:()=>paint})};
  try {
    const palette={fog:valleyFog,sun:'-.54,.79,-.31',light:{uniforms:{}}};
    const group=new Group();
    const parts=buildLandscape(group,palette,{value:0},mobile);
    group.updateMatrixWorld();
    return {group,...parts};
  } finally {
    if(previous===undefined) delete globalThis.document;
    else globalThis.document=previous;
  }
}

const desktop=landscape(false);
const {group,site,outer,air,nav}=desktop;
function instances(mesh) {
  return Array.from({length:mesh.count},(_,i)=>{
    const matrix=new Matrix4();
    mesh.getMatrixAt(i,matrix);
    return matrix.premultiply(mesh.matrixWorld);
  });
}
const center=m=>new Vector3().setFromMatrixPosition(m);
const triangles=mesh=>mesh.count*(mesh.geometry.index?.count ?? mesh.geometry.attributes.position.count)/3;

test('desktop and mobile stay inside the pre-cull draw budget',()=>{
  function draws(root) {
    let total=0;
    root.traverse(o=>{
      if(!o.material)return;
      const materials=Array.isArray(o.material)?o.geometry.groups.map(g=>o.material[g.materialIndex]):[o.material];
      for(const m of materials) total+=m.transparent && m.side===DoubleSide && !m.forceSinglePass?2:1;
    });
    return total;
  }
  for(const world of [desktop,landscape(true)]){
    assert.ok(draws(world.site)<=105);
    assert.ok(draws(world.outer)<=32);
    assert.ok(draws(world.air)<=8);
    assert.ok(draws(world.group)<=155);
  }
});

test('the hero shade tree has a brushed gold trunk',()=>{
  const tree=site.getObjectByName('Mudhammatan • shade tree');
  const bark=tree.children.find(o=>o.isMesh && !o.isInstancedMesh).material;
  assert.equal(bark.color.getHex(),0xe6b450);
  assert.ok(bark.metalness>=.85);
  assert.equal(bark.roughness,.29);
});

test('eight thresholds have measured axial and cardinal crowns without lettering',()=>{
  assert.equal(gateMeta.length,8);
  assert.equal(new Set(gateMeta.map(g=>g.motif)).size,8);
  group.traverse(o=>{
    assert.doesNotMatch([o.name,o.geometry?.type,o.material?.name].join(' '),/textgeometry|calligraphy|lettering/i);
  });
  const collars=site.getObjectByName('Gate collars');
  assert.ok(collars.instanceColor);
  const veil=site.getObjectByName('Rayyan • crystal veil');
  assert.equal(veil.count,2);
  assert.ok(veil.material.forceSinglePass && !veil.material.depthWrite);
  const tips=[];
  for(const mesh of site.children.filter(o=>o.isInstancedMesh && o.name.startsWith('West garden'))){
    mesh.geometry.computeBoundingBox();
    for(const matrix of instances(mesh)){
      const {x,y,z}=center(matrix);
      const i=gates.findIndex(([u,v])=>Math.hypot(x-u,z-v)<.01);
      if(i<0 || y-grade(z)<15)continue;
      tips[i]=Math.max(tips[i]??0,mesh.geometry.boundingBox.clone().applyMatrix4(matrix).max.y-grade(z));
    }
  }
  for(const [i,scale] of [1.18,1,1.10,1,1.18,1,1.10,1].entries()){
    assert.equal(gateMeta[i].scale,scale);
    assert.ok(Math.abs(tips[i]-(15.22+2.11*1.76)*scale)<.01);
  }
});

test('six forward star chambers frame upper levels reaching Al-Firdaws',()=>{
  const lights=air.children.find(o=>o.name.includes('distant Ghuraf'));
  assert.ok(lights.count>=14);
  const eye=new Vector3(bookmarks[0].x,1.75,bookmarks[0].z);
  const blockers=[];
  group.traverse(o=>{
    if(o.isMesh && !o.material.transparent && o.material.depthWrite)blockers.push(o);
  });
  const visible=instances(lights).map(center).filter(p=>{
    const {x,y,z}=p.sub(eye);
    const azimuth=Math.atan2(x,-z)*180/Math.PI;
    const elevation=Math.atan2(y,Math.hypot(x,z))*180/Math.PI;
    if(Math.abs(azimuth)>44 || elevation<18 || elevation>42)return false;
    const ray=new Raycaster(eye,p.clone().normalize(),0,p.length());
    return !blockers.some(o=>ray.intersectObject(o,false).length);
  });
  assert.ok(visible.length>=6);
  const tiers=outer.getObjectByName('Darajat');
  const plateau=tiers.children.find(o=>o.name.includes('Al-Firdaws') && o.geometry.type==='BoxGeometry');
  plateau.computeBoundingBox();
  assert.ok(plateau.boundingBox.max.y>=200);
  assert.ok(tiers.getObjectByName('DarajatCitadels').count>0);
  assert.ok(tiers.children.reduce((sum,o)=>sum+triangles(o),0)<120000);
  const ends=instances(tiers.getObjectByName('UpperFalls')).map(matrix=>
    new Vector3(0,-.5,0).applyMatrix4(matrix));
  for(const x of sources){
    const lip=new Vector3(x,Math.abs(x)>12?28.82:33.62,fallsZ-1.87);
    assert.ok(ends.some(p=>p.distanceTo(lip)<.2));
  }
  for(const name of ['UpperFalls','UpperMist']){
    assert.equal(site.getObjectByName(name),undefined);
    const mesh=tiers.getObjectByName(name);
    assert.ok(mesh.isInstancedMesh && !mesh.material.depthWrite && mesh.material.forceSinglePass);
  }
});

test('henna clears the circulation routes and extruded rugs retain their surveyed tops',()=>{
  const beds=site.children.filter(o=>o.name.startsWith('Henna'));
  assert.equal(beds.length,3);
  assert.ok(beds.every(o=>o.geometry.userData.fineRelief));
  assert.ok(beds.reduce((sum,o)=>sum+triangles(o),0)<18000);
  assert.ok(beds[0].count>=24 && beds[0].count<=36);
  for(const {x,z} of instances(beds[0]).map(center)){
    assert.ok(!nav.free(x,z));
    for(const b of bridges){
      const u=Math.abs(b.alongX?x-b.x:z-b.z),v=Math.abs(b.alongX?z-b.z:x-b.x);
      assert.ok(u>b.half+.5 || v>b.breadth+.5);
    }
    for(const [u,w] of stairways) for(const [south,north] of flights)
      assert.ok(Math.abs(x-u)>w/2+.5 || z<north-.5 || z>south+.5);
    for(const p of bookmarks)assert.ok(Math.hypot(p.x-x,p.z-z)>3);
    for(const [u,v] of gates)assert.ok(Math.hypot(u-x,v-z)>10);
  }
  const gems=site.getObjectByName('cabochon');
  assert.ok(gems.isInstancedMesh && gems.instanceColor);
  const rugs=site.children.find(o=>o.name.startsWith('Zarabi'));
  assert.equal(rugs.geometry.type,'ExtrudeGeometry');
  rugs.geometry.computeBoundingBox();
  for(const matrix of instances(rugs)){
    const {x,z}=center(matrix);
    const top=rugs.geometry.boundingBox.clone().applyMatrix4(matrix).max.y;
    assert.ok(Math.abs(top-getGroundY(x,z)-.015)<.001);
  }
});
