import * as T from 'three';

// All dimensions are gate-local. The plinth, veil and sparks share a single
// smoothed proximity value, including when the traveller backs away.
export function portalLight(gate, floorY) {
  const time={value:0}, awake={value:0};
  const vertexShader=/* glsl */`
    varying vec3 p, N, V;
    void main(){
      p=position;
      vec4 view=modelViewMatrix*vec4(position,1.);
      V=-view.xyz;
      N=normalMatrix*normal;
      gl_Position=projectionMatrix*view;
    }`;
  const channel=new T.ShaderMaterial({
    uniforms:{time,awake},polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,
    vertexShader,
    fragmentShader: /* glsl */`
      uniform float time, awake;
      varying vec3 p;
      void main(){
        float theta=atan(p.z,p.x);
        float pulse=.82+.18*cos(8.*theta-1.4*time)*sin(1.9*time+length(p.xz)*4.);
        gl_FragColor=vec4(vec3(1.,.56,.124)*pulse*(1.45+2.65*awake),1.);
      }`
  });

  for(const inner of [false,true]){
    const material=new T.ShaderMaterial({
      uniforms:{time,awake,power:{value:inner?3.8:2.2}},
      vertexShader,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
      side:T.DoubleSide,forceSinglePass:true,
      fragmentShader: /* glsl */`
        varying vec3 p,N,V;
        uniform float time, awake, power;
        void main(){
          float h=p.y/3.15+.5;
          float fade=smoothstep(0.,.14,h)*(1.-smoothstep(.56,1.,h));
          float feather=pow(abs(dot(normalize(N),normalize(V))),power);
          float a=atan(p.z,p.x);
          float drift=2.2*sin(4.*a+3.*h-time*.36)+sin(7.*a-4.*h+time*.27);
          float threads=pow(.5+.5*cos(14.*a+drift+1.8*sin(h*8.-time*.61)),4.);
          threads*=.52+.34*sin(9.*h+time*.71+3.*a);
          vec3 veil=mix(vec3(.055,.32,.36),vec3(.96,.52,.16),threads+.32*exp(-h*6.));
          gl_FragColor=vec4(veil,feather*fade*(.067+.215*awake)*(.79+.21*cos(drift)));
        }`
    });
    const scale=inner ? .64 : 1.;
    const curtain=new T.Mesh(new T.CylinderGeometry(.57*scale,1.09*scale,3.15,72,1,true),material);
    curtain.position.y=floorY+1.575;
    gate.add(curtain);
  }

  const points=new T.BufferGeometry();
  const seeds=[];
  for(let i=0;i<112;i++) seeds.push(i*2.39996,(i*.754878)%1,(i*.56984)%1);
  points.setAttribute('position',new T.Float32BufferAttribute(seeds,3));
  points.boundingSphere=new T.Sphere(new T.Vector3(0,1.7,0),2);
  const sparks=new T.ShaderMaterial({
    uniforms:{time,awake,floorY:{value:floorY}},transparent:true,
    depthWrite:false,blending:T.AdditiveBlending,
    vertexShader: /* glsl */`
      uniform float time, awake, floorY;
      varying float strength;
      void main(){
        float life=fract(position.y+time*(.086+.06*position.z));
        float angle=position.x+life*4.3;
        float radius=(.21+.83*position.z)*(1.-.58*life);
        vec3 p=vec3(radius*cos(angle),floorY+life*3.29,radius*sin(angle));
        vec4 eye=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*eye;
        gl_PointSize=clamp((12.+21.*position.z)/max(.4,-eye.z),1.,34.);
        strength=smoothstep(.0,.13,life)*(1.-smoothstep(.71,1.,life))*
          (.2+.8*awake)*(.61+.39*sin(3.*time+position.x));
      }`,
    fragmentShader: /* glsl */`
      varying float strength;
      void main(){
        vec2 q=gl_PointCoord*2.-1.;
        float d=dot(q,q);
        float light=exp(-32.*d)+.093*exp(-5.*d);
        gl_FragColor=vec4(vec3(7.,3.92,.88),strength*light);
      }`
  });
  gate.add(new T.Points(points,sparks));

  const bounce=new T.PointLight(0xffb452,1.05,4.1,2);
  bounce.position.set(0,1.43,0);
  gate.add(bounce);
  gate.update=(dt,t,eye)=>{
    const distance=Math.hypot(eye.x-gate.position.x,eye.z-gate.position.z);
    const target=1-T.MathUtils.smoothstep(distance,1.4,6);
    awake.value=T.MathUtils.damp(awake.value,target,4.2,dt);
    time.value=t;
    bounce.intensity=1.05+awake.value*(4.8+.25*Math.sin(1.9*t));
  };
  return channel;
}
