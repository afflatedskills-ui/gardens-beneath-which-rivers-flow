import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { gardenPebbles } from './valleyTerrain.js';
import { flowNoise, optics } from '../core/waterOptics.js';
import { valleyFog } from '../core/vistaAtmosphere.js';
import { vistaShade } from '../core/vistaLight.js';
import { vistaBatch } from './vistaBatch.js';
import { V, ribbon } from './valleyCraft.js';
import { channel, flights, grade, plantingMargin, gateWidth, rillZ, sections, springs, sources, fallsZ } from './valleyPlan.js';
const {PI,abs}=Math;

const liquids=[
  {
    name:'Water',speed:1.02,ior:1.333,slope:.117,roughness:.18,
    surface: /* glsl */`
      float focus=caustics(detail+.31*slope,t,px);
      vec3 through=exp(-vec3(4.6,1.51,.96)*depth);
      vec3 c=bed*through*(.97+.53*focus)+vec3(.004,.235,.306)*(1.-through);
      c+=vec3(.11,.47,.45)*focus;
      c=mix(c,sky,min(.78*F,.52))+sunlight*(.79*shine+.39*spark+.16*streak);
    `
  },{
    name:'Milk',speed:.53,ior:1.35,slope:.036,roughness:.38,
    surface: /* glsl */`
      // Multiple scattering extinguishes the bed. Only broad folds and a
      // soft, warm backlight travel through the opaque cream.
      float fold=4.3*q.x+1.5*sin(1.54*q.y+2.*q.x)+.67*eddy;
      float silk=sin(fold+1.14*eddy)*band(2.,px);
      float rim=pow(1.-clamp(dot(n,V),0.,1.),2.);
      float scatter=pow(max(0.,dot(-L,normalize(V-.62*n))),3.);
      vec3 c=vec3(1.36,1.06,.635)*(.77+.12*dot(n,L)+.111*silk+.046*sin(2.2*fold+eddy));
      c+=vec3(.24,.22,.18)*rim+vec3(.4,.305,.18)*scatter;
      c=mix(c,sky,.17*F)+sunlight*.28*shine;
    `
  },{
    // Q 37:45–46 · bayda'. Low, nearly neutral absorption leaves the
    // crimson stones visible under a moving field of white caustics.
    name:'Wine',speed:.82,ior:1.365,slope:.078,roughness:.114,
    surface: /* glsl */`
      float focus=caustics(detail+.36*slope,t,px);
      float flash=pow(clamp(focus,0.,1.),3.);
      vec3 through=exp(-vec3(.29,.24,.17)*depth);
      vec3 pearl=mix(vec3(.87,.95,1.),vec3(1.,.93,.99),.5+.5*sin(phase+3.*eddy));
      vec3 c=bed*through*(.91+.4*focus)+vec3(1.12,1.17,1.27)*(1.-through);
      c=mix(c,vec3(1.17,1.22,1.32)+sky*.19,.62*F);
      c+=pearl*(.051+.48*focus+.28*streak+1.29*flash+2.25*spark+1.32*shine);
    `
  },{
    name:'Honey',speed:.196,ior:1.49,slope:.063,roughness:.207,
    surface: /* glsl */`
      vec2 viscous=detail;
      float focus=caustics(viscous+.37*slope,t*.91,px);
      float folds=cos(4.1*q.x+2.7*sin(2.2*q.y+q.x)+3.2*eddy);
      float path=depth*(.96+.22*folds);
      vec3 through=exp(-vec3(1.33,5.2,16.)*path);
      vec3 c=bed*through+vec3(.42,.131,.001)*(1.-through);
      c+=vec3(.84,.36,.012)*(.81*focus+.61*exp(-3.*path)+.105*folds);
      c=mix(c,sky,.56*F)+sunlight*(.49*shine+.42*spark+.18*streak);
    `
  },{
    name:'Kafur',speed:1.02,ior:1.333,slope:.117,roughness:.18,
    surface: /* glsl */`
      float focus=caustics(detail+.31*slope,t,px);
      vec3 through=exp(-vec3(1.15,.62,.42)*depth);
      vec3 c=bed*through*(.97+.53*focus)+vec3(.58,.86,.88)*(1.-through);
      c+=vec3(.42,.62,.64)*focus;
      c=mix(c,sky,min(.78*F,.52))+sunlight*(.79*shine+.39*spark+.16*streak);
    `
  }
];

const salsabil={
  name:'Water',speed:.86,ior:1.333,slope:.071,roughness:.15,
  surface: /* glsl */`
    float focus=caustics(detail+.21*slope,t,px);
    vec3 through=exp(-vec3(.82,.65,.48)*depth);
    vec3 c=bed*through+vec3(.98,.89,.71)*(1.-through);
    vec2 cell=7.*q+eddy;
    float bubble=exp(-74.*dot(fract(cell)-.5,fract(cell)-.5));
    float fizz=bubble*smoothstep(.51,.85,haze(floor(cell)))*band(14.,px);
    c+=vec3(.92,.88,.72)*focus+vec3(1.23,1.17,1.05)*fizz;
    c=mix(c,sky,min(.78*F,.52))+sunlight*(.67*shine+.33*spark);
  `
};

// UVs measure metres across and along the current, including terrace drops.
// bankFrame holds lateral slope and the two independent shore distances.
function liquid({name,speed,ior,slope,roughness,surface},time,light,across=new V(1,0,0)) {
  return new T.ShaderMaterial({
    name, uniforms:{waterSky:light.waterSky??{value:null},time,vistaTime:time,speed:{value:speed},ior:{value:ior},wave:{value:slope},
      gloss:{value:roughness},across:{value:across},...light.uniforms},
    vertexShader: /* glsl */`
      attribute vec3 bankFrame;
      attribute vec2 phaseOffset;
      varying vec2 flow;
      varying vec3 banks;
      varying vec3 p, up;
      void main(){
        flow=uv+phaseOffset;
        banks=bankFrame;
        p=(modelMatrix*vec4(position,1.)).xyz;
        up=mat3(modelMatrix)*normal;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader: /* glsl */`
      uniform sampler2D waterSky;
      // Three's PMREM packs four face heights into its cube-UV atlas.
      #define ENVMAP_TYPE_CUBE_UV
      #define CUBEUV_TEXEL_WIDTH (1./float(textureSize(waterSky,0).x))
      #define CUBEUV_TEXEL_HEIGHT (1./float(textureSize(waterSky,0).y))
      #define CUBEUV_MAX_MIP (log2(float(textureSize(waterSky,0).y)) - 2.)
      #include <cube_uv_reflection_fragment>
      uniform float time, speed, ior, wave, gloss;
      uniform vec3 across;

      varying vec2 flow;
      varying vec3 banks;
      varying vec3 p, up;
      ${optics}
      ${valleyFog}
      ${vistaShade}
      void main(){
        vec3 eye=cameraPosition-p, V=normalize(eye);
        vec3 L=normalize(vec3(-.54,.79,-.31));
        float px=max(length(dFdx(p)),length(dFdy(p)));
        float t=time*speed*(abs(p.x)>34. && p.z< -64.?1.46:1.);
        vec3 N=normalize(up);
        vec3 along=normalize(cross(across,N)+across*banks.x);
        vec3 right=cross(N,along);
        float edge=max(0.,min(banks.y,banks.z));
        float gap=edge;
        float wet=(1.-smoothstep(.0006,.005+.48*px,gap))*.009/(.009+.36*px);
        float meniscus=exp(-39.*gap);
        vec2 curl=vec2(sign(banks.z-banks.y),0.);
        vec2 q=flow;
        // Anchor fine ripples to metres, as for the world-space gravel.
        // Bounded displacement keeps the inner bend from folding over.
        vec2 detail=p.xz-along.xz*(.17*sin(1.8*t)+.08*sin(.91*t));
        float speedUp=1.+.9*abs(N.z);
        q.y-=t;
        vec2 crossFlow=mat2(.8,.6,-.6,.8)*detail+vec2(.23,-.59)*t;
        float eddy=haze(detail*3.7)+.61*haze(crossFlow*4.8);
        float phase=7.*q.y+1.7*sin(6.5*q.x+eddy)+2.8*eddy;
        vec2 slope=vec2(cos(9.7*q.x+1.86*eddy+1.28*sin(phase*.56)),sin(phase));
        slope+=.52*sin(13.*crossFlow+2.64*eddy+phase*.28)*band(3.,px);
        slope+=(vec2(haze(detail*16.),haze(crossFlow*18.))-.5)*1.29*band(18.,px);
        slope*=wave*speedUp*band(1.43,px);
        slope+=.22*meniscus*curl;
        vec3 n=normalize(N+right*slope.x+along*slope.y);
        float depth=(.295-.135*exp(-4.*edge)+.113*(eddy-.72)+.28*slope.y)
                    /max(.56,dot(-N,refract(-V,n,1./ior)));
        depth*=.64;
        vec3 bed=refractedBed(eye,n,1./ior,.078,gap);
        float shine=.5*sunGlint(n,V,L,gloss,.094*wave*wave*(1.-band(18.,px)));
        vec3 R=reflect(-V,n);
        float F=reflectance(pow((ior-1.)/(ior+1.),2.),n,V);
        vec3 sky=reflectSky(R,L);
        if(textureSize(waterSky,0).y>1) {
          vec3 radiance=textureCubeUV(waterSky,R,gloss).rgb;
          sky=mix(sky,.85*radiance,.62);
        }
        // Reflections of the open arcades and their dark reveals.
        float bay=cos(8.*atan(R.x,R.z+.0001)+.77*p.x);
        float arch=mix(smoothstep(.28,.71,bay),.54,smoothstep(.83,.98,R.y));
        sky*=.31+.64*arch;
        sky+=vec3(1.,.763,.377)*exp(-28.*abs(bay-.48))*band(3.,px)*(1.-smoothstep(.68,.91,R.y));
        vec3 sunlight=vec3(1.,.861,.632);
        float ripple=haze(crossFlow*vec2(18.,11.)+eddy);
        float spark=pow(max(0.,.5+.5*sin(1.88*phase+4.6*eddy+1.14*ripple)),17.)*
                    pow(max(0.,.5+.5*cos(21.*crossFlow.x+eddy)),7.)*band(7.,px);
        spark+=.13*pow(max(0.,ripple),9.)*band(18.,px);
        float thread=abs(sin(12.*detail.x+8.*detail.y+3.1*eddy+.83*sin(q.y*2.3)));
        float streak=exp(-16.*thread)*band(4.1,px);
        ${surface}
        c*=1.+.096*(eddy-.76);
        c*=.82+.18*sunAccess(p+N*.13);
        float glisten=clamp(.42+.58*dot(curl,L.xz)+.32*sin(phase),0.,1.);
        float feather=1.-smoothstep(0.,.055+min(.06,px),gap);
        c=mix(c,bed,.78*feather);
        c+=sunlight*(wet*.26+meniscus*.18)*glisten;
        float peak=max(c.r,max(c.g,c.b));
        if(peak>1.) c*=(1.+1.34*(1.-exp((1.-peak)/1.34)))/peak;
        gl_FragColor=vec4(twilightFog(c,p),1.);
      }`
  });
}

// A unit-width jet takes unit time to reach the next shelf. Instance scale
// carries width, vertical drop and the horizontal throw. The same fall-time
// coordinate drives the rippled silhouette and the advected foam.
const vertexShader=/* glsl */`
  uniform float time;
  varying vec2 v;
  varying vec3 wp;
  flat varying float phase, seconds;
  attribute float river;
  flat varying float currentId;
  void main() {
    mat4 m=modelMatrix*instanceMatrix;
    phase=dot(m[3].xz,vec2(.33,.17));
    seconds=sqrt(2.*length(m[1].xyz)/9.81);
    v=uv;
    vec3 p=position;
    currentId=river;
    #ifdef JET
      float s=uv.x-.5, t=1.-uv.y;
      float jet=sin(12.*s+phase);
      p.x=s*(.86+t*.33)+.067*t*jet+.013*sin(time*2.+6.*s-9.*t);
      p.y=-t*(.055+.945*t)+.014*jet+.011*cos(31.*s+phase+time*1.4);
      p.z=t+.091*sin(22.*s+phase)+.052*sin(37.*s+phase+time*2.-7.*t);
    #elif defined(FOAM)
      // Local z is up on a plunge pool. Roll the displaced lip forward
      // into the first few centimetres of the next fall.
      float x=uv.x-.5;
      float ridge=sin(31.*x+phase+time*2.)+.57*sin(59.*x-phase-1.7*time);
      p.z=(.053+.043*ridge)*sin(3.14159*uv.y)-.151*pow(1.-uv.y,4.);
      p.y+=.045*ridge;
    #endif
    wp=(m*vec4(p,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
  }`;

const sheet=/* glsl */`
  float t=1.-v.y;
  float s=v.x+.041*sin(7.*t+phase)+.017*sin(13.*t+v.x*11.+phase-time*.65);
  float clock=t*seconds-time;
  float veil=haze(vec2(8.*s+phase,1.22*clock));
  float edge=1.-smoothstep(.27,.5,abs(s-.5)+.136*(.5-veil));
  float ends=smoothstep(-.017,.06,t+.037*veil)*(1.-smoothstep(.928,1.,t));
  // Carry the river's optics up to its source. Smooth unbroken curtains
  // for milk, wine and honey, with spray confined to the water source.
  if(currentId>.5) {
    float fold=sin(23.*s+3.8*veil+phase+.67*clock);
    float thread=pow(max(0.,.5+.5*fold),9.)*(1.-smoothstep(.06,.28,fwidth(fold)));
    vec3 tint;
    float opacity;
    if(currentId<1.5) {
      tint=vec3(1.4,1.12,.71)*(.82+.14*fold+.22*veil);
      opacity=.98;
    } else if(currentId<2.5) {
      float star=pow(max(0.,sin(31.*clock+83.*s)),7.)*thread;
      tint=vec3(.94,.99,1.08)*(.75+.55*veil+.6*thread+2.25*star);
      opacity=.18+.35*veil+.29*thread;
    } else {
      tint=vec3(1.12,.42,.012)*(.62+.18*fold+.48*veil)+vec3(.87,.51,.13)*thread;
      opacity=.57+.29*veil;
    }
    gl_FragColor=vec4(twilightFog(tint,wp),edge*ends*opacity);
    return;
  }
  float jet=haze(vec2(26.*s+phase,5.1*clock));
  float lace=haze(vec2(58.*s+jet,13.*clock));
  float filterWidth=max(fwidth(s),.21*fwidth(clock));
  lace=mix(lace,.5,smoothstep(.19,.52,filterWidth*38.));
  jet=mix(jet,.5,smoothstep(.19,.52,filterWidth*19.));
  float filigree=haze(vec2(95.*s+jet,24.*clock+veil));
  filigree=mix(filigree,.5,smoothstep(.23,.53,filterWidth*62.));
  float broken=.42*veil+.29*jet+.21*lace+.18*(filigree-.28);
  float impact=smoothstep(.67,.99,t+.12*(jet-.5));
  float crest=1.-smoothstep(.015,.19,t+.09*(veil-.5));
  float foam=smoothstep(.39,.75,broken+.19*impact+.064*lace);
  vec3 color=mix(vec3(.016,.162,.193),vec3(.32,.664,.701),broken);
  color*=.79+.53*filigree;
  color+=vec3(.97,.86,.65)*foam*(.28+.89*lace);
  color+=vec3(.41,.58,.49)*crest*(.33+.67*jet);
  float alpha=edge*(.061+.81*smoothstep(.33,.81,broken)+.11*impact);
  gl_FragColor=vec4(twilightFog(color,wp),min(alpha*ends,1.));
`;

const spray=/* glsl */`
  vec2 q=v*2.-1.;
  vec2 a=vec2(v.x*5.+phase+time*.21,wp.y-time*.69);
  float cloud=.59*haze(a*1.19)+.27*haze(a*3.31)+.14*haze(a*8.91);
  float alpha=1.-smoothstep(.02,1.,length(q)+.57*(.5-cloud));
  float spray=haze(9.4*a+cloud);
  alpha*=.62+.81*smoothstep(.37,.82,cloud+.34*(spray-.5));
  vec3 sun=mix(vec3(.36,.694,.72),vec3(1.42,1.21,.83),v.y);
  if(currentId>.5) {
    sun=plungeTint();
    alpha=min(alpha,1.)*.35;
  }
  gl_FragColor=vec4(twilightFog(sun,wp),alpha*(.107+.51*cloud));
`;

const froth=/* glsl */`
  vec2 q=v*2.-1.;
  float r=length(q);
  float lace=haze(wp.xz*3.51-time*.58);
  float bubbles=haze(wp.xz*10.1+vec2(.69,-1.39)*time);
  bubbles=mix(bubbles,.5,smoothstep(.022,.064,length(fwidth(wp.xz))));
  float wave=sin(21.*r-time*4.+11.6*lace+3.7*bubbles);
  float alpha=1.-smoothstep(.21,.94,r+.49*(lace-.5)+.25*(bubbles-.5));
  vec3 foam=mix(vec3(.059,.55,.52),vec3(1.27,1.34,1.09),.15+.43*lace+.5*bubbles+.26*wave);
  if(currentId>.5) {
    foam=plungeTint()*(.72+.33*lace+.24*bubbles+.12*wave);
    alpha*=.32;
  }
  gl_FragColor=vec4(twilightFog(foam,wp),alpha);
`;

function cascades(group,time) {
  function material(name,source,defines={}) {
    return new T.ShaderMaterial({name,defines,
      transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
      uniforms:{time,vistaTime:time},vertexShader,
      fragmentShader:/* glsl */`
        varying vec2 v;
        varying vec3 wp;
        flat varying float phase, seconds;
        flat varying float currentId;
        uniform float time;
        ${flowNoise}
        ${valleyFog}
        vec3 plungeTint() {
          if(currentId<1.5) return vec3(1.38,1.18,.82);
          if(currentId<2.5) return vec3(1.18,1.24,1.32);
          return vec3(1.12,.58,.08);
        }
        void main() { ${source} }
      `
    });
  }
  const fall=material('Falls',sheet,{JET:1});
  const mist=material('Sunlit spray',spray);
  const foam=material('Plunge pools',froth,{FOAM:1});
  const plane=new T.PlaneGeometry(), water=new T.PlaneGeometry(1,1,18,20);
  const pool=new T.PlaneGeometry(1,1,24,8);
  // The vertex shader sends the sheet forward and down from its lip.
  water.boundingSphere=new T.Sphere(new V(0,-.5,.5),1.23);
  const {place,flush}=vistaBatch(group);

  // Keep each river ID alongside its placement.
  const ids=new Map();
  function stamp(id,geo,...args) {
    if(!ids.has(geo)) ids.set(geo,[]);
    ids.get(geo).push(id);
    place(geo,...args);
  }
  for(const [id,x] of sources.entries()) {
    const h=abs(x)>12?12.4:17.2;
    for(let i=-1;i<=1;i++){
      stamp(id,water,fall,new V(x+i*.96,16.42+h,fallsZ-1.87),i===0?2.97:1.57,h,2.1+i*.31);
      stamp(id,plane,mist,new V(x+i*.82,16.9,fallsZ+.83),3.9,3.27,1,i*.41);
    }
    stamp(id,pool,foam,new V(x,16.47,fallsZ+.29),5.1,3.92,1,0,0,-PI/2);
  }
  for(const [geo,values] of ids)
    geo.setAttribute('river',new T.InstancedBufferAttribute(new Float32Array(values),1));
  for(const mesh of flush()) mesh.renderOrder=mesh.material===mist?2:mesh.material===foam?1:0;
}

// Both banks and the liquid share the exact surveyed edge. A shallow
// pearl bed rolls up to it, except across the open mouths of the forks.
function lining(shop,m,rows,{axis=false,parent,track}={}) {
  const point=(x,y,z,u,v)=>axis ? [z,y,-x,u,v] : [x,y,z,u,v];
  const bed=[],surface=[],frames=new Float32Array(rows.length*9),phases=new Float32Array(rows.length*6);
  let f=0, p=0;
  // Share the main stream's coordinate system across both open throats.
  // Along the island distribute the extra travel gradually so the two
  // phases coincide again at the confluence.
  const distances=[0];
  for(let i=1;i<rows.length;i++){
    const [x,z,,y]=rows[i], [ax,az,,ay]=rows[i-1];
    distances.push(distances[i-1]+Math.hypot(x-ax,z-az,y-ay));
  }
  const start=parent?.[0].distance??0;
  const drift=parent?parent.at(-1).distance-start-distances.at(-1):0;
  for(const [i,[x,z,w,y,edge]] of rows.entries()) {
    const a=rows[Math.max(0,i-1)], b=rows[Math.min(rows.length-1,i+1)];
    const distance=start+distances[i]+drift*T.MathUtils.smoothstep(i/(rows.length-1),.12,.88);
    // Project the survey's horizontal offsets onto the orthonormal
    // cross-section and tangent. Keep the original welded bank vertices.
    const slope=(b[0]-a[0])/Math.hypot(b[1]-a[1],b[3]-a[3]);
    const main=parent?.[i];
    const split=main?T.MathUtils.smoothstep(Math.min(z-rows[0][1],rows.at(-1)[1]-z),2,8):1;
    const tangent=main?T.MathUtils.lerp(main.slope,slope,split):slope;
    const inv=1/Math.hypot(1,tangent);
    const offset=main?(x-main.x)*(1-split):0;
    const arc=main?T.MathUtils.lerp(main.distance,distance,split):distance;
    track?.push({x,slope,distance});
    const lip=s=>edge?.side===s ? edge.scale : 1;
    const profile=[];
    surface.push([-1,0,1].map(s=>{
      const u=s*w*inv;
      // Keep metric UVs intact. Only the phase of the animated pattern
      // needs to reconcile the unequal path lengths at a fork.
      phases[p++]=offset*inv; phases[p++]=arc-distances[i]+tangent*offset*inv;
      frames[f++]=tangent; frames[f++]=(1+s)*w*inv+1-lip(-1); frames[f++]=(1-s)*w*inv+1-lip(1);
      return point(x+s*w,y,z,u,distances[i]+tangent*u);
    }));
    for(const s of [-1,1]) {
      const roll=axis?T.MathUtils.smoothstep(5.45-abs(z),0,.5):lip(s);
      // Project the bed in metres so widening channels never stretch the scan.
      const bankX=x+s*w, floorX=x+s*(w-Math.min(.38,w*.6)*roll);
      const bank=point(bankX,y-.22*(1-roll),z,bankX,z);
      const floor=point(floorX,y-.22,z,floorX,z);
      profile.push(...(s<0?[bank,floor]:[floor,bank]));
    }
    bed.push(profile);
  }
  shop.add(m.bed,ribbon(bed));
  const g=ribbon(surface);
  g.setAttribute('phaseOffset',new T.BufferAttribute(phases,2));
  g.setAttribute('bankFrame',new T.BufferAttribute(frames,3));
  return g;
}

// Trace a circular rim back to the two corners of the rill mouth. The
// straight chord shares its end and centre vertices with the last survey row.
function springPool(shop,m,x) {
  const side=Math.sign(x), angle=Math.asin(1.5/1.58);
  const corner=1.58*Math.cos(angle);
  const lip=Array.from({length:12},(_,i)=>1.55-(1.55-corner)*i/12);
  const edge=lip.map(u=>[u,-1.5]);
  for(let i=0;i<=96;i++){
    const a=angle+(2*PI-2*angle)*i/96;
    edge.push([1.58*Math.cos(a),-1.58*Math.sin(a)]);
  }
  edge.push(...lip.reverse().map(u=>[u,1.5]));
  // Subdivide the flat seam so the interior dome has even angular samples.
  for(let i=1;i<24;i++)edge.push([1.55,1.5-i*.125]);
  if(side<0)edge.reverse();
  const pos=[],uv=[],frames=[],indices=[],bed=[],gravelUV=[];
  function vertex(u,v) {
    const r=Math.hypot(u,v), px=x-side*u;
    // Ease the final millimetre of lift into the flat rill.
    const y=.02+.09*Math.exp(-1.8*r*r)*(1-T.MathUtils.smoothstep(u,1.45,1.55));
    pos.push(px,y,rillZ+v);
    bed.push(px,-.20,rillZ+v);
    gravelUV.push(-rillZ-v,px);
    uv.push(-v,px+5.45);
    const gap=Math.max(0,1.58-r);
    frames.push(0,Math.max(gap,u>0?1.5-v:0),Math.max(gap,u>0?1.5+v:0));
  }
  vertex(0,0);
  const n=edge.length;
  for(let j=1;j<=16;j++)for(let i=0;i<n;i++){
    const [u,v]=edge[i], k=1+(j-1)*n+i, next=i===n-1?k+1-n:k+1;
    vertex(u*j/16,v*j/16);
    indices.push(j===1?0:k-n,next,k);
    if(j>1)indices.push(k-n,next-n,next);
  }
  const g=new T.BufferGeometry();
  g.setIndex(indices);
  g.setAttribute('position',new T.Float32BufferAttribute(bed,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(gravelUV,2));
  g.computeVertexNormals();
  shop.add(m.bed,g.clone());
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.computeVertexNormals();
  g.setAttribute('bankFrame',new T.Float32BufferAttribute(frames,3));
  g.setAttribute('phaseOffset',new T.Float32BufferAttribute(new Float32Array(uv.length),2));
  return g;
}

// Cut the terrain into strips running between banks. There is no second
// floor underneath the bridge soffits and no decal fighting a river face.
export function waterAndLand(group,shop,m,time,light,random,mobile) {
  const {refraction}=m;
  const reaches=liquids.map(()=>[]);
  function stream(geo,profile,across) {
    const mesh=new T.Mesh(geo,liquid(profile,time,light,across));
    mesh.name=mesh.material.name;
    refraction.bind(mesh);
    group.add(mesh);
  }
  const samples=8;
  const range=(a,b,step=1/samples)=>Array.from({length:Math.round((b-a)/step)+1},(_,i)=>a+i*step);
  function adaptiveZ(lo,hi,extraKnots,stepFor) {
    const raw=[lo,hi,...extraKnots].filter(z=>z>=lo-1e-6 && z<=hi+1e-6)
      .map(z=>Math.min(hi,Math.max(lo,z))).sort((a,b)=>a-b);
    const knots=[raw[0]];
    for(let i=1;i<raw.length;i++) if(raw[i]-knots.at(-1)>1e-6) knots.push(raw[i]);
    const out=[knots[0]];
    for(let i=0;i<knots.length-1;i++) {
      const a=knots[i], b=knots[i+1], span=b-a;
      const step=stepFor(a,b,(a+b)/2);
      const count=Math.max(1,Math.ceil(span/step));
      for(let j=1;j<count;j++) out.push(a+span*j/count);
      out.push(b);
    }
    return out;
  }
  const throats=[[-54,-52],[-28,-26],[36,38],[62,64]];
  const forks=[[-54,-26],[36,64]];
  const springCut=[rillZ-1.69,rillZ+1.69];
  const marginCurves=[[26,30],[rillZ-5,rillZ-1.51],[rillZ+1.51,rillZ+5]];
  const inAny=(z,spans)=>spans.some(([a,b])=>z>a && z<b);
  const curvedReaches=[];
  for(let i=0;i<sections.length-1;i++) {
    const a=sections[i], b=sections[i+1];
    if(a[1]!==b[1]||a[2]!==b[2]||a[3]!==b[3]||a[4]!==b[4]) curvedReaches.push([a[0],b[0]]);
  }
  const mainKnots=[
    ...flights.flatMap(([south,north])=>[south,north]),
    ...sections.map(s=>s[0]),
    -89,-68,68,89,
    ...throats.flat(),
    -78,-69,
    ...marginCurves.flat(),
    rillZ-1.69,rillZ-1.5,rillZ+1.5,rillZ+1.69
  ];
  // Continue past the southern threshold into the screen of trees.
  const zRows=adaptiveZ(-80.5,113,mainKnots,(_a,_b,mid)=>{
    if(inAny(mid,throats)||inAny(mid,[springCut])) return 1/samples;
    if(inAny(mid,curvedReaches)||inAny(mid,forks)||inAny(mid,marginCurves)) return .5;
    return 4;
  });
  const zGrades=zRows.map(grade);
  function zIndex(target) {
    let lo=0, hi=zRows.length-1;
    while(lo<=hi) {
      const mid=(lo+hi)>>1, d=zRows[mid]-target;
      if(abs(d)<1e-6) return mid;
      if(d<0) lo=mid+1; else hi=mid-1;
    }
    throw new Error(`Missing zRow knot: ${target}`);
  }
  function zSlice(a,b) {
    const start=zIndex(a), end=zIndex(b)+1;
    return {start,end,zs:zRows.slice(start,end),ys:zGrades.slice(start,end)};
  }
  const tracks=[0,1,2,3].map(id=>zRows.map(z=>channel(id,z)));
  function land(zs,ys,lo,hi,mat) {
    const rows=zs.map((z,i)=>{
      const y=ys[i];
      return [[lo(z,i),y,z],[hi(z,i),y,z]];
    });
    shop.add(mat,ribbon(rows));
  }
  const northPavingRows=adaptiveZ(-89,-80.5,[],()=>4);
  const northPavingGrades=northPavingRows.map(grade);
  land(northPavingRows,northPavingGrades,z=>-gateWidth(z),gateWidth,m.paving);
  const northSandRows=adaptiveZ(-132,-89,[],()=>8);
  const northSandGrades=northSandRows.map(grade);
  const edgeRows=[...northSandRows.slice(0,-1),...northPavingRows.slice(0,-1),...zRows];
  const edgeGrades=[...northSandGrades.slice(0,-1),...northPavingGrades.slice(0,-1),...zGrades];
  const contour=z=>gateWidth(T.MathUtils.clamp(z,-89,89));
  land(northSandRows,northSandGrades,z=>-contour(z),contour,m.sand);
  // Keep boundary vertices welded, even where the stair slope changes.
  land(edgeRows,edgeGrades,()=>-128,z=>-contour(z),m.sand);
  land(edgeRows,edgeGrades,contour,()=>128,m.sand);
  for(let i=0;i<4;i++) {
    const reach=tracks[i];
    const rows=zRows.map((z,k)=>{
      const c=reach[k];
      return [c.x,z,c.w,zGrades[k],{side:c.sign,scale:c.width?Math.min(1,c.island/.48):1}];
    });
    const track=[];
    reaches[i].push(lining(shop,m,rows,{track}));
    for(const [first,last] of i===0||i===3 ? [[-54,-26],[36,64]] : [[-54,-26]]) {
      const {start,end,zs,ys}=zSlice(first,last);
      const r=reach.slice(start,end);
      const split=zs.map((z,k)=>{
        const c=r[k];
        return [c.branch,z,c.width,ys[k],{side:-c.sign,scale:c.width?Math.min(1,c.island/.48):1}];
      });
      const parent=track.slice(start,end);
      reaches[i].push(lining(shop,m,split,{parent}));
      const left=(_,k)=>r[k].x+r[k].sign*r[k].w;
      const right=(_,k)=>r[k].branch-r[k].sign*r[k].width;
      land(zs,ys,i<2?right:left,i<2?left:right,m.paving);
    }
    const c=reach[0];
    shop.block(m.gold,c.x,16.332,-80.5,2*c.w+.5,.34,.2);
  }

  const inside=id=>(z,k)=>tracks[id][k].x-tracks[id][k].sign*tracks[id][k].w;
  const outside=id=>(z,k)=>tracks[id][k].branch+tracks[id][k].sign*tracks[id][k].width;
  for (const side of [-1,1]) {
    const inner=side<0?1:2, outer=side<0?0:3;
    const a=side<0?inside(outer):outside(inner), b=side<0?outside(inner):inside(outer);
    land(zRows,zGrades,a,b,m.paving);
    // Separate runs of sandy planting and paved riverside walks without
    // overlapping horizontal surfaces at their boundaries.
    const strip=(lo,hi,mat)=>{
      const L=(z,k)=>side*lo(z,k), R=(z,k)=>side*hi(z,k);
      land(zRows,zGrades,side<0?R:L,side<0?L:R,mat);
    };
    const bank=(z,k)=>abs(outside(outer)(z,k));
    const path=(z,k)=>Math.max(34,bank(z,k)+1.7);
    const edge=(z,k)=>Math.min(path(z,k)+6,contour(z));
    const grove=(z,k)=>Math.min(bank(z,k)+2,path(z,k));
    strip(bank,grove,m.paving);
    strip(grove,path,m.sand);
    // Directed Kafur channels share the courtyard grade.
    for(const [lo,hi,open] of [[-80.5,-78,false],[-78,-69,true],[-69,113,false]]) {
      const {start,zs,ys}=zSlice(lo,hi);
      const run=(a,b)=>land(zs,ys,(z,k)=>side*(side<0?b:a)(z,k+start),
        (z,k)=>side*(side<0?a:b)(z,k+start),m.paving);
      if(!open) run(path,edge);
      else {
        run(path,()=>35.27);run(()=>36.73,edge);
        reaches[4].push(lining(shop,m,zs.map(z=>[side*36,z,.73,16.5])));
        for(const z of [lo,hi])shop.block(m.gold,side*36,16.33,z,1.94,.344,.18);
      }
    }
    strip(edge,contour,m.sand);
    const near=(z,k)=>abs(inside(inner)(z,k));
    const margin=(z,k)=>Math.min(near(z,k),plantingMargin(z));
    // Cut through the planting surface too, so refraction sees gravel
    // instead of dry ground. Both cut edges hide under the carved rim.
    const cut=z=>Math.sqrt(Math.max(0,1.69**2-(z-rillZ)**2));
    const center=abs(springs[0]);
    strip((z,k)=>cut(z)?center+cut(z):margin(z,k),near,m.sand);
    // A rectangular cross-rill opens in the central terrace.
    for(const [lo,hi] of [[-80.5,rillZ-1.5],[rillZ+1.5,113]]) {
      const {start,zs,ys}=zSlice(lo,hi);
      const l=()=>0;
      const r=(z,k)=>cut(z)?center-cut(z):margin(z,k+start);
      land(zs,ys,side<0?(z,k)=>-r(z,k):l,side<0?l:r,m.paving);
    }
  }
  // Salsabil cross-rill, discharging into the two bubbling spring bowls.
  const xs=range(-5.45,5.45);
  xs[xs.length-1]=5.45;
  const rill=lining(shop,m,xs.map(x=>[-rillZ,x,1.5,.02]),{axis:true});
  const water=mergeGeometries([rill,...springs.map(x=>springPool(shop,m,x))]);
  water.userData.rillVertices=rill.attributes.position.count;
  stream(water,salsabil,new V(0,0,-1));
  // All longitudinal branches of a liquid sample the same HDR snapshot.
  reaches.forEach((parts,id)=>stream(mergeGeometries(parts),liquids[id]));
  cascades(group,time);
  return gardenPebbles(group,m,random,mobile);
}
