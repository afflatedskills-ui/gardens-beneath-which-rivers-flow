import { pbrTexture } from '../core/pbrAssets.js';
import { CYPRESS, CEDAR, ORCHARD, TRAILING, SHRUB, foliageMask, leafCutout } from './foliage.js';
import { limits, bridges, channel, plantingMargin, tree, rillZ } from './valleyPlan.js';
import { lathe, ribbon } from './valleyCraft.js';
import { vistaShade } from '../core/vistaLight.js';
import * as T from 'three';
import { heightFog } from '../core/vistaAtmosphere.js';
import { flowNoise } from '../core/waterOptics.js';

const { sin, cos, PI, hypot } = Math;
const V=T.Vector3;

// Long, irregular fibres on trunks and branches, fading below a pixel.
const woodGrain=/* glsl */`
  float grain(vec3 p) {
    vec2 q=p.xz*18.+vec2(1.,-.64)*p.y;
    float warp=haze(q*.24+p.y*1.37);
    q+=.64*vec2(warp,haze(q*.38-p.y*2.4));
    float fine=haze(q*3.7+2.2*warp);
    float fibre=haze(q*8.3+warp*6.+fine);
    float fissure=smoothstep(.56,.86,fine+.18*fibre);
    return (.74+.59*haze(q+warp)+.43*(fine-.5)+.16*warp)
      *(1.+(.29*(fibre-.5)-.34*fissure)*(1.-smoothstep(.002,.013,length(fwidth(p)))));
  }
`;

const _center=new V(), _radial=new V(), _point=new V(), _across=new V(), _axis=new V();
const _color=new T.Color();

// Transport a circular frame along the spine. Include the collar slope in
// the normals and keep the duplicated UV seam smooth.
function tapered(spine,steps,sides,radius,root=false) {
  const g=new T.TubeGeometry(spine,steps,1,sides);
  const {position,normal}=g.attributes;
  const length=spine.getLength();
  const tangents=g.tangents;
  for(let i=0;i<=steps;i++){
    const t=i/steps;
    spine.getPointAt(t,_center);
    const r=radius(t);
    const lo=Math.max(0,t-.001), hi=Math.min(1,t+.001);
    const slope=(radius(hi)-radius(lo))/((hi-lo)*length);
    const fluteAmp=root ? .057*Math.exp(-9*t) : 0;
    const tangent=tangents[i];
    for(let j=0;j<=sides;j++){
      const k=i*(sides+1)+j;
      _radial.fromBufferAttribute(normal,k);
      const flute=root ? fluteAmp*cos(5*j*2*PI/sides+.7) : 0;
      _point.copy(_center).addScaledVector(_radial,r*(1+flute));
      position.setXYZ(k,_point.x,_point.y,_point.z);
      _radial.addScaledVector(tangent,-slope).normalize();
      normal.setXYZ(k,_radial.x,_radial.y,_radial.z);
    }
  }
  return g;
}

// One indexed prototype per habit. Wood and foliage share the same transform,
// including the displacement of the branch tips in the wind.
function treeGeometry(kind,far) {
  const pos=[], normals=[], uv=[], ao=[], part=[], indices=[];
  const needle=kind===CYPRESS, orchard=kind===ORCHARD;
  function vertex(p,n,u,v,type,light) {
    pos.push(p.x,p.y,p.z);
    normals.push(n.x,n.y,n.z);
    uv.push(u,v);
    ao.push(light);
    part.push(type);
    return ao.length-1;
  }
  const quad=(a,b,c,d)=>indices.push(a,b,c,c,b,d);
  function bough(path,radii,sides,arm=false) {
    if(!far && path.length>2){
      const spine=new T.CatmullRomCurve3(path);
      const radius=new T.CatmullRomCurve3(radii.map((r,i)=>new V(i,r,0)));
      const g=tapered(spine,arm?8:12,arm?6:10,t=>{
        const r=radius.getPoint(spine.getUtoTmapping(t)).y;
        if(arm) return r;
        const collar=needle?0:.026*Math.exp(-(((t-.456)/.104)**2));
        return r*(1+.55*Math.exp(-5*t))+collar;
      },!arm);
      const base=ao.length, {position,normal,uv:coords}=g.attributes;
      for(let i=0;i<position.count;i++){
        const p=new V().fromBufferAttribute(position,i);
        const n=new V().fromBufferAttribute(normal,i);
        const t=coords.getX(i);
        // All arms emerge from the same flared collar. Share its radial
        // normal until each limb separates from the central leader.
        if(!needle){
          const collar=new V(p.x-.083,-.016,p.z-.024);
          const blend=1-T.MathUtils.smoothstep(Math.abs(p.y-.38),.048,.19);
          n.lerp(collar.normalize(),blend).normalize();
        }
        vertex(p,n,coords.getY(i),t,0,.85+.19*p.y);
      }
      for(const index of g.index.array) indices.push(base+index);
      return;
    }
    const axis=path.at(-1).clone().sub(path[0]).normalize();
    const across=new V(0,0,1).cross(axis).normalize();
    const tangent=axis.clone().cross(across);
    for(let i=0;i<path.length;i++) for(let j=0;j<sides;j++) {
      const a=j*2*PI/sides+i*.31;
      const n=across.clone().multiplyScalar(cos(a)).addScaledVector(tangent,sin(a));
      const k=vertex(path[i].clone().addScaledVector(n,radii[i]),n,j/sides,i,0,.61+.12*i);
      const next=k+(j===sides-1?1-sides:1);
      if(i) quad(k-sides,next-sides,k,next);
    }
  }
  // Four shell-like side shoots overlap around a bud, then a fifth
  // unfolds across its crown. The bends are baked into each prototype.
  function cluster(center,w,h,angle,light) {
    const bed=kind===SHRUB;
    const steps=far?1:bed?2:4;
    const rows=far?2:steps;
    for(let i=0;i<5;i++) {
      const phase=angle*3.7+i*2.4, top=i===4;
      const yaw=angle+1.55*i+.26*sin(phase)+(top ? .78 : 0);
      const pitch=(bed?.14:.34)*cos(phase), roll=(bed?.105:.27)*sin(phase+.72);
      const width=(top?1.02:.84)+.082*cos(phase*2);
      for(let j=0;j<=rows;j++)for(let k=0;k<=steps;k++){
        const u=2*k/steps-1,t=j/rows,v=2*t-1;
        const arch=sin(PI*t), ruffle=.074*u*u*sin(phase+t*9+u*3);
        const a=yaw+.23*v*sin(phase+u);
        // Cup the margins towards the stem and twist the rachis outward.
        const side=u*width*(.72+.31*arch)+.19*v*cos(phase);
        // Bed shoots spread sideways. In a tree the tips turn up into
        // the crown so there is no exposed horizontal shelf overhead.
        const spread=bed ? .74*t+.12*arch : .79*t+.32*arch;
        const rise=bed ? (1.44+pitch)*t+.18*t*t : (1.52+.72*pitch)*t+.25*arch;
        const reach=top ? v+.11*arch : .08+spread-.23*side*side-pitch*t*.36+ruffle;
        const lift=(top ? .09+.82*arch-.5*u*u+(.2+.58*pitch)*v :
          -.68+rise-.11*u*u)+roll*u+ruffle;
        const x=reach*cos(a)-side*sin(a), z=reach*sin(a)+side*cos(a);
        const p=center.clone().add(new V(x*w,lift*h,z*w));
        // Turn the outermost leaf tips back up above the planting bed.
        if(bed) p.y=Math.max(.026,p.y+.16*T.MathUtils.smoothstep(hypot(p.x,p.z),.36,.84));
        // Blend each local lobe into the enclosing crown, independent
        // of the direction of the triangles or the side being viewed.
        const n=new V(x+.84*center.x,lift*1.19+.39,z+.84*center.z).normalize();
        const shade=.81+.22*lift+.07*arch+.042*sin(phase);
        const b=vertex(p,n,cos(phase)<0?-u:u,v,1,light*shade);
        if(j&&k)quad(b-steps-2,b-steps-1,b-1,b);
      }
    }
  }
  if(kind===SHRUB) {
    // Six spreading leaders surround a taller heart. Bury their junction
    // and vary the height with radius so adjacent mounds knit together.
    const leaders=far?3:6;
    for(let i=0;i<leaders;i++){
      const a=2*PI*i/leaders+.13*sin(4*i);
      const r=.37+.072*sin(2.4*i);
      const bud=new V(r*cos(a),.47-.85*r+.04*cos(3*i),r*sin(a));
      const size=.42+.053*cos(2.6*i);
      cluster(bud,size,size*.92,a,.73+.085*cos(4*i));
    }
    cluster(new V(.038,.35,-.027),.46,.43,1.17,1.02);
  } else if(kind===TRAILING) {
    for(let j=0;j<=8;j++) for(let k=0;k<=10;k++){
      const t=j/8,u=k/10-.5;
      const bulge=.22*sin(-.63+t*3.19)+.065*sin(14*u+3*t);
      const i=vertex(new V(u,.13-t,bulge),new V(.52*cos(14*u),.86-t,1),2*u,t,1,1-.51*t);
      if(j&&k) quad(i-12,i-11,i-1,i);
    }
  } else if(needle) {
    // Helical whorls hug the leader at the base, then sweep up and away.
    // Each plume wraps partway around the trunk, never through its axis.
    const axis=t=>new V(.051*sin(3.9*t),.12+t*2.32,.027*sin(7*t));
    bough([new V(0,-.14,0),axis(.17),axis(.52),axis(.89)],[.066,.051,.032,.007],far?4:9);
    const tiers=far?4:12;
    for(let j=0;j<tiers;j++) {
      const level=j/tiers, count=far?4:8-Math.floor(3.6*level);
      for(let k=0;k<count;k++) {
        const phase=j*2.39996+2*PI*k/count;
        const tuft=sin(phase*5+j*1.27);
        const base=level+(.32*tuft+.45*k/count)/tiers;
        const length=(far ? .56 : .282)*(1-.29*level)*(.95+.14*cos(phase*3));
        // A shorter, oblique lateral grows out of each main plume.
        // It carries the feathery contour around a grazing view.
        for(let fork=0;fork<(far?1:2);fork++) {
          const cols=far?2:fork?1:2, rows=far||fork?2:3;
          const turn=k%2?1:-1;
          for(let b=0;b<=rows;b++)for(let c=0;c<=cols;c++) {
            const u=2*c/cols-1,v=b/rows, h=fork ? .31+.58*v : v;
            const t=base+(Math.min(1.01-base,length)-.013*u*u)*h;
            const span=fork?3.2:far?6.1:4.97;
            const a=phase+u*span/count+.42*h+.115*sin(4*h+phase)+fork*turn*.48*v;
            const taper=(1-.18*t)*Math.max(.022,1-Math.max(0,t)**1.55)**.78;
            const flare=.28+.71*h+.305*sin(PI*h);
            const curl=.12*u*sin(phase+5*h)+.052*sin(8*h+3*u+phase)+fork*.14*u*turn;
            const r=.334*taper*flare*(1+.124*tuft+curl);
            const p=axis(t).add(new V(r*cos(a),.029*u*sin(phase+4*h),r*sin(a)));
            const n=new V(cos(a),.14+.44*h+.52*t,sin(a)).normalize();
            const i=vertex(p,n,tuft<0?-u:u,v,1,.49+.54*h+.19*t+.14*tuft);
            if(b&&c)quad(i-cols-2,i-cols-1,i-1,i);
          }
        }
      }
    }
  } else {
    const fork=new V(.094,.41,.028);
    if(far) bough([new V(0,-.32,0),fork,new V(.04,1.25,.08)],[.133,.081,.021],4);
    else bough([new V(0,-.32,0),new V(-.031,.09,0),fork,new V(-.06,.74,0),new V(.04,1.25,.08)],
      [.148,.116,.079,.054,.021],10);
    for(let i=0;i<5;i++){
      const a=i*2.4;
      const spread=(orchard ? .36 : .59)+.088*cos(i*4);
      const tip=new V(spread*cos(a),.82+.095*i,spread*sin(a));
      const elbow=tip.clone().multiplyScalar(.59).add(new V(.09*sin(i),.048,.054));
      if(!far) bough([new V(.033,.235,.014),
        new V(.077+.022*cos(a),.345,.024+.022*sin(a)),elbow,tip],
        [.039,.066,.034,.012],14,true);
      cluster(tip,orchard ? .51 : .67,orchard ? .42 : .339,a,.68+.064*i);
    }
    cluster(new V(.024,1.42,.083),orchard ? .59 : .775,orchard ? .45 : .37,1.16,1.12);
  }
  const geometry=new T.BufferGeometry();
  for(const [name,data,size] of [['position',pos,3],['normal',normals,3],['uv',uv,2],['aAo',ao,1],['aPart',part,1]])
    geometry.setAttribute(name,new T.Float32BufferAttribute(data,size));
  geometry.setIndex(indices);
  return geometry;
}

const varyings = /* glsl */`
  varying vec3 wp, crownNormal, tint;
  varying vec2 blade;
  varying float ao, part;
  flat varying float seed;
`;

function treeMaterial(kind,time,{fog=heightFog,sun='12.,19.,6.',light}) {
  const night=fog===heightFog;
  const mask=foliageMask(kind);
  const material=new T.ShaderMaterial({
    name:['Cypresses','Ancient cedars','Orchards','Hanging gardens','Low myrtle'][kind],
    side:T.DoubleSide, depthWrite:true, alphaToCoverage:true,
    uniforms:{...light.uniforms,time,vistaTime:time,foliage:{value:mask},singleSample:{value:true}},
    defines:{HABIT:kind},
    vertexShader: /* glsl */`
      uniform float time;
      attribute float aAo, aPart;
      ${varyings}
      void main(){
        mat4 m=modelMatrix*instanceMatrix;
        wp=(m*vec4(position,1.)).xyz;
        float phase=dot(m[3].xz,vec2(.49,.31));
        float breeze=phase+time*1.17+.42*sin(time*.74+phase*.3);
        float bend=pow(max(0.,position.y),1.52);
        #if HABIT == 3
          bend=uv.y*uv.y;
        #endif
        wp.xz+=vec2(.024,.014)*bend*(sin(breeze)+.28*sin(time*2.1+wp.z));
        mat3 basis=mat3(m);
        crownNormal=basis*(normal/vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2])));
        blade=uv;
        ao=aAo;
        part=aPart;
        seed=fract(dot(m[3].xz,vec2(.135,.314)))*38.;
        tint=instanceColor;
        gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
      }`,
    fragmentShader: /* glsl */`
      uniform bool singleSample;
      uniform sampler2D foliage;
      ${varyings}
      ${flowNoise}
      ${woodGrain}
      ${fog}
      ${vistaShade}
      ${leafCutout}
      float octave(vec2 p) {
        float span=max(length(dFdx(p)),length(dFdy(p)));
        return (haze(p)-.5)*(1.-smoothstep(.21,.5,span));
      }
      void main(){
        vec2 p=blade+seed;
        #if HABIT == 0
          p*=vec2(.69,3.3);
        #endif
        float clump=octave(p*2.1);
        float twig=octave(p*vec2(5.,6.)+.63*clump);
        float shape=.86*clump+.63*twig;
        vec2 st=blade*.5+.5;
        #if HABIT == 0
          st.y=blade.y;
        #elif HABIT == 3
          st.y=1.-blade.y;
        #endif
        st.x=mix(st.x,1.-st.x,step(.5,fract(seed)));
        vec3 spray=texture2D(foliage,st).rgb;
        float leaf=spray.r/max(spray.g,.11);
        float field=spray.g-.43+.13*shape;
        float coverage=leafCoverage(part<.5?1.:field,singleSample);
        vec3 N=normalize(crownNormal), V=normalize(cameraPosition-wp);
        vec3 L=normalize(vec3(${sun}));
        float wrapped=clamp((dot(N,L)+.36)/1.36,0.,1.);
        float transmit=pow(clamp(dot(-V,L),0.,1.),3.);
        float rim=pow(1.-abs(clamp(dot(V,N),-1.,1.)),2.)*smoothstep(-.21,.72,N.y);
        float light=.26+1.04*wrapped+.085*N.y;
        vec3 edge=vec3(${night?'.068,.168,.294':'.276,.287,.071'});
        float dapple=clamp(.86+2.17*(leaf-.46)+.46*shape,.14,1.95);
        vec3 leaves=tint*light*dapple;
        float sunlit=smoothstep(.48,.97,leaf+.18*shape);
        leaves+=edge*((rim*(.071+.24*wrapped)+transmit*(.09+.24*rim+.14*leaf))*(.4+.72*leaf)
                      +(.48*wrapped+.068)*sunlit);
        #if HABIT >= 2
          float blossom=smoothstep(.032,.45,spray.b);
          vec3 petals=mix(vec3(1.,.39,.104),vec3(1.,.91,.57),fract(seed));
          leaves+=petals*blossom*(.46+1.28*wrapped)*${kind===SHRUB?'.19':night?'.26':'.8'};
        #endif
        #if HABIT == 0
          leaves*=.62+.29*blade.y;
        #endif
        // Deepen the lower garden without changing the summit orchards.
        float glade=smoothstep(27.,43.,wp.z)*(1.-smoothstep(76.,91.,wp.z));
        leaves*=mix(vec3(1.),vec3(.41,.68,.79),glade);
        vec3 wood=vec3(0.);
        if(part<.5){
          vec3 woodBase=vec3(${night?'.22,.16,.07':'.76,.52,.17'});
          float spec=pow(max(dot(N,normalize(L+V)),0.),26.);
          wood=woodBase*(.38+.78*wrapped)+vec3(1.,.84,.46)*spec*${night?'.35':'.68'};
          wood*=mix(grain(wp),1.,smoothstep(6.,22.,length(cameraPosition-wp)));
          float sheen=pow(1.-abs(clamp(dot(V,N),-1.,1.)),3.);
          wood+=vec3(.26,.135,.046)*sheen*(.18+.82*wrapped);
        }
        float exposure=sunAccess(wp+.21*L);
        vec3 color=(part<.5?wood:leaves)*ao;
        color*=mix(vec3(.46,.58,.631),vec3(1.17,1.16,1.06),exposure);
        gl_FragColor=vec4(twilightFog(color,wp),coverage);
      }`
  });
  material.addEventListener('dispose',()=>mask.dispose());
  return material;
}

const dayColors=[
  [0x0b402c,0x12613e,0x264c28],[0x14573c,0x3c742e,0x0c462b,0x076246],
  [0x549337,0x2a5a26,0x489343,0x1a7138],[0x16543b,0x216233,0x398838],
  [0x388851,0x1f5328,0x2a6531]
];
const nightColors=[
  [0x0b393a,0x144438,0x123a42],[0x32594a,0x3e755c,0x225c52,0x477968],
  [0x918755,0x79955b,0x7f9d71],[0x175a4c,0x386744,0x427c55],
  [0x447158,0x316551,0x226256]
];

export function groves(group,time,random,palette) {
  const colors=palette.fog===heightFog?nightColors:dayColors;
  const batches=colors.map(()=>[]);
  function tree(p,h,kind) {
    const spread=h*(.84+.31*random());
    batches[kind].push({p,scale:new V(spread,h,spread),yaw:random()*2*PI});
  }
  function spill(p,yaw,width,drop) {
    batches[TRAILING].push({p,yaw,scale:new V(width,drop,Math.min(width,drop))});
  }
  function shrub(p,h) {
    const yaw=p.x*.94+p.z*.73;
    batches[SHRUB].push({p,scale:new V(1.17*h,.82*h,h),yaw});
  }
  const occupied=new Set();
  // Sample real transformed vertices and use the inverse-transpose on
  // nonuniformly scaled blocks. Only the sunlit treads can support trees.
  function ridge(cliffs,{minRadius,scale=1,samples=96,exclude,floor=-.8,ivy=true}) {
    const matrix=new T.Matrix4(), normals=new T.Matrix3(), n=new V();
    const {position,normal}=cliffs.geometry.attributes;
    for(let i=0;i<cliffs.count;i++){
      cliffs.getMatrixAt(i,matrix);
      normals.getNormalMatrix(matrix);
      for(let j=0;j<samples;j++){
        const k=Math.floor(random()*position.count);
        if(n.fromBufferAttribute(normal,k).applyNormalMatrix(normals).y<.5) continue;
        const p=new V().fromBufferAttribute(position,k).applyMatrix4(matrix);
        if(p.y<floor || hypot(p.x,p.z)<minRadius || exclude?.(p)) continue;
        const cell=Math.round(p.x/1.94)+','+Math.round(p.z/1.94)+','+Math.round(p.y/5);
        if(occupied.has(cell)) continue;
        occupied.add(cell);
        const h=scale*(1.01+random()*1.54);
        const kind=random()<.4?CYPRESS:random()<(p.y<14 ? .26 : .11)?ORCHARD:CEDAR;
        tree(new V(p.x-.14*n.x,p.y-.036,p.z-.14*n.z),h,kind);
        if(ivy && n.y<.88 && random()<.72) {
          const yaw=Math.atan2(n.x,n.z);
          spill(p.clone().addScaledVector(n,-.039),yaw,1.45+h,.64+random()*2.9);
          shrub(p,.52*h);
        }
      }
    }
  }
  function finish() {
    batches.forEach((instances,kind)=>{
      if(!instances.length) return;
      const material=treeMaterial(kind,time,palette);
      // The distance bands are fixed in world space. There is no change
      // of prototype in motion, and all instances share the same material.
      const bands=[[],[]];
      const matrix=new T.Matrix4(), tint=new T.Color();
      instances.forEach((instance,i)=>{
        const {p}=instance;
        // Keep the entire survey and the tree line behind both end gates
        // at full detail. Only the outlying ridges use the coarse mesh.
        const far=kind!==TRAILING && (Math.abs(p.x)>limits.x || Math.abs(p.z)>limits.z+7);
        instance.color=colors[kind][i%colors[kind].length];
        instance.light=.77+.55*random();
        bands[Number(far)].push(instance);
      });
      bands.forEach((rows,far)=>{
        if(!rows.length) return;
        const grove=new T.InstancedMesh(treeGeometry(kind,far),material,rows.length);
        grove.name=material.name;
        rows.forEach(({p,scale,yaw,color,light},i)=>{
          matrix.makeRotationY(yaw).scale(scale).setPosition(p);
          tint.setHex(color).multiplyScalar(light);
          grove.setMatrixAt(i,matrix);
          grove.setColorAt(i,tint);
        });
        grove.onBeforeRender=renderer=>{
          material.uniforms.singleSample.value=(renderer.getRenderTarget()?.samples ?? 0)===0;
        };
        group.add(grove);
      });
    });
  }
  return {tree,spill,shrub,ridge,finish};
}

// Slim the stem end and let the Talh curve away from the rachis. Transform
// the sphere normals analytically so the longitude seam and poles stay smooth.
function fruitProfile(radius,taper,bend=0) {
  const g=radius<.08 ? new T.SphereGeometry(radius,8,6) : new T.SphereGeometry(radius,10,8);
  const {position:p,normal:n}=g.attributes;
  for(let i=0;i<p.count;i++) {
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i),t=y/radius;
    const scale=1-taper*t;
    p.setXYZ(i,x*scale+radius*bend*(1-t*t),y,z*scale);
    _radial.fromBufferAttribute(n,i);
    _radial.y=t*scale+taper*(1-t*t)+2*bend*t*_radial.x;
    _radial.normalize();
    n.setXYZ(i,_radial.x,_radial.y,_radial.z);
  }
  return g;
}

function orchardLeaf(m,name,options) {
  const leaf=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.59,...options});
  leaf.customProgramCacheKey=()=>'v14-orchard-leaf';
  leaf.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec2 leafUV;\n'+shader.vertexShader
      .replace('#include <begin_vertex>','#include <begin_vertex>\nleafUV=uv;');
    shader.fragmentShader='varying vec2 leafUV;\n'+shader.fragmentShader
      .replace('#include <color_fragment>',`
        #include <color_fragment>
        float u=abs(leafUV.x), v=leafUV.y;
        float aa=max(.01,fwidth(leafUV.x));
        float mid=(1.-smoothstep(.014,.042+aa,u))*.044/(.044+aa);
        float veins=abs(fract(10.*v-1.35*u)-.5);
        float rib=(1.-smoothstep(.01,.075,veins))*(1.-smoothstep(.01,.052,fwidth(v)));
        diffuseColor.rgb*=.48+.52*v+.15*rib+.22*u;
        diffuseColor.rgb+=vec3(.04,.18,.08)*mid;
      `);
  };
  return m.shade(leaf,name);
}

function branchBuilder(wood) {
  return function branch(add,path,r,end,n=8) {
    const spine=new T.CatmullRomCurve3(path);
    const root=r>.1;
    const sides=root?16:r>.06?8:5;
    const steps=root?16:r>.06?Math.min(n,10):n;
    spine.arcLengthDivisions=Math.max(24,steps*4);
    add(wood,tapered(spine,steps,sides,t=>T.MathUtils.lerp(r,end,t)
      +r*(root?.52:.34)*Math.exp(-11*t),root));
    return spine;
  };
}

const BLADE_STEPS=4, BLADE_VERTS=(BLADE_STEPS+1)*3, BLADE_IDX=BLADE_STEPS*2*6;

// A tapered woody spray and a folded blade share the same endpoints with
// their fruit. The extra orchard trees stand in the beds, off the promenade.
function ladenBoughs(shop,m,nav,wood,grade) {
  const up=new V(0,1,0);
  const leaf=orchardLeaf(m,'Mudhammatan • orchard leaf',{vertexColors:true,roughness:.68});
  const skin=new T.MeshStandardMaterial({roughness:.56,vertexColors:true});
  skin.customProgramCacheKey=()=>'v14-fruit-skin';
  skin.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 q=vVistaWorld*vec3(35.,29.,47.);
      float fleck=sin(q.x+sin(2.4*q.z))*cos(q.y-q.z);
      float wax=pow2(1.-saturate(dot(normal,normalize(vViewPosition))));
      outgoingLight+=diffuseColor.rgb*(.158+.11*fleck+.095*wax);
      #include <opaque_fragment>
    `);
  };
  m.shade(skin,'Pomegranate and date skins');
  function paint(g,tint,falloff=0) {
    const {position,uv}=g.attributes, n=position.count;
    _color.set(tint);
    const r=_color.r, gr=_color.g, b=_color.b;
    const data=new Float32Array(n*3);
    if(falloff){
      for(let i=0,o=0;i<n;i++,o+=3){
        const k=1-falloff*uv.getY(i);
        data[o]=r*k; data[o+1]=gr*k; data[o+2]=b*k;
      }
    }else{
      for(let i=0,o=0;i<n;i++,o+=3){
        data[o]=r; data[o+1]=gr; data[o+2]=b;
      }
    }
    g.setAttribute('color',new T.BufferAttribute(data,3));
    return g;
  }
  const branch=branchBuilder(wood);
  function bladeBatch(count) {
    const pos=new Float32Array(count*BLADE_VERTS*3);
    const uv=new Float32Array(count*BLADE_VERTS*2);
    const col=new Float32Array(count*BLADE_VERTS*3);
    const idx=new Uint16Array(count*BLADE_IDX);
    let vertBase=0, idxOff=0;
    function push(at,dir,w,droop,tint,twist=0) {
      _across.crossVectors(up,dir).normalize();
      _axis.copy(dir).normalize();
      _across.applyAxisAngle(_axis,twist);
      _color.set(tint);
      const r=_color.r, gr=_color.g, b=_color.b;
      const ax=at.x, ay=at.y, az=at.z;
      const dx=dir.x, dy=dir.y, dz=dir.z;
      const cx=_across.x, cy=_across.y, cz=_across.z;
      let o=vertBase*3, uo=vertBase*2;
      for(let j=0;j<=BLADE_STEPS;j++){
        const t=j/BLADE_STEPS, s=sin(PI*t), width=w*s**.79;
        const bx=ax+dx*t, by=ay+dy*t-droop*t*t+.35*w*s, bz=az+dz*t;
        const fold=.29*width;
        pos[o]=bx-cx*width; pos[o+1]=by-cy*width-fold; pos[o+2]=bz-cz*width;
        col[o]=r; col[o+1]=gr; col[o+2]=b; o+=3;
        uv[uo++]=-1; uv[uo++]=t;
        pos[o]=bx; pos[o+1]=by; pos[o+2]=bz;
        col[o]=r; col[o+1]=gr; col[o+2]=b; o+=3;
        uv[uo++]=0; uv[uo++]=t;
        pos[o]=bx+cx*width; pos[o+1]=by+cy*width-fold; pos[o+2]=bz+cz*width;
        col[o]=r; col[o+1]=gr; col[o+2]=b; o+=3;
        uv[uo++]=1; uv[uo++]=t;
      }
      for(let j=1;j<=BLADE_STEPS;j++){
        for(let i=1;i<3;i++){
          const k=vertBase+j*3+i;
          idx[idxOff++]=k-4; idx[idxOff++]=k-1; idx[idxOff++]=k-3;
          idx[idxOff++]=k-1; idx[idxOff++]=k;   idx[idxOff++]=k-3;
        }
      }
      vertBase+=BLADE_VERTS;
    }
    function build() {
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.BufferAttribute(pos,3));
      g.setAttribute('uv',new T.BufferAttribute(uv,2));
      g.setAttribute('color',new T.BufferAttribute(col,3));
      g.setIndex(new T.BufferAttribute(idx,1));
      g.computeVertexNormals();
      return g;
    }
    return {push,build};
  }
  const pomegranates=shop.prototype(add=>{
    const trunk=branch(add,[new V(0,-.23,0),new V(.02,1.25,.04),new V(.08,2.55,.05),new V(.05,4.64,.07)],.212,.069,12);
    const leaves=bladeBatch(10*(9*10+4*2));
    // Shared unit pomegranate fruit and 6-sepal crown templates.
    const baseFruit=new T.SphereGeometry(1,12,8).scale(1,1.04,1);
    const fpos=baseFruit.attributes.position;
    for(let i=0;i<fpos.count;i++){
      const x=fpos.getX(i),z=fpos.getZ(i),y=fpos.getY(i),lobe=1+.031*cos(6*Math.atan2(x,z));
      fpos.setXYZ(i,x*lobe,y*(1-.096*y**4),z*lobe);
    }
    baseFruit.computeVertexNormals();
    const fn=baseFruit.attributes.normal;
    for(let row=0;row<=8;row++){
      const a=row*13, b=a+12;
      _radial.fromBufferAttribute(fn,a).add(_point.fromBufferAttribute(fn,b)).normalize();
      fn.setXYZ(a,_radial.x,_radial.y,_radial.z);
      fn.setXYZ(b,_radial.x,_radial.y,_radial.z);
    }
    const rubyFruit=paint(baseFruit.clone(),0xe72039,.32);
    const goldFruit=paint(baseFruit,0xffb316,.32);
    // Six pointed sepals flare around the recessed blossom end.
    const baseCrown=lathe([[.38,-1.17],[.17,-.99],[.21,-.84]],12);
    const cp=baseCrown.attributes.position;
    for(let i=0;i<cp.count;i+=6)cp.setY(i,-1.39);
    baseCrown.computeVertexNormals();
    const rubyCrown=paint(baseCrown.clone(),0x9e1930);
    const goldCrown=paint(baseCrown,0xc06312);
    // Low boughs along the path. Each cluster hangs from a forked stalk.
    for(let j=0;j<10;j++){
      const a=j===0?.018:j===1?-.59:j*2.4;
      const reach=j===0?2.61:j===1?2.48:1.71+.37*cos(8*j);
      const base=trunk.getPointAt(.36+j*.046);
      const tip=new V(reach*cos(a),3.57+.166*j,reach*sin(a));
      const arm=branch(add,[base,new V(.44*tip.x,tip.y-.14,.43*tip.z),
        new V(.71*tip.x,tip.y+.24,.76*tip.z),tip],.087,.024,10);
      for(let k=0;k<9;k++) {
        const t=.24+.092*k,angle=a+(k%2?1:-1)*(.54+.33*cos(k*3.2));
        const origin=arm.getPoint(t);
        const dir=new V(.76*cos(angle),.58+.31*sin(6.9*k+j),.76*sin(angle));
        const twig=branch(add,[origin,origin.clone().addScaledVector(dir,.54).add(new V(0,.17,0)),
          origin.clone().add(dir)],.029,.007,3);
        for(let i=0;i<10;i++) {
          const b=angle+(i%2?1:-1)*(.57+.88*sin(i*7.48)), r=.32+.108*sin(i+j+5*k);
          leaves.push(twig.getPoint(.1*i),new V(r*cos(b),.21+.24*cos(i*6.95+j),r*sin(b)),r*.34,
            .236+.13*sin(2*i),[0x032e1d,0x0a4829,0x032c19,0x185527][(k+i)%4],.89*sin(i*4+j));
        }
      }
      for(let k=0;k<4;k++) {
        const a=k*2.4+j, d=k===0?0:.293;
        const r=.139+.025*cos(k*5+j);
        const center=tip.clone().add(new V(d*cos(a),-.716+.108*k+.043*sin(j*4+k),d*sin(a)));
        const neck=center.clone().add(new V(0,r*.91,0));
        const stem=branch(add,[tip,tip.clone().lerp(neck,.65).add(new V(.064,.066,.028)),neck],.015,.008,3);
        for(const sign of [-1,1])leaves.push(stem.getPoint(.54),
          new V(.29*cos(a+sign),.17,.29*sin(a+sign)),.091,.26,0x22864b,sign*.56);
        const ruby=(j+k)%3!==1;
        add(skin,(ruby?rubyFruit:goldFruit).clone().scale(r,r,r),center.x,center.y,center.z);
        add(skin,(ruby?rubyCrown:goldCrown).clone().scale(r,r,r),center.x,center.y,center.z);
      }
    }
    add(leaf,leaves.build());
  });

  const dates=shop.prototype(add=>{
    const crown=new V(.41,4.19,0);
    const date=fruitProfile(.055,.15).scale(1,1.59,1);
    const datePos=date.attributes.position.array, dateNorm=date.attributes.normal.array;
    const dateUV=date.attributes.uv.array, dateIdx=date.index.array;
    const dv=date.attributes.position.count, di=dateIdx.length, totalDates=5*14*7;
    const dColors=[0xffaf18,0xe37512,0xcc4820,0xffc02b].map(hex=>{
      _color.set(hex);
      const arr=new Float32Array(dv*3);
      for(let i=0,o=0;i<dv;i++,o+=3){
        const k=1-.29*dateUV[i*2+1];
        arr[o]=_color.r*k; arr[o+1]=_color.g*k; arr[o+2]=_color.b*k;
      }
      return arr;
    });
    const allPos=new Float32Array(totalDates*dv*3), allNorm=new Float32Array(totalDates*dv*3);
    const allUV=new Float32Array(totalDates*dv*2), allCol=new Float32Array(totalDates*dv*3);
    const allIdx=new Uint16Array(totalDates*di);
    let dVertBase=0, dIdxOff=0;
    const leaves=bladeBatch(16*24*2);
    const trunk=new T.CatmullRomCurve3([new V(0,-.23,0),new V(-.075,1.2,.12),new V(.16,2.86,.05),crown]);
    add(wood,tapered(trunk,28,14,t=>{
      const flare=.084*Math.exp(-11*t)+.072*T.MathUtils.smoothstep(t,.84,1);
      return (.244-.098*t+flare)*(1+.068*Math.pow(sin(t*88),2));
    },true));
    // A drooping central rib with alternating, individually folded leaflets.
    for(let j=0;j<16;j++) {
      const a=j*2.4, lift=j/16, r=2.91-.75*lift;
      const out=new V(cos(a),0,sin(a)), cross=new V(-sin(a),0,cos(a));
      const frond=t=>crown.clone().addScaledVector(out,t*r)
        .addScaledVector(up,t*(1.81+1.8*lift)-t*t*(2.55-1.66*lift));
      // Overlapping fibrous leaf bases follow the taper into each rib.
      const foot=trunk.getPointAt(.86+.055*lift).addScaledVector(out,.174);
      branch(add,[foot,crown.clone().addScaledVector(out,.21),frond(.14)],.052,.034,4);
      branch(add,[frond(0),frond(.33),frond(.67),frond(1)],.042,.008,7);
      for(let i=0;i<24;i++)for(const s of [-1,1]) {
        const t=.114+.036*i+(s===1?.016:0);
        const len=.84-.58*t*t;
        const dir=out.clone().multiplyScalar(len*(.48+t*.61)).addScaledVector(cross,s*len*.78);
        dir.y=.28+.19*cos(i*.61+j);
        leaves.push(frond(t),dir,.068,len*(.81+.25*sin(i*3+j)),[0x083b26,0x215727,0x0b502e,0x365c21][(j+i)%4],.33*s);
      }
    }
    add(leaf,leaves.build());
    for(let j=0;j<5;j++) {
      const a=j*1.27, r=j===0?1.78:1.09;
      const neck=crown.clone().add(new V(r*cos(a),-.84+.17*sin(j*7),r*sin(a)));
      branch(add,[crown,crown.clone().lerp(neck,.64).add(new V(0,.49,0)),neck],.052,.021,6);
      for(let k=0;k<14;k++){
        const angle=k*2.4, radius=.092+.203*(k/14)**.66;
        const end=neck.clone().add(new V(radius*cos(angle),-.86+.2*sin(k*4+j),radius*sin(angle)));
        const strand=branch(add,[neck,neck.clone().lerp(end,.45).add(new V(.04*cos(angle),0,.04*sin(angle))),end],.009,.005,3);
        for(let i=0;i<7;i++) {
          strand.getPoint(.19+i*.135,_point);
          const px=_point.x, py=_point.y, pz=_point.z;
          const rz=.27*sin(k+i), cz=cos(rz), sz=sin(rz);
          const colSrc=dColors[(j+k+Math.floor(i/3))%4];
          const vo=dVertBase*3;
          for(let v=0;v<dv*3;v+=3){
            const x=datePos[v], y=datePos[v+1], z=datePos[v+2];
            allPos[vo+v]=x*cz-y*sz+px; allPos[vo+v+1]=x*sz+y*cz+py; allPos[vo+v+2]=z+pz;
            const nx=dateNorm[v], ny=dateNorm[v+1], nz=dateNorm[v+2];
            allNorm[vo+v]=nx*cz-ny*sz; allNorm[vo+v+1]=nx*sz+ny*cz; allNorm[vo+v+2]=nz;
          }
          allUV.set(dateUV,dVertBase*2);
          allCol.set(colSrc,vo);
          for(let idx=0;idx<di;idx++) allIdx[dIdxOff+idx]=dateIdx[idx]+dVertBase;
          dVertBase+=dv;
          dIdxOff+=di;
        }
      }
    }
    const datesGeo=new T.BufferGeometry();
    datesGeo.setAttribute('position',new T.BufferAttribute(allPos,3));
    datesGeo.setAttribute('normal',new T.BufferAttribute(allNorm,3));
    datesGeo.setAttribute('uv',new T.BufferAttribute(allUV,2));
    datesGeo.setAttribute('color',new T.BufferAttribute(allCol,3));
    datesGeo.setIndex(new T.BufferAttribute(allIdx,1));
    add(skin,datesGeo);
  });
  for(const [x,z,palm,yaw,scale] of [
    [-5.97,61.2,0,0,1],[5.89,60.34,1,PI,1.03],[-6.1,51.93,1,.4,1],
    [6.24,50.6,0,PI,1.03],[6.1,42.78,1,PI+.42,1.06],[6.7,36.7,0,2.97,1.1],
    [-6.72,35.6,0,.3,1.09],[-14.72,50.1,0,1.88,1.12],[12.1,39.2,1,4,1.24],
    [-12.4,62.2,1,.31,1.07],[12.82,63,0,2.83,1.04],[11.4,74.7,1,PI,1.07],
    [-11.59,75.6,0,.3,1.11]
  ]) {
    if(!nav.free(x,z))continue;
    (palm?dates:pomegranates)(x,grade(z),z,yaw,scale);
    nav.disc(x,z,.27*scale);
  }
}

// Low, thornless fruit trees between the shaded glade and the river walk.
// Elliptic leaves follow a crooked Sidr bough. The broader Talh blades
// droop under their own weight around a hanging cluster of fruit.
export function fruitGrove(shop,m,nav,random,grade) {
  const leaf=orchardLeaf(m,'Sidr leaves',{color:0x063b24});
  const lime=orchardLeaf(m,'Talh leaves',{color:0x20592a});
  const wood=new T.MeshStandardMaterial({color:0xe6b450,metalness:.72,roughness:.72,envMapIntensity:1.15,
    normalMap:pbrTexture('bark_nor_gl.jpg',2),normalScale:new T.Vector2(.78,.78),
    roughnessMap:pbrTexture('bark_rough.jpg',2)
  });
  wood.customProgramCacheKey=()=>'v14-orchard-wood';
  wood.onBeforeCompile=shader=>{
    shader.fragmentShader=flowNoise+woodGrain+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      diffuseColor.rgb*=mix(.84+.28*grain(vVistaWorld),1.,smoothstep(6.,22.,length(vViewPosition)));
    `).replace('#include <opaque_fragment>',`
      float rim=pow(1.-abs(clamp(dot(normalize(vViewPosition),normal),-1.,1.)),2.5);
      outgoingLight+=vec3(.42,.27,.08)*rim;
      #include <opaque_fragment>
    `);
  };
  m.shade(wood,'Orchard wood');
  const fruit=m.shade(new T.MeshStandardMaterial({color:0xffad2f,roughness:.46}),'Orchard fruit');
  ladenBoughs(shop,m,nav,wood,grade);
  const talh=shop.prototype(add=>{
    branchBuilder(wood)(add,[new V(0,-.17,0),new V(-.061,.65,.03),
      new V(-.035,1.93,.04),new V(0,2.97,0)],.245,.136);
    for(let i=0;i<23;i++){
      const a=i*2.39996, r=1.54+random()*.96, b=i/23;
      const blade=new T.PlaneGeometry(1,1,4,12);
      const {position,uv}=blade.attributes;
      for(let j=0;j<position.count;j++) {
        const u=uv.getX(j)*2-1,t=uv.getY(j);
        const reach=r*t*(1.-.48*b);
        uv.setX(j,u);
        const w=.48*sin(PI*t)**.66*(1.-.18*sin(t*26.+i));
        const y=2.67+.33*b+t*(2.75+b*1.76)-t*t*(3.28-1.96*b);
        position.setXYZ(j,reach,y-.43*w*Math.abs(u)**1.42+.12*t*sin(i+t*6)+.11*u*w*cos(19*t+i),w*u);
      }
      blade.computeVertexNormals();
      add(i%4===1?lime:leaf,blade.rotateY(a));
    }
    // One vertex-coloured draw for the arched peduncle, rachis and hands.
    const ripe=new T.MeshStandardMaterial({vertexColors:true,roughness:.36});
    ripe.customProgramCacheKey=()=>'v14-talh-ripe';
    ripe.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
        float sun=clamp(.58+.42*normal.y,0.,1.);
        outgoingLight+=diffuseColor.rgb*(.19+.69*sun);
        #include <opaque_fragment>
      `);
    };
    m.shade(ripe,'Talh • stacked hands');
    function tint(g,colorAt){
      const {uv}=g.attributes, n=uv.count;
      const data=new Float32Array(n*3);
      for(let i=0,o=0;i<n;i++,o+=3){
        colorAt(uv.getX(i),_color);
        data[o]=_color.r; data[o+1]=_color.g; data[o+2]=_color.b;
      }
      g.setAttribute('color',new T.BufferAttribute(data,3));
      return g;
    }
    const stem=new T.CatmullRomCurve3([new V(0,2.57,0),new V(.28,2.68,0),
      new V(.63,2.61,0),new V(.78,2.39,0),new V(.8,1.73,0)]);
    const green=new T.Color(0x82923c), ochre=new T.Color(0xc6942c);
    add(ripe,tint(tapered(stem,16,8,t=>.048-.029*t),
      (t,c)=>c.copy(green).lerp(ochre,t)));
    const curve=new T.CatmullRomCurve3([new V(),new V(.084,-.048,0),
      new V(.174,-.032,.01),new V(.243,.048,.013),new V(.271,.143,0)]);
    const finger=tapered(curve,10,6,t=>.043*(.31+.69*sin(PI*t)**.55)
      *(1-T.MathUtils.smoothstep(t,.93,1)));
    const amber=new T.Color(0xe39a1c), gold=new T.Color(0xf4c430);
    tint(finger,(t,c)=>c.copy(amber).lerp(gold,.23+.72*t).lerp(green,T.MathUtils.smoothstep(t,.87,1)));
    for(let i=0;i<4;i++) for(let j=0;j<9;j++){
      const a=j*2*PI/9+.36*i+.052*sin(17*j+i);
      const scale=.83+.055*i+.068*sin(7*j+i);
      add(ripe,finger.clone().scale(scale,scale,scale).rotateZ(.113*sin(j*3+i)).rotateY(a),.8,1.77+.141*i,0);
    }
  });
  const sidr=shop.prototype(add=>{
    const branch=branchBuilder(wood);
    branch(add,[new V(0,-.26,0),new V(.04,.96,-.04),new V(0,1.75,0),new V(0,2.15,0)],.254,.098);
    const drupe=fruitProfile(.089,.115);
    const stalk=new T.CylinderGeometry(.009,.006,.124,4,1,true);
    // A recurved midrib with the margins folded down on either side.
    const rows=[];
    for(let k=0;k<=4;k++){
      const t=k/4, w=.174*sin(PI*t)**.78;
      rows.push([-1,0,1].map(u=>[.7*t,.16*sin(PI*t)-.37*w*Math.abs(u)-.11*t*t,
        w*u+.05*sin(PI*t),u,t]));
    }
    const blade=ribbon(rows);
    const up=new V(0,1,0);
    const quat=new T.Quaternion();
    for(let i=0;i<12;i++){
      const a=i*2.39996;
      const center=new V(1.46*cos(a),2.27+.146*i,1.46*sin(a));
      branch(add,[new V(0,1.21+.07*i,0),new V(center.x*.61,1.94+.09*i,center.z*.61),center],
        .085,.024);
      for(let j=0;j<29;j++){
        const f=j/29*2*PI, r=.12+random()*.51;
        // The petiole and fruit stalk share the live tip of this twig.
        const delta=new V(r*sin(f),.57*random(),r*cos(f));
        const p=center.clone().add(delta);
        const twig=new T.CylinderGeometry(.005,.013,delta.length(),4,1,true);
        twig.applyQuaternion(quat.setFromUnitVectors(up,delta.normalize()));
        add(wood,twig,(center.x+p.x)*.5,(center.y+p.y)*.5,(center.z+p.z)*.5);
        const sprig=blade.clone().rotateX(.7*sin(j)).rotateZ(.52*sin(f+2*i)).rotateY(f-PI*.5);
        add(j%4===0?lime:leaf,sprig,p.x,p.y,p.z);
        if(j%7===0) {
          add(wood,stalk.clone(),p.x,p.y-.06,p.z);
          add(fruit,drupe.clone(),p.x,p.y-.19,p.z);
        }
      }
    }
  });
  for(const sign of [-1,1]) for(const [x,z,k] of [[10.6,35,0],[9.5,59.4,1],[8.76,52.4,0],[9.1,46.7,1],[17.5,51,1],[25,46,0],
    [19.35,64,1],[29,34.8,1],[31.7,66,0],[26.4,69,1],[19.2,78,0],
    [46,39,0],[48.1,48.45,1],[44.4,60,1],[42.4,6,0],[28.3,-17,1]]) {
    const a=x*sign;
    if(!nav.free(a,z))continue;
    (k?talh:sidr)(a,grade(z),z,random()*PI*2,.85+.23*random());
    nav.disc(a,z,.32);
  }
}

// Opposite leaves in alternating planes and loose terminal flower clusters.
export function hennaBeds(shop,m,nav,random,grade) {
  const twigs=m.shade(new T.MeshStandardMaterial({
    color:0xe6b450,metalness:.88,roughness:.29
  }),'Henna • gold twigs');
  const leaves=m.shade(new T.MeshStandardMaterial({color:0x07603c,roughness:.62,side:T.DoubleSide}),'Henna • emerald leaves');
  const flowers=m.shade(new T.MeshStandardMaterial({
    color:0xfff5ce,emissive:0x382710,side:T.DoubleSide
  }),'Henna • faghiyah');
  const plant=shop.prototype(add=>{
    for(let j=0;j<3;j++){
      const yaw=j*2.4, height=j===0?.93:.61+.21*random();
      const stem=new T.Matrix4().makeRotationY(yaw).multiply(new T.Matrix4().makeRotationZ(j===0?0:-.41));
      const grow=(mat,geo,x,y,z)=>add(mat,geo.translate(x,y,z).applyMatrix4(stem));
      grow(twigs,new T.CylinderGeometry(.006,.016,height,5,1,true),0,height/2,0);
      for(let k=0;k<3;k++) for(const side of [-1,1]){
        const length=.24+.048*sin(j+4*k+side);
        const leaf=ribbon(Array.from({length:5},(_,i)=>{
          const t=i/4, w=.052*sin(PI*t)**.8;
          return [-1,0,1].map(u=>[length*t,.084*t+.054*sin(PI*t)+.31*u*u*w,w*u,u,t]);
        })).rotateY(k*PI/2+side*PI/2+.2*j);
        grow(leaves,leaf,0,height*(.27+.198*k),0);
      }
      // Each floret cups four rounded petals around a shared throat.
      for(let k=0;k<3;k++){
        const a=k*2.4, r=k===2?0:.052;
        if(r){
          const stalk=new T.CylinderGeometry(.003,.005,Math.hypot(r,.046),4,1,true)
            .rotateZ(-Math.atan2(r,.046)).rotateY(a-PI/2);
          grow(twigs,stalk,.5*r*sin(a),height-.075+.026*k,.5*r*cos(a));
        }
        for(let i=0;i<4;i++){
          const petal=ribbon([[[-.004,0,0],[.004,0,0]],
            [[-.019,.004,.022],[.019,.004,.022]],
            [[-.015,.014,.036],[.015,.014,.036]],
            [[-.006,.022,.041],[.006,.022,.041]]])
            .rotateY(i*PI/2+a).rotateX(.34*sin(k+j)).rotateY(a);
          grow(flowers,petal,r*sin(a),height-.052+.026*k,r*cos(a));
        }
      }
    }
  },[twigs,leaves,flowers]);
  // Level garden shoulders between the cross walks, outside the three stair axes.
  for(const side of [-1,1]){
    let count=0;
    for(const z of [36,39,43,46,49,52,60,63,66,75,78,-15,-12,9]){
      let row=0;
      for(const x of [5.3,7.2,9.1,24,27,30]){
        const u=side*(x+random()*.36),v=z+random()*.35;
        if(!nav.free(u,v))continue;
        plant(u,grade(v),v,random()*2*PI,.81+.48*random());
        nav.disc(u,v,.22);
        count++;
        if(count===15 || ++row===2)break;
      }
      if(count===15)break;
    }
  }
}

// One tuft prototype. Ten arching ribbons shelter a low trifoliate clover.
export function meadowTufts(group,palette,time,nav,random,grade,mobile) {
  const positions=[], colors=[], indices=[];
  const root=new T.Color(0x1b4e2b), tip=new T.Color(0x63ab4c);
  function vertex(angle,r,y,w,light) {
    positions.push(r*cos(angle)-w*sin(angle),y,r*sin(angle)+w*cos(angle));
    colors.push(...root.clone().lerp(tip,light).toArray());
  }
  // A narrow crossed stalk anchors the three leaflets.
  for(const angle of [0,PI/2]){
    const k=positions.length/3;
    for(const y of [0,.068]) for(const side of [-1,1]) vertex(angle,0,y,.003*side,y*5);
    indices.push(k,k+1,k+2,k+2,k+1,k+3);
  }
  for(let i=0;i<13;i++){
    const clover=i>=10, angle=clover?(i-10)*2*PI/3:i*2.39996;
    const height=.16+.16*random(), bend=.13+.14*random();
    for(let j=0;j<=3;j++){
      const t=j/3, k=positions.length/3;
      const r=clover?.11*t:.028+bend*t*t;
      const y=clover?.068+.04*t-.018*t*t:height*(1.24*t-.28*t*t);
      const w=clover?[.003,.034,.046,.006][j]:.024*(1-t*t);
      for(const side of [-1,1]) vertex(angle,r,y,w*side,clover?.38+.52*t:Math.pow(t,1.15));
      if(j) indices.push(k-2,k-1,k,k,k-1,k+1);
    }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  geo.setIndex(indices);
  const mat=new T.ShaderMaterial({
    side:T.DoubleSide,vertexColors:true,uniforms:{...palette.light.uniforms,vistaTime:time},
    vertexShader:`
      uniform float vistaTime;
      varying vec3 wp, pigment;
      varying float tipH;
      void main(){
        wp=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
        float wave=dot(wp.xz,vec2(.83,.48))-vistaTime*1.73;
        float gust=sin(wave)+.38*sin(wave*2.4+wp.z*.74+vistaTime);
        wp.xz+=vec2(.42,.20)*gust*position.y*position.y;
        pigment=color*(.92+.18*sin(instanceMatrix[3].x*32.+instanceMatrix[3].z*17.));
        tipH=clamp(position.y*3.6,0.,1.);
        gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
      }`,
    fragmentShader:`
      ${palette.fog}
      ${vistaShade}
      varying vec3 wp, pigment;
      varying float tipH;
      void main(){
        vec3 N=normalize(cross(dFdx(wp),dFdy(wp)));
        vec3 V=normalize(cameraPosition-wp), L=normalize(vec3(${palette.sun}));
        float rim=pow(1.-abs(dot(V,N)),2.6);
        float shine=pow(max(0.,dot(N,normalize(V+L))),18.);
        float back=pow(max(0.,dot(V,-L)),2.8)*tipH;
        float sun=sunAccess(wp+.08*L);
        vec3 ambient=mix(vec3(.34,.43,.42),vec3(.52,.62,.54),tipH);
        vec3 c=pigment*(ambient+sun*(.58+.72*abs(dot(N,L))));
        c+=vec3(.78,.94,.36)*sun*(.26*back+.035*rim+.09*shine);
        gl_FragColor=vec4(twilightFog(c,wp),1.);
      }`
  });
  const count=mobile?1600:3400, mesh=new T.InstancedMesh(geo,mat,count);
  mesh.name='meadowTufts';
  const stamp=new T.Object3D();
  // Plant in lush overlapping clumps on surveyed sand clearing all paths and bridges.
  let n=0;
  for(let trial=0;trial<14000 && n<count;trial++){
    const cx=(random()-.5)*54, cz=30+48*random();
    for(let j=0;j<12 && n<count;j++){
      const x=Math.fround(cx+(random()-.5)*.86), z=Math.fround(cz+(random()-.5)*.86);
      const u=Math.abs(x);
      if(z<30 || z>78 || u>28 || u<plantingMargin(z)+.18)continue;
      const inner=channel(2,z), outer=channel(3,z);
      const bank=inner.x-inner.w-u;
      if(bank<.35 && u<outer.branch+outer.width+2.25)continue;
      if(!nav.free(x,z) || bridges.some(b=>
        Math.abs(x-b.x)<(b.alongX?b.half:b.breadth)+.55 &&
        Math.abs(z-b.z)<(b.alongX?b.breadth:b.half)+.55))continue;
      const focal=hypot(x-tree.x,z-tree.z)<10 || Math.abs(z-rillZ)<6.5 || u<10.5 || bank<2.2;
      if(!focal && random()<.74)continue;
      stamp.position.set(x,grade(z)-.012,z);
      stamp.rotation.y=random()*2*PI;
      stamp.scale.setScalar(.72+.78*random());
      stamp.updateMatrix();
      mesh.setMatrixAt(n++,stamp.matrix);
    }
  }
  mesh.count=n;
  group.add(mesh);
  return mesh;
}
