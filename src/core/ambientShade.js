import { DepthTexture, NearestFilter, NoBlending } from 'three';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

// The scene is static but the contact distance changes by two orders of
// magnitude from a stair tread to the summit. Sample the existing linear HDR
// pass's depth, without drawing the valley a second time or tinting the sky.
export function ambientShade(composer,camera) {
  for(const target of [composer.readBuffer,composer.writeBuffer]) {
    const depth=new DepthTexture(target.width,target.height);
    depth.minFilter=depth.magFilter=NearestFilter;
    target.depthTexture=depth;
  }
  const pass=new ShaderPass({
    uniforms:{tDiffuse:{value:null},zBuffer:{value:null},inverseLens:{value:null}},
    vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      uniform sampler2D tDiffuse;
      uniform highp sampler2D zBuffer;
      uniform mat4 inverseLens;
      varying vec2 vUv;
      vec3 reconstruct(vec2 uv) {
        vec4 p=inverseLens*vec4(uv*2.-1.,texture2D(zBuffer,uv).r*2.-1.,1.);
        return p.xyz/p.w;
      }
      void main() {
        vec3 color=texture2D(tDiffuse,vUv).rgb;
        vec3 eye=reconstruct(vUv);
        vec3 n=normalize(cross(dFdx(eye),dFdy(eye)));
        vec2 pixel=1./vec2(textureSize(zBuffer,0));
        float radius=clamp(-.043*eye.z,.48,2.14);
        float span=min(56.,radius/(-2.*eye.z*inverseLens[1][1]*pixel.y));
        float shadow=0.;
        if(eye.z>-125. && span>1.){
          // Short spirals emphasise the contact points. Quantize offsets
          // to sample at pixel centres and reject disoccluded silhouettes.
          float angle=6.283*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
          vec2 ray=vec2(cos(angle),sin(angle));
          for(int i=1;i<=14;i++) {
            float f=float(i)/14.;
            vec2 uv=vUv+round(ray*(1.32+span*f*f))*pixel;
            vec3 diff=reconstruct(uv)-eye;
            float r2=dot(diff,diff);
            float facing=max(0.,dot(n,diff)*inversesqrt(r2+.00001)-.094);
            shadow+=facing*(1.-smoothstep(.05,1.,r2/(radius*radius)));
            ray=mat2(-.7373688,.6754903,-.6754903,-.7373688)*ray;
          }
        }
        float ao=min(.6,.187*shadow)*(1.-smoothstep(59.,119.,-eye.z));
        color*=1.-ao*vec3(1.,.91,.81);
        gl_FragColor=vec4(color,1.);
      }`
  });
  pass.material.blending=NoBlending;
  pass.material.depthWrite=false;
  pass.material.depthTest=false;
  pass.material.onBeforeRender=()=>{
    pass.uniforms.zBuffer.value=composer.readBuffer.depthTexture;
    pass.uniforms.inverseLens.value=camera.projectionMatrixInverse;
  };
  return pass;
}
