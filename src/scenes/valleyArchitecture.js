import { vistaShade } from '../core/vistaLight.js';
import * as T from 'three';
import { heightFog, vistaMaterial } from '../core/vistaAtmosphere.js';
import { frame, vistaBatch } from './vistaBatch.js';

const {sin,cos,PI}=Math;
const lathe=(profile,sides)=>new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),sides);

// Sweep both sides of a hollow pearl from the floor to the crown. Each
// pair of openings meets at the apex of a carved arch. The rolled reveal
// follows the same boundary as both skins, including at the spring line.
export function hollowPearl({radius,height,spring,arch,opening,thickness,doors=4,squareness=0}) {
  const positions=[],faces=[],angle=2*PI/doors;
  const columns=128/doors, jamb=8, vault=24, cap=28, roll=10;
  const apex=jamb+vault, crown=apex+cap;
  const cols=columns+1, rows=crown+1, depth=roll+1;
  const index=new Int32Array(doors*cols*rows*depth).fill(-1);
  function point(bay,i,j,k) {
    if(j===crown){bay=0;i=0;}
    else if(j>=apex && i===columns){bay=(bay+1)%doors;i=0;}
    const key=((bay*cols+i)*rows+j)*depth+k;
    const cached=index[key];
    if(cached!==-1)return cached;
    const turn=PI*k/roll, inset=thickness*(1-cos(turn))*.5;
    const curve=sin(turn)*thickness*.45;
    const rise=height-spring-inset;
    const t=PI*.5*Math.min(1,Math.max(0,(j-jamb)/vault));
    const gap=(opening-curve/radius)*cos(t)*(1-.12*sin(t)**2);
    const a=bay*angle+gap+(angle-2*gap)*i/columns;
    const phi=Math.asin((arch-curve)*sin(t)/rise);
    const dome=phi+(PI*.5-phi)*Math.max(0,j-apex)/cap;
    const u=Math.min(1,j/jamb);
    const y=spring*u+rise*sin(dome);
    // The four corners of a tent soften continuously into the pearl crown.
    const n=2+squareness*cos(dome)**2;
    const extent=(Math.abs(sin(a))**n+Math.abs(cos(a))**n)**(-1/n);
    const r=(radius-inset)*cos(dome)*extent*(1-.036*(1-u)**2);
    positions.push(r*sin(a),y,r*cos(a));
    return index[key]=positions.length/3-1;
  }
  // Index shared boundaries directly before computing normals. A single index
  // at each pole and portal tip avoids a lighting seam across the shell.
  function patch(n,h,sample,reverse,pole=false) {
    let prior;
    for(let j=0;j<=h;j++) {
      const row=Array.from({length:n+1},(_,i)=>sample(i,j));
      if(j) for(let i=0;i<n;i++) {
        const a=prior[i],b=prior[i+1],c=row[i],d=row[i+1];
        if(reverse)faces.push(a,c,b);
        else faces.push(a,b,c);
        if(pole && j===h)continue;
        if(reverse)faces.push(b,c,d);
        else faces.push(b,d,c);
      }
      prior=row;
    }
  }
  for(let b=0;b<doors;b++) {
    for(const k of [0,roll])
      patch(columns,apex+cap,(i,j)=>point(b,i,j,k),k>0,true);
    for(const i of [0,columns])
      patch(roll,apex,(k,j)=>point(b,i,j,k),i===0);
    patch(columns,roll,(i,k)=>point(b,i,0,k),true);
  }
  const mesh=new T.BufferGeometry();
  mesh.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  mesh.setIndex(faces);
  mesh.computeVertexNormals();
  return mesh;
}

// One paired mould for all eight thresholds. Local +Z faces the garden.
// Turn each leaf about its own jamb, including the border, boss and ring.
export function gateLeaves(shop,m,nav) {
  const pivot=4.14, span=pivot-.032; // bevels meet at the centre
  const ring=m.shade(new T.MeshStandardMaterial({
    color:0xffefc1,metalness:.83,roughness:.17,emissive:0xba843b,emissiveIntensity:1.37
  }),'Halqah • gate rings');
  // Turn one two-sided leaf around for the opposite hinge. All sixteen
  // leaves share the same geometry, including their inlays and rings.
  const leaf=shop.prototype(place=>{
    // A half arch on each leaf rises towards the meeting edge.
    function panel(inset,depth) {
      const outline=new T.Shape();
      outline.moveTo(inset,inset);
      outline.lineTo(inset,7.04-inset);
      outline.quadraticCurveTo(inset,10.78-inset,span-inset,12.74-inset);
      outline.lineTo(span-inset,inset);
      outline.closePath();
      return new T.ExtrudeGeometry(outline,{depth,bevelThickness:.034,bevelSize:.032,
        bevelSegments:3,curveSegments:24}).translate(0,0,-depth/2);
    }
    place(m.gold,panel(0,.34));
    place(m.jade,panel(.24,.388));
    place(m.gold,panel(.39,.431));
    place(m.jade,panel(.53,.47));
    for(const face of [-1,1]) {
      const rail=(u,y,w,h)=>place(m.gold,new T.BoxGeometry(w,h,.075),u,y,face*.263);
      for(const u of [.67,span-.67])rail(u,3.94,.052,6.65);
      for(const h of [.63,1.19,3.86,7.24])rail(span/2,h,span-1.28,.075);
      for(const u of [1.19,span-1.19])rail(u,5.55,.042,3.37);
      for(const h of [5.56,8.65]) {
        for(const d of [-1,1])for(const k of [-1,1])
          place(m.gold,new T.BoxGeometry(.073,1.26,.061).rotateZ(d*k*.62),
            span/2+d*.365,h+k*.51,face*.273);
        place(h===5.56?m.yaqut:m.silver,new T.OctahedronGeometry(.32).scale(1,1.58,.36),span/2,h,face*.27);
      }
      const u=span-1.26;
      place(m.gold,new T.CylinderGeometry(.256,.288,.14,8).rotateX(PI/2),u,3.1,face*.315);
      place(ring,new T.SphereGeometry(.14,16,12),u,3.1,face*.423);
      place(ring,new T.TorusGeometry(.497,.071,12,56),u,2.604,face*.451);
    }
  });
  return (x,y,z,yaw,open)=>{
    const at=frame(new T.Vector3(x,y,z),yaw);
    const swing=open?1.19:0, setback=open?.96:0;
    for(const s of [-1,1]) {
      const hinge=at(s*pivot,open?.055:.03,-setback);
      leaf(hinge.x,hinge.y,hinge.z,yaw-s*swing+(s>0?PI:0));
      if(open){
        const p=at(s*(pivot-span*.5*cos(swing)),0,-setback-span*.5*sin(swing));
        nav.wall(p.x,p.z,span,.64,yaw-s*swing);
      }
    }
    if(!open){
      nav.wall(x,z,2*pivot,1.04,yaw);
      // Back the varying arch heights and the narrow reveals at the jambs.
      const head=at(0,11.5,-.53);
      shop.block(m.stone,head.x,head.y,head.z,10.6,9.2,.46,yaw);
      for(const s of [-1,1]){
        const p=at(s*4.67,3.5,-.53);
        shop.block(m.stone,p.x,p.y,p.z,1.15,7.1,.46,yaw);
      }
    }
  };
}

// Two rows of pointed windows. Project the sightline into the local tangent
// plane to reveal the jamb, sill and recessed light source as the eye moves.
const windows = /* glsl */`
  float turn=atan(vPart.x,vPart.z+.0001)/6.283185+.5;
  vec2 grid=vec2(14.*turn,2.*(vPart.y+.5));
  vec2 cell=floor(grid), q=fract(grid)-.5;
  q.y*=1.72;
  vec3 V=normalize(cameraPosition-vVistaWorld);
  vec2 radial=normalize(vVistaWorld.xz-vCenter.xz);
  vec2 shear=vec2(dot(V.xz,vec2(radial.y,-radial.x)),V.y);
  vec2 inner=q-.085*shear/max(dot(radial,V.xz),.26);
  float sd=max(length(vec2(abs(q.x)+.23,max(0.,q.y-.14)))-.452,-.52-q.y);
  float recess=max(length(vec2(abs(inner.x)+.23,max(0.,inner.y-.14)))-.45,-.51-inner.y);
  float width=clamp(fwidth(sd),.023,.49);
  float hole=1.-smoothstep(-width*.5,width*.5,sd);
  float reveal=1.-smoothstep(-width*.5,width*.5,recess);
  float border=1.-smoothstep(-width,width,abs(sd-.056)-.061);
  float seed=dot(vCenter.xz,vec2(.132,.373))+dot(cell,vec2(.581,.793));
  float occupancy=fract(sin(seed*42.71)*418.7);
  float temp=fract(sin(seed*9.35)*324.2);
  vec3 lamp=mix(vec3(1.,.261,.051),vec3(1.,.558,.203),temp);
  diffuseColor.rgb*=1.-.93*hole;
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.46,.221,.049),.74*border);
  diffuseColor.rgb*=.69+.31*smoothstep(-.52,.08,vPart.y);
  float source=hole*(.21+reveal*(.42+1.53*exp(-12.*dot(inner,inner))));
  // Pier shafts, a pierced fanlight and a thin enamel band at the spring.
  // Use arc length derivatives across the wrap instead of dFdx(atan(...)).
  float paneWidth=length(fwidth(vPart.xz))*2.23;
  float resolved=1.-smoothstep(.09,.29,paneWidth);
  float stem=(1.-smoothstep(.014,.046+paneWidth*.38,abs(inner.x)))*hole;
  float lace=abs(abs(inner.x)+.31*abs(inner.y-.16)-.149);
  float fan=(1.-smoothstep(.008,.033+.23*paneWidth,lace))*smoothstep(.06,.17,inner.y)*hole;
  float mullion=max(stem,fan)*resolved;
  float pier=1.-smoothstep(.024,.111+paneWidth*.41,.5-abs(q.x));
  float belt=smoothstep(.628,.702,abs(q.y));
  float diamond=1.-smoothstep(.04,.071+paneWidth,abs(abs(q.x)-.26)+abs(abs(q.y)-.734));
  vec3 gilding=vec3(.72,.347,.052);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.021,.157,.15),.83*belt);
  diffuseColor.rgb=mix(diffuseColor.rgb,gilding,max(mullion,max(pier*.76,diamond)*resolved));
  totalEmissiveRadiance+=lamp*(.12*border+source*(1.-.78*mullion))*mix(.043,2.52,step(.31,occupancy));
  totalEmissiveRadiance+=vec3(.106,.061,.019)*(diamond+pier)*resolved;
`;

const ribs=/* glsl */`
  float azimuth=atan(vPart.x,vPart.z+.0001);
  float rib=azimuth*16.;
  // Differentiate circumference instead of the wrapped angle.
  float span=length(fwidth(vPart.xz))/max(length(vPart.xz),.01);
  float resolved=1.-smoothstep(.082,.31,span);
  vec3 tangent=vec3(cos(azimuth),0.,-sin(azimuth));
  normal=normalize(normal+mat3(viewMatrix)*tangent*(.19*sin(rib)*resolved));
  float chase=pow(.5-.5*cos(rib),8.)*resolved;
  diffuseColor.rgb*=1.-.24*resolved*pow(.5-.5*cos(rib),2.);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.85,.425,.082),chase*.93);
  totalEmissiveRadiance+=vec3(.17,.085,.023)*chase;
`;

// The distant palace walls follow the same gold/silver running bond as
// the summit courts. Filter the slender joints separately from each course.
const courses = /* glsl */`
  vec3 N=normal*mat3(viewMatrix);
  float run=abs(N.x)>abs(N.z)?vVistaWorld.z:vVistaWorld.x;
  vec2 block=vec2(run/.84,vVistaWorld.y/.315);
  vec2 aa=max(fwidth(block),vec2(.001));
  float odd=mod(floor(block.y),2.);
  block.x+=.5*odd;
  vec2 margin=.5-abs(fract(block)-.5);
  vec2 line=vec2(.006,.016);
  vec2 seam=clamp((line-margin)/aa+.5,0.,1.)*min(vec2(1.),2.*line/aa);
  float air=1.-smoothstep(30.,145.,length(vViewPosition));
  float joint=max(seam.x,seam.y)*air*(1.-smoothstep(.12,.65,aa.y));
  float resolved=(1.-smoothstep(.24,.93,aa.y))*(.29+.71*air);
  float course=mix(.5,mod(floor(block.x)+floor(block.y),2.),
                   resolved*smoothstep(0.,1.,min(margin.x/aa.x,margin.y/aa.y)));
  vec3 brick=mix(vec3(.92,.95,.99),vec3(.95,.78,.38),course);
  float polish=fract(dot(floor(block),vec2(.618,.317)))-.5;
  brick*=1.+.135*polish*resolved;
  diffuseColor.rgb=mix(brick,vec3(.09,.042,.024),joint);
  metalnessFactor=metalness*(1.-joint);
  roughnessFactor=mix(.235+.075*course,.96,joint);
  // Supplement the indoor environment map with the open valley horizon.
  vec3 reflected=reflect(-normalize(vViewPosition),normal)*mat3(viewMatrix);
  vec3 sky=mix(vec3(.18,.16,.115),vec3(.4,.56,.67),smoothstep(-.38,.67,reflected.y));
  float horizon=.23+.074*sin(9.*reflected.x+5.*reflected.z);
  sky+=vec3(.55,.397,.235)*exp(-12.*abs(reflected.y-horizon+.038*polish*resolved));
  totalEmissiveRadiance+=brick*sky*(1.-joint)*(.64+.3*vPart.y);
`;

const voussoirs = /* glsl */`
  // Invert the quadratic arch's x(t) to locate its actual inner edge.
  float t=(sqrt(.0324+7.28*max(0.,2.-abs(vPart.x)))-.18)/3.64;
  float soffit=(vPart.y-t*(2.44-.21*t))*(.18+3.64*t)/length(vec2(.18+3.64*t,2.44-.42*t));
  float wedge=atan(vPart.y,vPart.x)*7.3211;
  float fw=clamp(fwidth(wedge),.015,1.);
  float jointLine=smoothstep(.42-.5*fw,.42+.5*fw,abs(fract(wedge)-.5));
  float cut=1.-smoothstep(.33,.42,soffit);
  diffuseColor.rgb=mix(diffuseColor.rgb,diffuse*(1.17+.21*fract(floor(wedge)*.618)
    -.79*jointLine-.54*smoothstep(.26,.37,soffit)),cut);
  diffuseColor.rgb*=.56+.44*smoothstep(-.01,.14,soffit);
  diffuseColor.rgb*=.56+.44*smoothstep(.12,.22,abs(vPart.z));
  float stringCourse=1.-smoothstep(.013,.061+.18*fw,abs(soffit-.361));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.197,.028),.71*stringCourse);
  // The two half lozenges on adjacent spans meet over the pier axis.
  float inlay=abs(abs(vPart.x)-2.)+.71*abs(vPart.y-2.06);
  float enamel=1.-smoothstep(.159,.218+.11*fw,inlay);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.064,.204,.166),enamel);
  diffuseColor.rgb+=vec3(.51,.281,.06)*(1.-smoothstep(.041,.098+.11*fw,inlay));
  float ruby=(1.-smoothstep(.04,.06+.11*fw,inlay))*.06/(.06+fw);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.58,.06,.11),ruby);
`;

function finishes(fog,time,illumination) {
  const night=fog===heightFog;
  function masonry(color, name, patches={}, metalness=0) {
    const material=new T.MeshStandardMaterial({color,metalness,roughness:.48});
    material.name=name;
    return vistaMaterial(material,(night?'night-':'pearl-')+name+'-v11',shader=>{
      const varyings='varying vec3 vPart; flat varying vec3 vCenter;\n';
      shader.vertexShader=varyings+shader.vertexShader.replace('#include <begin_vertex>',`
        #include <begin_vertex>
        vPart=position;
        vCenter=instanceMatrix[3].xyz;
      `);
      Object.assign(shader.uniforms,illumination.uniforms);
      shader.fragmentShader=varyings+vistaShade+shader.fragmentShader.replace('#include <aomap_fragment>',`
        #include <aomap_fragment>
        float exposure=sunAccess(vVistaWorld);
        reflectedLight.directDiffuse*=.26+.74*exposure;
        reflectedLight.indirectDiffuse*=.66+.34*exposure;
        reflectedLight.directSpecular*=exposure;
      `);
      for(const [chunk,code] of Object.entries(patches)){
        const include='#include <'+chunk+'>';
        shader.fragmentShader=shader.fragmentShader.replace(include,include+'\n'+code);
      }
    },'vVistaWorld',fog,time);
  }
  const light=night?'vec3(.26,.47,.73)':'vec3(.52,.291,.093)';
  const beacon=vistaMaterial(new T.MeshBasicMaterial({color:night?
    new T.Color(9.1,4.7,1.48):new T.Color(2.4,1.85,1.15)}),'finial-'+night,undefined,'vVistaWorld',fog,time);
  beacon.name='Lanterns';
  return {
    ivory:masonry(0xffefd3,'Cornices'),
    foundation:masonry(0xffffff,'Retaining walls',{normal_fragment_maps:courses},.89),
    arch:masonry(0xf5ddbe,'Voussoirs',{color_fragment:voussoirs}),
    gallery:masonry(0xffe7c4,'Drums',{emissivemap_fragment:windows+(night?'':'totalEmissiveRadiance*=.46;')}),
    loggia:masonry(0x31233a,'Loggias',{emissivemap_fragment:`
      float bay=fract((vPart.x+.5)*9.);
      float glow=exp(-8.*pow(abs(bay-.5),2.)-4.1*vPart.y*vPart.y);
      totalEmissiveRadiance+=vec3(1.,.37,.079)*(.036+.57*glow)*${night?'1.':'.49'};
    `}),
    roof:masonry(0xfff1de,'Ogee roofs',{normal_fragment_maps:ribs,aomap_fragment:`
      float rim=pow(1.-clamp(dot(normal,geometryViewDir),0.,1.),3.);
      reflectedLight.indirectSpecular+=${light}*rim;
    `},.13),
    gold:masonry(0xffc465,'Gilded trim',{emissivemap_fragment:
      'totalEmissiveRadiance+=vec3(.079,.034,.004);'},.43),
    beacon
  };
}

function ogee() {
  const dome=lathe([[1,0],[1.04,.14],[1.035,.29],[.984,.45],[.87,.627],
    [.701,.79],[.47,.92],[.29,1.016],[.152,1.12],[.052,1.235],[0,1.29]],32);
  const p=dome.attributes.position;
  for(let i=0;i<p.count;i++) {
    const a=Math.atan2(p.getX(i),p.getZ(i));
    const r=1+.039*cos(16*a);
    p.setXYZ(i,p.getX(i)*r,p.getY(i),p.getZ(i)*r);
  }
  dome.computeVertexNormals();
  const n=dome.attributes.normal;
  const rows=dome.parameters.points.length, seam=rows*dome.parameters.segments;
  for(let i=0;i<rows;i++){
    const s=new T.Vector3().fromBufferAttribute(n,i).add(new T.Vector3().fromBufferAttribute(n,i+seam)).normalize();
    n.setXYZ(i,s.x,s.y,s.z);
    n.setXYZ(i+seam,s.x,s.y,s.z);
  }
  return dome;
}

function spandrel() {
  const arch=new T.Shape();
  arch.moveTo(-2,0);
  arch.quadraticCurveTo(-1.91,1.22,0,2.23);
  arch.quadraticCurveTo(1.91,1.22,2,0);
  arch.lineTo(2,2.64); arch.lineTo(-2,2.64); arch.closePath();
  return new T.ExtrudeGeometry(arch,{depth:.42,curveSegments:10,bevelEnabled:false}).translate(0,0,-.21);
}

export function valleyArchitecture(group,garden,time,palette) {
  const {fog}=palette, night=fog===heightFog;
  const {place,flush}=vistaBatch(group);
  const {ivory,foundation,arch,gallery,loggia,roof,gold,beacon}=finishes(fog,time,palette.light);
  const cube=new T.BoxGeometry(), drum=new T.CylinderGeometry(1,1,1,16);
  const dome=ogee(), jewel=new T.OctahedronGeometry(), arcade=spandrel();
  const pier=new T.CylinderGeometry(.49,.71,1,4).rotateY(PI/4);
  const key=new T.CylinderGeometry(.39,.238,.58,4).rotateY(PI/4);
  const spike=lathe([[.124,1.11],[.062,1.31],[.112,1.36],[.041,1.41],[.029,1.64],[0,1.87]],10);
  const channel=new T.ShaderMaterial({
    name:'Aqueduct channels',uniforms:{time,vistaTime:time},
    vertexShader:`varying vec3 wp; void main() {
      wp=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
    }`,
    fragmentShader:/* glsl */`
      uniform float time;
      varying vec3 wp;
      ${fog}
      void main(){
        float wave=wp.x*4.7+wp.z*6.3-time*2.1+sin(wp.x*2.73-time);
        float glint=pow(.5+.5*sin(wave),5.)*(1.-smoothstep(.75,3.,fwidth(wave)));
        vec3 water=vec3(.072,.343,.314)+vec3(.32,.46,.33)*glint;
        gl_FragColor=vec4(twilightFog(water,wp),1.);
      }`
  });

  function palace(origin,yaw,size,variant=0) {
    const at=frame(origin,yaw,size);
    const block=(mat,x,y,z,w,h,d)=>place(cube,mat,at(x,y,z),w*size,h*size,d*size,yaw);
    // Stepped retaining walls, set-back court and an open, nine-bay veranda.
    const depth=night?12:15;
    block(foundation,0,-depth*.5,-.25,11.82,depth,7.46);
    block(foundation,0,-depth*.56-1.36,-.25,12.88,depth,8.28);
    for(const level of [-2.38,-5.76,-9.18]){
      block(ivory,0,level,-.25,13.06,.135,8.46);
      block(gold,0,level+.107,-.25,12.98,.079,8.38);
    }
    // Recessed lower court beneath the main arcade, with chamfered
    // pilasters carrying the projecting edge of the terrace above it.
    for(let i=-5;i<=5;i++) {
      const x=1.09*i;
      place(pier,ivory,at(x,-1.05,3.47),.32*size,1.94*size,.44*size,yaw);
      block(gold,x,-.31,3.6,.39,.1,.36);
    }
    for(const [level,w,d] of [[-2.14,13.09,8.53],[0,12.26,7.93],[1.88,10.82,6.37]]){
      block(ivory,0,level,-.25,w,.21,d);
      block(gold,0,level+.13,-.25,w+.05,.061,d+.05);
      block(ivory,0,level+.147,-.25,w-.24,.037,d-.24);
      for(let k=-4;k<=4;k++) {
        const x=k*w/9;
        if((k+variant)%3!==0) {
          garden.spill(at(x,level+.11,d*.5-.24),yaw,1.65*size,(1.36+.56*cos(k*8.21))*size);
          garden.shrub(at(x,level+.117,d*.5-.46),.67*size);
        } else {
          block(ivory,x,level+.31,d*.5-.42,.24,.42,.29);
          block(gold,x,level+.54,d*.5-.42,.31,.079,.33);
          place(jewel,beacon,at(x,level+.67,d*.5-.42),.088*size,.146*size,.088*size);
        }
      }
      for(const sign of [-1,1]) for(let j=-1;j<=1;j++)
        garden.spill(at(sign*w*.5,level+.07,j*d*.3-.25),yaw+sign*PI/2,2.73*size,1.93*size);
    }
    block(loggia,0,.98,-.71,10.46,1.72,5.21);
    for(let i=-4;i<=4;i++){
      const x=i*1.16;
      place(arcade,arch,at(x,.91,2.57),.29*size,.34*size,.65*size,yaw);
      place(jewel,beacon,at(x,1.14,2.11),.062*size,.174*size,.062*size);
    }
    for(let i=0;i<=9;i++){
      const x=(i-4.5)*1.16;
      place(drum,ivory,at(x,.57,2.57),.083*size,.89*size,.083*size);
      block(gold,x,.93,2.57,.251,.137,.254);
    }
    for(const sign of [-1,1]) {
      for(let j=0;j<3;j++) garden.tree(at(4.81*sign,2.04,2.37-j*1.85),size*(.55+.34*(j===0)),0);
      for(let j=0;j<5;j++) garden.tree(at(5.55*sign,.12,3.09-j*1.47),size*(.69+.31*sin(j*2)),j%3?0:2);
      for(let j=0;j<4;j++) garden.tree(at(sign*(2.5+j*.79),-2.04,3.74),.55*size,j%2);
    }
    function tower(x,z,r,h,lantern=false) {
      const base=h-1.71*r;
      const band=(mat,y,w,H)=>place(drum,mat,at(x,y,z),r*w*size,H*size,r*w*size,yaw);
      if(base>1.87) band(foundation,(base+1.81)*.5,1.02,base-1.77);
      if(lantern) {
        band(gold,base-.138*r,1.24,.23*r);
        band(ivory,base-.29*r,1.12,.15*r);
        place(jewel,beacon,at(x,h-.87*r,z),.29*r*size,.74*r*size,.29*r*size);
      } else band(gallery,h-.855*r,1,1.71*r);
      if(r>1.42 || lantern) {
        const columns=lantern?8:14, radius=lantern ? .85*r : r;
        const width=(lantern ? .081 : .033)*r*size;
        for(let i=0;i<columns;i++) {
          const a=i*2*PI/columns;
          const px=x+sin(a)*radius, pz=z+cos(a)*radius;
          place(drum,ivory,at(px,h-.855*r,pz),width,1.72*r*size,width);
        }
        band(gold,h-.099*r,1.069,.043*r);
      }
      for(const y of lantern?[base,h]:[base,h-.856*r,h]){
        band(ivory,y,1.115,.105*r);
        band(gold,y+.064*r,1.13,.037*r);
      }
      place(dome,roof,at(x,h+.062*r,z),r*size);
      place(spike,gold,at(x,h+.062*r,z),r*size);
      const light=r*size*(r>1.5 ? .072 : .063);
      place(jewel,beacon,at(x,h+1.73*r,z),light,light*1.76,light);
    }
    tower(0,-.71,[2.06,1.84,2.25][variant],[5.88,6.81,6.36][variant]);
    for(const s of [-1,1]){
      tower(3.19*s,-.83,variant===2 ? .92 : 1.06,3.82+.81*(variant===1));
      tower(4.46*s,.65,.62,4.53+2.41*(variant===2),variant===2);
      if(variant!==2) tower(1.83*s,1.56,.741,3.28);
    }
  }

  // The deck runs along local X. Sample the exact terrain under each foot,
  // so retaining piers penetrate a sloping abutment and wet plinths meet
  // the same surface used by the river shader.
  function bridge(center,yaw,bays,pitch,floor,waterline) {
    const at=frame(center,yaw), length=bays*pitch, scale=pitch/4;
    const box=(mat,x,y,z,w,h,d)=>place(cube,mat,at(x,y,z),w,h,d,yaw);
    const rise=Math.min(1.08,.81*scale);
    const shoulder=-2.64*rise-.18;
    for(let j=0;j<=bays;j++) {
      const x=j*pitch-length*.5;
      if(j<bays){
        place(arcade,arch,at(x+pitch*.5,shoulder,0),scale,rise,2.47,yaw);
        place(key,gold,at(x+pitch*.5,shoulder+2.39*rise,0),scale,rise,3.47,yaw);
      }
      const base=floor(x)-center.y;
      const foot=Math.min(base,shoulder-.35);
      place(pier,foundation,at(x,(shoulder+foot-.67)/2,0),.99*scale,shoulder-foot+.67,1.44,yaw);
      box(ivory,x,shoulder,0,1.04*scale,.27,1.36);
      box(gold,x,shoulder-.17,0,.91*scale,.09,1.26);
      box(foundation,x,foot,0,1.34*scale,1.23,1.73);
      box(ivory,x,foot+.53,0,1.46*scale,.19,1.83);
      box(ivory,x,.14,0,.46,.39,1.27);
      if(j%2===0){
        box(gold,x,.339,0,.53,.054,1.38);
        for(const side of [-1,1]) {
          place(jewel,beacon,at(x,.48,.55*side),.076,.171,.076);
          if(foot+center.y>waterline+.27) {
            garden.spill(at(x,.149,side*.82),side===1?yaw:yaw+PI,1.82,1.72);
            garden.shrub(at(x,.19,side*.66),.55);
          }
        }
      }
    }
    box(ivory,0,-.095,0,length+.31,.216,1.54);
    box(channel,0,.078,0,length,.065,1.14);
    for(const side of [-1,1]){
      box(ivory,0,.094,.68*side,length,.208,.231);
      box(gold,0,.204,.68*side,length,.044,.259);
      box(gold,0,-.24,.555*side,length,.067,.102);
    }
  }
  return {palace,bridge,finish:flush};
}
