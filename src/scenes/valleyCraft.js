import { pbrTexture } from '../core/pbrAssets.js';
import { channel, grade, rillZ, springs, tree } from './valleyPlan.js';
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { vistaBatch } from './vistaBatch.js';
import { vistaMaterial, valleyFog } from '../core/vistaAtmosphere.js';
import { vistaShade } from '../core/vistaLight.js';
import { createMicroQuality, pearlGravel, withMicroDetail } from '../core/microDetail.js';
import { refractionBuffer } from '../core/waterOptics.js';

export const V=T.Vector3;
export const lathe=(points,sides=16)=>new T.LatheGeometry(points.map(v=>new T.Vector2(...v)),sides);
export function tube(points,r,n=16,sides=6) {
  return new T.TubeGeometry(new T.CatmullRomCurve3(points),n,r,sides);
}

// All profiles follow the same convention. Adjacent ribbons can share their
// coordinates exactly while retaining different normals across a bevel.
export function ribbon(rows) {
  const m=rows.length, n=rows[0].length, verts=m*n;
  const pos=new Float32Array(verts*3), uv=new Float32Array(verts*2);
  const index=verts>65535
    ? new Uint32Array((m-1)*(n-1)*6)
    : new Uint16Array((m-1)*(n-1)*6);
  let p=0, t=0, q=0;
  for(let r=0;r<m;r++) {
    const row=rows[r];
    for(let i=0;i<n;i++) {
      const pt=row[i], x=pt[0], y=pt[1], z=pt[2];
      pos[p++]=x; pos[p++]=y; pos[p++]=z;
      uv[t++]=pt[3]??x; uv[t++]=pt[4]??z;
      if(r && i) {
        const k=r*n+i;
        index[q++]=k-n-1; index[q++]=k-1; index[q++]=k-n;
        index[q++]=k-1; index[q++]=k; index[q++]=k-n;
      }
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.BufferAttribute(pos,3));
  g.setAttribute('uv',new T.BufferAttribute(uv,2));
  g.setIndex(new T.BufferAttribute(index,1));
  g.computeVertexNormals();
  return g;
}

// Fit the same cutter to full stretchers and half closers. The normal on
// the unit mould records the direction around each rolled, 38 mm arris.
function chasedBrick(quality) {
  const metal=new T.MeshStandardMaterial({metalness:.964,roughness:.164});
  metal.onBeforeCompile=shader=>{
    const varying='varying vec3 brickPoint, brickHalf;\n';
    shader.vertexShader=varying+shader.vertexShader
      .replace('#include <beginnormal_vertex>',`
        #include <beginnormal_vertex>
        vec3 sizeM=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),
                        length(instanceMatrix[2].xyz));
        objectNormal*=sizeM;
      `)
      .replace('#include <begin_vertex>',`
        #include <begin_vertex>
        brickHalf=.5*sizeM;
        brickPoint=sign(position)*(brickHalf-.038)+normal*.038;
        transformed=brickPoint/sizeM;
      `);
    shader.fragmentShader=varying+shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 ray=reflect(-normalize(vViewPosition),normal)*mat3(viewMatrix);
      float streak=exp(-19.*abs(ray.y-.24))+.64*exp(-26.*abs(ray.y+.31));
      vec3 sheen=mix(vec3(.34,.29,.24),vec3(.72,.89,1.),smoothstep(-.17,.56,ray.y));
      outgoingLight+=diffuseColor.rgb*(sheen+.92*streak)*microAO;
      outgoingLight*=mix(.49,1.,smoothstep(-.002,.03,edgeDist));
      #include <opaque_fragment>
    `);
  };
  return withMicroDetail(metal,'gold',{daylight:true,key:'v16-qusur-bevel',quality,surfaceGLSL:`
    vec3 inset=brickHalf-abs(brickPoint);
    float edgeDist=min(inset.x,inset.y);
    float face=1.-smoothstep(.008,.038,inset.z);
    vec2 q=abs(brickPoint.xy);
    // A narrow double fillet with a small eight-point stamp at either end.
    vec2 stamp=abs(q-vec2(brickHalf.x-.162,0.));
    float rosette=min(max(stamp.x,stamp.y),dot(stamp,vec2(.707107)));
    float line=min(abs(abs(edgeDist-.071)-.009),
                   min(abs(rosette-.061),abs(rosette-.032)));
    float aa=max(.0007,.6*pxWorld);
    float groove=face*(1.-smoothstep(.001,.004+aa,line))*.004/(.004+aa);
    float cut=face*(1.-smoothstep(.0,.043,edgeDist));
    vec3 brush=vMicroBrushPos*vec3(.035,1.,1.);
    float silk=microOctave(brush,94.,.000118,pxWorld,microHeight,extraAlpha2);
    float fileMark=microOctave(brush,317.,.000042,pxWorld,microHeight,extraAlpha2);
    float polish=microOctave(brush,870.,.000012,pxWorld,microHeight,extraAlpha2);
    microHeight-=.0032*groove+.0038*cut;
    microAO*=1.-.67*groove;
    diffuseColor.rgb*=1.+.054*silk+.069*fileMark+.05*polish-.26*groove;
    roughnessFactor+=.036*silk+.036*fileMark-.044*cut+.13*groove;
  `});
}

// Sample the same eight rows per metre as the land strips. Two tracks of
// bank positions include the fork islands. The third follows terrace height.
const bankSamples=8, bankStart=-80.5, bankCount=(113-bankStart)*bankSamples+1;
function shoreline() {
  const data=new Uint16Array(bankCount*3*4);
  for(let i=0;i<bankCount;i++){
    const z=bankStart+i/bankSamples;
    for(let row=0;row<2;row++){
      const c=channel(2+row,z);
      data.set([c.x-c.w,c.x+c.w,c.branch-c.width,c.branch+c.width]
        .map(n=>T.DataUtils.toHalfFloat(n)),4*(row*bankCount+i));
    }
    data[4*(2*bankCount+i)]=T.DataUtils.toHalfFloat(grade(z));
  }
  const map=new T.DataTexture(data,bankCount,3,T.RGBAFormat,T.HalfFloatType);
  map.minFilter=map.magFilter=T.LinearFilter;
  map.needsUpdate=true;
  return map;
}

const bankGLSL=/* glsl */`
  uniform highp sampler2D bankSurvey;
  float bankDistance(vec3 p){
    float x=abs(p.x);
    float u=((p.z+${-bankStart})*${bankSamples}.+.5)/${bankCount}.;
    vec4 d=min(abs(x-texture2D(bankSurvey,vec2(u,1./6.))),
               abs(x-texture2D(bankSurvey,vec2(u,.5))));
    float height=abs(p.y-texture2D(bankSurvey,vec2(u,5./6.)).r);
    float bank=max(${bankStart}-p.z,min(min(d.x,d.y),min(d.z,d.w)));
    float crossZ=abs(p.z-${rillZ}.);
    float rill=max(crossZ-1.5,x-${springs[1]}.);
    float bowl=abs(length(vec2(x-${springs[1]}.,crossZ))-1.62);
    return min(bank+3.*height,min(rill+3.*height,bowl+4.*max(height-.79,0.)));
  }

  // Local reflection proxy for the fluted trunk against the dawn sky.
  // Intersect the reflected ray with its axis plane, preserving parallax.
  vec3 wetRadiance(vec3 p,vec3 ray){
    vec3 sky=mix(vec3(1.22,1.06,.84),vec3(.42,.68,.74),smoothstep(.08,.65,ray.y));
    vec2 delta=vec2(${tree.x},${tree.z}.)-p.xz;
    float t=dot(delta,ray.xz)/max(.001,dot(ray.xz,ray.xz));
    float y=p.y+ray.y*t;
    float side=length(delta-t*ray.xz);
    float flute=micro_noise3(vec3(side*7.,y*.38,1.));
    float radius=2.94-.084*y+.34*flute;
    float trunk=step(0.,t)*(1.-smoothstep(radius-.11,radius+.11,side))
               *(1.-smoothstep(9.,15.,y))*smoothstep(0.,.3,y);
    return mix(sky,vec3(1.,.55,.11)*(.32+1.6*flute),trunk);
  }
`;

export function materials(light,time,quality=createMicroQuality()) {
  const shore={survey:shoreline(),helpers:bankGLSL};
  // Shadow a single dawn key, with cool fill even in the deepest gardens.
  // Both the finish and atmospheric pass run in linear light before AgX.
  function shade(m,name) {
    m.name=name;
    const finish=m.onBeforeCompile.bind(m);
    return vistaMaterial(m,'v14-shade',(shader,renderer)=>{
      finish(shader,renderer);
      Object.assign(shader.uniforms,light.uniforms);
      shader.fragmentShader=vistaShade+shader.fragmentShader.replace('#include <opaque_fragment>',`
        float access=sunAccess(vVistaWorld+.075*transformNormalByInverseViewMatrix(normal,viewMatrix));
        outgoingLight*=mix(vec3(.28,.36,.42),vec3(1.),access);
        #include <opaque_fragment>
      `);
    },'vVistaWorld',valleyFog,time);
  }
  function finish(name,color,metalness,roughness,variant,extra={}) {
    const m=new T.MeshStandardMaterial({color,metalness,roughness,...extra});
    if(variant==='gold') m.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
        vec3 view=normalize(vViewPosition);
        vec3 reflected=reflect(-view,normal)*mat3(viewMatrix);
        float stripe=exp(-14.*abs(reflected.y-.26));
        outgoingLight*=.75+.11*smoothstep(-.39,.68,reflected.y);
        outgoingLight+=diffuseColor.rgb*(.05+.51*stripe);
        #include <opaque_fragment>
      `);
    };
    if(variant) withMicroDetail(m,variant,{
      daylight:true,
      key:'v14-micro/'+(variant==='gold'?'gold-stripe':variant)+(variant==='alabaster'?'+shore':''),
      shore:variant==='alabaster'?shore:null,
      quality
    });
    return shade(m,name);
  }
  // One draw per prototype across both gardens. The table, ewer, platter
  // and interwoven frames all inherit the finish of their side of the axis.
  const gardenMetal=new T.MeshStandardMaterial({metalness:.95,roughness:.176});
  gardenMetal.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 ray=reflect(-normalize(vViewPosition),normal)*mat3(viewMatrix);
      float lightBand=exp(-17.*abs(ray.y-.23))+.57*exp(-23.*abs(ray.y+.48));
      float skylight=smoothstep(-.17,.68,ray.y);
      outgoingLight+=diffuseColor.rgb*(.31+.39*skylight+1.08*lightBand);
      float crest=max3(outgoingLight);
      if(crest>1.)outgoingLight*=(1.+.72*(1.-exp((1.-crest)/.72)))/crest;
      #include <opaque_fragment>
    `);
  };
  withMicroDetail(gardenMetal,'gold',{daylight:true,key:'v14-garden-metal',quality,metalnessGLSL:`
    diffuseColor.rgb=vVistaWorld.x<0.?vec3(1.,.47,.041):vec3(.813,.926,1.);
    #ifdef USE_COLOR
      // Per-gate accents override the usual west/east garden zoning.
      if(any(lessThan(vColor.rgb,vec3(.999)))) diffuseColor.rgb=vColor.rgb;
    #endif
  `});
  const paving=new T.MeshStandardMaterial({
    color:0xe9e6df,roughness:.76,metalness:0,
    map:pbrTexture('marble_diff.jpg',1/4.8),
    normalMap:pbrTexture('marble_nor_gl.jpg',1/4.8),normalScale:new T.Vector2(.45,.45),
    roughnessMap:pbrTexture('marble_rough.jpg',1/4.8)
  });
  paving.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <map_fragment>',`
        #include <map_fragment>
        diffuseColor.rgb=mix(diffuse,diffuseColor.rgb,.65);
      `)
      .replace('#include <metalnessmap_fragment>',`
      #include <metalnessmap_fragment>
      // Pinched eight-pointed rosettes between two tessellated borders.
      vec2 local=mod(p.xz+1.2,2.4)-1.2;
      vec2 a=abs(local);
      float angle=atan(local.x,local.y+.00001), r=length(a);
      float fillet=abs(r-.67-.127*cos(8.*angle));
      vec2 q=microSquares(a);
      float starLine=min(abs(min(q.x,q.y)-.87),abs(max(q.x,q.y)-.42));
      float rim=abs(max(a.x,a.y)-1.087);
      float border=abs(abs(p.x)-3.83);
      float line=min(min(starLine,fillet),min(rim,min(border,abs(border-.23))));
      float aa=min(.17,max(.002,pxWorld*.67));
      float stripeWidth=mix(.014,.046,1.-step(.31,border));
      float leafMark=(1.-smoothstep(0.,stripeWidth+aa,line))*stripeWidth/(stripeWidth+.52*aa);
      float panel=.5+.5*cos(dot(floor((p.xz+1.2)/2.4),vec2(32.64,14.2)));
      diffuseColor.rgb*=.83+.14*panel+.046*cos(p.x*2.+p.z);
      vec3 metal=mix(vec3(.48,.64,.73),vec3(.94,.5,.064),1.-smoothstep(13.,24.,p.z));
      float edgeMark=1.-smoothstep(.085,.125,abs(border-.12));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.034,.189,.164),edgeMark*.85);
      diffuseColor.rgb=mix(diffuseColor.rgb,metal,leafMark);
      metalnessFactor+=.66*leafMark;
      totalEmissiveRadiance+=metal*leafMark*.14;
    `);
  };
  withMicroDetail(paving,'paving',{daylight:true,shore,key:'v20-marquetry',quality,metalnessGLSL:pearlGravel(.957)});
  const sand=new T.MeshStandardMaterial({color:0xffedce,roughness:.89});
  withMicroDetail(sand,'stone',{daylight:true,shore,key:'v20-darmak',quality,metalnessGLSL:pearlGravel(.91),surfaceGLSL:`
    vec3 sandPos=mat3(.8,0.,.6,0.,1.,0.,-.6,0.,.8)*p;
    float ochre=micro_noise3(sandPos*.245);
    float thicket=.46*ochre+.31*micro_noise3(sandPos*1.3+ochre)
      +.18*micro_noise3(sandPos*4.34)+.05*micro_noise3(p*8.61);
    float grit=microOctave(p,13.,.0012,pxWorld,microHeight,extraAlpha2);
    float dust=microOctave(p,71.,.00063,pxWorld,microHeight,extraAlpha2);
    float grain=microOctave(p,326.,.00019,pxWorld,microHeight,extraAlpha2);
    vec3 saffron=mix(vec3(1.,.582,.138),vec3(1.,.987,.948),smoothstep(.26,.64,thicket+.17*grit));
    diffuseColor.rgb=saffron*(.98+.12*grit+.17*dust+.19*grain);
    float grove=max(smoothstep(39.,49.,abs(p.x)),smoothstep(79.,93.,abs(p.z)));
    float moss=grove*smoothstep(.24,.56,thicket+.23*grit+.17*dust);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.043,.159,.052),moss*.93);
    microHeight+=.006*thicket;
  `});
  const bed=new T.MeshStandardMaterial({
    color:0xf3f8ff,roughness:.54,
    map:pbrTexture('pebbles_diff.jpg',.5),
    normalMap:pbrTexture('pebbles_nor_gl.jpg',.5),
    roughnessMap:pbrTexture('pebbles_rough.jpg',.5)
  });
  withMicroDetail(bed,'gem',{daylight:true,key:'v16-gravel',quality,surfaceGLSL:`
    float drift=microOctave(p,3.8,.004,pxWorld,microHeight,extraAlpha2);
    diffuseColor.rgb*=.88+.4*drift;
  `,metalnessGLSL:pearlGravel(.19)});
  const gem=new T.MeshStandardMaterial({metalness:.18,roughness:.16});
  gem.customProgramCacheKey=()=>'v14-gem';
  gem.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 eye=normalize(vViewPosition);
      float edge=pow2(1.-abs(dot(eye,normal)));
      float glint=pow(max(0.,dot(reflect(-eye,normal),normalize(vec3(-.41,.7,.54)))),46.);
      vec3 shine=mix(vec3(.5,.72,.95),vec3(1.,.68,.73),edge);
      outgoingLight+=diffuseColor.rgb*(.31+edge*shine)+vec3(1.9,2.,2.3)*glint;
      #include <opaque_fragment>
    `);
  };
  const glow= vistaMaterial(new T.MeshBasicMaterial({color:new T.Color(3.93,1.88,.397)}),
    'v14-glow',null,'vVistaWorld',valleyFog,time);
  glow.name='Lantern light';
  return {
    shade, glow, quality, refraction:refractionBuffer(),
    gardenMetal:shade(gardenMetal,'West garden gold • East garden silver'),
    paving:shade(paving,'Inlaid marble'),sand:shade(sand,'Darmak and saffron'),
    stone:finish('Carved alabaster',0xfff0d9,0,.78,'alabaster',{
      normalMap:pbrTexture('marble_nor_gl.jpg'),normalScale:new T.Vector2(.35,.35),
      roughnessMap:pbrTexture('marble_rough.jpg')
    }),
    pearl:finish('Pearl shell',0xfff7f3,.18,.24,'nacre',{side:T.DoubleSide,emissive:0x271b1b}),
    gold:finish('Brushed gold',0xe8a340,.81,.32,'gold',{emissive:0x2d1502}),
    silver:finish('Silver',0xd3ebff,.68,.28,'gold',{emissive:0x101922}),
    yaqut:shade(new T.MeshPhysicalMaterial({
      color:0x9b111e,metalness:.05,roughness:.08,ior:1.77,clearcoat:1,clearcoatRoughness:.04,
      emissive:0x3d050c,emissiveIntensity:.45,iridescence:.15,iridescenceIOR:1.77
    }),'Yaqut • ruby inlay'),
    jade:finish('Malachite',0x086154,.24,.26),
    mortar:shade(new T.MeshPhysicalMaterial({color:0x20100a,roughness:1,specularIntensity:.035,
      sheen:.18,sheenColor:0x442419,sheenRoughness:1}),'Velvet musk mortar'),
    gem:shade(gem,'Pearls and rubies'),
    bed:shade(bed,'Pearl gravel'),
    brick:shade(chasedBrick(quality),'Qusur • chamfered gold and silver')
  };
}

// Reuse an entire carved assembly as a handful of instanced draws. Swept
// one-off surfaces instead share a single indexed mesh for each finish.
export function workshop(group) {
  const {place,flush}=vistaBatch(group);
  const box=new T.BoxGeometry(), column=new T.CylinderGeometry(1,1,1,12);
  const gem=new T.OctahedronGeometry(), pieces=new Map();
  function add(mat,geo) {
    if(!geo.index) geo.setIndex(Array.from({length:geo.attributes.position.count},(_,i)=>i));
    if(!pieces.has(mat)) pieces.set(mat,[]);
    pieces.get(mat).push(geo);
  }
  function block(mat,x,y,z,w,h,d,yaw=0,lean=0,pitch=0) {
    place(box,mat,new V(x,y,z),w,h,d,yaw,lean,pitch);
  }
  function post(mat,x,y,z,r,h) { place(column,mat,new V(x,y,z),r,h,r); }
  function jewel(mat,x,y,z,r,h=r) { place(gem,mat,new V(x,y,z),r,h,r); }
  function prototype(build,detail=[]) {
    const parts=new Map();
    function stamp(mat,geo,x=0,y=0,z=0) {
      if(!geo.index) geo.setIndex(Array.from({length:geo.attributes.position.count},(_,i)=>i));
      if(!parts.has(mat)) parts.set(mat,[]);
      parts.get(mat).push(geo.translate(x,y,z));
    }
    build(stamp);
    const molds=[...parts].map(([mat,geos])=>{
      const geometry=mergeGeometries(geos);
      if(detail.includes(mat)) geometry.userData.fineRelief=true;
      return [mat,geometry];
    });
    return (x,y,z,yaw=0,sx=1,sy=sx,sz=sx,accent)=>{
      for (const [mat,geo] of molds) {
        const tint=accent?.get(mat);
        place(geo,mat,new V(x,y,z),sx,sy,sz,yaw,0,0,tint);
      }
    };
  }
  function finish() {
    for(const [mat,parts] of pieces) {
      const mesh=new T.Mesh(mergeGeometries(parts),mat);
      mesh.name=mat.name;
      group.add(mesh);
    }
    flush();
  }
  return {place,block,post,jewel,add,prototype,finish};
}
