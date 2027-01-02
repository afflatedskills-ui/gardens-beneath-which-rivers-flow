import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { withMicroDetail } from '../core/microDetail.js';
import { flowNoise, optics } from '../core/waterOptics.js';
import { valleyFog } from '../core/vistaAtmosphere.js';
import { V, lathe, ribbon, tube } from './valleyCraft.js';
import { channel } from './valleyPlan.js';

const {sin,cos,PI}=Math;
const sides=[-1,1], tau=2*PI;
const row=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n));
const curve=(fn,r,n=16)=>tube(row(n,fn),r,n,5);
const hoop=(r,w,n=32)=>new T.TorusGeometry(r,w,5,n).rotateX(PI/2);
const round=(w,h,d,r)=>new RoundedBoxGeometry(w,h,d,2,r);

const stitchGLSL=/* glsl */`
  varying vec2 stitchUV;
  float eight(vec2 p) {
    p=abs(p);
    return min(max(p.x,p.y),dot(p,vec2(.70710678)));
  }
  float thread(float d,float w,float pixel) {
    return (1.-smoothstep(max(0.,w-pixel),w+pixel,abs(d)))*min(1.,1.42*w/pixel);
  }
`;

// The broad pattern follows the cloth as it gathers. The much finer yarn
// relief uses the world-space footprint and roughness filter in microDetail.
function textile(m,name,options,pattern,shaderKey) {
  const cloth=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.64,...options});
  cloth.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec2 stitchUV;\n'+shader.vertexShader
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n stitchUV=uv;');
    shader.fragmentShader=stitchGLSL+shader.fragmentShader
      .replace('#include <metalnessmap_fragment>',`
        #include <metalnessmap_fragment>
        vec2 loomUV=stitchUV;
        float pixel=max(.0002,.62*max(length(dFdx(loomUV)),length(dFdy(loomUV))));
        vec3 gilt=vVistaWorld.x<0.?vec3(1.,.555,.116):vec3(.79,.935,1.);
        vec3 ivory=vec3(1.,.884,.632);
        ${pattern}
        diffuseColor.rgb=mix(diffuseColor.rgb,gilt,embroidery);
        metalnessFactor+=.54*embroidery;
        roughnessFactor-=.17*embroidery;
        totalEmissiveRadiance+=gilt*.11*embroidery;
      `)
      .replace('#include <opaque_fragment>',`
        float grazing=1.-abs(dot(normal,normalize(vViewPosition)));
        outgoingLight+=vec3(.12,.16,.13)*grazing*grazing;
        #include <opaque_fragment>
      `);
  };
  return m.shade(withMicroDetail(cloth,'silk',{daylight:true,key:shaderKey,quality:m.quality}),name);
}

function loom(m) {
  const velvet=textile(m,'Istabraq • woven metal and silk',{vertexColors:true},`
    // Each roll reserves a selvage for two metallic bands.
    float end=min(loomUV.y,1.-loomUV.y);
    vec2 cell=abs(fract(loomUV*vec2(8.,4.))-.5);
    float star=eight(cell);
    float motif=thread(star-.248,.033,pixel*8.)+.72*thread(star-.108,.022,pixel*8.);
    float knot=thread(dot(cell,vec2(1.))-.51,.016,pixel*8.);
    float hem=max(thread(end-.056,.019,pixel),thread(end-.106,.006,pixel));
    float embroidery=max(hem,.64*motif+.32*knot);
    diffuseColor.rgb*=.84+.24*smoothstep(.21,.27,star);
  `,'v14-textile-velvet');
  const sheer=textile(m,'Sundus • gathered emerald silk',{
    color:0x009669,transparent:true,opacity:.42,depthWrite:false,forceSinglePass:true
  },`
    float edge=min(loomUV.x,1.-loomUV.x);
    float embroidery=max(thread(edge-.046,.012,pixel),thread(loomUV.y-.96,.009,pixel));
    diffuseColor.a+=.34*embroidery+.14*pow2(sin(loomUV.x*18.85));
  `,'v14-textile-sheer');
  const pile=textile(m,'Zarabi • emerald and ivory rafraf',{color:0x026549,roughness:.91},`
    vec2 q=abs(loomUV);
    float edge=min(.5-max(q.x,q.y),(.86-q.x-q.y)*.707107);
    vec2 cell=abs(mod(loomUV+.056,.112)-.056);
    float field=eight(cell);
    float cut=eight(loomUV);
    float ring=length(loomUV);
    float flower=ring-.189-.036*cos(8.*atan(loomUV.x,loomUV.y+.00001));
    float braid=abs(dot(cell,vec2(1.))-.058);
    float border=min(abs(edge-.014),abs(edge-.088));
    float guard=min(abs(edge-.024),abs(edge-.078));
    float rim=max(thread(border,.004,pixel),thread(guard,.0018,pixel));
    float band=1.-smoothstep(.021-pixel,.026+pixel,abs(edge-.051));
    float medallion=smoothstep(.267,.272,cut);
    float tracer=max(thread(field-.033,.0024,pixel),thread(braid,.0015,pixel));
    float stars=max(thread(abs(cut-.256)-.007,.0025,pixel),thread(cut-.083,.004,pixel));
    float tendril=max(thread(flower,.003,pixel),thread(flower+.055,.002,pixel));
    float embroidery=max(rim,max(stars,mix(tendril,.71*tracer,medallion)));
    vec3 ground=diffuseColor.rgb*(.68+.44*medallion+.18*tracer);
    ground=mix(ground,ivory,.88*max(band,thread(cut-.113,.013,pixel)));
    ground=mix(ground,vec3(.008,.057,.043),band*thread(field-.026,.013,pixel));
    diffuseColor.rgb=ground*(1.+.23*slub+.36*weave);
    embroidery=max(embroidery,max(band*tracer,thread(cut,.045,pixel)));
  `,'v14-textile-pile');
  return {velvet,sheer,pile};
}

function dyed(geo,color) {
  const rgb=new T.Color(color), data=new Float32Array(geo.attributes.position.count*3);
  for(let i=0;i<data.length;i+=3)rgb.toArray(data,i);
  geo.setAttribute('color',new T.BufferAttribute(data,3));
  return geo;
}

// Cropped corners let the border return inside the column bases. All rugs
// use one mould. Its top is exactly 15 mm above the surveyed floor.
function carpet(shop,pile) {
  const points=[[-.36,-.5],[.36,-.5],[.5,-.36],[.5,.36],[.36,.5],[-.36,.5],[-.5,.36],[-.5,-.36]];
  const g=new T.ExtrudeGeometry(new T.Shape(points.map(p=>new T.Vector2(...p))),{
    depth:.020,bevelThickness:.005,bevelSize:.002,bevelSegments:2
  }).rotateX(-PI/2).translate(0,-.025,0);
  return (x,y,z,w,d,yaw=0)=>shop.place(g,pile,new V(x,y+.015,z),w,1,d,yaw);
}

// Local +Z looks out from the couch. A continuous double rail carries
// pierced lozenges on all four sides, even when approached from the bank.
function baldachin(add,{gardenMetal:metal,pearl,jade},{velvet,sheer},gems) {
  const silk=(geo,color,...p)=>add(velvet,dyed(geo,color),...p);
  const green=0x006b4b, teal=0x008564, deep=0x034236, cream=0xffefc9;
  const bead=(x,y,z,r)=>add(pearl,new T.SphereGeometry(r,8,5),x,y,z);
  for(const s of sides) {
    for(const end of [false,true]) {
      const span=end?1.1:2.72, n=end?4:10, yaw=end?PI/2:0;
      const rail=(geo,u,y,v)=>add(metal,geo.translate(u,y,s*((end?1.36:.55)+v)).rotateY(yaw));
      for(const h of [.155,.382])rail(round(span,.064,.083,.022),0,h,0);
      for(let i=0;i<n;i++) {
        const x=span*((i+.5)/n-.5);
        for(const d of sides)rail(curve(t=>new V((t-.5)*span/n,d*.112*sin(PI*t),d*.021*cos(t*tau)),.019,8),x,.27,.022);
        const center=new V(x,.27,s*((end?1.36:.55)+.045)).applyAxisAngle(new V(0,1,0),yaw);
        gems.push({center,color:[0xfff7eb,0xb51134,0x00935b][i%3]});
      }
    }
    for(const f of sides) {
      const x=s*1.36,z=f*.55;
      const post=t=>new V(x+s*.078*sin(PI*t),.38+2.02*t,z+.037*f*sin(PI*t));
      add(metal,curve(post,.039));
      for(const u of sides)add(metal,curve(t=>post(t).add(new V(.041*cos(4*PI*t)*u,0,.041*sin(4*PI*t)*u)),.009,27));
      add(metal,lathe([[.092,.015],[.097,.06],[.048,.1],[.078,.17],[.054,.33],[.086,.4],[.04,.53]],10),x,0,z);
      for(const h of [.45,1.24,2.28,2.4]) {
        const p=post((h-.38)/2.02);
        add(metal,lathe([[.04,-.06],[.077,-.039],[.068,.028],[.041,.052]],10),p.x,h,p.z);
      }
      bead(x,2.47,z,.068);
      add(metal,new T.OctahedronGeometry(.065).scale(1,1.94,1),x,2.56,z);
    }
    // The curtain narrows into its tie, then opens again at the foot.
    const panel=(u,t)=>{
      const breadth=.16+.56*(2*t-1)**2+.17*(1-t);
      const fold=(.036+.05*breadth)*sin(u*7*PI+.95*t);
      return new V(s*(1.447-breadth*u+.065*sin(PI*t)),2.39-2.27*t+.032*sin(PI*u*6)*t,
        .57+.11*sin(PI*u)+fold+.082*sin(t*tau));
    };
    add(sheer,ribbon(row(22,t=>row(34,u=>[...panel(u,t).toArray(),u,t]))));
    for(const u of [0,1])add(metal,curve(t=>panel(u,t),.011,25));
    add(metal,curve(t=>new V(s*(1.49-.36*t),1.26-.084*sin(PI*t),.58+.22*sin(PI*t)),.023));
    add(metal,lathe([[.056,-.176],[.014,-.055],[.032,-.025],[.017,0]],10),s*1.15,1.26,.65);
    bead(s*1.15,1.226,.65,.031);
    // Loose side folds and a sheer backing leave the view through the bay.
    add(sheer,ribbon(row(13,t=>row(18,u=>[s*(1.36+.067*sin(u*6*PI)+.08*sin(PI*t)),
      2.36-t*1.91,(u-.5)*1.09,u,t]))));
  }
  add(sheer,ribbon(row(9,t=>row(42,u=>[2.7*(u-.5),2.34-1.49*t,
    -.6+.05*sin(16*PI*u+.59*t)-.135*sin(PI*t),u,t]))));

  // Upholstery, welting, rowed cylindrical namariq and quilted shams.
  add(jade,round(2.74,.087,1.16,.034),0,.407,0);
  silk(round(2.7,.247,1.16,.119),green,0,.551,0);
  silk(round(2.53,.65,.206,.095).rotateX(-.17),deep,0,.897,-.434);
  for(const h of [.483,.608])add(metal,curve(t=>new V((t-.5)*2.55,h,.563),.012,8));
  function bolster(x,y,z,w,r,yaw,color) {
    const roll=lathe([[0,-.47],[r*.57,-.5],[r*.9,-.48],[r,-.406],[r*1.023,0],
      [r,.406],[r*.9,.48],[r*.57,.5],[0,.47]],20).scale(1,w,1);
    silk(roll.rotateZ(PI/2).rotateY(yaw),color,x,y,z);
    for(const s of sides) {
      const trim=hoop(r*.991,.012,18).rotateZ(PI/2).translate(w*.407*s,0,0);
      add(metal,trim.rotateY(yaw),x,y,z);
      bead(x+s*w*.484*cos(yaw),y,z-s*w*.484*sin(yaw),r*.226);
    }
  }
  for(const s of sides)bolster(1.111*s,.838,.113,.91,.174,PI/2,cream);
  for(let i=-1;i<=1;i++) {
    bolster(.705*i,.828,-.12,.686,.163,0,i?teal:cream);
    const sham=round(.652,.58,.226,.112);
    const pos=sham.attributes.position;
    for(let k=0;k<pos.count;k++){
      const x=pos.getX(k),y=pos.getY(k);
      const bulge=1.38-4.7*(x*x+y*y);
      pos.setZ(k,pos.getZ(k)*bulge);
    }
    sham.computeVertexNormals();
    silk(sham.rotateZ(-i*.086).rotateX(-.23),i?cream:green,.701*i,1.116,-.243);
    add(metal,new T.TorusGeometry(.107,.011,5,8).rotateX(-.23),i*.701,1.145,-.088);
    bead(.701*i,1.145,-.083,.036);
  }

  // A tented top is supported by bowed ribs. Hem, braids and pearl drops
  // follow the same scalloped cut as the heavy brocade pelmets.
  const roof=(u,t)=>new V(2.84*(u-.5),2.398+.34*sin(PI*u)*sin(PI*t),1.23*(t-.5));
  silk(ribbon(row(10,t=>row(20,u=>[...roof(u,t).toArray(),u,t]))),deep);
  for(const u of [0,.25,.5,.75,1])add(metal,curve(t=>roof(u,t),.026));
  for(const t of [0,.5,1])add(metal,curve(u=>roof(u,t),.032));
  add(metal,lathe([[.118,0],[.069,.051],[.072,.085],[0,.214]],12),0,2.736,0);
  for(let j=0;j<4;j++) {
    const yaw=j*PI/2, w=j%2?1.23:2.84, depth=j%2?1.42:.615;
    const swag=(u,t)=>new V(w*(u-.5),2.402-t*(.097+.241*sin(PI*u)**2+.072*sin(PI*3*u)**2),
      depth+.036*t*sin(PI*16*u)+.04*sin(t*PI));
    silk(ribbon(row(6,t=>row(48,u=>[...swag(u,t).toArray(),u,t]))).rotateY(yaw),green);
    for(const t of [0,.84,1])add(metal,curve(u=>swag(u,t),t===1?.021:.013,40).rotateY(yaw));
    for(let i=1;i<12;i++){
      const p=swag(i/12,1).applyAxisAngle(new V(0,1,0),yaw);
      bead(p.x,p.y-.034,p.z,i===6?.052:.026);
    }
  }
}

// Thin silvered crystal uses the opaque HDR snapshot already taken for
// the rivers. One instanced draw, no second scene render for transmission.
function qawarir(m,time) {
  const glass=new T.ShaderMaterial({
    name:'Qawarir min fiddah • silver crystal',uniforms:{vistaTime:time},
    vertexShader:/* glsl */`
      varying vec3 world, outward;
      void main(){
        mat4 M=modelMatrix*instanceMatrix;
        world=(M*vec4(position,1.)).xyz;
        outward=mat3(M)*normal;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,
    fragmentShader:/* glsl */`
      varying vec3 world, outward;
      ${optics}
      ${valleyFog}
      void main(){
        vec3 eye=cameraPosition-world, v=normalize(eye), n=normalize(outward);
        vec3 L=normalize(vec3(-.54,.79,-.31)), R=reflect(-v,n);
        float f=reflectance(.216,n,v);
        vec3 through=refractedBed(eye,n,1./1.52,.019,1.);
        float strip=exp(-14.*abs(R.y-.21))+exp(-29.*abs(R.y+.47));
        float pier=pow(abs(sin(atan(R.x,R.z)*5.)),18.);
        vec3 silver=mix(vec3(.055,.082,.11),vec3(.76,.89,.96),smoothstep(.14,.22,R.y));
        silver+=vec3(1.7,1.84,1.98)*(strip+.79*pier);
        vec3 color=mix(through*vec3(.964,.99,1.),silver,f)+vec3(.06,.076,.087);
        color+=vec3(.48,.55,.59)*pow(max(0.,1.-abs(dot(n,v))),3.2);
        color+=vec3(1.,.91,.78)*min(2.,sunGlint(n,v,L,.11,.00002));
        gl_FragColor=vec4(twilightFog(color,world),1.);
      }`
  });
  glass.customProgramCacheKey=()=>'v14-qawarir-silver';
  m.refraction.bindMaterial(glass);
  return glass;
}

function service(add,{gardenMetal:metal,silver,pearl,jade},glass,fill) {
  // Pearl drum with a pierced waist, a polished top and scalloped feet.
  const H=.555;
  add(pearl,lathe([[0,.033],[.376,.033],[.416,.065],[.344,.117],[.302,.17],
    [.286,.386],[.377,.466],[.481,.491],[.5,.53],[.492,H],[0,H]],24));
  for(const [r,h] of [[.41,.065],[.348,.12],[.335,.433],[.491,.503],[.5,H]])
    add(metal,hoop(r,.012),0,h);
  add(jade,new T.CylinderGeometry(.315,.326,.28,12),0,.278);
  for(let j=0;j<12;j++){
    const a=j*PI/6;
    const foot=lathe([[.042,0],[.057,.027],[.043,.053],[.035,.085]],8);
    if(j%2===0)add(metal,foot,.356*sin(a),0,.356*cos(a));
    for(const d of sides) {
      const line=t=>new V(.334*sin(a+d*.239*sin(PI*t)),.116+.326*t,.334*cos(a+d*.239*sin(PI*t)));
      add(metal,curve(line,.014,9));
    }
    add(pearl,new T.OctahedronGeometry(.043).scale(1,1.86,1).rotateY(a),.331*sin(a),.282,.331*cos(a));
  }
  // Sihaf. The shallow floor is broad enough for all three turned feet.
  // Its underside sits on the table, with a single rolled lip.
  const deck=H+.023;
  add(metal,lathe([[0,0],[.318,0],[.378,.009],[.432,.038],[.459,.067],
    [.459,.077],[.448,.081],[.423,.058],[.359,.023],[0,.023]],64),0,H,0);
  add(metal,hoop(.455,.006,64),0,H+.077,0);

  // Eight six-facet petals, chased into the annulus outside the cup feet.
  const petal=new T.BufferGeometry();
  petal.setAttribute('position',new T.Float32BufferAttribute([
    0,.005,.307, 0,0,.246, -.026,0,.284, -.039,0,.319,
    0,0,.358, .039,0,.319, .026,0,.284
  ],3));
  petal.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(14),2));
  petal.setIndex([0,1,2, 0,2,3, 0,3,4, 0,4,5, 0,5,6, 0,6,1]);
  petal.computeVertexNormals();
  for(let i=0;i<8;i++)add(metal,petal.clone().rotateY((i+.5)*PI/4),0,deck,0);

  // Akwab have neither handle nor spout. A solid white fill is visible
  // through the crystal from the side, with a meniscus at the rolled lip.
  for(const d of sides) {
    const x=.214*d,z=.158;
    add(silver,lathe([[0,0],[.079,0],[.079,.012],[.03,.026],[.015,.056],
      [.012,.105],[.033,.138],[.055,.152]],24),x,deck,z);
    add(glass,lathe([[0,.119],[.066,.155],[.087,.207],[.092,.288],[.084,.29],
      [.077,.21],[.056,.161],[0,.137]],32),x,deck,z);
    add(fill,lathe([[0,.138],[.055,.162],[.076,.211],[.083,.289],
      [.078,.287],[.065,.286],[0,.286]],32),x,deck,z);
    for(const [r,y] of [[.089,.29],[.069,.16],[.017,.084]])
      add(silver,hoop(r,.004,32),x,deck+y,z);
  }

  // Abariq. A drawn neck, hollow pouring lip, sweeping handle and
  // tapered, upturned spout all use the same metal as the platter.
  const z=-.129;
  add(metal,lathe([[0,0],[.125,0],[.138,.016],[.126,.035],[.095,.046],
    [.119,.065],[.155,.103],[.18,.173],[.182,.221],[.173,.262],[.146,.313],
    [.096,.366],[.062,.412],[.047,.512],[.043,.674],[.052,.755],[.084,.805],
    [.087,.821],[.076,.824],[.044,.761],[.034,.675],[.038,.512],[0,.42]],40),0,deck,z);
  for(const [r,y] of [[.138,.016],[.18,.18],[.179,.238],[.056,.438],[.046,.669],[.086,.821]])
    add(metal,hoop(r,.006),0,deck+y,z);
  add(metal,tube([[-.041,.656],[-.14,.686],[-.254,.643],[-.291,.547],
    [-.263,.394],[-.159,.262]].map(([x,y])=>new V(x,y,0)),.018,28,10),0,deck,z);
  const spout=new T.CatmullRomCurve3([[.132,.178],[.214,.266],[.272,.429],
    [.307,.606],[.351,.684],[.418,.714]].map(([x,y])=>new V(x,y,0)));
  // Follow the outside to the lip and return down the bore.
  const sections=row(26,t=>[t,0]).concat(row(12,t=>[1-.46*t,.009]));
  add(metal,ribbon(sections.map(([t,wall])=>{
    const p=spout.getPoint(t),v=spout.getTangent(t),r=.069-.047*t+.022*t**13-wall;
    return row(20,u=>[p.x-v.y*r*cos(u*tau),p.y+v.x*r*cos(u*tau),-r*sin(u*tau)]);
  })),0,deck,z);
}

// Three shared draws for the metalwork, fuel and crossed wisps.
function brazier(add,{gardenMetal:metal},time) {
  add(metal,lathe([[0,.24],[.104,.245],[.08,.29],[.176,.33],[.22,.41],
    [.235,.435],[.201,.435],[.17,.38],[0,.36]],10));
  for(let i=0;i<3;i++) {
    const a=i*tau/3;
    add(metal,curve(t=>{
      const r=.22-.11*sin(PI*t)-.055*t;
      return new V(r*sin(a),.014+.333*t,r*cos(a));
    },.021,3));
  }
  // Two interlaced squares, each side bowed upward above the open bowl.
  for(let i=0;i<8;i++){
    const a=i*PI/4;
    const arc=row(3,t=>{
      const u=.211*(1-t),v=.211*t;
      return new V(u*sin(a)+v*cos(a),.43+.158*sin(PI*t),u*cos(a)-v*sin(a));
    });
    add(metal,tube(arc,.013,3,3));
  }
  const vertexShader=/* glsl */`
    uniform float vistaTime;
    varying vec2 v;
    varying vec3 wp;
    varying float phase;
    void main(){
      v=uv;
      phase=dot(instanceMatrix[3].xz,vec2(.76,.39));
      wp=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
      #ifdef WISP
        wp.xz+=v.y*vec2(.14*sin(phase+5.*v.y-vistaTime),.09*cos(7.*v.y-.74*vistaTime+phase));
      #endif
      gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
    }`;
  const shared=/* glsl */`
    varying vec2 v;
    varying vec3 wp;
    varying float phase;
    ${valleyFog}
    ${flowNoise}
  `;
  const ember=new T.ShaderMaterial({
    name:'Oud embers',uniforms:{vistaTime:time},vertexShader,
    fragmentShader:shared+/* glsl */`
      void main(){
        float pulse=.88+.12*sin(vistaTime*1.3+phase);
        float grain=haze(wp.xz*64.);
        vec3 glow=vec3(2.4,.58,.08)*pulse;
        vec3 wood=vec3(.14,.046,.013)*(.43+grain)+glow*smoothstep(.69,.96,grain);
        vec3 color=v.x<0.?wood:glow*(.53+.68*grain);
        gl_FragColor=vec4(twilightFog(color,wp),1.);
      }`
  });
  ember.customProgramCacheKey=()=>'v18-oud-ember';
  add(ember,new T.CircleGeometry(.187,10).rotateX(-PI/2),0,.41);
  for(let i=0;i<3;i++){
    const chunk=new T.OctahedronGeometry().scale(.047,.041,.092).rotateY(i*2.1);
    // Negative U distinguishes wood from the glowing disk in the same batch.
    chunk.attributes.uv.array.fill(-1);
    add(ember,chunk,.074*sin(i*2.1),.424,.074*cos(i*2.1));
  }
  const wisp=new T.ShaderMaterial({
    name:'Oud wisps',uniforms:{vistaTime:time},defines:{WISP:1},vertexShader,
    transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,blending:T.AdditiveBlending,
    fragmentShader:shared+/* glsl */`
      void main(){
        float rise=4.*v.y-.64*vistaTime;
        float drift=haze(vec2(phase,rise))-.5;
        float x=2.*v.x-1.;
        float veil=exp(-14.*pow(abs(x-.87*drift),2.))*(1.-smoothstep(.65,1.,abs(x)));
        float fade=smoothstep(0.,.13,v.y)*(1.-smoothstep(.28,1.,v.y));
        float alpha=veil*fade*(.1+.24*haze(vec2(x+phase,rise*2.)));
        gl_FragColor=vec4(twilightFog(vec3(.92,.88,.78),wp),alpha);
      }`
  });
  for(const a of [0,PI/2])add(wisp,ribbon(row(4,t=>sides.map(s=>
    [s*(.081+.26*t),.46+1.34*t,0,(1+s)/2,t]))).rotateY(a));
}

export function valleyFurnishings(shop,m,nav,time) {
  const fabrics=loom(m), crystal=qawarir(m,time);
  const gems=[],cabochon=m.shade(new T.MeshPhysicalMaterial({
    roughness:.15,clearcoat:1,ior:1.65
  }),'cabochon');
  const oval=new T.SphereGeometry(1,8,5);
  const seat=shop.prototype(add=>baldachin(add,m,fabrics,gems));
  const fill=new T.MeshPhysicalMaterial({
    color:0xffffff,roughness:.157,clearcoat:.83,clearcoatRoughness:.12,
    emissive:0xffffff,emissiveIntensity:1.31
  });
  fill.customProgramCacheKey=()=>'v14-cup-fill';
  fill.onBeforeCompile=shader=>{
    shader.vertexShader='varying float rim;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      rim=smoothstep(.716,.867,position.y);
    `);
    shader.fragmentShader='varying float rim;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
      #include <emissivemap_fragment>
      totalEmissiveRadiance*=mix(vec3(.72,.79,.86),vec3(1.08,1.07,1.03),rim);
    `);
  };
  m.shade(fill,"Ka's dihaqan • brimming white cups");
  const tray=shop.prototype(add=>service(add,m,crystal,fill));
  const censerProto=shop.prototype(add=>brazier(add,m,time));
  function censer(x,y,z,yaw,size=1) {
    censerProto(x,y,z,yaw,size);
    nav.disc(x,z,.32*size);
  }
  const rug=carpet(shop,fabrics.pile);
  function couch(x,y,z,yaw,size=1,height=size) {
    seat(x,y,z,yaw,size,height,size);
    const transform=new T.Matrix4().makeRotationY(yaw).scale(new V(size,height,size)).setPosition(x,y,z);
    for(const {center,color} of gems)
      shop.place(oval,cabochon,center.clone().applyMatrix4(transform),.037*size,.059*height,.037*size,yaw,0,0,color);
    nav.wall(x,z,2.98*size,1.59*size,yaw);
  }
  function stand(x,y,z,yaw,size=1) {
    tray(x,y,z,yaw,size);
    nav.disc(x,z,.51*size);
  }
  // Corresponding ledges on the two outer banks, clear of the bridges.
  for(const s of sides) for(const z of [-10.6,-3.4]) {
    const bank=channel(s<0?0:3,z);
    const x=bank.x-s*(bank.w+1.01);
    stand(x,5,z,-s*PI/2,.92);
    censer(x-s*1.08,5,z,-s*PI/2);
  }
  return {couch,stand,rug,censer};
}
