import { CanvasTexture } from 'three';

const {sin,cos,PI,hypot}=Math;
export const CYPRESS=0, CEDAR=1, ORCHARD=2, TRAILING=3, SHRUB=4, CANOPY=5;

// Blade length and shoot rise in texels. Aspect is half-width / length.
const sprays={
  [CYPRESS]: {len:46, aspect:.10,  pairs:25, rise:214, density:5.1, tipCount:39},
  [CEDAR]:   {len:54, aspect:.137, pairs:15, rise:127, density:3.7, tipCount:12},
  [ORCHARD]: {len:69, aspect:.242, pairs:10, rise:127, density:2.43,tipCount:12},
  [SHRUB]:   {len:89, aspect:.242, pairs:7,  rise:127, density:2.43,tipCount:12},
  [CANOPY]:  {len:144,aspect:.213, pairs:4,  rise:142, density:2.65,tipCount:6}
};

// Linear, coverage-weighted channels. R is the folded lamina's luminance,
// G is coverage and B picks out flowers (veins on the golden tree). Paint
// complete leaves inside a clear border so no edge of the mesh can clip one.
export function foliageMask(kind) {
  const plume=kind===CYPRESS, cedar=kind===CEDAR, hero=kind===CANOPY;
  const W=plume?384:768, H=plume?1024:768;
  const canvas=document.createElement('canvas');
  canvas.width=W;
  canvas.height=H;
  const ctx=canvas.getContext('2d',{alpha:false});
  ctx.lineCap='round';
  let state=37113+kind;
  const random=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
  const ink=(v,b=0)=>`rgb(${Math.round(255*Math.min(1,v))},255,${b})`;
  function stroke(x,y,cx,cy,u,v,width,color) {
    ctx.beginPath();
    ctx.moveTo(x,y);
    ctx.quadraticCurveTo(cx,cy,u,v);
    ctx.lineWidth=width;
    ctx.strokeStyle=color;
    ctx.stroke();
  }

  // Draw from petiole to apex. The two halves catch different amounts of
  // skylight, with a fine raised midrib and small teeth on the leading edge.
  function blade(x,y,a,len,w,light) {
    const dx=cos(a)*len,dy=sin(a)*len;
    if(Math.min(x,x+dx,W-x,W-x-dx,y,y+dy,H-y,H-y-dy)<w+5)return;
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(a);
    const bow=(random()-.5)*w*.57;
    const fold=random()<.5?1:-1;
    const shade=ctx.createLinearGradient(0,-w*fold,0,w*fold);
    for(const [t,k] of [[0,.65],[.4,.49],[.5,.67],[.54,1.24],[.91,.89],[1,.66]])
      shade.addColorStop(t,ink(light*k));
    ctx.fillStyle=shade;
    ctx.beginPath();
    ctx.moveTo(0,0);
    if(kind===TRAILING) {
      ctx.bezierCurveTo(-.09*len,-.61*w,.18*len,-.89*w,.35*len,-1.08*w);
      ctx.quadraticCurveTo(.4*len,-.54*w,len,0);
      ctx.quadraticCurveTo(.45*len,.57*w,.36*len,1.02*w);
      ctx.bezierCurveTo(.21*len,.75*w,-.07*len,.63*w,0,0);
    } else if(plume || cedar) {
      ctx.bezierCurveTo(.21*len,-1.17*w,.59*len,bow-w,len,0);
      ctx.bezierCurveTo(.66*len,bow+w,.22*len,1.17*w,0,0);
    } else {
      const rim=t=>w*sin(PI*t)**.78*(1.16-.39*t);
      for(const side of [-1,1]) {
        for(let i=1;i<=12;i++) {
          const t=side<0?i/12:1-i/12;
          const tooth=i%2?1.035:.945;
          ctx.lineTo(len*t,bow*sin(PI*t)+side*rim(t)*tooth);
        }
      }
    }
    ctx.fill();
    if(w>6) {
      ctx.lineWidth=1.35;
      ctx.strokeStyle=ink(.43*light);
      ctx.stroke();
      ctx.clip();
      stroke(0,0,.48*len,bow*1.86,len*.92,.22*bow,Math.max(1,w*.081),ink(.21+light,hero?255:0));
      if(w>12) for(let j=1;j<=5;j++)for(const side of [-1,1]) {
        const t=.105*j, b=bow*sin(PI*t);
        stroke(t*len,b,(t+.13)*len,b+side*w*.3,(t+.205)*len,b+side*w*.73*sin(PI*(t+.2)),
          w*.043,ink(.94*light,hero?84:0));
      }
    }
    ctx.restore();
  }

  function blossom(x,y,r) {
    for(let j=0;j<5;j++) {
      const a=j*2*PI/5;
      ctx.fillStyle=ink(.94,255);
      ctx.beginPath();
      ctx.ellipse(x+.55*r*cos(a),y+.55*r*sin(a),r*.59,r*.38,a,0,2*PI);
      ctx.fill();
    }
    ctx.fillStyle=ink(.89,95);
    ctx.beginPath();ctx.arc(x,y,r*.35,0,2*PI);ctx.fill();
  }

  // Opposite or alternating pairs along a bowed shoot. Shorter terminal
  // leaves and an unpaired tip break up the contour of each spray.
  function shoot(x,y,u,v,count,length,aspect,light) {
    const dx=u-x,dy=v-y,a=Math.atan2(dy,dx);
    const curve=(random()-.5)*.49;
    stroke(x,y,x+.5*dx-curve*dy,y+.5*dy+curve*dx,u,v,Math.max(1.7,.053*length),ink(light*.54));
    for(let j=0;j<count;j++) {
      const t=(j+.3+random()*.36)/count;
      const b=2*curve*t*(1-t);
      const side=j%2?1:-1;
      const tilt=a+Math.atan(2*curve*(1-2*t))+side*((plume ? .49 : 1.02)-.42*t+.49*random());
      const len=length*(.76+.44*random())*(1-.28*t*t);
      blade(x+t*dx-b*dy,y+t*dy+b*dx,tilt,len,len*aspect*(.78+.38*random()),
        light*(.49+.57*random()+.18*t));
    }
    blade(u,v,a-Math.atan(2*curve),length*.79,length*aspect*.72,light);
    if((kind===ORCHARD||kind===SHRUB||kind===TRAILING) && random()<(kind===ORCHARD ? .33 : .11))
      blossom(u,v,length*(.14+.065*random()));
  }

  if(kind===TRAILING) {
    // The shader turns these growing tips down over the lip of the bank.
    for(let j=0;j<16;j++) {
      const x=51+j*44+random()*12;
      const h=H*(.19+.7*random());
      shoot(x,H-32,x+sin(j*7)*29,H-h,Math.ceil(h/18),62,.46,.57+.38*random());
    }
  } else {
    const {len,aspect,pairs,rise,density,tipCount}=sprays[kind];
    const root=H-17,tip=len*.95;
    const axis=t=>W*(.5+.058*sin(5*t));
    // The dark inner fans sit behind a lighter, asymmetric outer spray.
    for(const layer of [0,1]) {
      ctx.beginPath();
      ctx.moveTo(axis(0),root);
      for(let j=1;j<=24;j++)ctx.lineTo(axis(j/24),root+(tip-root)*j/24);
      ctx.strokeStyle=ink(.29);
      ctx.lineWidth=hero?7:4;
      ctx.stroke();
      for(let j=0;j<pairs;j++)for(const side of [-1,1]) {
        const t=.035+.87*(j+(side>0 ? .4 : 0)+.32*random())/pairs;
        const y=root+(tip-root)*t;
        const spread=(plume?1-t**1.8:sin(PI*(.22+.78*t))**.67);
        // Leave room for the whole terminal bud even where the stem bows.
        const room=(side<0?axis(t):W-axis(t))-.42*len-8;
        const reach=Math.min(room,(W*.47-len*.65)*spread*(layer ? .57+.53*random() : .27+.49*random()));
        const lift=rise*(.62+.65*random())*(1-.61*t);
        const u=axis(t)+side*reach, v=Math.max(tip,y-lift);
        const size=len*(layer?1:.79)*(.88+random()*.22);
        const count=Math.ceil(hypot(reach,y-v)*density/size);
        shoot(axis(t),y,u,v,count,size,aspect,(layer ? .66 : .36)+.21*random()+.11*t);
      }
    }
    shoot(axis(.62),root+.62*(tip-root),axis(1),tip,tipCount,len,aspect,.96);
  }
  const texture=new CanvasTexture(canvas);
  texture.anisotropy=4;
  return texture;
}

// Only dither the subpixel transition on single-sample HDR targets. A
// fixed 0.5 discard here would undo the derivative filter entirely.
export const leafCutout=/* glsl */`
  float leafCoverage(float field,bool singleSample) {
    float band=clamp(.54*fwidth(field),.025,.29);
    float alpha=smoothstep(-band,band,field);
    if(singleSample) {
      float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      if(alpha<.12+.76*noise) discard;
      return 1.;
    }
    if(alpha<=0.) discard;
    return alpha;
  }
`;
