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
function sectionIndex(z) {
  let lo=1, hi=sections.length-1;
  while(lo<hi) {
    const mid=(lo+hi)>>1;
    if(z>sections[mid][0]) lo=mid+1;
    else hi=mid;
  }
  return lo;
}
export function channel(id,z) {
  const outer=id===0 || id===3, sign=id<2?-1:1;
  const j=sectionIndex(z);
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
function inRiver(ax,z) {
  const j=sectionIndex(z);
  const a=sections[j-1], b=sections[j];
  const a0=a[0], b0=b[0], dz=b0-a0;
  let t=(z-a0)/dz;
  if(t<0) t=0; else if(t>1) t=1;
  const u=t*t*(3-2*t);
  const corr=b0===57?t*t*(t-1):a0===57?t*(1-t)*(1-t):0;
  const baseFork=14-abs(z+40);

  const ix=a[1]+(b[1]-a[1])*u-.71*dz*corr;
  const iw=a[3]+(b[3]-a[3])*u;
  if(abs(ax-ix)<iw+.28) return true;
  if(baseFork>0) {
    let ft=baseFork*.5;
    if(ft>1) ft=1;
    const iWidth=.69*ft*ft*(3-2*ft);
    if(iWidth) {
      const s=baseFork>2?sin(PI/24*(baseFork-2)):0;
      const iIsland=4.01*s*s;
      if(abs(ax-(ix+iw+iIsland+iWidth))<iWidth+.28) return true;
    }
  }

  const ox=a[2]+(b[2]-a[2])*u-.78*dz*corr;
  const ow=a[4]+(b[4]-a[4])*u;
  if(abs(ax-ox)<ow+.28) return true;
  const outerFork2=14-abs(z-50);
  const oFork=baseFork>outerFork2?baseFork:outerFork2;
  if(oFork>0) {
    let ft=oFork*.5;
    if(ft>1) ft=1;
    const oWidth=.69*ft*ft*(3-2*ft);
    if(oWidth) {
      const s=oFork>2?sin(PI/24*(oFork-2)):0;
      const oIsland=4.01*s*s;
      if(abs(ax-(ox+ow+oIsland+oWidth))<oWidth+.28) return true;
    }
  }
  return false;
}

export const bridges = [];
for(const z of [70,32,4,-20,-69]) {
  for(let i=0;i<4;i++) {
    const {x,w}=channel(i,z);
    bridges.push({x,z,half:w+2.05,breadth:1.95,rise:1.04,alongX:true});
  }
}
bridges.push({x:0,z:rillZ,half:5.8,breadth:3.52,rise:1.52,alongX:false});
const BRIDGE_BAND_MIN = -90;
const BRIDGE_BAND_STEP = 2;
const bridgeBands = new Array(Math.ceil((90 - BRIDGE_BAND_MIN) / BRIDGE_BAND_STEP)).fill(null);
for(let i=0;i<bridges.length;i++) {
  const b=bridges[i];
  const zSpan=b.alongX?b.breadth+.34:b.half;
  const lo=Math.max(0,Math.floor((b.z-zSpan-BRIDGE_BAND_MIN)/BRIDGE_BAND_STEP));
  const hi=Math.min(bridgeBands.length-1,Math.floor((b.z+zSpan-BRIDGE_BAND_MIN)/BRIDGE_BAND_STEP));
  for(let idx=lo;idx<=hi;idx++) {
    if(!bridgeBands[idx]) bridgeBands[idx]=[b];
    else bridgeBands[idx].push(b);
  }
}
export function archY(bridge,u) {
  return bridge.rise * cos(PI/2*clamp(u/bridge.half,-1,1))**2;
}

export function getGroundY(x,z) {
  let y=grade(z);
  const r=hypot(x,z-pearlZ);
  if(r<7.38) y+=.85*smoothstep(7.38-r,0,1.77);
  const bandIdx=Math.floor((z-BRIDGE_BAND_MIN)/BRIDGE_BAND_STEP);
  const nearby=bandIdx>=0 && bandIdx<bridgeBands.length ? bridgeBands[bandIdx] : null;
  if(nearby) {
    for(let i=0;i<nearby.length;i++) {
      const b=nearby[i];
      const u=b.alongX ? x-b.x : z-b.z, v=b.alongX ? z-b.z : x-b.x;
      if(abs(u)<b.half && abs(v)<b.breadth) return y+archY(b,u);
    }
  }
  return y;
}

// Collision footprints are registered by the very same stamps that place
// piers, trees, railings and walls. A small spatial hash keeps tests local.
export function makeNavigation() {
  const CELL_MIN_X = -20, CELL_MAX_X = 20, CELL_COLS = CELL_MAX_X - CELL_MIN_X + 1;
  const CELL_MIN_Z = -24, CELL_MAX_Z = 24, CELL_ROWS = CELL_MAX_Z - CELL_MIN_Z + 1;
  const grid = new Array(CELL_COLS * CELL_ROWS).fill(null);
  function register(x,z,w,d,obs) {
    const i0=Math.max(CELL_MIN_X,Math.floor((x-w)/5));
    const i1=Math.min(CELL_MAX_X,Math.floor((x+w)/5));
    const j0=Math.max(CELL_MIN_Z,Math.floor((z-d)/5));
    const j1=Math.min(CELL_MAX_Z,Math.floor((z+d)/5));
    for(let i=i0;i<=i1;i++)
      for(let j=j0;j<=j1;j++){
        const idx=(i-CELL_MIN_X)+(j-CELL_MIN_Z)*CELL_COLS;
        if(!grid[idx]) grid[idx]=[obs];
        else grid[idx].push(obs);
      }
  }
  function disc(x,z,r) {
    r+=.32;
    register(x,z,r,r,{disc:true,x,z,r2:r*r,c:0,s:0,hw:0,hd:0});
  }
  function wall(x,z,w,d,yaw=0) {
    const c=cos(yaw), s=sin(yaw), span=hypot(w,d)/2+.52;
    register(x,z,span,span,{disc:false,x,z,r2:0,c,s,hw:w/2+.3,hd:d/2+.3});
  }
  function free(x,z) {
    const ax=abs(x), az=abs(z);
    if(az>limits.z-1) return false;
    const gw=limits.diagonal-az;
    if(ax>(gw<limits.x?gw:limits.x)-1) return false;
    const ci=Math.floor(x/5)-CELL_MIN_X, cj=Math.floor(z/5)-CELL_MIN_Z;
    if(ci>=0 && ci<CELL_COLS && cj>=0 && cj<CELL_ROWS) {
      const cell=grid[ci+cj*CELL_COLS];
      if(cell) {
        for(let i=0;i<cell.length;i++) {
          const o=cell[i];
          const dx=x-o.x, dz=z-o.z;
          if(o.disc) {
            if(dx*dx+dz*dz<o.r2) return false;
          } else {
            if(abs(dx*o.c-dz*o.s)<o.hw && abs(dx*o.s+dz*o.c)<o.hd) return false;
          }
        }
      }
    }
    const bandIdx=Math.floor((z-BRIDGE_BAND_MIN)/BRIDGE_BAND_STEP);
    const nearby=bandIdx>=0 && bandIdx<bridgeBands.length ? bridgeBands[bandIdx] : null;
    if(nearby) {
      for(let i=0;i<nearby.length;i++) {
        const b=nearby[i];
        const u=abs(b.alongX?x-b.x:z-b.z), v=abs(b.alongX?z-b.z:x-b.x);
        if(u<b.half-.08 && v<b.breadth+.34) {
          if(v<b.breadth-.46) return true;
          return false;
        }
      }
    }
    if(abs(z-rillZ)<1.85 && ax<7) return false;
    if(z>=-80.35 && ax<42 && inRiver(ax,z)) return false;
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
