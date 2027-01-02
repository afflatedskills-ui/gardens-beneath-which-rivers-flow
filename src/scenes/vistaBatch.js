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
    const cells=new Map(), {geometry,instanceMatrix,instanceColor}=mesh;
    if(!geometry.boundingSphere) geometry.computeBoundingSphere();
    mesh.computeBoundingSphere();
    const matrices=instanceMatrix.array.slice(), colors=instanceColor?.array.slice();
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
      if(!cells.has(key)) cells.set(key,{bounds:new T.Sphere(),ids:[],visible:null});
      const cell=cells.get(key);
      cell.bounds.union(sphere);
      cell.ids.push(i);
    }
    // Include the wind displacement at the tips of the leaf cards.
    for(const cell of cells.values()) cell.bounds.radius+=.32;
    batches.push({mesh,cells:Array.from(cells.values()),matrices,colors,extras,liteDensity:density,lastDensity:null});
  });
  const clip=new T.Matrix4(),last=new T.Matrix4(),frustum=new T.Frustum();
  let high=true, dirty=true;
  scene.onBeforeRender=(_renderer,_scene,camera)=>{
    clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    if(!dirty && last.equals(clip))return;
    dirty=false;
    last.copy(clip);
    frustum.setFromProjectionMatrix(clip);
    for(const batch of batches) {
      const {mesh,cells,matrices,colors,extras}=batch;
      // Fine ribs and flutes are separate from the supporting arch, pier
      // or roof. Keep every silhouette and light, even on distant ridges.
      const limitDetail=!high && mesh.geometry.userData.fineRelief;
      const density=high?1:batch.liteDensity;
      let changed=density!==batch.lastDensity;
      batch.lastDensity=density;
      for(const cell of cells){
        const visible=frustum.intersectsSphere(cell.bounds) &&
          (!limitDetail || cell.bounds.distanceToPoint(camera.position)<48);
        if(visible!==cell.visible) changed=true;
        cell.visible=visible;
      }
      if(!changed)continue;
      const dst=mesh.instanceMatrix.array, rgb=mesh.instanceColor?.array;
      let next=0;
      for(const cell of cells) {
        if(!cell.visible)continue;
        const limit=density<1?Math.floor(cell.ids.length*density):cell.ids.length;
        for(let c=0;c<limit;c++) {
          const id=cell.ids[c];
          const dstM=next*16, srcM=id*16;
          for(let j=0;j<16;j++)dst[dstM+j]=matrices[srcM+j];
          if(rgb){
            const dstC=next*3, srcC=id*3;
            for(let j=0;j<3;j++)rgb[dstC+j]=colors[srcC+j];
          }
          for(let e=0;e<extras.length;e++) {
            const {attr,source,itemSize}=extras[e];
            const dstArr=attr.array, dstE=next*itemSize, srcE=id*itemSize;
            for(let j=0;j<itemSize;j++)dstArr[dstE+j]=source[srcE+j];
          }
          next++;
        }
      }
      mesh.count=next;
      mesh.instanceMatrix.needsUpdate=true;
      if(rgb)mesh.instanceColor.needsUpdate=true;
      for(const {attr} of extras) attr.needsUpdate=true;
    }
  };
  return enabled=>{high=enabled;dirty=true;};
}
