import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { V } from './valleyCraft.js';
import { sources, fallsZ } from './valleyPlan.js';

const {PI,abs}=Math;
const pair=[-1,1];

// The pane is a single, two-sided interface. Reflection falls to 4.3 percent
// away from the polished edges. No tinted or fogged volume between rooms.
function crystalChambers() {
  return new T.ShaderMaterial({
    name:'Ghuraf • two-sided crystal',transparent:true,depthWrite:false,
    side:T.DoubleSide,forceSinglePass:true,
    vertexShader:/* glsl */`
      varying vec3 outward,world;
      varying vec2 panelSize,tex;
      void main(){
        mat4 M=modelMatrix*instanceMatrix;
        outward=normalize(M[2].xyz);
        tex=uv;
        panelSize=vec2(length(M[0].xyz),length(M[1].xyz));
        world=(M*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,
    fragmentShader:/* glsl */`
      varying vec3 outward,world;
      varying vec2 panelSize,tex;
      void main(){
        vec3 N=gl_FrontFacing?outward:-outward;
        vec3 V=normalize(cameraPosition-world), R=reflect(-V,N);
        float nv=clamp(dot(N,V),0.,1.);
        float fresnel=.043+.957*pow(1.-nv,5.);
        vec2 gap=min(tex,1.-tex)*panelSize;
        // Trace the ogee just inside the column and arch mouldings.
        float t=sqrt(clamp((gap.x-.069)/1.666,0.,1.));
        float rise=2.885+2.098*t*(1.41-.41*t);
        float arch=(rise-tex.y*panelSize.y)*smoothstep(.0,.45,t);
        float d=min(min(gap.x,gap.y),arch);
        float pixel=max(.001,fwidth(d));
        float bevel=1.-smoothstep(.007,.024+pixel,abs(d-.205));
        float facet=exp(-64.*abs(R.y-.27))+.47*exp(-97.*abs(R.y+.31));
        float edge=bevel*.035/(.035+pixel);
        vec3 dawn=mix(vec3(1.22,1.06,.84),vec3(.42,.68,.74),smoothstep(.02,.62,R.y));
        vec3 lamp=vec3(1.46,.89,.41)*(.44+.93*exp(-8.*abs(R.y-.18)));
        float cosT=sqrt(1.-(1.-nv*nv)/(1.52*1.52));
        vec3 phase=19.101*(410.+85.*edge)*cosT/vec3(640.,532.,460.);
        vec3 sheen=gl_FrontFacing?dawn:lamp;
        sheen*=1.+.19*cos(phase)*max(edge,fresnel);
        float alpha=mix(fresnel,1.,min(1.,.68*edge+.08*facet));
        gl_FragColor=vec4(sheen*(1.+.64*edge+facet),alpha);
      }`
  });
}

// Open porticoes carry two enclosed crystal rooms.
function chambers(shop,m,orn,nav,garden,glass,x,z,y) {
  const {block}=shop;
  const {gardenMetal:gold,stone}=m;
  const {pier,ogee,lamp,crown}=orn;
  const pitch=3.7, height=5.56;
  for(let i=0;i<3;i++) {
    const base=y+i*height;
    for(const side of pair) {
      for(let k=-1;k<=1;k++) {
        const px=x+k*pitch,pz=z+side*pitch;
        pier(px,base,pz,0,.88,.93,.88);
        if(!i)nav.disc(px,pz,.42);
      }
      // Leave a double-width door aligned with the bridge crown below.
      if(i) pier(x+side*pitch,base,z,0,.88,.93,.88);
      else {
        block(gold,x+side*pitch,base+2.75,z,.66,.165,7.71);
        block(stone,x+side*pitch,base+2.91,z,.61,.338,7.76);
      }
      for(const ortho of [false,true]) {
        const yaw=ortho?PI/2:0;
        function at(u,v=0) {
          const edge=side*(pitch+v);
          return ortho?[x+edge,z-u]:[x+u,z+edge];
        }
        for(const dir of pair) {
          const [a,b]=at(dir*pitch/2);
          ogee(a,base+2.77,b,yaw,.833,.86,1.05);
          // Ground floor doors face the stairs and both arched bridges.
          if(i || (!ortho && dir===side)) {
            shop.place(pane,glass,new V(a,base+2.47,b),pitch-.23,4.91,1,yaw);
            if(!i)nav.wall(a,b,pitch,.08,yaw);
            block(gold,a,base+.12,b,3.48,.077,.104,yaw);
          }
          const [c,d]=at(dir*pitch/2,-.31);
          lamp(c,base+3.56,d,yaw,1.04);
          shop.post(gold,c,base+4.91,d,.027,.93);
        }
      }
    }
    for(const [mat,offset,span,h] of [[gold,-.26,8.39,.14],[stone,-.113,8.67,.21],
      [gold,.038,8.85,.086],[stone,.11,8.02,.12]]) {
      block(mat,x,base+height+offset,z,span,h,span);
    }
    for(const side of pair) {
      for(const j of [-2,-1,0,1,2]){
        garden.spill(new V(x+side*4.24,base+height-.027,z+1.54*j),side*PI/2,1.48,1.09+.38*Math.cos(j*4+i));
      }
      const a=x+side*3.27;
      garden.shrub(new V(a,base+height+.049,z+4.091),.79);
      garden.spill(new V(a,base+height+.049,z+4.316),0,1.82,1.473);
    }
    for(const sign of pair) for(const side of pair) {
      const a=x+sign*pitch,b=z+side*pitch;
      if(i===2)crown(a,base+height+.16,b,0,.79);
      else lamp(a,base+height+.08,b+side*.56,0,.75);
    }
  }
  crown(x,y+3*height+.16,z,0,3.34);
}
const pane=new T.PlaneGeometry();

// Running bond with recessed dark joints on both sides. Half closers keep
// the corners square where the courses meet the buttresses.
function courts(group,shop,m,orn,nav,garden) {
  const matrices=[], colors=[];
  const base=16.5;
  function wall(x,z,len,yaw) {
    const width=len/Math.round(len/1.19), step=.49, count=12;
    shop.block(m.mortar,x,base+count*step/2,z,len-.015,count*step-.012,.606,yaw);
    nav.wall(x,z,len,.68,yaw);
    for(let i=0;i<count;i++) {
      const shift=i%2*.5;
      for(let j=0;j<len/width+shift-.001;j++) {
        const left=Math.max(0,(j-shift)*width), right=Math.min(len,(j+1-shift)*width);
        const u=(left+right-len)/2;
        matrices.push(new T.Matrix4().makeRotationY(yaw).scale(new V(right-left-.048,.438,.653))
          .setPosition(x+Math.cos(yaw)*u,base+(i+.5)*step,z-Math.sin(yaw)*u));
        colors.push(i%2?0xffaa24:0xf1f9ff);
      }
    }
    shop.block(m.gold,x,base+5.91,z,len+.21,.14,.86,yaw);
    shop.block(m.stone,x,base+6.09,z,len+.39,.22,1.01,yaw);
    for(let j=0;j<len/1.3;j++){
      const u=(j+.5)*len/Math.ceil(len/1.3)-len/2;
      shop.jewel(m.gold,x+Math.cos(yaw)*u,base+6.42,z-Math.sin(yaw)*u,.37,.5);
    }
  }
  for(const x of [-36,36]) {
    const z=-74;
    for(const s of pair) {
      wall(x+s*7.37,z+8,8.26,0);
      wall(x+s*11.5,z,16,PI/2);
      for(const d of pair) {
        const a=x+s*11.5,b=z+d*8;
        shop.post(m.stone,a,base+4.37,b,1.48,8.74);
        for(let j=0;j<12;j++){
          const angle=j*PI/6,px=a+1.463*Math.sin(angle),pz=b+1.463*Math.cos(angle);
          shop.post(m.pearl,px,base+3.06,pz,.136,5.13);
          shop.post(m.gold,px,base+7.06,pz,.071,2.49);
          shop.jewel(m.gold,px,base+5.213,pz,.16,.38);
        }
        for(const h of [.46,5.71,8.43,8.79])shop.post(m.gold,a,base+h,b,1.61,.23);
        orn.crown(a,base+8.91,b,0,1.62);
        nav.disc(a,b,1.59);
        orn.lantern(x+s*4.74,base,z+d*6.8);
      }
      for(let k=0;k<5;k++){
        const a=x+s*(4.64+k*1.29);
        garden.spill(new V(a,base+6.21,z+8.42),0,1.59,1.1+.49*Math.cos(k*1.46));
        garden.shrub(new V(a,base,z+8.52),1.05+.22*Math.sin(k*1.46));
      }
      orn.pier(x+3.27*s,base,z+8,0,1.54);
      nav.disc(x+3.27*s,z+8,.63);
      for(const d of pair) {
        const a=x+s*7.46,b=z+3.7*d;
        garden.tree(new V(a,base,b),2.38,2);
        nav.disc(a,b,.55);
        for(let i=0;i<7;i++) garden.shrub(new V(a+1.24*Math.cos(i),base,b+1.24*Math.sin(i)),.72);
      }
    }
    nav.wall(x,-73.5,1.53,9.17);
    wall(x,z-8,23,0);
    orn.ogee(x,base+4.58,z+8,0,1.48,1.48,2.1);
    shop.block(m.gold,x,base+9.28,z+8,6.84,.21,1.3);
    for(let i=-2;i<=2;i++)orn.lamp(x+1.36*i,base+9.38,z+8,0,.98);
    // An open inner arcade casts shade across the courtyard.
    for(let i=-2;i<=2;i++) {
      orn.pier(x+i*4.44,base,z-5.84);
      nav.disc(x+i*4.44,z-5.84,.44);
      if(i<2) orn.ogee(x+(i+.5)*4.44,base+3.01,z-5.84);
    }
  }
  const masonry=new T.InstancedMesh(new RoundedBoxGeometry(1,1,1,1,.08),m.brick,matrices.length);
  masonry.name='Qusur • running bond';
  matrices.forEach((matrix,i)=>{
    masonry.setMatrixAt(i,matrix);
    masonry.setColorAt(i,new T.Color(colors[i]));
  });
  group.add(masonry);
}

export function summit(group,shop,m,orn,nav,garden,{couch,rug,stand}) {
  const y=16.5, glass=crystalChambers();
  for(const s of pair) {
    chambers(shop,m,orn,nav,garden,glass,s*12.5,-69,y);
    // Place seating against the two glazed half-bays, away from the
    // openings and the deck that enters on the east-west centreline.
    for(const d of pair) {
      const x=s*12.5+d*1.81, yaw=d>0?PI:0;
      rug(x,y,-69+d*2.26,3.19,2.27,yaw);
      couch(x,y+.015,-69+d*2.68,yaw,.91);
      stand(x-d*.77,y+.015,-69+d*1.59,yaw,.78);
    }
    for(const x of [18.2,49]) orn.railing(s*x,y,-64.41,12.8);
    for(const x of [21.5,49]) orn.railing(s*x,7.5,-34.56,14.6);
  }
  courts(group,shop,m,orn,nav,garden);
  // Four high reservoirs on paired piers. Their projecting lips are the
  // actual origins of the free-falling sheets in valleyWater.
  for(const x of sources) {
    const z=fallsZ-2.18, h=abs(x)>12?12.4:17.2;
    for(const s of pair) {
      const a=x+s*2.796;
      for(let k=0;k<3;k++) orn.pier(a,y+k*h/3,z,0,1.16,h/9,1.16);
      nav.disc(a,z,.5);
      orn.crown(a,y+h+.52,z,0,.84);
      garden.spill(new V(a,y+h+.37,z+.42),0,1.27,2.63);
    }
    for(const [mat,level,w,d] of [[m.gold,-.35,6.38,.17],[m.stone,-.147,6.68,.27],
      [m.gold,.033,6.83,.12]])shop.block(mat,x,y+h+level,z-.81,w,d,2.39);
    shop.block(m.jade,x,y+h+.27,z-1.45,6.63,.4,1.02);
    for(let k=-2;k<=2;k++) orn.lamp(x+k,y+h+.47,z-1.45,0,.88);
  }
}
