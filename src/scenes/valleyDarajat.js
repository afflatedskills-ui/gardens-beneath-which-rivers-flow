import * as T from 'three';
import { vistaMaterial, valleyFog } from '../core/vistaAtmosphere.js';
import { sources, fallsZ } from './valleyPlan.js';
import { workshop, lathe, V } from './valleyCraft.js';

const {PI,sin,cos,abs}=Math;
const ivory=0xffebc6, gold=0xffbf53, jade=0x16755a;

// The upper waters use no framebuffer reads. UV.y runs uphill, so advancing
// the phase carries filaments downstream even on the shallow conduit spans.
function vapor(time,mist) {
  return new T.ShaderMaterial({
    name:mist?'UpperMist':'UpperFalls',uniforms:{vistaTime:time},
    transparent:true,depthWrite:false,forceSinglePass:true,side:T.DoubleSide,
    vertexShader:`
      varying vec2 q;
      varying vec3 world,tint;
      void main(){
        q=uv;
        tint=instanceColor;
        vec4 p=instanceMatrix*vec4(position,1.);
        // Only the long plunges follow a ballistic arc. The endpoints stay
        // locked to the lips while the falling sheet gains vertical speed.
        float drop=instanceMatrix[1].y;
        if(drop>24.) p.y+=drop*q.y*(1.-q.y);
        world=(modelMatrix*p).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,
    fragmentShader:valleyFog+`
      varying vec2 q;
      varying vec3 world,tint;
      void main(){
        float t=vistaTime;
        float a=q.x*23.+.56*sin(13.*q.y+1.9*t);
        float flow=.5+.5*cos(a+sin(57.*q.y+4.*t+a));
        ${mist ? `
        vec2 r=q*2.-1.;
        r.y+=.13*sin(a*.5+t);
        float opacity=.54*(1.-smoothstep(.05,1.,dot(r,r)));
        ` : `
        float opacity=(.72+.26*flow)*smoothstep(0.,.08,min(q.x,1.-q.x));
        `}
        gl_FragColor=vec4(twilightFog(tint*(1.1+.53*flow),world),opacity);
      }`
  });
}

// Distant relief has its own workshop. All coordinates are world metres,
// independent of the walkable survey and the finite valley shadow map.
export function darajat(group,time) {
  const tiers=new T.Group();
  tiers.name='Darajat';
  group.add(tiers);
  const shop=workshop(tiers);
  function finish(name,color,metalness=.12) {
    const material=new T.MeshStandardMaterial({name,color,metalness,roughness:.37,
      emissive:color,emissiveIntensity:.12});
    return vistaMaterial(material,'v14-darajat',null,'vVistaWorld',valleyFog,time);
  }
  const masonry=finish('Terrace stone and cornices',0xffffff);
  const marble=finish('Ivory arcade',ivory), gilt=finish('Gilded roofs',gold,.56);
  const crystal=finish('DarajatCitadels',0x68bebe,.34);
  const stone=new T.BoxGeometry();
  function slab(color,x,y,z,w,h,d,yaw=0,pitch=0) {
    shop.place(stone,masonry,new V(x,y,z),w,h,d,yaw,0,pitch,color);
  }
  // The skirts overlap the lowest mountain ring.
  slab(jade,0,-23,0,720,3,720);
  for(const sign of [-1,1]){
    slab(0xe0bc85,sign*187,-10,0,120,2,514);
    slab(0xe0bc85,0,-10,sign*187,254,2,127);
  }

  const opening=new T.Shape();
  opening.moveTo(-.5,0);
  opening.lineTo(-.38,0);
  opening.lineTo(-.38,.48);
  opening.quadraticCurveTo(-.38,.73,0,.91);
  opening.quadraticCurveTo(.38,.73,.38,.48);
  opening.lineTo(.38,0);
  opening.lineTo(.5,0);
  opening.lineTo(.5,1);
  opening.lineTo(-.5,1);
  opening.closePath();
  const arch=new T.ExtrudeGeometry(opening,{depth:1,bevelEnabled:false,curveSegments:5}).translate(0,0,-.5);
  const crown=lathe([[1,0],[1.05,.24],[.86,.57],[.24,.86],[.08,1],[0,1.26]],12);
  const garden=new T.IcosahedronGeometry();
  const chamber=shop.prototype(add=>{
    add(crystal,new T.CylinderGeometry(.87,.95,1,8),0,.5);
    for(const y of [.05,.91]) add(gilt,new T.CylinderGeometry(1.06,1.08,.12,8),0,y);
    for(let i=0;i<8;i++){
      const a=i*PI/4;
      add(marble,new T.BoxGeometry(.09,.88,.09),.92*sin(a),.48,.92*cos(a));
    }
  });

  // Each crescent steps up towards its wings. Leave a forty-four metre
  // central opening for the four currents. Tier six has three successive lips.
  for(const [front,y,rise,bays,width,stories] of [
    [-118,34,8,11,9,0],[-175,62,16,12,12,2],
    [-250,110,12,12,15,1],[-280,132,13,11,16,2],[-307,155,15,9,16,3]
  ]) for(const side of [-1,1]) for(let i=0;i<bays;i++){
    const t=(i+.5)/bays, yaw=-side*Math.atan(52*t/(width*bays));
    const x=side*(22+(i+.5)*width), z=front-26*(1-t*t);
    const top=y+rise*t*t, h=width*.86;
    const span=width/cos(yaw)+.4;
    slab(0xcbb598,x,(top-14)/2,z-3,span,top+14,12,yaw);
    slab(gold,x,top-h,z+3,span,.73,3,yaw);
    shop.place(arch,marble,new V(x,top-h,z+4),span,h,2.3,yaw);
    slab(ivory,x,top,z+2,span,1.1,8,yaw);
    slab(gold,x,top+.73,z+2,span,.42,8.5,yaw);
    for(let j=0;j<3;j++){
      const dx=(j-1)*width*.32;
      shop.place(garden,masonry,new V(x+dx,top+.9,z+5-dx*Math.tan(yaw)),
        width*.23,1.6+1.1*cos(i*7+j),2,yaw,0,0,jade);
    }
    if(!stories || i%3===1)continue;
    const n=stories+Number(i%3===0), r=width*.39;
    for(let k=0;k<n;k++) chamber(x,top+.9+k*r,z,yaw,r-.26*k,r,r-.26*k);
    shop.place(crown,gilt,new V(x,top+.9+n*r,z),r,r*1.26,r,yaw);
  }

  // Flanking East (+X) and West (-X) terraced Qusur & Ghuraf wings (Bukhari 3256,
  // Muslim 2831: eastern and western horizons; Q 39:20: stacked lofty chambers).
  // Reuses the existing Darajat workshop batches (0 extra draw calls).
  for(const [edgeX,baseY,northRise,bays,width,stories] of [
    [104,20,10,10,13.4,1],
    [142,44,12,10,15.2,2]
  ]) for(const side of [-1,1]) for(let i=0;i<bays;i++){
    const t=(i+.5)/bays;
    const z=68-t*132;
    const curve=9*sin(t*PI);
    const x=side*(edgeX+curve);
    const yaw=-side*PI/2;
    const top=baseY+northRise*t;
    const h=width*.78;
    const wallTone=side<0?0xd8be94:0xd5d2c8;
    slab(wallTone,x,(top-14)/2,z,width+.4,top+14,12,yaw);
    slab(gold,x-side*3,top-h,z,width+.4,.73,3,yaw);
    shop.place(arch,marble,new V(x-side*4,top-h,z),width+.4,h,2.3,yaw);
    slab(ivory,x-side*2,top,z,width+.4,1.1,8,yaw);
    slab(gold,x-side*2,top+.73,z,width+.4,.42,8.5,yaw);
    for(let j=0;j<3;j++){
      const dz=(j-1)*width*.32;
      shop.place(garden,masonry,new V(x-side*5,top+.9,z+dz),
        width*.22,1.5+1.0*cos(i*5+j),2,yaw,0,0,jade);
    }
    if(i%2===1)continue;
    const n=stories+Number(i%4===0), r=width*.35;
    for(let k=0;k<n;k++) chamber(x,top+.9+k*r,z,yaw,r-.24*k,r,r-.24*k);
    shop.place(crown,gilt,new V(x,top+.9+n*r,z),r,r*1.24,r,yaw);
  }

  // Grand stepped South backing Qusur & Ghuraf terraces behind closed Bab al-Ayman (z=83)
  // so looking back from spawn frames monumental Paradise architecture instead of bare trees.
  for(const [backZ,baseY,wingRise,bays,width,stories] of [
    [114,22,7,10,12.8,1],
    [148,44,10,9,15.4,2]
  ]) for(let i=0;i<bays;i++){
    const u=(i+.5)/bays-.5;
    const x=u*bays*width;
    const z=backZ+10*(1-4*u*u);
    const top=baseY+wingRise*4*u*u;
    const h=width*.82;
    const yaw=PI;
    slab(0xd3bc98,x,(top-14)/2,z+3,width+.4,top+14,12,yaw);
    slab(gold,x,top-h,z-3,width+.4,.73,3,yaw);
    shop.place(arch,marble,new V(x,top-h,z-4),width+.4,h,2.3,yaw);
    slab(ivory,x,top,z-2,width+.4,1.1,8,yaw);
    slab(gold,x,top+.73,z-2,width+.4,.42,8.5,yaw);
    for(let j=0;j<3;j++){
      const dx=(j-1)*width*.32;
      shop.place(garden,masonry,new V(x+dx,top+.9,z-5),
        width*.22,1.5+1.0*cos(i*6+j),2,yaw,0,0,jade);
    }
    if(i%2===1)continue;
    const n=stories+Number(Math.abs(u)<.22), r=width*.37;
    for(let k=0;k<n;k++) chamber(x,top+.9+k*r,z,yaw,r-.24*k,r,r-.24*k);
    shop.place(crown,gilt,new V(x,top+.9+n*r,z),r,r*1.25,r,yaw);
  }

  // Recessed, luminous source terrace. The four open arches are the only
  // structures above the headwater lip.
  const source=finish('Al-Firdaws • headwater plateau',0xffefcf);
  shop.block(source,0,101,-357,104,226,44);
  for(let j=-4;j<=4;j++){
    for(const base of [121,161]){
      shop.place(arch,marble,new V(j*11.4,base,-335),11.4,39,3);
      slab(gold,j*11.4,base,-335,11.4,1.3,4);
    }
  }
  for(const [y,w] of [[201,111],[208,109],[214,107]]) slab(gold,0,y,-357,w,1.3,46);
  const sheet=new T.PlaneGeometry(1,1,1,12), falls=vapor(time,false), mist=vapor(time,true);
  for(const [id,x] of sources.entries()){
    const tint=[0x94eaff,0xfff3d8,0xedf6ff,0xffc45c][id];
    shop.place(arch,source,new V(x,214,-335),10.8,15,5);
    slab(gold,x,229,-335,11,.86,5.6);
    const path=[[-333,215],[-298,136],[-250,135],[-208,75],[-175,74],
      [-132,41],[-118,40],[fallsZ-1.87,abs(x)>12?28.82:33.62]];
    for(let j=1;j<path.length;j++){
      const [z0,y0]=path[j-1], [z1,y1]=path[j];
      const z=(z0+z1)/2,y=(y0+y1)/2;
      const pitch=Math.atan2(y0-y1,z1-z0), length=Math.hypot(y0-y1,z1-z0);
      const plunge=y0-y1>24,w=plunge?5.4:4.8;
      shop.place(sheet,falls,new V(x,y,z),w,length+.32,1,0,0,pitch-PI/2,tint);
      if(plunge){
        shop.place(sheet,mist,new V(x,y1+1.8,z1+1),12,9,1,0,0,0,tint);
      } else {
        // Carry each race on a real arcade, with a widening catch basin.
        slab(ivory,x,y-1.14,z,w+1.6,1.8,length+.8,0,pitch);
        for(const side of [-1,1]) slab(gold,x+side*(w/2+.23),y,z,.53,.75,length,0,pitch);
        slab(ivory,x,y0-1.3,z0,9,2,9);
        shop.place(sheet,falls,new V(x,y0+.06,z0),8.4,8.4,1,0,0,-PI/2,tint);
        for(let k=0;k<4;k++){
          const t=(k+.5)/4, height=y0+(y1-y0)*t-1;
          shop.place(arch,marble,new V(x,0,z0+(z1-z0)*t),(z1-z0)/4,height,4.5,PI/2);
        }
      }
    }
  }
  shop.finish();
}
