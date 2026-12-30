import { FramebufferTexture, HalfFloatType, LinearFilter, NoBlending } from 'three';

// Share one linear HDR snapshot between all channels. The liquids are first
// in the transparent queue, after opaque stone, roots and gems. Their shader
// composites transmission itself and writes depth for the subsequent mist.
export function refractionBuffer() {
  const bed = { value: null };
  let frame = -1;
  function copy(renderer) {
    if (renderer.info.render.frame === frame) return;
    frame = renderer.info.render.frame;
    const { width, height } = renderer.getRenderTarget();
    if (bed.value?.image.width !== width || bed.value.image.height !== height) {
      bed.value?.dispose();
      const texture = new FramebufferTexture(width, height);
      texture.type = HalfFloatType;
      texture.minFilter = texture.magFilter = LinearFilter;
      bed.value = texture;
    }
    renderer.copyFramebufferToTexture(bed.value);
  }
  function bindMaterial(mat) {
    mat.uniforms.bedImage = bed;
    mat.transparent = true;
    mat.blending = NoBlending;
    mat.onBeforeRender = copy;
  }
  return {
    bindMaterial,
    bind(mesh) {
      mesh.renderOrder = -2;
      bindMaterial(mesh.material);
    },
    dispose() { bed.value?.dispose(); }
  };
}

export const flowNoise = /* glsl */`
  float hash(vec2 p) {
    vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));
    a+=dot(a,a.yzx+33.33);
    return fract((a.x+a.y)*a.z);
  }
  float haze(vec2 p) {
    vec2 i=floor(p), u=fract(p);
    u=u*u*(3.-2.*u);
    return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),
               mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);
  }
`;

export const optics = /* glsl */`
  uniform sampler2D bedImage;
  ${flowNoise}
  float band(float cycles, float px) {
    return 1.-smoothstep(.24,.5,cycles*px);
  }
  // Sampling distance follows the refracted ray. Fade distortion at grazing
  // angles, near the viewport edge and where the liquid touches solid matter.
  vec3 refractedBed(vec3 eye, vec3 n, float eta, float path, float contact) {
    vec2 res = vec2(textureSize(bedImage,0));
    vec2 uv = gl_FragCoord.xy/res;
    vec2 edge = min(uv,1.-uv);
    vec3 transmitted = refract(-normalize(eye), n, eta);
    vec3 shift = mat3(viewMatrix)*transmitted;
    float dist = max(.1,-(mat3(viewMatrix)*(-eye)).z);
    vec2 delta = shift.xy*path*.42/dist * vec2(res.y/res.x,1.);
    delta *= smoothstep(0.,.055,contact)*smoothstep(.0,.045,min(edge.x,edge.y));
    return texture2D(bedImage,uv+clamp(delta,vec2(-.037),vec2(.037))).rgb;
  }
  // Two independently advected ray folds with footprint-filtered focal lines.
  float filaments(vec2 p, float t, float px) {
    vec2 q = p + .63*sin(p.yx*1.19+t) + .31*cos(1.76*p-.72*t);
    float f = abs(sin(q.x+sin(q.y*.78))+cos(q.y+sin(q.x*1.14-t)));
    float w = .105 + .62*px;
    return exp(-f*f/(w*w))*.105/w;
  }
  float caustics(vec2 p, float t, float px) {
    vec2 q = mat2(.6,.8,-.8,.6)*p;
    float broad = filaments(p*8.4,t*.83,8.4*px);
    float fine = filaments(q*16.2,-t*1.16,16.2*px);
    return broad*band(2.7,px) + fine*band(5.3,px)*(.54+1.23*broad);
  }
  // Angular filtering of fine waves, then Tokuyoshi–Kaplanyan on the
  // resolved normal. Integrate the sun over a finite solid angle.
  float sunGlint(vec3 n, vec3 V, vec3 L, float roughness, float variance) {
    vec3 dx = dFdx(n), dy = dFdy(n);
    float a2 = pow(roughness,4.) + min(.30*(dot(dx,dx)+dot(dy,dy))+variance,.10);
    float h = max(dot(normalize(V+L),n),0.);
    float denom = 1.+(a2-1.)*h*h;
    return .0037*a2/(denom*denom+.000001);
  }
  float reflectance(float f0, vec3 n, vec3 V) {
    return f0+(1.-f0)*pow(1.-clamp(dot(n,V),0.,1.),5.);
  }
  vec3 reflectSky(vec3 R,vec3 L) {
    float sun = max(0.,dot(R,L));
    vec3 sky = mix(vec3(1.22,1.06,.84),vec3(.42,.68,.74),smoothstep(.08,.65,R.y));
    sky += vec3(1.,.79,.46)*(.28*pow(sun,8.)+.45*pow(sun,24.));
    return mix(vec3(.018,.068,.059),sky,smoothstep(.028,.169,R.y));
  }
`;
