// Survey in metres. North is -Z. The mesh builder, walker and water all sample
// this plan, including the points at which a terrace breaks into a flight.
import { MathUtils } from 'three';
const { abs, cos, hypot, PI, sin } = Math;
const { clamp, smoothstep, lerp } = MathUtils;
export const limits = { x:72, z:89, diagonal:140 };
export const pearlZ = -7;
export const tree = { x:-10.8, z:43, scale:.88 };
export const gates = [
  [0,83,PI], [-58,76,3*PI/4], [-67,0,PI/2], [-58,-76,PI/4],
  [0,-83,0], [58,-76,-PI/4], [67,0,-PI/2], [58,76,-3*PI/4]
];
// Clockwise from the southern entrance. Names are metadata only.
export const gateMeta = [
  {id:'S', name:'Bab al-Ayman', authenticity:'Sahih', scale:1.18, motif:'halo'},
  {id:'SW', name:'Bab al-Sadaqah', authenticity:'Sahih', scale:1, motif:'pearl'},
  {id:'W', name:'Bab al-Rayyan', authenticity:'Sahih', scale:1.10, motif:'veil'},
  {id:'NW', name:'Bab al-Tawbah', authenticity:'Scholarly', scale:1, motif:'reveal'},
  {id:'N', name:'Bab al-Salah', authenticity:'Sahih', scale:1.18, motif:'spires'},
  {id:'NE', name:'Bab al-Radin', authenticity:'Scholarly', scale:1, motif:'emerald'},
  {id:'E', name:'Bab al-Jihad', authenticity:'Sahih', scale:1.10, motif:'buttresses'},
  {id:'SE', name:'Bab al-Kazimin al-Ghayz', authenticity:'Scholarly', scale:1, motif:'filigree'}
];
export const flights = [
  // south landing, north landing, rise, number of steps
  [26,18,2.5,15], [17,10,2.5,15], [-26,-34,2.5,15],
  [-36,-46,3.5,21], [-48,-56,3,18], [-57,-64,2.5,15]
];
export const stairways = [[0,8.4],[-36,8.4],[36,8.4]];
export const sources = [-18,-7,7,18];
export const fallsZ = -78;
export const springs = [-7,7];
export const rillZ = 56;
export function plantingMargin(z) {
  return 4.6+19*(1-smoothstep(z,26,30))+2.4*(1-smoothstep(abs(z-rillZ),1.51,5));
}
export const gateWidth = z => Math.min(limits.x, limits.diagonal-abs(z));
export const tierAt = z => z>18 ? 1 : z > -34 ? 2 : 3;

export function grade(z) {
  let y=0;
  for (const [south,north,rise] of flights) {
    if(z>=south) break;
    y+=rise*Math.min(1,(south-z)/(south-north));
  }
  return y;
}

// Half plan mirrored about the central stair. Flat reaches beneath bridges
// leave both abutments square with the current.
export const sections = [
  // z, inner centre, outer centre, inner & outer half widths
  [-89,7,18,1.75,2.0],[-80,7,18,2.53,2.8],[-76,7,18,2.53,2.8],
  [-72,7,18,1.63,1.94],[-65,7,18,1.63,1.94],
  [-54,6.6,18.3,1.65,2],[-26,6.6,18.3,1.65,2],
  [-17,6.6,18.3,1.65,2],[-10,10.2,20.8,1.92,2.1],[-4,10.2,20.8,1.92,2.1],
  [2,6.65,14.9,1.73,2.04],[6,6.65,14.9,1.73,2.04],
  [18,6.65,14.9,1.82,2.18],[24,6.65,14.9,1.82,2.18],
  [30,12.9,23,1.91,2.2],[34,12.9,23,1.91,2.2],
  [42,20.6,30.4,2.3,2.44],[48,20.6,30.4,2.3,2.44],
  [57,13,23.4,2.15,2.32],[67,6.95,15.5,1.85,2.08],
  // Flare before the south gate so the masonry bears entirely on stone.
  [74,6.95,15.5,1.85,2.08],[84,11.75,22.7,2.625,2.95],[90,12,23,2.7,3]
];
export function channel(id,z) {
  const outer=id===0 || id===3, sign=id<2?-1:1;
  let j=1;
  while(j<sections.length-1 && z>sections[j][0]) j++;
  const a=sections[j-1], b=sections[j], u=smoothstep(z,a[0],b[0]), k=outer?2:1;
  // Carry the returning sweep through the intermediate survey point.
  // A shared Hermite tangent avoids braking and turning again at z=57.
  const t=clamp((z-a[0])/(b[0]-a[0]),0,1);
  const slope=outer?-.78:-.71;
  const correction=b[0]===57?t*t*(t-1):a[0]===57?t*(1-t)**2:0;
  const x=lerp(a[k],b[k],u)+slope*(b[0]-a[0])*correction;
  const w=lerp(a[k+2],b[k+2],u);
  // Each current divides around a tapering island, then rejoins itself.
  // The smaller side streams also irrigate the two lower orchards.
  const fork=Math.max(14-abs(z+40),outer?14-abs(z-50):0,0);
  const width=.69*smoothstep(fork,0,2);
  // Open the outer lip over a two-metre throat first. Then introduce
  // the island, with a pointed nose and an equally gradual confluence.
  const island=4.01*sin(PI/24*Math.max(0,fork-2))**2;
  return {x:sign*x,w,sign,branch:sign*(x+w+island+width),width,island};
}

export const bridges = [];
for(const z of [70,32,4,-20,-69]) {
  for(let i=0;i<4;i++) {
    const {x,w}=channel(i,z);
    bridges.push({x,z,half:w+2.05,breadth:1.95,rise:1.04,alongX:true});
  }
}
bridges.push({x:0,z:rillZ,half:5.8,breadth:3.52,rise:1.52,alongX:false});
export function archY(bridge,u) {
  return bridge.rise * cos(PI/2*clamp(u/bridge.half,-1,1))**2;
}

export function getGroundY(x,z) {
  let y=grade(z);
  const r=hypot(x,z-pearlZ);
  if(r<7.38) y+=.85*smoothstep(7.38-r,0,1.77);
  for (const b of bridges) {
    const u=b.alongX ? x-b.x : z-b.z, v=b.alongX ? z-b.z : x-b.x;
    if(abs(u)<b.half && abs(v)<b.breadth) return y+archY(b,u);
  }
  return y;
}

// Collision footprints are registered by the very same stamps that place
// piers, trees, railings and walls. A small spatial hash keeps tests local.
export function makeNavigation() {
  const cells=new Map();
  function register(x,z,w,d,test) {
    for(let i=Math.floor((x-w)/5);i<=Math.floor((x+w)/5);i++)
      for(let j=Math.floor((z-d)/5);j<=Math.floor((z+d)/5);j++){
        const key=i+64*j;
        if(!cells.has(key)) cells.set(key,[]);
        cells.get(key).push(test);
      }
  }
  function disc(x,z,r) {
    r+=.32;
    register(x,z,r,r,(a,b)=>(a-x)**2+(b-z)**2<r*r);
  }
  function wall(x,z,w,d,yaw=0) {
    const c=cos(yaw), s=sin(yaw), span=hypot(w,d)/2+.52;
    register(x,z,span,span,(a,b)=>abs((a-x)*c-(b-z)*s)<w/2+.3 &&
      abs((a-x)*s+(b-z)*c)<d/2+.3);
  }
  function free(x,z) {
    if(abs(x)>gateWidth(z)-1 || abs(z)>limits.z-1) return false;
    if(cells.get(Math.floor(x/5)+64*Math.floor(z/5))?.some(f=>f(x,z))) return false;
    for(const b of bridges) {
      const u=abs(b.alongX?x-b.x:z-b.z), v=abs(b.alongX?z-b.z:x-b.x);
      if(u<b.half-.08 && v<b.breadth+.34) {
        if(v<b.breadth-.46) return true;
        return false;
      }
    }
    if(abs(z-rillZ)<1.85 && abs(x)<7) return false;
    if(z>=-80.35 && abs(x)<42) {
      const first=x<0?0:2;
      for(let id=first;id<=first+1;id++) {
        const c=channel(id,z);
        if(abs(x-c.x)<c.w+.28 || (c.width && abs(x-c.branch)<c.width+.28)) return false;
      }
    }
    return true;
  }
  // Substeps prevent tunnelling through a thin rail at sprint speed. Project
  // blocked movement onto the nearest clear tangent, including curved banks.
  function constrain(pos,move) {
    const n=Math.ceil(hypot(move.x,move.z)/.16);
    if(!n) return;
    const dx=move.x/n, dz=move.z/n;
    for(let i=0;i<n;i++) {
      const {x,z}=pos;
      if(free(x+dx,z+dz)) { pos.x+=dx; pos.z+=dz; continue; }
      let moved=false;
      for(let j=1;j<9 && !moved;j++) {
        const c=cos(j*PI/18), s=sin(j*PI/18);
        for(const sign of [-1,1]) {
          const a=x+c*(dx*c-sign*dz*s), b=z+c*(dz*c+sign*dx*s);
          if(free(a,b)) { pos.x=a; pos.z=b; moved=true; break; }
        }
      }
      if(!moved) break;
    }
  }
  return {free,constrain,wall,disc};
}
