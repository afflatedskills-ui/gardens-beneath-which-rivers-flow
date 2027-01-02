import {
  DepthTexture,
  HalfFloatType,
  NearestFilter,
  NoBlending,
  ShaderMaterial,
  WebGLRenderTarget
} from 'three';
import { Pass, FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

const FULLSCREEN_VERTEX = /* glsl */`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }`;

const SSAO_FRAGMENT = /* glsl */`
  uniform highp sampler2D zBuffer;
  uniform mat4 inverseLens;
  varying vec2 vUv;

  vec3 reconstruct(vec2 uv, float rawDepth) {
    vec4 p = inverseLens * vec4(uv * 2. - 1., rawDepth * 2. - 1., 1.);
    return p.xyz / p.w;
  }

  vec3 reconstruct(vec2 uv) {
    return reconstruct(uv, texture2D(zBuffer, uv).r);
  }

  void main() {
    float rawDepth = texture2D(zBuffer, vUv).r;
    if (rawDepth >= 0.9999) {
      gl_FragColor = vec4(0., 900., 0., 1.);
      return;
    }
    vec3 eye = reconstruct(vUv, rawDepth);
    float dist = -eye.z;
    if (eye.z <= -125.) {
      gl_FragColor = vec4(0., dist, 0., 1.);
      return;
    }
    vec3 crossNormal = cross(dFdx(eye), dFdy(eye));
    float normalLen2 = dot(crossNormal, crossNormal);
    if (normalLen2 < 1e-12) {
      gl_FragColor = vec4(0., dist, 0., 1.);
      return;
    }
    vec3 n = crossNormal * inversesqrt(normalLen2);
    vec2 pixel = 1. / vec2(textureSize(zBuffer, 0));
    float radius = clamp(-.043 * eye.z, .48, 2.14);
    float span = min(56., radius / (-2. * eye.z * inverseLens[1][1] * pixel.y));
    float shadow = 0.;
    if (span > 1.) {
      // Short spirals emphasise the contact points. Quantize offsets
      // to sample at pixel centres and reject disoccluded silhouettes.
      float angle = 6.283 * fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
      vec2 ray = vec2(cos(angle), sin(angle));
      for (int i = 1; i <= 14; i++) {
        float f = float(i) / 14.;
        vec2 uv = vUv + round(ray * (1.32 + span * f * f)) * pixel;
        vec3 diff = reconstruct(uv) - eye;
        float r2 = dot(diff, diff);
        float facing = max(0., dot(n, diff) * inversesqrt(r2 + .00001) - .094);
        shadow += facing * (1. - smoothstep(.05, 1., r2 / (radius * radius)));
        ray = mat2(-.7373688, .6754903, -.6754903, -.7373688) * ray;
      }
    }
    float ao = min(.6, .187 * shadow) * (1. - smoothstep(59., 119., dist));
    gl_FragColor = vec4(ao, dist, 0., 1.);
  }`;

const COMPOSITE_FRAGMENT = /* glsl */`
  uniform sampler2D tDiffuse;
  uniform highp sampler2D zBuffer;
  uniform highp sampler2D aoBuffer;
  uniform mat4 inverseLens;
  varying vec2 vUv;

  float linearDepth(float rawDepth) {
    vec4 p = inverseLens * vec4(0., 0., rawDepth * 2. - 1., 1.);
    return -p.z / p.w;
  }

  float depthWeight(float sampleDist, float dist) {
    float relDiff = abs(sampleDist - dist) / max(dist, 0.5);
    return exp(-relDiff * relDiff * 900.0);
  }

  void main() {
    vec3 color = texture2D(tDiffuse, vUv).rgb;
    float rawDepth = texture2D(zBuffer, vUv).r;
    if (rawDepth >= 0.9999) {
      gl_FragColor = vec4(color, 1.);
      return;
    }
    float dist = linearDepth(rawDepth);
    if (dist >= 125.) {
      gl_FragColor = vec4(color, 1.);
      return;
    }

    vec2 halfSize = vec2(textureSize(aoBuffer, 0));
    vec2 halfPixel = 1. / halfSize;
    vec2 coord = vUv * halfSize - 0.5;
    vec2 base = floor(coord);
    vec2 frac = coord - base;
    vec2 uv00 = (base + 0.5) * halfPixel;

    vec2 s00 = texture2D(aoBuffer, uv00).rg;
    vec2 s10 = texture2D(aoBuffer, uv00 + vec2(halfPixel.x, 0.)).rg;
    vec2 s01 = texture2D(aoBuffer, uv00 + vec2(0., halfPixel.y)).rg;
    vec2 s11 = texture2D(aoBuffer, uv00 + halfPixel).rg;

    float w00 = (1. - frac.x) * (1. - frac.y) * depthWeight(s00.y, dist);
    float w10 = frac.x * (1. - frac.y) * depthWeight(s10.y, dist);
    float w01 = (1. - frac.x) * frac.y * depthWeight(s01.y, dist);
    float w11 = frac.x * frac.y * depthWeight(s11.y, dist);

    float totalWeight = w00 + w10 + w01 + w11;
    float ao = totalWeight > 1e-4
      ? (s00.x * w00 + s10.x * w10 + s01.x * w01 + s11.x * w11) / totalWeight
      : 0.;

    color *= 1. - ao * vec3(1., .91, .81);
    gl_FragColor = vec4(color, 1.);
  }`;

class AmbientShadePass extends Pass {
  constructor(composer, camera) {
    super();
    this.camera = camera;

    const halfWidth = Math.max(1, Math.round(composer.readBuffer.width / 2));
    const halfHeight = Math.max(1, Math.round(composer.readBuffer.height / 2));
    this.aoTarget = new WebGLRenderTarget(halfWidth, halfHeight, {
      type: HalfFloatType,
      minFilter: NearestFilter,
      magFilter: NearestFilter,
      depthBuffer: false,
      stencilBuffer: false
    });
    this.aoTarget.texture.name = 'AmbientShade.ao';
    this.aoTarget.texture.generateMipmaps = false;

    this.ssaoMaterial = new ShaderMaterial({
      name: 'AmbientShadeSSAO',
      uniforms: {
        zBuffer: { value: null },
        inverseLens: { value: null }
      },
      vertexShader: FULLSCREEN_VERTEX,
      fragmentShader: SSAO_FRAGMENT,
      blending: NoBlending,
      depthWrite: false,
      depthTest: false
    });

    this.compositeMaterial = new ShaderMaterial({
      name: 'AmbientShadeComposite',
      uniforms: {
        tDiffuse: { value: null },
        zBuffer: { value: null },
        aoBuffer: { value: this.aoTarget.texture },
        inverseLens: { value: null }
      },
      vertexShader: FULLSCREEN_VERTEX,
      fragmentShader: COMPOSITE_FRAGMENT,
      blending: NoBlending,
      depthWrite: false,
      depthTest: false
    });

    this._fsQuad = new FullScreenQuad(this.compositeMaterial);
  }

  setSize(width, height) {
    const halfWidth = Math.max(1, Math.round(width / 2));
    const halfHeight = Math.max(1, Math.round(height / 2));
    this.aoTarget.setSize(halfWidth, halfHeight);
  }

  render(renderer, writeBuffer, readBuffer) {
    const depthTexture = readBuffer.depthTexture;
    const inverseProjection = this.camera.projectionMatrixInverse;

    this.ssaoMaterial.uniforms.zBuffer.value = depthTexture;
    this.ssaoMaterial.uniforms.inverseLens.value = inverseProjection;
    this._fsQuad.material = this.ssaoMaterial;
    renderer.setRenderTarget(this.aoTarget);
    this._fsQuad.render(renderer);

    this.compositeMaterial.uniforms.tDiffuse.value = readBuffer.texture;
    this.compositeMaterial.uniforms.zBuffer.value = depthTexture;
    this.compositeMaterial.uniforms.aoBuffer.value = this.aoTarget.texture;
    this.compositeMaterial.uniforms.inverseLens.value = inverseProjection;
    this._fsQuad.material = this.compositeMaterial;

    if (this.renderToScreen) {
      renderer.setRenderTarget(null);
      this._fsQuad.render(renderer);
    } else {
      renderer.setRenderTarget(writeBuffer);
      if (this.clear) {
        renderer.clear(renderer.autoClearColor, renderer.autoClearDepth, renderer.autoClearStencil);
      }
      this._fsQuad.render(renderer);
    }
  }

  dispose() {
    this.aoTarget.dispose();
    this.ssaoMaterial.dispose();
    this.compositeMaterial.dispose();
    this._fsQuad.dispose();
  }
}

// The scene is static but the contact distance changes by two orders of
// magnitude from a stair tread to the summit. Sample the existing linear HDR
// pass's depth at half resolution, then composite with a depth-aware bilateral
// upsample without drawing the valley a second time or tinting the sky.
export function ambientShade(composer, camera) {
  for (const target of [composer.readBuffer, composer.writeBuffer]) {
    const depth = new DepthTexture(target.width, target.height);
    depth.minFilter = depth.magFilter = NearestFilter;
    target.depthTexture = depth;
  }
  return new AmbientShadePass(composer, camera);
}
