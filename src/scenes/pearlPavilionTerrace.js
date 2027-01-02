import * as T from 'three';
import { withMicroDetail } from '../core/microDetail.js';
import { channel, pearlZ } from './valleyPlan.js';
import { hollowPearl } from './valleyArchitecture.js';
import { lathe, V } from './valleyCraft.js';

const {sin,cos,PI}=Math;
const polar=(a,r,y)=>new V(r*sin(a),y,r*cos(a));
function tube(path,radius,steps=24,sides=6) {
  const n=Math.max(5,Math.ceil(steps*.6));
  const curve=new T.CatmullRomCurve3(Array.from({length:n+1},(_,i)=>path(i/n)));
  return new T.TubeGeometry(curve,n,radius,sides);
}

// Solid nacre. The surface film and soft, backlit rim stay opaque from
// either side of the shell. Only the carved openings give a view through.
function motherOfPearl(quality) {
  const pearl=new T.MeshPhysicalMaterial({
    color:0xfff8ef,metalness:.045,roughness:.27,ior:1.56,
    clearcoat:.87,clearcoatRoughness:.165,iridescence:.47,iridescenceIOR:1.56
  });
  pearl.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <lights_physical_fragment>',`
        #include <lights_physical_fragment>
        material.iridescenceThickness=film;
      `)
      .replace('#include <opaque_fragment>',`
        vec3 wn=normal*mat3(viewMatrix);
        vec3 view=normalize(cameraPosition-p);
        float nv=clamp(dot(view,wn),0.,1.);
        float rim=pow(1.-nv,2.4);
        float cosT=sqrt(1.-(1.-nv*nv)/(1.56*1.56));
        vec3 phase=19.60354*film*cosT/vec3(645.,532.,455.);
        vec3 response=.5+.5*cos(phase);
        vec3 nacre=mix(vec3(1.,.79,.625),vec3(.53,1.,.98),response.g);
        nacre=mix(nacre,vec3(1.,.59,.775),.74*response.r);
        nacre+=vec3(.074,.116,.27)*response.b;
        vec3 ray=reflect(-view,wn);
        float sky=exp(-11.*abs(ray.y-.23));
        float back=pow(max(0.,dot(-view,normalize(vec3(-.54,.79,-.31)+.43*wn))),3.);
        outgoingLight*=mix(vec3(1.),nacre,.28+.32*rim);
        outgoingLight+=nacre*(.19+.48*rim+.059*layer+.21*sky);
        outgoingLight+=vec3(1.,.83,.67)*(.38*back+.14*rim+.12);
        float peak=max3(outgoingLight);
        if(peak>.89)outgoingLight*=(.89+.69*(1.-exp((.89-peak)/.69)))/peak;
        #include <opaque_fragment>
      `);
  };
  return withMicroDetail(pearl,'nacre',{key:'v16-shell',daylight:true,quality,surfaceGLSL:`
    vec3 shell=p*vec3(.8,1.16,.75);
    float ripple=microOctave(shell,1.14,.0014,pxWorld,microHeight,extraAlpha2);
    float shimmer=microOctave(shell,31.,.00019,pxWorld,microHeight,extraAlpha2);
    float growth=dot(shell,vec3(.74,2.3,-.41))+2.26*ripple+.24*shimmer;
    float layer=sin(growth+.84*sin(1.37*growth+p.z)+.51*sin(p.x*2.));
    float stria=sin(growth*10.3+layer)*microBand(16.,pxWorld);
    float film=385.+42.*layer+2.*stria+17.*shimmer;
    microHeight+=.00022*stria;
    roughnessFactor+=.04*shimmer-.052*layer;
  `});
}

function tentsAndCupolas(shop,m,nav,{couch,rug,stand},shell) {
  const tent=hollowPearl({radius:3.19,height:9.72,spring:2.12,arch:2.96,
    opening:.63,thickness:.4,squareness:5});
  const cupola=hollowPearl({radius:2.83,height:7.36,spring:2.38,arch:2.04,
    opening:.65,thickness:.36,squareness:6});
  for(const s of [-1,1]) {
    const x=s*15.43;
    shop.place(tent,shell,new V(x,5,pearlZ));
    rug(x,5,pearlZ,4.98,4.98);
    for(const d of [-1,1]) {
      couch(x+d*1.525,5.015,pearlZ+d*1.525,d>0?-3*PI/4:PI/4,.666,.82);
      stand(x-d*1.39,5.015,pearlZ+d*1.39,d>0?3*PI/4:-PI/4,.85);
      for(const a of [-1,1])nav.wall(x+2.58*a,pearlZ+2.58*d,1.13,1.13);
    }
    // Opposed longitudinal openings span the flow. The four feet meet
    // the bank beyond its edge and clear the nearby bridge approaches.
    for(const z of [-24,8]) {
      const cx=channel(s<0?0:3,z).x;
      shop.place(cupola,shell,new V(cx,5,z),1,1,.69);
      for(const a of [-1,1])for(const d of [-1,1])
        nav.wall(cx+2.39*a,z+1.65*d,.84,.59);
    }
  }
}

export function pavilion(shop,m,nav,furnishings) {
  const {couch,rug,stand,censer}=furnishings;
  const shell=m.shade(motherOfPearl(m.quality),'Hollowed pearl • Khiyam and Janabidh');
  const pearl=hollowPearl({radius:5.42,height:10.32,spring:3.27,arch:3.35,
    opening:.526,thickness:.54,doors:2});
  shop.place(pearl,shell,new V(0,5.85,pearlZ));
  for(const s of [-1,1]) {
    // Follow the solid part of each curved wall, leaving the axial doors clear.
    for(let i=0;i<16;i++) {
      const a=.48+(PI-.96)*(i+.5)/16;
      nav.wall(s*5*sin(a),pearlZ+5*cos(a),.72,.59,s*a);
    }
  }
  const gold=m.gold, trim=m.gardenMetal;
  const add=(mat,geo,pos=new V())=>shop.add(mat,geo.translate(pos.x,pos.y+5,pos.z+pearlZ));
  for(let i=0;i<5;i++) {
    const r=7.18-i*.34,y=.17*(i+1);
    add(m.pearl,new T.CylinderGeometry(r,r,.17,96),new V(0,y-.085,0));
    for(const s of [-1,1]) {
      const edge=new T.CylinderGeometry(r+.01,r+.01,.038,48,1,true,s<0?PI:0,PI);
      add(trim,edge,new V(0,y-.036,0));
    }
  }
  // A flush polychrome floor medallion leaves the axial path open.
  for(const [mat,r,w] of [[trim,3.72,.031],[trim,3.54,.023],[m.jade,3.42,.067],
    [trim,3.31,.014],[trim,1.33,.036],[m.jade,1.06,.052]]) {
    add(mat,new T.TorusGeometry(r,w,6,96).rotateX(PI/2).scale(1,.135,1),new V(0,.85,0));
  }
  for(let i=0;i<16;i++) {
    const a=i*PI/8;
    for(const sign of [-1,1]) {
      add(trim,tube(t=>polar(a+sign*.18*sin(PI*t),1.31+1.994*t,0),.025,25,5).scale(1,.38,1),new V(0,.851,0));
      add(m.jade,tube(t=>polar(a+sign*.085*sin(PI*t),1.42+1.71*t,0),.019,24,5).scale(1,.48,1),new V(0,.851,0));
    }
    add(i%2?m.yaqut:trim,new T.OctahedronGeometry(.136).scale(1,.145,2.5).rotateY(a),polar(a,.68,.853));
  }
  // Opposed bays share the medallion. Keep its inlay below the rug pile.
  for(const s of [-1,1]) {
    for(const d of [-1,1])censer(s*1.58,5.85,pearlZ+d*4.43,d<0?PI:0,1.15);
    const yaw=-s*PI/2;
    rug(s*3.04,5.85,pearlZ,3.42,3.06,yaw);
    couch(s*3.63,5.865,pearlZ,yaw);
    stand(s*2.17,5.865,pearlZ+.73,yaw);
  }
  // A single suspended lantern lights the hollow interior.
  add(gold,new T.CylinderGeometry(.024,.035,4.98,8),new V(0,8.49,0));
  add(gold,lathe([[0,3.77],[.123,4.1],[.564,4.41],[.578,4.54],[.48,4.58]],12));
  add(gold,lathe([[.48,5.35],[.59,5.38],[.56,5.54],[.147,5.91],[.076,6.18],[0,6.3]],12));
  add(m.glow,new T.SphereGeometry(.465,16,12).scale(1,1.4,1),new V(0,4.94,0));
  for(let i=0;i<12;i++) {
    const a=i*PI/6;
    add(gold,tube(t=>polar(a+.18*sin(t*PI),.51+.155*sin(t*PI),4.54+.84*t),.032,16));
  }
  tentsAndCupolas(shop,m,nav,furnishings,shell);
}
