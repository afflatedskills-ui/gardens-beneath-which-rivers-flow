import * as T from 'three';

// A batch owns only its transforms until flush. Geometry, materials and
// instance buffers then belong to the location and its disposeWorld traversal.
export function vistaBatch(group) {
  const batches = new Map();
  const rotation = new T.Quaternion(), scale = new T.Vector3(), euler = new T.Euler();
  function place(geometry, material, position, x=1, y=x, z=x, yaw=0, lean=0, pitch=0, color) {
    if (!batches.has(geometry)) batches.set(geometry, new Map());
    const finishes = batches.get(geometry);
    if (!finishes.has(material)) finishes.set(material, {matrices:[],colors:[]});
    rotation.setFromEuler(euler.set(pitch,yaw,lean,'YXZ'));
    const {matrices,colors}=finishes.get(material);
    // Unspecified tints keep Three's default white for that instance.
    if(color!==undefined) colors[matrices.length]=new T.Color(color);
    matrices.push(new T.Matrix4().compose(position,rotation,scale.set(x,y,z)));
  }
  function flush() {
    const meshes = [];
    for (const [geometry,finishes] of batches) for (const [material,{matrices,colors}] of finishes) {
      const mesh = new T.InstancedMesh(geometry, material, matrices.length);
      mesh.name = material.name;
      matrices.forEach((m,i)=>mesh.setMatrixAt(i,m));
      colors.forEach((color,i)=>mesh.setColorAt(i,color));
      group.add(mesh);
      meshes.push(mesh);
    }
    batches.clear();
    return meshes;
  }
  return {place,flush};
}

// Positive local z points out of a façade or a cliff towards the valley.
export function frame(origin, yaw, scale=1) {
  const s=Math.sin(yaw)*scale, c=Math.cos(yaw)*scale;
  return (x,y,z)=>new T.Vector3(origin.x+c*x+s*z, origin.y+y*scale, origin.z+c*z-s*x);
}

// Valley-wide batches have enormous bounding spheres. Partition their
// transforms into small cells once, then submit only cells in the frustum.
// Keep one draw per material/prototype and leave buffers alone while still.
export function cullValleyInstances(scene,group,dynamic=[],liteDensity=new Map()) {
  const batches=[];
  const transform=new T.Matrix4(), sphere=new T.Sphere();
  group.updateWorldMatrix(true,true);
  group.traverse(mesh=>{
    if(!mesh.isInstancedMesh || dynamic.includes(mesh)) return;
    // Even six palms can carry thousands of dates. Cull small batches
    // too when a single prototype has more than 10k triangles.
    if(mesh.count<16 && (mesh.geometry.index?.count ?? 0)<=30000) return;
    const rawCells=new Map(), {geometry,instanceMatrix,instanceColor}=mesh;
    if(!geometry.boundingSphere) geometry.computeBoundingSphere();
    mesh.computeBoundingSphere();
    const srcMatrices=instanceMatrix.array, srcColors=instanceColor?.array;
    instanceMatrix.setUsage(T.DynamicDrawUsage);
    instanceColor?.setUsage(T.DynamicDrawUsage);
    const extras=[];
    for(const attr of Object.values(geometry.attributes)) {
      if(!attr?.isInstancedBufferAttribute) continue;
      attr.setUsage(T.DynamicDrawUsage);
      extras.push({attr,source:attr.array.slice(),itemSize:attr.itemSize});
    }
    const density=liteDensity?.get?.(mesh) ?? mesh.userData.liteDensity ?? 1;
    for(let i=0;i<mesh.count;i++) {
      mesh.getMatrixAt(i,transform);
      transform.premultiply(mesh.matrixWorld);
      sphere.copy(geometry.boundingSphere).applyMatrix4(transform);
      const {x,z}=sphere.center;
      const key=Math.floor(x/9)+256*Math.floor(z/9);
      if(!rawCells.has(key)) rawCells.set(key,{bounds:new T.Sphere(),ids:[]});
      const cell=rawCells.get(key);
      cell.bounds.union(sphere);
      cell.ids.push(i);
    }
    const matrices=new Float32Array(mesh.count*16);
    const colors=srcColors?new Float32Array(mesh.count*3):undefined;
    for(const extra of extras) extra.packed=new extra.source.constructor(mesh.count*extra.itemSize);
    const cells=[];
    let offset=0;
    for(const raw of rawCells.values()) {
      const start=offset, count=raw.ids.length;
      for(const id of raw.ids) {
        matrices.set(srcMatrices.subarray(id*16,id*16+16),offset*16);
        if(colors) colors.set(srcColors.subarray(id*3,id*3+3),offset*3);
        for(const extra of extras) {
          const {source,packed,itemSize}=extra;
          packed.set(source.subarray(id*itemSize,id*itemSize+itemSize),offset*itemSize);
        }
        offset++;
      }
      // Include the wind displacement at the tips of the leaf cards.
      raw.bounds.radius+=.32;
      cells.push({
        bounds:raw.bounds,
        start,
        count,
        matrixSlice:matrices.subarray(start*16,(start+count)*16),
        colorSlice:colors?.subarray(start*3,(start+count)*3),
        extraSlices:extras.map(({packed,itemSize})=>packed.subarray(start*itemSize,(start+count)*itemSize)),
        visible:null
      });
    }
    batches.push({mesh,cells,matrices,colors,extras,liteDensity:density,lastDensity:null});
  });
  // Pose hysteresis absorbs continuous breathing micro-rotations (0.0018 rad
  // pitch and 0.0017 rad roll amplitude) while frustum padding prevents edge pop.
  const POS_EPS=.05, POS_EPS_SQ=POS_EPS*POS_EPS;
  const ROT_EPS=.006, ROT_DOT_MIN=Math.cos(ROT_EPS*.5);
  const clip=new T.Matrix4(), lastProj=new T.Matrix4(), frustum=new T.Frustum();
  const camPos=new T.Vector3(), lastPos=new T.Vector3();
  const camQuat=new T.Quaternion(), lastQuat=new T.Quaternion();
  const planes=frustum.planes;
  const cellInFrustum=(bounds,pad)=>{
    const {center,radius}=bounds, negRadius=-(radius+pad);
    for(let i=0;i<6;i++) if(planes[i].distanceToPoint(center)<negRadius) return false;
    return true;
  };
  let high=true, dirty=true;
  scene.onBeforeRender=(_renderer,_scene,camera)=>{
    camPos.setFromMatrixPosition(camera.matrixWorld);
    camQuat.setFromRotationMatrix(camera.matrixWorld);
    if(!dirty &&
      lastProj.equals(camera.projectionMatrix) &&
      camPos.distanceToSquared(lastPos)<=POS_EPS_SQ &&
      Math.abs(camQuat.dot(lastQuat))>=ROT_DOT_MIN) return;
    dirty=false;
    lastProj.copy(camera.projectionMatrix);
    lastPos.copy(camPos);
    lastQuat.copy(camQuat);
    clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    frustum.setFromProjectionMatrix(clip);
    for(const batch of batches) {
      const {mesh,cells,extras}=batch;
      // Fine ribs and flutes are separate from the supporting arch, pier
      // or roof. Keep every silhouette and light, even on distant ridges.
      const limitDetail=!high && mesh.geometry.userData.fineRelief;
      const density=high?1:batch.liteDensity;
      let changed=density!==batch.lastDensity;
      batch.lastDensity=density;
      for(const cell of cells){
        const dist=cell.bounds.center.distanceTo(camPos);
        const pad=POS_EPS+dist*ROT_EPS;
        const visible=cellInFrustum(cell.bounds,pad) &&
          (!limitDetail || dist-cell.bounds.radius<48+POS_EPS);
        if(visible!==cell.visible) changed=true;
        cell.visible=visible;
      }
      if(!changed)continue;
      const dst=mesh.instanceMatrix.array, rgb=mesh.instanceColor?.array;
      let next=0;
      for(const cell of cells) {
        if(!cell.visible)continue;
        const limit=density<1?Math.floor(cell.count*density):cell.count;
        if(limit===0) continue;
        if(limit===cell.count) {
          dst.set(cell.matrixSlice,next*16);
          if(rgb) rgb.set(cell.colorSlice,next*3);
          for(let e=0;e<extras.length;e++) extras[e].attr.array.set(cell.extraSlices[e],next*extras[e].itemSize);
        } else {
          dst.set(cell.matrixSlice.subarray(0,limit*16),next*16);
          if(rgb) rgb.set(cell.colorSlice.subarray(0,limit*3),next*3);
          for(let e=0;e<extras.length;e++) {
            const {attr,itemSize}=extras[e];
            attr.array.set(cell.extraSlices[e].subarray(0,limit*itemSize),next*itemSize);
          }
        }
        next+=limit;
      }
      mesh.count=next;
      mesh.instanceMatrix.clearUpdateRanges();
      if(rgb) mesh.instanceColor.clearUpdateRanges();
      for(const {attr} of extras) attr.clearUpdateRanges();
      if(next>0) {
        mesh.instanceMatrix.addUpdateRange(0,next*16);
        mesh.instanceMatrix.needsUpdate=true;
        if(rgb) {
          mesh.instanceColor.addUpdateRange(0,next*3);
          mesh.instanceColor.needsUpdate=true;
        }
        for(const {attr,itemSize} of extras) {
          attr.addUpdateRange(0,next*itemSize);
          attr.needsUpdate=true;
        }
      }
    }
  };
  return enabled=>{high=enabled;dirty=true;};
}
