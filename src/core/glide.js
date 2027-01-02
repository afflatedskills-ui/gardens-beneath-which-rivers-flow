import { MathUtils, Vector3 } from 'three';

// Most trips have a direct sightline. For a departure inside an arcade or on
// a side bank, find the bridge/door first. A glide may be interrupted anywhere.
export function walkingPath(start,end,free) {
  const distance=(a,b)=>Math.hypot(b.x-a.x,b.z-a.z);
  function clear(a,b) {
    const n=Math.ceil(distance(a,b)/.17);
    if(n<=1) return true;
    const dx=(b.x-a.x)/n, dz=(b.z-a.z)/n;
    if(n>16) {
      for(let i=16;i<n;i+=16)
        if(!free(a.x+dx*i,a.z+dz*i)) return false;
    }
    if(n>4) {
      for(let i=4;i<n;i+=4) {
        if((i&15)===0) continue;
        if(!free(a.x+dx*i,a.z+dz*i)) return false;
      }
    }
    for(let i=1;i<n;i++) {
      if((i&3)===0) continue;
      if(!free(a.x+dx*i,a.z+dz*i)) return false;
    }
    return true;
  }
  function clearCoarse(a,b,stride) {
    const n=Math.ceil(distance(a,b)/stride);
    for(let i=1;i<n;i++)
      if(!free(a.x+(b.x-a.x)*i/n,a.z+(b.z-a.z)*i/n)) return false;
    return true;
  }
  if(clear(start,end)) return [start,end];
  // Bounded A* (g + h priority) with cached cell walkability, lazy edge
  // clearance on expansion, and binary-search shortcut smoothing.
  const smooth=raw=>{
    const result=[raw[0]];
    let cur=0;
    const lastIdx=raw.length-1;
    while(cur<lastIdx) {
      let lo=cur+1, hi=lastIdx;
      if(clearCoarse(raw[cur],raw[hi],1.4) && clear(raw[cur],raw[hi])) {
        cur=hi;
      } else {
        let step=1;
        while(cur+step<lastIdx && clearCoarse(raw[cur],raw[cur+step],1.4)) {
          lo=cur+step;
          step<<=1;
        }
        hi=Math.min(lastIdx,cur+step);
        while(lo+1<hi) {
          const mid=(lo+hi)>>1;
          if(clearCoarse(raw[cur],raw[mid],1.4)) lo=mid;
          else hi=mid;
        }
        if(!clear(raw[cur],raw[lo])) {
          let fl=cur+1, fh=lo;
          while(fl+1<fh) {
            const mid=(fl+fh)>>1;
            if(clear(raw[cur],raw[mid])) fl=mid;
            else fh=mid;
          }
          if(fl===cur+1 && !clear(raw[cur],raw[fl])) {
            const a=raw[cur], b=raw[fl];
            const mx=(a.x+b.x)*.5, mz=(a.z+b.z)*.5;
            const dx=b.x-a.x, dz=b.z-a.z;
            let detour=null;
            for(const s of [-.5,.5]) {
              const m={x:mx-dz*s,z:mz+dx*s};
              if(free(m.x,m.z) && clear(a,m) && clear(m,b)) {detour=m; break;}
            }
            if(!detour) return null;
            result.push(detour);
          }
          lo=fl;
        }
        cur=lo;
      }
      result.push(raw[cur]);
    }
    return result.reverse();
  };
  const search=(scale,maxExpansions)=>{
    const closed=new Set(), walkable=new Map(), queue=[];
    const step1=1/scale, stepD=Math.SQRT2/scale, weight=1.8;
    const goalDist=Math.max(2,1.5/scale);
    const isWalkable=(gx,gz,key)=>{
      let ok=walkable.get(key);
      if(ok===undefined) {
        ok=Boolean(free(gx/scale,gz/scale));
        walkable.set(key,ok);
        if(!ok) closed.add(key);
      }
      return ok;
    };
    const push=(gx,gz,parent,stepCost)=>{
      const key=gx+gz*1024;
      if(closed.has(key) || !isWalkable(gx,gz,key)) return;
      const x=gx/scale, z=gz/scale;
      const g=parent.g+stepCost;
      const h=Math.hypot(end.x-x,end.z-z);
      const p={x,z,gx,gz,key,parent,g,h,priority:g+weight*h};
      let i=queue.length;
      while(i>0) {
        const up=(i-1)>>1;
        const q=queue[up];
        if(q.priority<p.priority || (q.priority===p.priority && q.h<=p.h)) break;
        queue[i]=q; i=up;
      }
      queue[i]=p;
    };
    function pop() {
      const p=queue[0], last=queue.pop();
      if(queue.length){
        let i=0;
        while(2*i+1<queue.length) {
          let k=2*i+1;
          const r=k+1;
          if(r<queue.length && (queue[r].priority<queue[k].priority ||
            (queue[r].priority===queue[k].priority && queue[r].h<queue[k].h))) k=r;
          if(last.priority<queue[k].priority ||
            (last.priority===queue[k].priority && last.h<=queue[k].h)) break;
          queue[i]=queue[k]; i=k;
        }
        queue[i]=last;
      }
      return p;
    }
    const edgeClear=p=>{
      const par=p.parent;
      if(par.parent && par.gx!==p.gx && par.gz!==p.gz) {
        const c1=isWalkable(par.gx,p.gz,par.gx+p.gz*1024);
        const c2=isWalkable(p.gx,par.gz,p.gx+par.gz*1024);
        if(!c1 || !c2) return clear(par,p);
      }
      return clearCoarse(par,p,.75);
    };
    const root={x:start.x,z:start.z,parent:null,g:0};
    const sx=Math.round(start.x*scale), sz=Math.round(start.z*scale);
    for(let dx=-1;dx<=1;dx++) for(let dz=-1;dz<=1;dz++) {
      const gx=sx+dx, gz=sz+dz;
      push(gx,gz,root,Math.hypot(gx/scale-start.x,gz/scale-start.z));
    }
    let expansions=0;
    while(queue.length && expansions<maxExpansions) {
      const p=pop();
      if(closed.has(p.key)) continue;
      if(!edgeClear(p)) continue;
      closed.add(p.key);
      expansions++;
      if(p.h<goalDist && clear(p,end)) {
        const raw=[end];
        for(let q=p;q.parent;q=q.parent) raw.push(q);
        raw.push(start);
        return smooth(raw);
      }
      for(let dx=-1;dx<=1;dx++) for(let dz=-1;dz<=1;dz++) {
        if(!dx && !dz) continue;
        push(p.gx+dx,p.gz+dz,p,(dx&&dz)?stepD:step1);
      }
    }
    return null;
  };
  return search(.5,650) ?? search(1,700) ?? search(2,600);
}

export function startGlide(camera,controls,world,target,motionPreference=null) {
  const reducedMotion = typeof motionPreference === 'boolean'
    ? motionPreference
    : Boolean(motionPreference?.reducedMotion ?? motionPreference?.isReduced?.());
  if (reducedMotion) {
    const eye = new Vector3(target.x, world.getGroundY(target.x, target.z) + 1.75, target.z);
    controls.setPose(eye, target.yaw, target.pitch);
    return null;
  }
  const start=camera.position.clone(), points=walkingPath(start,target,world.free);
  if(!points) return null;
  const yaw=camera.rotation.y, pitch=camera.rotation.x;
  const angle=MathUtils.euclideanModulo(target.yaw-yaw+Math.PI,2*Math.PI)-Math.PI;
  let length=0, elapsed=0;
  const stops=points.map((p,i)=>{
    if(i) length+=Math.hypot(p.x-points[i-1].x,p.z-points[i-1].z);
    return length;
  });
  const duration=1.1+length/28;
  const eye=new Vector3();
  return dt=>{
    elapsed+=dt;
    const t=MathUtils.smoothstep(elapsed,0,duration), d=t*length;
    let j=1;
    while(j<points.length-1 && stops[j]<d) j++;
    const a=points[j-1], b=points[j], u=(d-stops[j-1])/(stops[j]-stops[j-1]||1);
    const x=MathUtils.lerp(a.x,b.x,u), z=MathUtils.lerp(a.z,b.z,u);
    const y=world.getGroundY(x,z)+1.75;
    eye.set(x,y+(start.y-world.getGroundY(start.x,start.z)-1.75)*(1-t)+.38*Math.sin(Math.PI*t),z);
    controls.setPose(eye,yaw+t*angle,MathUtils.lerp(pitch,target.pitch,t)-.17*Math.sin(Math.PI*t));
    return t===1;
  };
}
