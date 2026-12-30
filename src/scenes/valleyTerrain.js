import { channel, getGroundY, grade } from './valleyPlan.js';
import { vistaShade } from '../core/vistaLight.js';
import { latticeNoise } from '../core/microDetail.js';
import * as T from 'three';
import { vistaMaterial, heightFog } from '../core/vistaAtmosphere.js';
import { ImprovedNoise } from 'three/addons/math/ImprovedNoise.js';
import { vistaBatch } from './vistaBatch.js';

const { sin, cos, PI } = Math;

// Use the same integer lattice as the close finishes. Shared corners must
// be identical even when approached from opposite sides of a cell.
export const rockNoise = /* glsl */`
  float strata(vec3 p, float footprint) {
    float sum = .5, weight = .55;
    for (int i=0; i<4; i++) {
      float band = 1. - smoothstep(.22,.5,footprint);
      sum += (micro_noise3(p)-.5)*weight*band;
      p = 2.03*p + 13.7;
      footprint *= 2.03;
      weight *= .52;
    }
    return sum;
  }
`;

// Distances in metres. The erosion domain is sheared along the dip of the
// bedding, while the joints follow a separate, almost vertical fault system.
const outcrop = (shadow, light, spray, night) => /* glsl */`
  float distanceToEye=length(wp-cameraPosition);
  float detail=1.-smoothstep(64.,124.,distanceToEye);
  float fold=micro_noise3(wp*.072+17.7);
  float erosion=strata(wp*vec3(.49,.29,.49),pxWorld*.49);
  vec3 warped=wp;
  warped.y+=3.3*(fold-.5)+1.1*(macro-.5)+.43*(erosion-.5)+.086*wp.x-.045*wp.z;
  warped.xz+=vec2(.33,.61)*erosion+vec2(.058,-.073)*wp.y;
  float ledge=strata(warped*vec3(.21,.61,.21),pxWorld*.61);
  float sediment=strata(warped*vec3(.48,2.25,.48),pxWorld*2.25);
  vec2 column=mat2(.8,.6,-.6,.8)*warped.xz*.28+.09*erosion;
  vec2 cell=floor(column), uv=fract(column);
  float first=5., second=5.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){
    vec2 offset=vec2(i,j);
    uvec2 id=uvec2(ivec2(cell+offset));
    vec2 site=microHash4(id.x+id.y*3812015801u).xz;
    vec2 delta=uv-(offset+.17+.66*site);
    float d=dot(delta,delta);
    second=min(second,max(first,d));
    first=min(first,d);
  }
  float gap=sqrt(second)-sqrt(first);
  float aa=.016+.24*pxWorld;
  float joint=(1.-smoothstep(.006,.026+aa,gap))*smoothstep(.21,.68,erosion+.36*(fold-.5));
  joint*=.067/(.051+aa);
  float seam=(1.-smoothstep(.012,.079,abs(sediment-.425)))*smoothstep(.25,.61,fold)*detail;
  float moss=smoothstep(.17,.66,Nw.y+.86*(macro-.5)+1.15*(erosion-.5)+.3*joint);
  float fringe=smoothstep(.42,.8,macro+.67*(erosion-.5)+.36*(fold-.5));
  moss=max(moss,.88*fringe*smoothstep(-.07,.39,Nw.y));
  float wet=1.-smoothstep(${night?'-16.,-13.9':'-2.8,.45'},wp.y+erosion*.63);
  ${spray ? `
    wet=.58+.34*erosion;
    moss*=.76*smoothstep(.22,.86,Nw.y+.41*(erosion-.5));
  ` : ''}
  float crevice=clamp(.85*joint+.32*seam+1.32*(.57-ledge),0.,1.);
  vec3 rock=mix(vec3(${shadow}),vec3(${light}),
                smoothstep(.22,.8,.47*ledge+.17*sediment+.36*erosion));
  rock=mix(rock,rock*vec3(.56,.82,.83),smoothstep(.37,.73,macro));
  vec3 lichen=mix(vec3(.006,.033,.018),vec3(.185,.323,.046),
                  smoothstep(.26,.79,.42*macro+.58*erosion));
  ${night ? 'lichen*=vec3(.45,.82,1.77);' : ''}
  float chips=(micro_noise3(wp*2.73+erosion)-.5);
  float chipBand=detail*(1.-smoothstep(.22,.5,2.73*pxWorld));
  float grit=micro_noise3(wp*8.8+2.1*macro)-.5;
  float gritBand=detail*(1.-smoothstep(.22,.5,8.8*pxWorld));
  float facet=.54+.67*micro_noise3(wp*.33+erosion)+.23*sediment
              +1.09*chips*chipBand+.64*grit*gritBand;
  float gritLight=smoothstep(.29,.72,sediment+.24*chips*chipBand);
  facet=max(.11,facet*(.82+.38*gritLight));
  diffuseColor.rgb*=mix(rock,lichen,moss)*facet*(1.-.68*crevice)*(1.-.52*wet);
  float relief=.41*(ledge-.5)+.24*(erosion-.5)-.107*joint
               +detail*(.094*(sediment-.5)-.038*seam)+.066*chips*chipBand+.014*grit*gritBand;
  // The lost mean-square slope belongs to GGX alpha^2 (roughness^4).
  float variance=.016*(1.-chipBand*chipBand)+.009*(1.-gritBand*gritBand)
                 +.022*(1.-detail*detail);
`;

export function valleyTerrain({sun='12.,19.,6.', spray=false, fog=heightFog, time, light:illumination,
  shadow='.036,.052,.094', highlight='.346,.337,.369'}={}) {
  const hillside = new T.MeshStandardMaterial({vertexColors:true,roughness:.78});
  const night=fog===heightFog;
  hillside.name=spray?'Wet basalt':'Limestone and emerald granite';
  const key=['strata-v11',sun,spray,shadow,highlight].join('/');
  return vistaMaterial(hillside, key, shader => {
    Object.assign(shader.uniforms,illumination.uniforms);
    const varyings = 'varying vec3 vTerrainWorldNormal;\n';
    shader.vertexShader = varyings + shader.vertexShader.replace('#include <worldpos_vertex>', `
      #include <worldpos_vertex>
      vTerrainWorldNormal = transformNormalByInverseViewMatrix(transformedNormal,viewMatrix);
    `);
    shader.fragmentShader = varyings + vistaShade + latticeNoise + rockNoise + shader.fragmentShader
      .replace('#include <color_fragment>', /* glsl */`
        #include <color_fragment>
        vec3 wp=vTerrainWorldPos, Nw=normalize(vTerrainWorldNormal);
        vec3 dx=dFdx(wp), dy=dFdy(wp);
        float pxWorld=max(length(dx),length(dy));
        float macro=micro_noise3(wp*.15);
        ${outcrop(shadow, highlight, spray, night)}
      `)
      .replace('#include <roughnessmap_fragment>', /* glsl */`
        #include <roughnessmap_fragment>
        roughnessFactor=pow(min(1.,pow(roughnessFactor-.366*wet+.08*moss,4.)+variance),.25);
      `)
      .replace('#include <normal_fragment_maps>', /* glsl */`
        #include <normal_fragment_maps>
        // Metric surface derivative. Preserve both lengths, including at
        // oblique incidence on sloping faces and nonuniform instances.
        vec3 rx=cross(dy,Nw), ry=cross(Nw,dx);
        float det=dot(dx,rx);
        vec3 grad=sign(det)*(rx*dFdx(relief)+ry*dFdy(relief))/max(abs(det),1e-8);
        vec3 detailN=normalize(Nw-grad/max(1.,length(grad)));
        normal=normalize(mat3(viewMatrix)*detailN);
      `)
      .replace('#include <aomap_fragment>', /* glsl */`
        #include <aomap_fragment>
        float exposure=sunAccess(wp+.091*Nw);
        reflectedLight.directDiffuse*=.21+.79*exposure;
        reflectedLight.directSpecular*=exposure;
        reflectedLight.indirectDiffuse*=(.64+.36*exposure)*(1.-.72*crevice);
        reflectedLight.indirectSpecular*=(.46+.54*exposure)*(1.-.61*wet);
        reflectedLight.directSpecular*=1.-.32*wet;
        vec3 view=normalize(cameraPosition-wp);
        float ndl=dot(detailN,normalize(vec3(${sun})));
        float grazing=pow(1.-abs(clamp(dot(detailN,view),-1.,1.)),2.);
        float rim=smoothstep(-.04,.72,ndl)*grazing*(1.-crevice)*(.34+.66*exposure);
        reflectedLight.indirectDiffuse+=vec3(${night?'.035,.082,.129':'.255,.172,.061'})*rim;
      `);
  }, 'vTerrainWorldPos', fog, time);
}

// Loft continuous rock beds from foot (0) to crown (1). Each short steep
// riser ends in a chipped lip and a recessed, plantable tread. Shared indices
// around the contour keep the normals continuous at the azimuth seam.
function buttress(seed, beds, sides) {
  const noise=new ImprovedNoise();
  const positions=[], colors=[], faces=[];
  function ring(y,r,ao) {
    const first=positions.length/3;
    for(let i=0;i<sides;i++){
      const a=2*PI*i/sides, s=sin(a), c=cos(a);
      const block=1/Math.pow(s**6+c**6,1/6);
      const cut=noise.noise(s*3.2,c*3.2,seed+.75*y);
      const chip=noise.noise(s*6,c*6,seed+5*y);
      const radial=r*(.39+.61*block)*(.94+.18*cut+.08*chip+.078*sin(a*3+seed+y*2));
      const bend=.049*sin(2*a+seed)+.043*cut+.024*chip+.046*s;
      const crest=Math.max(0,y-.63)*(.14*sin(5*a+seed)+.16*cut);
      const h=y+(bend+crest)*Math.min(1,r*2);
      positions.push(s*radial+.13*y,h,c*radial+.07*sin(y*6+seed));
      const shade=ao*(.88+.16*cut+.16*chip+.11*y);
      colors.push(shade,shade,shade);
      if(first) {
        const j=first+i,k=first+(i+1)%sides;
        faces.push(j-sides,k-sides,j, j,k-sides,k);
      }
    }
  }
  ring(-.18,1.08,.38);
  ring(.065,1.02,.64);
  for(let i=1;i<=beds;i++){
    const y=.07+.9*(i+.09*sin(seed+i*4))/beds, r=1.045-.46*i/beds+.046*sin(i*3+seed);
    ring(y-.54/beds,r+.07,.78);
    ring(y-.19/beds,r+.065,.89);
    ring(y-.105/beds,r+.05,.99);
    ring(y-.056/beds,r+.017,1.09);
    ring(y-.017/beds,r-.049,.94);
    ring(y,r-.125,.77);
    if(i<beds) ring(y+.057/beds,r-.14,.43);
  }
  ring(1,.25,1.04);
  const center=positions.length/3;
  positions.push(.13,1,.07*sin(6+seed));
  colors.push(1,1,1);
  for(let i=0;i<sides;i++) faces.push(center-sides+i,center-sides+(i+1)%sides,center);
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  geo.setIndex(faces);
  geo.computeVertexNormals();
  return geo;
}

export function crags(group,palette,time,random) {
  const {place,flush}=vistaBatch(group);
  const rock=valleyTerrain({...palette,time});
  const shapes=[buttress(11,4,26),buttress(23,3,23),buttress(33,2,16)];
  const chip=new T.DodecahedronGeometry(1,1);
  const attr=chip.attributes.position;
  for(let i=0;i<attr.count;i++){
    const x=attr.getX(i),y=attr.getY(i),z=attr.getZ(i);
    const r=.96+.14*sin(x*3-z*2)*cos(y*5+x);
    attr.setXYZ(i,r*x+.12*y,y*r,z*r);
  }
  const n=chip.attributes.position.count;
  chip.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(3*n).fill(.78),3));
  let basalt;
  // Use shallow slabs for scree and the lips beneath waterfalls.
  function add(p, width, height, depth, yaw, wet=false, lean=0) {
    const geo=height<6 ? shapes[2] : shapes[random()<.5?0:1];
    if(wet && !basalt) basalt=valleyTerrain({...palette,spray:true,time,
      shadow:'.012,.024,.025',highlight:'.196,.213,.175'});
    place(geo,wet?basalt:rock,p,width,height,depth,yaw,lean);
  }
  function scree(p,size) {
    place(chip,rock,p,size,size*(.34+.48*random()),size*(.64+.69*random()),
      random()*PI,random()-.5,random()-.5);
  }
  return {add,scree,finish:()=>flush().filter(mesh=>mesh.geometry!==chip)};
}

// Successive continuous ridgelines prevent sky holes at the edge of the
// valley floor. Sample 3D noise around a circle for a periodic panorama.
export function mountains(group, palette, time, random, layers, envelope=()=>1) {
  const noise=new ImprovedNoise(), count=480;
  const positions=[], colors=[], faces=[];
  for(const [radius,base,rise,amplitude] of layers){
    const seed=100*random(), rows=14;
    for(let j=0;j<=rows;j++) for(let i=0;i<count;i++) {
      const a=2*PI*i/count,s=sin(a),c=cos(a), t=j/rows;
      const f=(k,v=0)=>noise.noise(k*s,k*c,seed+v);
      const spine=f(4)+.52*f(11)+.24*f(26)+.105*f(59);
      const tooth=f(18,2*t)+.48*f(41,4*t);
      const peak=(rise+amplitude*spine)*envelope(a);
      const r=radius*(.69+.31*t+.104*f(6)+.091*tooth);
      const y=base+(peak-base)*t+3.4*tooth+.84*sin(33*t+spine);
      const shade=.61+.21*tooth+.32*t;
      colors.push(shade,shade,shade);
      const k=positions.length/3, next=k+(i===count-1?1-count:1);
      positions.push(s*r,y,c*r);
      if(j) faces.push(k-count,k,next,next,next-count,k-count);
    }
  }
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  geometry.setIndex(faces);
  geometry.computeVertexNormals();
  const stone=valleyTerrain({...palette,time});
  stone.side=T.DoubleSide;
  group.add(new T.Mesh(geometry,stone));
}

// A single scatter for the four beds and their walks. Interleave all
// reaches so the Lite prefix keeps the same distribution as the full set.
export function gardenPebbles(group,m,random,mobile) {
  const count=mobile?5200:11200;
  const shape=new T.IcosahedronGeometry(1,0);
  shape.setAttribute('normal',shape.attributes.position.clone());
  const pebbles=new T.InstancedMesh(shape,m.gem,count);
  pebbles.name='Pearl and ruby pebbles';
  const matrix=new T.Matrix4(),color=new T.Color(),scale=new T.Vector3();
  for(let i=0;i<count;i++) {
    const z=-77+random()*164, c=channel(i%4,z);
    const inBed=i%5!==0;
    const r=inBed?.035+.092*random()**2:.021+.048*random()**2;
    let x=c.x+(random()*2-1)*(c.w-.46);
    if(!inBed) {
      const innerWalk=i%3===0;
      x=innerWalk?c.sign*(2.62+random()*1.44):c.x-c.sign*(c.w+.21+random()*1.42);
    }
    const y=inBed?grade(z)-.22:getGroundY(x,z);
    matrix.makeRotationY(PI*random()).scale(scale.set(r,r*(inBed?.81:.33),r*.86))
      .setPosition(x,y-.09*r,z);
    pebbles.setMatrixAt(i,matrix);
    pebbles.setColorAt(i,color.setHex(random()<.24?0xca0736:0xfff9f5));
  }
  group.add(pebbles);
  return pebbles;
}
