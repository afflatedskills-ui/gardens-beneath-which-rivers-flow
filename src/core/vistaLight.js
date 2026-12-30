import * as T from 'three';

// The hero shadow frusta are only 48–56 m across. Cache the landscape from
// the same key direction once, on a separate depth target, so it can shade
// itself without stealing texels from the bark, filigree or marble steps.
export function vistaLight(sun) {
  const size=2048;
  const depth=new T.DepthTexture(size,size);
  depth.compareFunction=T.LessEqualCompare;
  depth.magFilter=depth.minFilter=T.LinearFilter;
  const target=new T.WebGLRenderTarget(size,size,{depthTexture:depth,format:T.RedFormat});
  const camera=new T.OrthographicCamera(-112,112,112,-112,1,356);
  camera.position.fromArray(sun.split(',').map(Number)).setLength(174);
  camera.lookAt(0,0,0);
  camera.updateMatrixWorld();
  const uniforms={
    vistaDepth:{value:depth},
    lightMatrix:{value:new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)}
  };

  function bake(group,renderer) {
    const parent=group.parent, scene=new T.Scene();
    scene.add(group);
    const hidden=[];
    group.traverse(object=>{
      if(!object.isMesh || !object.visible) return;
      const m=object.material;
      if(m.transparent || (m.isShaderMaterial && !m.uniforms.foliage)){
        hidden.push(object);
        object.visible=false;
      }
    });
    const shadow=new T.MeshDepthMaterial({side:T.DoubleSide,colorWrite:false});
    scene.overrideMaterial=shadow;
    const previous=renderer.getRenderTarget();
    try {
      renderer.setRenderTarget(target);
      renderer.clear();
      renderer.render(scene,camera);
    } finally {
      renderer.setRenderTarget(previous);
      hidden.forEach(object=>{object.visible=true;});
      shadow.dispose();
      parent.add(group);
    }
  }
  return {uniforms,bake,dispose:()=>target.dispose()};
}

export const vistaShade=/* glsl */`
  uniform highp sampler2DShadow vistaDepth;
  uniform mat4 lightMatrix;
  float sunAccess(vec3 p) {
    vec3 q=(lightMatrix*vec4(p,1.)).xyz*.5+.5;
    float weight=1.-smoothstep(.42,.49,max(abs(q.x-.5),abs(q.y-.5)));
    q.z-=.00076;
    // Four hardware-filtered comparisons, with a penumbra in world metres.
    const vec2 offset=vec2(.00054,.00023);
    float light=texture(vistaDepth,vec3(q.xy+offset,q.z))
               +texture(vistaDepth,vec3(q.xy-offset,q.z))
               +texture(vistaDepth,vec3(q.xy+vec2(-offset.y,offset.x),q.z))
               +texture(vistaDepth,vec3(q.xy-vec2(-offset.y,offset.x),q.z));
    return mix(1.,.25*light,weight);
  }
`;
