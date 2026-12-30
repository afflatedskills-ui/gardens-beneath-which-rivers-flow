import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

// Display-referred lens and sensor response, after AgX and before FXAA.
export function createBodycamPass() {
  return new ShaderPass({
    name: 'BodycamOptics',
    uniforms: {
      tDiffuse: { value: null },
      uEnabled: { value: true },
      uTime: { value: 0 }
    },
    vertexShader: /* glsl */`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,
    fragmentShader: /* glsl */`
      uniform sampler2D tDiffuse;
      uniform bool uEnabled;
      uniform float uTime;
      varying vec2 vUv;

      void main() {
        if (!uEnabled) {
          gl_FragColor = texture2D(tDiffuse, vUv);
          return;
        }
        vec2 d = vUv - .5;
        float r2 = 2.0 * dot(d,d);
        float r = sqrt(r2);
        vec2 axis = d / max(length(d), .00001);
        // Use centered UV units for the barrel polynomial, corner units
        // for falloff. Even the outermost dispersion tap stays in frame.
        const float k1 = 0.142, k2 = 0.026;
        float q = .5 * r2;
        vec2 uv = .5 + d * 0.905 * (1. + q * (k1 + k2*q));
        vec2 split = axis * (0.0068 * .5 * pow(r, 2.1));
        vec2 blur = axis * smoothstep(0.32, 1.0, r) * 0.0040;
        vec4 center = texture2D(tDiffuse, uv);
        vec3 inner = texture2D(tDiffuse, uv - split).rgb;
        vec3 outer = texture2D(tDiffuse, uv + split).rgb;
        vec3 nearTap = texture2D(tDiffuse, uv - blur).rgb;
        vec3 farTap = texture2D(tDiffuse, uv + blur).rgb;
        // Keep the center razor sharp; disperse and soften only the outer rim.
        vec3 c = vec3(.10*center.r + .52*outer.r + .38*farTap.r,
                      .50*center.g + .25*(nearTap.g + farTap.g),
                      .10*center.b + .52*inner.b + .38*nearTap.b);
        float luma = dot(c, vec3(.2126,.7152,.0722));
        c *= 1. + .34 * (luma - .56) * (1. - luma);
        c = mix(c, smoothstep(vec3(.02), vec3(.98), c), .22);
        float vignette = 1.0 - 0.44 * pow(r, 2.35);
        vec3 seed = fract(vec3(gl_FragCoord.xy * .1031, fract(uTime * 7.13)));
        seed += dot(seed, seed.yzx + 33.33);
        float noise = fract((seed.x + seed.y) * seed.z);
        float grain = 0.021 * (noise-.5) * smoothstep(.0,.15,luma)
                    * (1. - smoothstep(.32,.97,luma));
        gl_FragColor = vec4(c * vignette + grain, center.a);
      }`
  });
}
