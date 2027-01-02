import { darajat } from './valleyDarajat.js';
import { cullValleyInstances } from './vistaBatch.js';
import * as T from 'three';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { vistaLight } from '../core/vistaLight.js';
import { createMicroQuality } from '../core/microDetail.js';
import { configurePbrAssets } from '../core/pbrAssets.js';
import { horizonChambers, valleyFog } from '../core/vistaAtmosphere.js';
import { flowNoise } from '../core/waterOptics.js';
import { buildNorthernDawnHorizon } from './northernDawnHorizon.js';
import { buildShadeTree, seeded } from './rootSpringSanctuary.js';
import { valleyFurnishings } from './valleyFurnishings.js';
import { pavilion } from './pearlPavilionTerrace.js';
import { summit } from './ghurafTerraceOverlook.js';
import { mountains, crags } from './valleyTerrain.js';
import { valleyArchitecture } from './valleyArchitecture.js';
import { groves, fruitGrove, hennaBeds, meadowTufts } from './valleyTrees.js';
import { materials, workshop, V, ribbon } from './valleyCraft.js';
import { grade, channel, bridges, getGroundY, gates, makeNavigation, springs, rillZ } from './valleyPlan.js';
import { ornaments, thresholds, promenades } from './valleyOrnament.js';
import { waterAndLand } from './valleyWater.js';

const {sin,cos,hypot,abs,PI}=Math;
const sun='-.54,.79,-.31';
export const bookmarks=[
  {x:0,z:72,yaw:0,pitch:.192},
  {x:0,z:10,yaw:0,pitch:.12},
  {x:0,z:-58,yaw:0,pitch:.28}
];

function lightShafts(group,time) {
  // Open volumes aligned with the same sky direction as the canopy lighting.
  const footprints=[
    [-6.1,42,14,1.65],[-3.8,43,15,.72],[-1.5,46,16,1.25],
    [2.8,47,14,1.8],[3.9,49,15,.63],[-4.5,51,14,1.15],
    [-2.8,52,13,.6],[1.2,rillZ-2,15,1.6],[4.6,rillZ+1,16,.97]
  ];
  const material=new T.ShaderMaterial({
    uniforms:{time},transparent:true,blending:T.AdditiveBlending,
    depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
    vertexShader:`
      varying vec3 viewRay, wallNormal, axis;
      varying float height, phase;
      void main(){
        mat4 mv=modelViewMatrix*instanceMatrix;
        vec4 point=mv*vec4(position,1.);
        viewRay=-point.xyz;
        wallNormal=normalize(mat3(mv)*normal);
        axis=normalize(mv[1].xyz);
        height=uv.y;
        phase=instanceMatrix[3].x;
        gl_Position=projectionMatrix*point;
      }`,
    fragmentShader:`
      uniform float time;
      varying vec3 viewRay, wallNormal, axis;
      varying float height, phase;
      void main(){
        vec3 N=normalize(wallNormal), V=normalize(viewRay);
        // Distance of the sightline from the axis in units of shaft radius.
        vec3 across=cross(axis,V);
        float radial=abs(dot(N,across))/max(.001,length(across));
        float fade=(1.-smoothstep(.0,1.,radial))*pow(abs(dot(N,V)),2.2);
        fade*=smoothstep(0.,.24,height)*(1.-smoothstep(.64,1.,height));
        fade*=smoothstep(.0,2.,length(viewRay))*(.91+.09*sin(time*.37+phase));
        gl_FragColor=vec4(vec3(1.0,0.94,0.80)*0.085,fade);
      }`
  });
  const mesh=new T.InstancedMesh(new T.CylinderGeometry(1,1,1,32,1,true),material,footprints.length);
  mesh.name='lightShafts';
  const direction=new V(-.54,.79,-.31).normalize();
  const rotation=new T.Quaternion().setFromUnitVectors(new V(0,1,0),direction);
  footprints.forEach(([x,z,height,radius],i)=>{
    const length=height/direction.y;
    const center=new V(x,-.45,z).addScaledVector(direction,length*.5);
    mesh.setMatrixAt(i,new T.Matrix4().compose(center,rotation,new V(radius,length,radius)));
  });
  group.add(mesh);
}

function sky(group,time) {
  const mat=new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,
    vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
      }`,
    fragmentShader:`
      varying vec3 ray;
      ${flowNoise}
      vec2 gradient(vec2 p){
        float a=6.2831853*hash(p);
        return vec2(cos(a),sin(a));
      }
      float wisp(vec2 p){
        vec2 i=floor(p), f=fract(p);
        vec2 u=f*f*f*(f*(6.*f-15.)+10.);
        vec2 x=vec2(1.,0.), y=x.yx;
        return mix(mix(dot(gradient(i),f),dot(gradient(i+x),f-x),u.x),
                   mix(dot(gradient(i+y),f-y),dot(gradient(i+1.),f-1.),u.x),u.y);
      }
      float cloudField(vec2 p){
        p+=.64*vec2(wisp(.67*p),wisp(.61*p+8.));
        float sum=0., weight=.59;
        for(int i=0;i<6;i++){
          sum+=weight*wisp(p);
          p=mat2(1.68,1.24,-1.24,1.68)*p+5.13;
          weight*=.53;
        }
        return sum;
      }
      void main() {
        vec3 d=normalize(ray);
        vec3 horizon=vec3(1.18,.92,.74);
        vec3 gold=vec3(1.22,1.06,.84);
        vec3 pearl=vec3(.78,.95,.94);
        vec3 sky=mix(horizon,gold,smoothstep(-.03,.12,d.y));
        sky=mix(sky,pearl,smoothstep(.141,.272,d.y));
        sky=mix(sky,vec3(.42,.68,.74),smoothstep(.22,.50,d.y));
        sky=mix(sky,vec3(.28,.52,.62),smoothstep(.45,.92,d.y));
        vec2 q=d.xz*vec2(2.15,4.7)/max(.09,d.y+.17);
        float cloud=cloudField(q);
        float glow=dot(d,normalize(vec3(0.,.22,-1.)));
        float veil=smoothstep(-.12,.39,cloud)*smoothstep(.04,.32,d.y);
        float lining=exp(-36.*(cloud-.085)*(cloud-.085));
        vec3 vapour=mix(vec3(.68,.79,.89),vec3(1.65,1.13,.68),
                        lining*(.25+.68*smoothstep(.28,1.,glow)));
        sky=mix(sky,vapour,.57*veil);
        sky+=(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;
        sky+=vec3(.43,.217,.084)*smoothstep(.15,1.,glow)*.22;
        gl_FragColor=vec4(sky,1.);
      }`
  });
  const background=new T.Mesh(new T.SphereGeometry(820,32,20),mat);
  background.frustumCulled=false;
  background.renderOrder=-3;
  group.add(background);
  horizonChambers(group,time);
  const north=new T.Group();
  north.name='Northern horizon • abstract light';
  north.position.set(0,220,-355);
  north.scale.set(1.37,1.08,1.08);
  group.add(north);
  buildNorthernDawnHorizon(north,time,new T.Color(0x8ecccb));
}

function wind(group,time,mobile) {
  const random=seeded(8333), n=mobile?2700:6000;
  const points=new Float32Array(n*3);
  for(let i=0;i<n;i++){
    points[3*i]=(random()-.5)*(i%2?140:52);
    points[3*i+1]=random()**1.74*25;
    points[3*i+2]=random()*180;
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.BufferAttribute(points,3));
  const dust=new T.Points(g,new T.ShaderMaterial({
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{time},
    vertexShader:`
      uniform float time;
      varying float lum,tintMix;
      void main() {
        float f=float(gl_VertexID);
        tintMix=fract(f*.618034);
        float z=mod(position.z+time*(.38+.16*sin(f)),180.)-90.;
        float ground=2.5*clamp((26.-z)/8.,0.,1.)+2.5*clamp((17.-z)/7.,0.,1.)
           +2.5*clamp((-26.-z)/8.,0.,1.)+9.*clamp((-36.-z)/28.,0.,1.);
        vec3 p=vec3(position.x+1.1*sin(.28*time+position.z*.08)+.24*cos(.33*time+f),position.y+ground+.28*sin(.52*time+f),z);
        vec4 eye=modelViewMatrix*vec4(p,1.);
        float pulse=.5+.5*sin(f*83.+time*(.66+.22*cos(f)));
        lum=(.18+.81*pulse*pulse)*smoothstep(.9,4.,-eye.z)*(1.-smoothstep(26.,78.,-eye.z));
        gl_PointSize=clamp((.46+.52*pulse)*99./max(.5,-eye.z),1.,15.);
        gl_Position=projectionMatrix*eye;
      }`,
    fragmentShader:`
      varying float lum,tintMix;
      void main(){
        vec2 p=gl_PointCoord-.5;
        float r=dot(p,p);
        vec3 tint=mix(vec3(1.55,1.62,1.58),vec3(1.85,1.45,.88),step(.75,tintMix));
        gl_FragColor=vec4(tint,lum*(exp(-14.*r)+.22*exp(-5.*r))*(1.-smoothstep(.16,.25,r)));
      }`
  }));
  dust.name='North wind';
  dust.frustumCulled=false;
  dust.renderOrder=4;
  group.add(dust);
  return dust;
}

function springheads(group,shop,m,time,nav) {
  const basin=shop.prototype(add=>{
    // Stop every moulding at the same two banks, leaving the mouth open.
    function course(mat,profile){
      const rows=Array.from({length:97},(_,i)=>profile.map(([r,y])=>{
        const cut=Math.asin(1.5/r), a=cut+(2*PI-2*cut)*i/96;
        return [r*cos(a),y,-r*sin(a),a*r,y];
      }));
      add(mat,ribbon(rows));
    }
    course(m.stone,[[1.81,-.22],[1.84,.064],[1.79,.113],[1.79,.224],
      [1.84,.263],[1.81,.298],[1.74,.316],[1.61,.307],[1.56,.262],[1.56,-.22]]);
    course(m.gold,[[1.795,.135],[1.807,.151],[1.807,.178],[1.795,.194]]);
    course(m.gold,[[1.714,.315],[1.699,.326],[1.666,.326],[1.65,.311]]);
    for(const sign of [-1,1]) {
      // Carved alabaster & brushed-gold cheek curbs framing the Salsabil cross-rill mouth
      // so the circular basin rim transitions architecturally into the marble promenade slab.
      add(m.stone,new T.BoxGeometry(1.42,.536,.26),.98,.048,sign*1.63);
      add(m.stone,new T.BoxGeometry(1.42,.284,.12),.98,-.078,sign*1.52);
      add(m.gold,new T.BoxGeometry(1.44,.058,.29),.98,.165,sign*1.63);
      add(m.gold,new T.BoxGeometry(1.46,.034,.22),.98,.322,sign*1.63);
      add(m.stone,new T.BoxGeometry(.34,.56,.34),1.66,.06,sign*1.66);
      add(m.gold,new T.BoxGeometry(.38,.055,.38),1.66,.355,sign*1.66);
    }
  });
  for(const x of springs) {
    basin(x,0,rillZ,x<0?0:PI);
    nav.disc(x,rillZ,1.84);
  }
  const random=seeded(1166), g=new T.BufferGeometry();
  const drops=Array.from({length:660},()=>[random()*PI*2,random(),random()]);
  g.setAttribute('position',new T.Float32BufferAttribute(drops.flat(),3));
  const spray=new T.Points(g,new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:{time},
    vertexShader:`
      uniform float time;
      varying float intensity;
      void main(){
        float a=position.x, f=position.y;
        float t=fract(position.z+time*(.53+.21*f));
        float r=(.12+.86*f)*(.28+.72*t)+.021*sin(a*19.+5.*t);
        vec3 p=vec3((gl_VertexID%2==0?7.:-7.)+r*sin(a),.105+(.55-.44*f)*4.*t*(1.-t)-.079*t,56.+r*cos(a));
        vec4 eye=viewMatrix*vec4(p,1.);
        intensity=(.66+.29*sin(26.*f+t*4.))*sin(3.14159*t);
        gl_Position=projectionMatrix*eye;
        gl_PointSize=clamp(29./max(1.,-eye.z),1.,5.);
      }`,
    fragmentShader:`
      varying float intensity;
      void main() {
        vec2 p=2.*gl_PointCoord-1.;
        gl_FragColor=vec4(mix(vec3(.15,.66,.73),vec3(1.42,1.62,1.68),intensity),
          .58*intensity*(1.-smoothstep(.08,1.,dot(p,p))));
      }`
  }));
  spray.name='Naddakhatan • bubbling springheads';
  spray.frustumCulled=false;
  group.add(spray);
}

function gardens(garden,orn,nav,random) {
  function shrub(p,h) {
    const {x,z}=p, margin=1.24*h+.12;
    if(!nav.free(x,z) || abs(x)<4.6+margin)return;
    if(bridges.some(b=>b.alongX && abs(z-b.z)<b.breadth+margin))return;
    if(abs(z-rillZ)<1.5+margin && abs(x)<9+margin)return;
    garden.shrub(p,h);
  }
  function plant(x,z,h,kind) {
    if(!nav.free(x,z))return;
    garden.tree(new V(x,grade(z)-.08,z),h,kind);
    nav.disc(x,z,h*(kind===0?.089:.164));
    for(let j=0;j<6;j++) {
      const a=PI*j/3,r=h*(.15+.19*random());
      const u=x+r*sin(a),v=z+r*cos(a);
      shrub(new V(u,grade(v),v),.61+random()*.83);
    }
  }
  for(const s of [-1,1]) {
    for(let j=0;j<48;j++) {
      const x=s*(42+random()*24),z=-58+random()*126;
      if(abs(z)<6 || (z>57 && abs(x)>50))continue;
      plant(x,z,2.7+random()*5.31,j%3);
    }
    for(const z of [-60,-47,-35,-16,-10,2,12,21,28,61,73,80]){
      plant(s*(26+3*random()),z,2.42+random()*3.26,z%2?0:1);
    }
    for(const z of [66,61,52,37,29,11,-18,-33,-47,-58]) {
      const x=abs(channel(2,z).x)-channel(2,z).w;
      if(z>27 && x>7 && (s===1||abs(z-43)>10)) {
        const h=3.5+random()*2.1;
        if(z===61 && s===-1) continue;
        plant(s*(x-1.18),z,h,z===29||z===61?0:1);
      }
      if(z<0) plant(s*14.34,z,2.2+random()*.44,0);
    }
    for(const z of [76,63,48,30,9,-16,-25,-35,-47,-56]){
      if(s===-1 && z===48)continue;
      orn.lantern(s*4.24,grade(z),z,1.2);
    }
    // Dense garden shoulders alternate with the axial stone promenade.
    for(const [x,z,h,kind] of [[24,-11,5.73,1],[29,-5,6.24,2],[24,-15,4.82,2],
      [29,-22,6.59,1],[24,7,4.98,2],[30,14,5.65,1],[22,20,4.17,1],[30,27,5.95,1],
      [19,55,3.27,2],[31,60,4.58,1],[13,-55,2,0],[27,-54,3.89,2],
      [25,-60,3.54,0],[12,-18,2.64,2],[29,-37,6.3,1],[43,-64,4.52,0]]) {
      plant(s*x,z,h,kind);
    }
    for(let i=0;i<55;i++){
      const x=s*(47+random()*17),z=-56+random()*117;
      if(abs(z)<6)continue;
      plant(x,z,2.3+random()*5.65,i%3);
    }
    for(let j=0;j<195;j++){
      const x=s*(23.1+random()*10),z=-32+random()*58;
      if(!nav.free(x,z))continue;
      shrub(new V(x,grade(z),z),.56+random()**2*1.55);
    }
    for(const z0 of [-15,13,-55]) {
      for(let i=0;i<29;i++) {
        const x=s*(10.6+random()*2.46),z=z0+(random()-.5)*5.15;
        if(nav.free(x,z)) shrub(new V(x,grade(z),z),.64+random()*.88);
      }
    }
    // Small clipped beds frame the axial walk but leave bridge landings clear.
    for(let j=0;j<315;j++){
      const z=29+random()*53,x=s*(4.79+random()**1.5*9.16);
      if(abs(z-56)<2.25 || abs(z-32)<2.85 || abs(z-70)<2.56 || !nav.free(x,z))continue;
      const c=channel(2,z);
      if(abs(x)>c.x-c.w-.66)continue;
      shrub(new V(x,.03,z),.46+random()**2*1.28);
    }
    for(const z of [-28,-13,-2,11,22,40,44,50,65]){
      const x=channel(3,z).x+channel(3,z).w;
      if(z>=36 && z<=64) continue;
      for(let j=-4;j<=4;j++) {
        const a=s*(x+1.21+random()*2.2),b=z+j*.59;
        if(nav.free(a,b))shrub(new V(a,grade(b),b),.57+random()*.85);
      }
    }
  }
}

function outskirts(group,palette,time,garden,random,mobile) {
  const hills=crags(group,palette,time,random);
  const estate=valleyArchitecture(group,garden,time,palette);
  // Tie every azimuth to the actual edge of the walkable octagon.
  function rim(a) {
    const x=abs(sin(a)),z=abs(cos(a));
    return Math.min(72/x,89/z,140/(x+z));
  }
  darajat(group,time);
  mountains(group,palette,time,random,[[170,-24,37,24],[226,-36,57,43],[309,-48,72,57]],
    a=>{
      const north=Math.max(0,-cos(a)), offset=abs(sin(a));
      const step=offset<.16?0:offset<.31?.16:.35;
      return .98+.21*sin(6*a)+step*north**2;
    });
  for(let j=0;j<76;j++) {
    const a=j*2*PI/76+.03*random(),r=rim(a)+21+random()*16;
    const x=sin(a)*r, z=cos(a)*r;
    // Keep bare rocky crags clear of the East/West flanking terraces and South backing Qusur.
    if(abs(x)>84 && z>-72 && z<78) continue;
    if(z>92 && abs(x)<86) continue;
    const k=grade(z), h=(7+random()*18)*(1-.67*Math.max(0,-cos(a))**6);
    const p=new V(x,k-9,z);
    hills.add(p,9+random()*11,h+9,9+random()*9,a);
  }
  for(let i=0;i<16;i++) {
    const a=(i+.5)*PI/8, r=rim(a)+26+random()*17, x=sin(a)*r, z=cos(a)*r;
    if(z>86 && abs(x)<68) continue;
    const y=grade(z)+9+random()*14;
    const size=1.28+random()*.94;
    estate.palace(new V(x,y,z),a+PI,size,i%3);
    if(abs(x)<90 || z<-75) hills.add(new V(x,-12,z),size*11.8,y+10.4,size*10.8,a);
  }
  for(let i=0;i<(mobile?260:430);i++) {
    const a=random()*2*PI,r=rim(a)+1.9+random()*15;
    const x=sin(a)*r,z=cos(a)*r;
    const h=2.25+random()*5.5;
    if(gates.some(([u,v])=>hypot(u-x,v-z)<11))continue;
    if(z>82 && abs(x)<28)continue;
    if(z>89 && abs(abs(x)-12)<3.45 || z>89 && abs(abs(x)-23)<3.68) continue;
    garden.tree(new V(x,grade(z)-.14,z),h,i%3);
  }
  // Continuous belt of low myrtle beneath the outer tree line.
  for(let k=0;k<610;k++) {
    const a=k*2*PI/610,r=rim(a)+1.8+random()*6;
    const x=sin(a)*r,z=cos(a)*r;
    if(gates.some(([u,v])=>hypot(u-x,v-z)<7))continue;
    if(z>82 && abs(x)<28)continue;
    if(z>83 && abs(x)>7 && abs(x)<28)continue;
    garden.shrub(new V(x,grade(z),z),1.6+random()*2.8);
  }
  estate.finish();
  const cliffs=hills.finish();
  for(const cliff of cliffs)garden.ridge(cliff,{minRadius:78,samples:mobile?6:12,scale:1.39});
}

// All solid geometry and its collision footprints can be built together
// without a browser, before allocating the texture maps and render targets.
export function buildPrecincts(group,shop,m,time,garden) {
  const nav=makeNavigation(), orn=ornaments(shop,m,nav);
  thresholds(shop,m,nav,orn,time);
  promenades(shop,m,orn,nav);
  const furnishings=valleyFurnishings(shop,m,nav,time);
  pavilion(shop,m,nav,furnishings);
  summit(group,shop,m,orn,nav,garden,furnishings);
  const growCanopy=buildShadeTree(group,time,nav,m.quality);
  springheads(group,shop,m,time,nav);
  gardens(garden,orn,nav,seeded(2876));
  fruitGrove(shop,m,nav,seeded(5628),grade);
  hennaBeds(shop,m,nav,seeded(1921),grade);
  return {nav,growCanopy};
}

// Keep the walkable batches, distant masonry and atmosphere independently
// measurable. Only the site participates in the static bake and cell grid.
export function buildLandscape(group,palette,time,mobile) {
  const site=new T.Group(), outer=new T.Group(), air=new T.Group();
  site.name='site';
  outer.name='outskirts';
  air.name='sky';
  group.add(site,outer,air);
  const {light}=palette;
  const quality=createMicroQuality({mobile});
  const shop=workshop(site),m=materials(light,time,quality);
  const garden=groves(site,time,seeded(327),palette);
  const {nav,growCanopy}=buildPrecincts(site,shop,m,time,garden);
  const leaves=growCanopy();
  const gems=waterAndLand(site,shop,m,time,light,seeded(776),mobile);
  outskirts(outer,palette,time,garden,seeded(128),mobile);
  meadowTufts(outer,palette,time,nav,seeded(22020),grade,mobile);
  shop.finish();
  garden.finish();
  sky(air,time);
  lightShafts(air,time);
  const motes=wind(air,time,mobile);
  return {site,outer,air,nav,leaves,gems,motes,quality};
}

// The custom river shaders share the PMREM with the standard materials.
export async function valleyEnvironment(scene,pmrem,waterSky) {
  const room=new RoomEnvironment();
  const env=pmrem.fromScene(room,.04);
  room.dispose();
  scene.environment=env.texture;
  scene.environmentIntensity=.38;
  if(typeof window==='undefined' || typeof Image==='undefined') return;

  let hdr;
  try {
    hdr=await new HDRLoader().loadAsync('./assets/pbr/serene_sky_512.hdr');
    if(scene.environment!==env.texture) return;
    hdr.mapping=T.EquirectangularReflectionMapping;
    const skyMap=pmrem.fromEquirectangular(hdr);
    scene.environment=skyMap.texture;
    scene.environmentIntensity=.85;
    waterSky.value=skyMap.texture;
    env.dispose();
  } catch(error) {
    console.warn('Keeping procedural valley lighting',error);
  } finally {
    hdr?.dispose();
  }
}

export function buildValley({scene,renderer,pmrem},mobile) {
  const group=new T.Group(), time={value:0};
  group.name='Gardens Beneath Which Rivers Flow';
  scene.add(group);
  scene.background=new T.Color(0xf0ccb0);
  const key=new T.DirectionalLight(0xffdeb1,1.08);
  key.position.set(-.54,.79,-.31);
  const fill=new T.DirectionalLight(0xffe2cb,.59);
  fill.position.set(.47,.22,1);
  scene.add(key,fill,new T.HemisphereLight(0xe6fbff,0xa89286,1.48));
  const light=vistaLight(sun), palette={
    fog:valleyFog,sun,light,shadow:'.023,.064,.068',highlight:'.428,.448,.349'
  };
  light.waterSky={value:null};
  configurePbrAssets({renderer,mobile});
  valleyEnvironment(scene,pmrem,light.waterSky);
  const {site,nav,leaves,gems,motes,quality}=buildLandscape(group,palette,time,mobile);
  light.bake(site,renderer);
  const setDetail=cullValleyInstances(scene,site,[leaves,gems]);
  const count=gems.count, leavesCount=leaves.count;
  return {
    getGroundY,free:nav.free,constrain:nav.constrain,
    update(t) { time.value=t; },
    bankDistance({x,z}) {
      let min=hypot(Math.max(0,abs(x)-7),z-rillZ);
      for(let i=0;i<4;i++) {
        const c=channel(i,z);
        min=Math.min(min,abs(x-c.x)-c.w,abs(x-c.branch)-c.width);
      }
      return Math.max(0,min);
    },
    setQuality(high) {
      setDetail(high);
      quality.setQuality(high);
      gems.count=high?count:Math.floor(count*.37);
      leaves.count=high?leavesCount:Math.floor(leavesCount*.68);
      motes.geometry.setDrawRange(0,high?Infinity:850);
    }
  };
}
