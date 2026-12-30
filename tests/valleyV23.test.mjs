import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as T from 'three';
import { buildLandscape } from '../src/scenes/valley.js';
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

test('v23 replaces macro staircases with smooth ramps and widens celestial horizon Ghuraf',t=>{
  const noop=()=>{};
  const paint=new Proxy({createLinearGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]??noop});
  const oldDoc=globalThis.document;
  globalThis.document={createElement:()=>({getContext:()=>paint})};
  t.after(()=>{if(oldDoc===undefined)delete globalThis.document;else globalThis.document=oldDoc;});

  const group=new T.Group();
  const palette={fog:valleyFog,sun:'-.54,.79,-.31',light:{uniforms:{}}};
  const {site,outer,air}=buildLandscape(group,palette,{value:0},false);
  group.updateMatrixWorld();

  const totals=[site,outer,air,group].map(draws);
  t.diagnostic('v23 site / outer / air / total = '+totals.join(' / '));
  totals.forEach((n,i)=>assert.ok(n<=[105,32,8,155][i]));

  // Verify celestial horizon Ghuraf stars cover both East and West up to muqabbabah heights.
  const stars=air.children.find(o=>o.name.includes('distant Ghuraf'));
  assert.ok(stars && stars.count>=24, 'expected >=24 widening-upward horizon Ghuraf glints');
  let maxY=0, eastHigh=0, westHigh=0;
  const mat=new T.Matrix4(), pos=new T.Vector3();
  for(let i=0;i<stars.count;i++){
    stars.getMatrixAt(i,mat);
    pos.setFromMatrixPosition(mat);
    if(pos.y>maxY)maxY=pos.y;
    if(pos.x>250 && pos.y>=250)eastHigh++;
    if(pos.x<-250 && pos.y>=250)westHigh++;
  }
  assert.ok(maxY>=280, `expected max horizon Ghuraf y>=280, got ${maxY}`);
  assert.ok(eastHigh>=2 && westHigh>=2, `expected high eastern (${eastHigh}) and western (${westHigh}) stars`);

  // Verify promenades() uses smooth sloped ramps with zero discrete step-flight loops.
  const ornCode=readFileSync(new URL('../src/scenes/valleyOrnament.js',import.meta.url),'utf8');
  const pStart=ornCode.indexOf('export function promenades(');
  const bStart=ornCode.indexOf('for(const b of bridges)',pStart);
  const rampSection=ornCode.slice(pStart,bStart);
  assert.doesNotMatch(rampSection,/\bstep\s*=\s*rise\s*\/\s*count\b/);
  assert.match(rampSection,/Math\.atan2\(rise,south-north\)/);

  // Verify clean preview screen title and removal of sources UI in index.html.
  const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
  assert.match(html,/<h1>Gardens Beneath Which Rivers Flow<\/h1>/);
  assert.doesNotMatch(html,/id="sources"|id="drawer"/);
});
