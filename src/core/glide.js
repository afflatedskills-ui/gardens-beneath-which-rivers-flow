import { MathUtils, Vector3 } from 'three';

// Most trips have a direct sightline. For a departure inside an arcade or on
// a side bank, find the bridge/door first. A glide may be interrupted anywhere.
export function walkingPath(start,end,free) {
  const distance=(a,b)=>Math.hypot(b.x-a.x,b.z-a.z);
  function clear(a,b) {
    const n=Math.ceil(distance(a,b)/.17);
    for(let i=1;i<n;i++)
      if(!free(a.x+(b.x-a.x)*i/n,a.z+(b.z-a.z)*i/n)) return false;
    return true;
  }
  if(clear(start,end)) return [start,end];
  // A best-first search favours nodes facing the destination. Smooth the
  // result only after checking the whole shortcut at walking resolution.
  const search=scale=>{
    const seen=new Set(), queue=[];
    const push=(x,z,parent)=>{
      const key=x+z*1024;
      if(seen.has(key)) return;
      const p={x:x/scale,z:z/scale,parent};
      if(!free(p.x,p.z)) {seen.add(key);return;}
      if(!clear(parent,p)) return;
      seen.add(key);
      p.priority=distance(p,end);
      let i=queue.length;
      while(i>0) {
        const up=(i-1)>>1;
        if(queue[up].priority<=p.priority)break;
        queue[i]=queue[up]; i=up;
      }
      queue[i]=p;
    };
    function pop() {
      const p=queue[0], last=queue.pop();
      if(queue.length){
        let i=0;
        while(2*i+1<queue.length) {
          let k=2*i+1;
          if(queue[k+1]?.priority<queue[k].priority) k++;
          if(last.priority<=queue[k].priority)break;
          queue[i]=queue[k];i=k;
        }
        queue[i]=last;
      }
      return p;
    }
    function expand(p) {
      const x=Math.round(p.x*scale),z=Math.round(p.z*scale);
      for(let dx=-1;dx<=1;dx++) for(let dz=-1;dz<=1;dz++)
        push(x+dx,z+dz,p);
    }
    expand(start);
    while(queue.length) {
      const p=pop();
      if(p.priority<2 && clear(p,end)) {
        const result=[end];
        let last=end;
        for(let q=p;q.parent;q=q.parent) {
          if(!clear(last,q.parent)) {last=q; result.push(q);}
        }
        return result.concat(start).reverse();
      }
      expand(p);
    }
    return null;
  };
  return search(1) ?? search(2);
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
