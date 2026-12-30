import * as T from 'three';
import { gateLeaves } from './valleyArchitecture.js';
import { V, lathe, tube, ribbon } from './valleyCraft.js';
import { archY, bridges, flights, gates, gateMeta, grade, stairways } from './valleyPlan.js';

const {PI,cos,sin}=Math;
const sides=[-1,1];
const seq=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n));
const box=(w,h,d)=>new T.BoxGeometry(w,h,d);

// A pointed voussoir ring. Following both faces with the same curve avoids
// hairline cracks between the stone arch and the chased outer moulding.
export function ornaments(shop,m,nav) {
  const {prototype,block,post,jewel}=shop;
  const {gardenMetal:gold,stone,glow,jade,pearl}=m;
  const ogee=prototype(add=>{
    const p=(s,t,h=0,z=0)=>new V(s*(2+h)*(1-t*t),(.15+h)+(2.44+h)*t*(1.41-.41*t),z);
    const contour=new T.Shape();
    const outline=[...seq(16,t=>p(-1,t)),...seq(16,t=>p(1,1-t))];
    contour.moveTo(-2.24,-.12);
    for(const point of outline) contour.lineTo(point.x,point.y);
    contour.lineTo(2.24,-.12);
    contour.lineTo(2.24,3.14); contour.lineTo(-2.24,3.14); contour.closePath();
    add(stone,new T.ExtrudeGeometry(contour,{depth:.43,bevelThickness:.017,bevelSize:.018,bevelSegments:1}),0,0,-.215);
    for(const face of sides) {
      for(const side of sides) {
        for(const [offset,r,mat] of [[0,.069,gold],[.106,.047,jade],[.213,.032,gold]]) {
          add(mat,tube(seq(11,t=>p(side,t,offset,.24*face)),r,13,4));
        }
        for(let i=0;i<7;i++) {
          const u=(i+.55)/7, q=p(side,u,.16,.244*face);
          add(gold,new T.OctahedronGeometry(.055).scale(1,1.5,.6),q.x,q.y,q.z);
          const loop=seq(6,t=>p(side,(i+t)/7,-.107*sin(PI*t),.218*face));
          add(gold,tube(loop,.022,5,3));
        }
        for(let i=0;i<2;i++) {
          add(i?gold:jade,new T.TorusGeometry(i?.308:.24,i?.029:.053,3,8),
            1.68*side,2.24,.25*face);
          add(gold,box(.258,.258,.056).rotateZ(i*PI/4),1.68*side,2.24,.265*face);
        }
      }
      add(gold,box(4.55,.096,.055),0,3.04,.247*face);
    }
  },[gold,jade]);
  // Bases and capitals are turned in a single piece. Each shaft carries
  // recessed flutes, two gold rings and an eight-sided abacus.
  const pier=prototype(add=>{
    add(stone,lathe([[.41,0],[.41,.16],[.36,.22],[.37,.29],[.245,.42],[.207,2.48],
      [.286,2.63],[.342,2.7],[.39,2.96],[.42,3.04],[0,3.04]],12));
    for(let j=0;j<8;j++){
      const a=PI*j/4;
      add(pearl,new T.CylinderGeometry(.048,.061,2.1,5),.223*sin(a),1.455,.223*cos(a));
      add(gold,new T.OctahedronGeometry(.073).scale(1,2.7,1),.354*sin(a),2.812,.354*cos(a));
    }
    for(const [r,y,h] of [[.43,.13,.075],[.314,.389,.041],[.305,2.61,.078],[.435,2.97,.11]])
      add(gold,new T.CylinderGeometry(r,r,h,8),0,y,0);
  },[gold,pearl]);
  const crown=prototype(add=>{
    const shell=lathe([[1,0],[1.035,.15],[1.015,.31],[.92,.54],[.76,.71],[.525,.88],[.23,1.07],[.082,1.26],[0,1.34]],40);
    const a=shell.attributes.position;
    for(let i=0;i<a.count;i++){
      const x=a.getX(i), z=a.getZ(i);
      const f=1+.052*cos(10*Math.atan2(x,z));
      a.setXYZ(i,x*f,a.getY(i),z*f);
    }
    shell.computeVertexNormals();
    add(pearl,shell);
    add(gold,lathe([[1.04,-.08],[1.09,-.06],[1.09,.014],[1.035,.044],[1.03,.105]],24));
    add(gold,lathe([[.127,1.15],[.071,1.36],[.1,1.41],[.04,1.47],[0,1.76]],8));
    for(let i=0;i<10;i++){
      const a=i*PI/5;
      add(gold,tube([[1.086,.03],[1.079,.29],[.969,.54],[.801,.71],[.55,.88],[.24,1.07],[.081,1.26]]
        .map(([r,y])=>new V(r*sin(a),y,r*cos(a))),.018,9,4));
    }
    add(glow,new T.OctahedronGeometry(.074).scale(1,1.74,1),0,1.49,0);
  },[gold]);
  const lamp=prototype(add=>{
    add(gold,lathe([[.19,0],[.18,.065],[.081,.112],[.206,.22],[.199,.244]],8));
    add(glow,lathe([[.16,.23],[.19,.36],[.162,.66],[.104,.753],[0,.77]],8));
    add(gold,lathe([[.21,.662],[.21,.72],[.14,.794],[.059,.884],[0,.99]],8));
    for(let j=0;j<4;j++) add(gold,new T.CylinderGeometry(.018,.019,.47,4),.176*sin(j*PI/2),.45,.176*cos(j*PI/2));
  },[gold]);
  const fret=prototype(add=>{
    // Genuinely open octagrams. No opaque backing, even on the inside.
    for(let j=0;j<2;j++){
      const angle=j*PI/4;
      for(const s of sides) {
        add(gold,box(.685,.044,.05).rotateZ(angle),-.32*s*sin(angle),.32*s*cos(angle),0);
        add(gold,box(.044,.66,.05).rotateZ(angle),.32*s*cos(angle),.32*s*sin(angle),0);
      }
    }
    add(gold,box(.05,.99,.073),.49,0,0);
  });
  function railing(x,y,z,length,yaw=0,solid=true) {
    const at=t=>[x+t*cos(yaw),z-t*sin(yaw)];
    for(const [mat,h,d,w] of [[stone,.09,.18,.32],[gold,.19,.05,.26],[gold,1.01,.047,.2],[stone,1.083,.115,.32]])
      block(mat,x,y+h,z,length,d,w,yaw);
    const count=Math.round(length/1.08);
    for(let j=0;j<count;j++) {
      const [a,b]=at(((j+.5)/count-.5)*length);
      fret(a,y+.61,b,yaw,length/count,.855,.84);
    }
    for(const s of sides) {
      const [a,b]=at(s*length/2);
      block(stone,a,y+.61,b,.44,1.22,.44,yaw);
      block(gold,a,y+1.22,b,.53,.096,.53,yaw);
      jewel(pearl,a,y+1.48,b,.178,.24);
    }
    if(solid)nav.wall(x,z,length+.38,.35,yaw);
  }
  function lantern(x,y,z,scale=1) {
    post(stone,x,y+.54,z,.17,1.09);
    post(gold,x,y+.1,z,.277,.18);
    post(gold,x,y+1.08,z,.238,.088);
    lamp(x,y+1.1,z,0,scale);
    nav.disc(x,z,.25);
  }
  return {ogee,pier,crown,lamp,fret,railing,lantern};
}

export function thresholds(shop,m,nav,orn,time) {
  const {pier,crown,ogee,lamp}=orn;
  const {stone,gold,jade}=m;
  const doors=gateLeaves(shop,m,nav);
  const collar=new T.TorusGeometry(1,.074,6,16).rotateX(PI/2);
  const trim=m.shade(new T.MeshStandardMaterial({metalness:.52,roughness:.21}),'Gate collars');
  const veil=new T.PlaneGeometry(1,1,8,16);
  const water=new T.ShaderMaterial({
    name:'Rayyan • crystal veil',transparent:true,side:T.DoubleSide,
    depthWrite:false,forceSinglePass:true,uniforms:{time},
    vertexShader:`
      uniform float time;
      varying vec2 q;
      void main(){
        q=uv;
        vec3 p=position;
        p.z+=.08*sin(19.*uv.x+4.*uv.y+time);
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.);
      }`,
    fragmentShader:`
      uniform float time;
      varying vec2 q;
      void main(){
        float flow=q.y*47.+time*2.;
        float gleam=pow(.5+.5*cos(23.*q.x+sin(flow*.2)),5.);
        float edge=smoothstep(0.,.1,min(q.x,1.-q.x));
        gl_FragColor=vec4(vec3(.32,.88,.98)+gleam*.9,edge*(.4+.3*gleam+.1*sin(flow)));
      }`
  });
  for(const [i,[x,z,yaw]] of gates.entries()) {
    const {scale,motif}=gateMeta[i];
    const tint=[0xffbb48,0xffe4ad,0x92efff,0xfff3d8,0xffd576,0x08af79,0xe5edff,0x76d1bd][i];
    const metal=motif==='veil'||motif==='filigree'?0xd3ebff:motif==='emerald'?0x22aa80:0xffb841;
    const accent=new Map([[m.gardenMetal,metal]]);
    // Cool the shared amber lamp to pearl white at the water gate.
    if(motif==='veil')accent.set(m.glow,new T.Color(.33,.86,4.5));
    const y=grade(z), s=sin(yaw), c=cos(yaw);
    const along=(a,b=0)=>[x+c*a+s*b,z-s*a+c*b];
    const band=(mat,u,h,w,d,k,v=0)=>{
      const [a,b]=along(u,v);
      if(mat===m.silver) shop.add(mat,box(w,d*scale,k).rotateY(yaw).translate(a,y+h*scale,b));
      else shop.block(mat,a,y+h*scale,b,w,d*scale,k,yaw);
    };
    const ring=(a,h,b,r,color=tint)=>{
      shop.place(collar,trim,new V(a,y+h*scale,b),r,r,r,yaw,0,0,color);
    };
    doors(x,y,z,yaw,i===3||i===4);
    // Recess the masonry behind the arcade. The south lintel spans
    // the inner river with both abutments entirely on dry ground.
    function enclosure(side){
      const start=7.8, end=18.5, south=i===0;
      const course=(mat,lo,hi,h,d,depth,v=0)=>{
        band(mat,side*(lo+hi)/2,h/scale,hi-lo,d/scale,depth,v);
      };
      const solid=(lo,hi)=>{
        const [a,b]=along(side*(lo+hi)/2);
        nav.wall(a,b,hi-lo,1.32,yaw);
        const drop=y-Math.min(y,grade(along(side*lo)[1]),grade(along(side*hi)[1]));
        course(stone,lo,hi,3.32-drop/2,7.24+drop,.92);
        course(stone,lo,hi,.36,.79,1.36);
        course(gold,lo,hi,.79,.095,1.42);
        course(m.silver,lo,hi,.96,.11,1.26);
      };
      if(south)solid(start,8.45);
      const lo=south?14.85:start, count=south?1:3, width=(end-lo)/count;
      solid(lo,end);
      for(let j=0;j<count;j++){
        const u=lo+(j+.5)*width;
        const [a,b]=along(side*u);
        ogee(a,y+4.16,b,yaw,width/4.48,.89,2.92);
        for(const edge of [u-width/2,u+width/2]){
          if(j && edge<u)continue;
          course(stone,edge-.18,edge+.18,2.52,3.31,1.29);
          course(gold,edge-.22,edge+.22,4.12,.14,1.36);
        }
      }
      for(const [mat,h,d,w] of [[stone,6.98,.41,1.38],[m.silver,7.19,.1,1.43],
        [gold,7.31,.14,1.46],[stone,7.5,.24,1.54]])course(mat,start,end,h,d,w);
    }
    // Stretch only above the door spring line. The piers and leaves stay fixed.
    ogee(x,y+7.18,z,yaw,2.37,2.41+4.75*(scale-1),3.75,accent);
    if(motif==='reveal') ogee(x,y+7.19,z,yaw,2.24,2.31,4.3);
    for(const side of sides) {
      enclosure(side);
      const [a,b]=along(4.93*side);
      pier(a,y-.05,b,yaw,2.43,2.43,2.43,accent);
      nav.disc(a,b,1.05);
      const [u,v]=along(6.55*side);
      band(stone,6.55*side,7.57,2.57,15.24,2.93);
      nav.wall(u,v,2.78,3.13,yaw);
      for(const [h,w,d,mat] of [[.32,3,.65,gold],[.77,2.85,.29,stone],[6.99,2.89,.27,gold],
        [7.32,2.98,.32,stone],[13.27,2.95,.24,gold],[14.79,3.13,.42,gold],[15.18,3.25,.32,stone]])
        band(mat,side*6.55,h,w,d,w);
      for(const face of sides) {
        for(const [h,l] of [[3.97,5.6],[10.36,5.03]]) {
          band(jade,6.55*side,h,1.87,l,.094,face*1.47);
          band(stone,6.55*side,h,1.51,l-.34,.123,face*1.482);
          for(const k of [-1,0,1]) {
            const [p,q]=along(6.55*side,1.581*face);
            orn.fret(p,y+(h+k*1.37)*scale,q,yaw,1.27,1.36*scale,1.2,accent);
          }
        }
      }
      const radius=1.48*scale;
      crown(u,y+15.35*scale,v,yaw,radius,radius,radius,accent);
      ring(u,15.47,v,1.63*scale);
      ring(a,2.55,b,.64);
      if(motif==='pearl') {
        ring(a,2.75,b,.65,0xffffff);
        ring(a,2.95,b,.65,0xffbb48);
      } else if(motif==='spires') {
        shop.post(gold,u,y+20.32,v,.122,3.37);
        shop.jewel(gold,u,y+22,v,.26,.75);
      } else if(motif==='veil') {
        const [l,r]=along(side*8.31,.94);
        shop.place(veil,water,new V(l,y+7.96,r),1.34,15.68,1,yaw);
        band(m.silver,side*8.02,14.46,2.08,.22,2.45);
      } else if(motif==='buttresses') {
        const [l,r]=along(side*7.94);
        // Four intersecting bars terminate at the eight equal facets.
        for(let j=0;j<4;j++)
          shop.block(stone,l,y+5.9,r,1.9,11.8,1.9*Math.tan(PI/8),yaw+j*PI/4);
        for(const h of [3,7,10.66]){
          band(m.silver,side*7.94,h,2.03,.47,2.03);
          band(gold,side*7.94,h+.28,2.09,.12,2.09);
        }
      } else if(motif==='halo') {
        for(let j=0;j<3;j++) band(stone,side*6.89,.13+j*.25,4.1-j*.4,.26,4.28-j*.44);
      } else if(motif==='emerald') {
        for(let j=0;j<2;j++) band(jade,side*6.55,15.35+j*.23,3.53-j*.34,.22,3.53-j*.34);
      } else if(motif==='filigree') {
        for(const h of [2,6,9,12]) band(m.silver,side*6.55,h,2.66,.105,3.14);
      }
      if(motif==='reveal'||motif==='emerald') {
        for(const face of sides) {
          const [l,r]=along(side*6.55,face*1.6);
          lamp(l,y+7.43,r,yaw,1.27,1.27,1.27,accent);
        }
      }
      const [p,q]=along(4.9*side,1.28);
      lamp(p,y+6.95*scale,q,yaw,1.55,1.55,1.55,accent);
      band(gold,4.9*side,6.85,.92,.22,1.76,1.05);
    }
    for(const [mat,h,w,d,k] of [[gold,14.72,10.91,.18,2.26],[stone,15,11.2,.39,2.29],
      [gold,15.25,11.4,.15,2.31]]) band(mat,0,h,w,d,k);
    for(let i=-5;i<=5;i++){
      const [a,b]=along(i*.91);
      shop.jewel(gold,a,y+15.55*scale,b,.362,.54*scale);
    }
    // One full hanging lantern, visible from either side of the threshold.
    // Lit, stepped crowns separate all eight thresholds from the outer residences.
    if(motif==='halo'){
      band(stone,0,15.39,8.5,.21,2.55);
      band(stone,0,15.58,7,.19,2.77);
      for(const r of [.65,.91]) ring(x,9.97,z,r);
    }
    crown(x,y+15.22*scale,z,yaw,2.72*scale,2.11*scale,1.07*scale,accent);
    const suspension=1.24+14.72*(scale-1);
    shop.post(gold,x,y+12.5+suspension/2,z,.051,suspension);
    lamp(x,y+10.84,z,yaw,1.97,1.97,1.97,accent);
  }
}

export function promenades(shop,m,orn,nav) {
  // Gently graded luminous garden walkways/ramps replace unattested macro staircases
  // (Hadi al-Arwah j.1 p.154: staggered terraced gardens; no Sahih text mentions inter-layer stairs).
  for(const [south,north,rise] of flights) {
    const length=Math.hypot(south-north,rise), slope=Math.atan2(rise,south-north);
    const zMid=(south+north)/2, yMid=grade(zMid);
    for(const [x,width] of stairways) {
      shop.block(m.stone,x,yMid-.12,zMid,width,.24,length+.16,0,0,slope);
      shop.block(m.gold,x,yMid+.008,zMid,.28,.024,length+.08,0,0,slope);
      for(const s of sides) {
        shop.block(m.gold,x+s*(width/2-.24),yMid+.012,zMid,.11,.024,length+.08,0,0,slope);
        const xc=x+s*(width/2-.06);
        nav.wall(xc,zMid,.35,south-north);
        for(const [mat,h,d,w] of [[m.stone,.13,.32,.34],[m.gold,.31,.065,.38]]) {
          shop.block(mat,xc,yMid+h,zMid,w,d,length+.08,0,0,slope);
        }
        for(const end of [south,north]) {
          if(![17,-36,-48,-57].includes(end))orn.lantern(xc,grade(end),end);
        }
      }
    }
  }
  for(const b of bridges) {
    const {x,z,half,breadth,alongX}=b;
    const pos=(u,v,h)=>alongX ? [x+u,grade(z)+h,z+v] : [x-v,grade(z)+h,z+u];
    const path=(v,h)=>seq(32,t=>{
      const u=half*(2*t-1);
      return new V(...pos(u,v,archY(b,u)+h));
    });
    const deck=seq(32,t=>{
      const u=half*(2*t-1);
      return [-breadth,breadth].map(v=>pos(u,v,.014+archY(b,u)));
    });
    // Top runs across then along. Reverse each row for an upward normal.
    shop.add(m.paving,ribbon(deck.map(row=>row.reverse())));
    const base=deck.map(row=>row.map(([a,y,c])=>[a,y-.248,c]).reverse());
    shop.add(m.stone,ribbon(base));
    for(const s of sides) {
      const v=s*(breadth-.09);
      const face=seq(32,t=>{
        const u=half*(2*t-1), h=archY(b,u);
        const points=[pos(u,s*breadth,h-.235),pos(u,s*breadth,h+.034)];
        return s>0?points:points.reverse();
      });
      shop.add(m.gold,ribbon(face));
      for(const [mat,h,r] of [[m.gold,.124,.103],[m.silver,.89,.076],[m.gold,.98,.062]]) {
        shop.add(mat,tube(path(v,h),r,32,6));
      }
      for(let i=-6;i<=6;i++){
        const u=half*i/6;
        const [a,y,c]=pos(u,v,archY(b,u));
        shop.post(m.stone,a,y+.511,c,i%3?.075:.145,1.04);
        shop.post(m.gold,a,y+.837,c,i%3?.092:.177,.082);
        if(i%3===0)shop.jewel(m.gold,a,y+1.112,c,.125,.19);
      }
    }
  }
}
