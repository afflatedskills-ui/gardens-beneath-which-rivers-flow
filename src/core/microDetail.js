// Three supplies #version 300 es, precision, and the varying aliases. All heights,
// panel coordinates and pixel footprints below are in metres.
const variants = {
  stone: [],
  paving: ['TILE', 'RELIEF', 'PAVING'],
  terrace: ['TILE','RELIEF','RADIAL','RIVER'],
  riverRim: ['RIVER'],
  nacre: ['TRANSLUCENT'],
  gem: [],
  alabaster: ['TRANSLUCENT'],
  tile: ['TILE', 'RELIEF', 'WET'],
  coping: ['WET'],
  spandrel: ['RELIEF', 'TRANSLUCENT'],
  gold: ['METAL'],
  silk: ['FABRIC'],
  cushion: ['FABRIC', 'CUSHION'],
  rug: ['FABRIC', 'RUG']
};

const varyings = /* glsl */`
  varying vec3 vMicroWorldPos;
  #if defined(MICRO_RELIEF) || defined(MICRO_CUSHION) || defined(MICRO_RUG)
    varying vec4 vMicroPanel;
  #endif
  #ifdef MICRO_METAL
    varying vec3 vMicroBrushPos;
  #endif
`;

const vertex = /* glsl */`
  mat4 microModel = modelMatrix;
  #ifdef USE_BATCHING
    microModel = microModel * batchingMatrix;
  #endif
  #ifdef USE_INSTANCING
    microModel = microModel * instanceMatrix;
  #endif
  vMicroWorldPos = (microModel * vec4(transformed, 1.0)).xyz;

  #ifdef MICRO_PAVING
    vMicroPanel = vec4(vMicroWorldPos.xz, 1.2, 1.2);
  #elif defined(MICRO_TILE) || defined(MICRO_RUG)
    // Each cell is a unit box. Keep its own centre and true half extents,
    // including where the mason fitted partial tiles around a basin.
    vec2 span = vec2(length(microModel[0].xyz), length(microModel[2].xyz));
    vMicroPanel = vec4(transformed.xz * span, 0.5 * span);
  #elif defined(MICRO_RELIEF)
    vMicroPanel = vec4(transformed.xy, normal.z, 0.0);
  #elif defined(MICRO_CUSHION)
    vMicroPanel = vec4(transformed.zy, normal.x, 0.0);
  #endif
  #ifdef MICRO_METAL
    // Rotate the metre grid with the workpiece, retaining the grain along
    // both runs of a right-angled railing, independent of instance scale.
    vec3 along = normalize(microModel[0].xyz);
    vec3 across = normalize(microModel[1].xyz);
    if (length(microModel[2].xyz) > length(microModel[0].xyz) * 1.01)
      along = normalize(microModel[2].xyz);
    vMicroBrushPos = vMicroWorldPos * mat3(along, across, cross(along, across));
  #endif
`;

export const latticeNoise = /* glsl */`
  // Four corners per slice, PCG RXS-M-XS. Convert signed lattice coordinates
  // to integers first so the field stays continuous across the origin.
  vec4 microHash4(uint seed) {
    uvec4 state = (seed + uvec4(0u, 1u, 1597334677u, 1597334678u))
                  * 747796405u + 2891336453u;
    uvec4 word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
    return vec4(((word >> 22u) ^ word) >> 8u) * (1.0 / 16777216.0);
  }

  float micro_noise3(vec3 p) {
    uvec3 i = uvec3(ivec3(floor(p)));
    uint seed = i.x + i.y * 1597334677u + i.z * 3812015801u;
    vec3 f = fract(p);
    f = f*f*f * (f * (6.0*f - 15.0) + 10.0);
    vec4 slice = mix(microHash4(seed), microHash4(seed + 3812015801u), f.z);
    return mix(mix(slice.x, slice.y, f.x), mix(slice.z, slice.w, f.x), f.y);
  }
`;

const noise = latticeNoise + /* glsl */`
  float microBand(float freq, float pxWorld) {
    return 1.0 - smoothstep(0.25, 0.50, freq * pxWorld);
  }

  // Return the same band-limited sample for pigmentation and roughness.
  // Unresolved slope energy goes into the GGX lobe, not the normal.
  float microOctave(vec3 p, float freq, float amp, float pxWorld,
                    inout float height, inout float extraAlpha2) {
    float w = microBand(freq, pxWorld);
    extraAlpha2 += (1.0 - w) * pow2(amp * freq);
    if (w == 0.0) return 0.0;
    float n = w * (micro_noise3(p * freq) - 0.5);
    height += amp * n;
    return n;
  }

  vec3 microGeometricNormal() {
    #ifdef FLAT_SHADED
      return normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
    #else
      return normalize(vNormal);
    #endif
  }
`;

const reliefGLSL = mobile => /* glsl */`
  #ifdef MICRO_RELIEF
    #ifdef MICRO_RADIAL
      vec2 radialHalf;
      #define PANEL_HALF radialHalf
    #else
      #define PANEL_HALF vMicroPanel.zw
    #endif
    uniform float uFadeStart;
    uniform float uFadeEnd;

    // Schüler's cotangent frame. Divide both derivative pairs by the same
    // footprint first, or a perfectly good frame under magnification can
    // fail the degeneracy test (its squared length scales as pixelSize^4).
    mat3 cotangentFrame(vec3 N, vec3 p, vec2 uv) {
      vec3 dx = dFdx(p), dy = dFdy(p);
      vec2 tx = dFdx(uv), ty = dFdy(uv);
      float scale = 1.0 / max(max(length(dx), length(dy)), 1e-8);
      vec3 rx = cross(dy * scale, N), ry = cross(N, dx * scale);
      vec3 T = rx * (tx.x * scale) + ry * (ty.x * scale);
      vec3 B = rx * (tx.y * scale) + ry * (ty.y * scale);
      float maxLen2 = max(dot(T, T), dot(B, B));
      if (maxLen2 < 1e-10) return mat3(vec3(0.0), vec3(0.0), N);
      return mat3(T * inversesqrt(maxLen2), B * inversesqrt(maxLen2), N);
    }

    // Two superposed squares form the eight points of the Rub el Hizb.
    // Distances to their contours also describe the inner octagon.
    vec2 microSquares(vec2 q) {
      q = abs(q);
      return vec2(max(q.x, q.y), (q.x + q.y) * 0.70710678);
    }

    // 1 is the dressed face, 0 is the bottom of the cut. No texture lookups
    // or screen derivatives in the march.
    float pomHeight(vec2 uv) {
      #ifdef MICRO_TILE
        // The ray can continue past the centre of a joint onto the next
        // tile's chamfer. Mirror the narrow bevel across that boundary.
        vec2 edge = abs(PANEL_HALF - abs(uv));
        float joint = min(edge.x, edge.y);
        float bevel = 1.0 - smoothstep(0.004, 0.020, joint);
        float rule = abs(joint - 0.058);
        vec2 sq = microSquares(uv);
        float star = min(sq.x, sq.y);
        float ribbon = min(abs(star - 0.155), abs(max(sq.x, sq.y) - 0.111));
        float corner = abs(dot(abs(edge - 0.082), vec2(0.70710678)) - 0.023);
        float cut = min(min(rule, corner), min(ribbon, abs(star - 0.048)));
        #ifdef MICRO_RADIAL
          bevel = 1.0 - smoothstep(0.003, 0.025, joint);
          return 1.0 - max(bevel, 0.62 * (1.0 - smoothstep(0.0018, 0.0135, cut)));
        #else
          return 1.0 - max(bevel, 0.28 * (1.0 - smoothstep(0.0005, 0.011, cut)));
        #endif
      #else
        vec2 cell = mod(uv - vec2(0.0, 2.60), 0.40) - 0.20;
        vec2 sq = microSquares(cell);
        float star = min(sq.x, sq.y);
        float outline = min(abs(star - 0.134), abs(star - 0.107));
        float rosette = min(abs(max(sq.x, sq.y) - 0.080), abs(star - 0.038));
        float line = min(min(outline, rosette), abs(max(sq.x, sq.y) - 0.200));
        float field = 0.28 * smoothstep(0.137, 0.157, star);
        return 1.0 - field - 0.68 * (1.0 - smoothstep(0.001, 0.013, line));
      #endif
    }

    float microTrace(vec2 uv, vec2 ray, float NoV) {
      float f0 = 1.0 - pomHeight(uv);
      if (f0 == 0.0) return 0.0;
      ${mobile ? `
      int steps = uDetailScale > 0.75 ? 3 + int(1.0 - NoV + 0.5) : 3;
      float lo = 0.0, hi = 1.0, f1 = 0.0;
      for (int i = 1; i <= 4; ++i) {` : `
      int steps = uDetailScale > 0.75 ? 6 + int(2.0 * (1.0 - NoV) + 0.5) : 4;
      float lo = 0.0, hi = 1.0, f1 = 0.0;
      for (int i = 1; i <= 8; ++i) {`}
        hi = float(i) / float(steps);
        f1 = 1.0 - pomHeight(uv - ray * hi) - hi;
        if (f1 <= 0.0 || i == steps) break;
        lo = hi;
        f0 = f1;
      }
      float mid = 0.5 * (lo + hi);
      float fm = 1.0 - pomHeight(uv - ray * mid) - mid;
      if (fm > 0.0) { lo = mid; f0 = fm; }
      else { hi = mid; f1 = fm; }
      return mix(lo, hi, saturate(f0 / max(f0 - f1, 1e-6)));
    }

    // Differentiate the continuous carved face at the hit, not the jumping
    // ray distance at an occlusion boundary. A pixel-wide central difference
    // also filters subpixel ridges without tracing any additional rays.
    vec2 pomSlope(vec2 uv, float pxWorld) {
      vec2 h = vec2(clamp(pxWorld, 0.0005, 0.009), 0.0);
      return vec2(pomHeight(uv + h.xy) - pomHeight(uv - h.xy),
                  pomHeight(uv + h.yx) - pomHeight(uv - h.yx)) / (2.0 * h.x);
    }
  #endif
`;

const stoneGLSL = mobile => /* glsl */`
  // Rotate the lattice off the building axes to avoid rows of mineral grains
  // on flat cuts. This orthonormal basis preserves the metric footprint.
  vec3 rock = mat3(0.8, 0.36, -0.48, 0.0, 0.8, 0.6, 0.6, -0.48, 0.64) * p;
  #ifdef MICRO_RADIAL
    // Saw each wedge from a different orientation and depth in the stone.
    float radius = length(p.xz);
    const float sector = 6.283185307 / 32.;
    float angle = atan(p.x,p.z + 1e-7);
    float slabId = floor(angle / sector) + 16. + 32. * floor((radius+1.)*.5);
    vec4 slab = microHash4(uint(slabId));
    float turn = 5.8 * slab.x;
    rock.xz = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * p.xz;
    rock += 31. * slab.yzw;
    diffuseColor.rgb *= vec3(.94,.936,.908) + slab.y*vec3(.097,.106,.148);
  #endif
  float cloud = microOctave(rock, 2.3, 0.0014, pxWorld, microHeight, extraAlpha2);
  float fleck = microOctave(rock, 17.0, 0.00088, pxWorld, microHeight, extraAlpha2);
  float grain = microOctave(rock, 79.0, 0.00073, pxWorld, microHeight, extraAlpha2);
  float pore = 0.0;
  float crystal = 0.0;
  ${mobile ? `
  extraAlpha2 += pow2(0.00032 * 186.0) + pow2(0.000063 * 720.0);` : `
  if (uDetailScale > 0.75) {
    pore = microOctave(rock, 186.0, 0.00032, pxWorld, microHeight, extraAlpha2);
    crystal = microOctave(rock, 720.0, 0.000063, pxWorld, microHeight, extraAlpha2);
  } else {
    extraAlpha2 += pow2(0.00032 * 186.0) + pow2(0.000063 * 720.0);
  }`}

  // Warp a slow mineral stratum, then filter the two widths of the vein.
  vec3 strata = vec3(p.x + 0.47*p.y, p.y*0.53 + p.z*0.24, p.z*0.77);
  #ifdef MICRO_RADIAL
    strata = rock * vec3(.46,.68,1.22);
  #endif
  float seam = abs(micro_noise3(strata * 1.8 + 0.31*cloud + 0.055*fleck + 0.013*grain) - 0.48);
  float vein = exp(-seam * 20.0) * microBand(10.0, pxWorld)
             + exp(-seam * 122.0) * microBand(68.0, pxWorld);
  #ifdef MICRO_RADIAL
    float seamlet = abs(micro_noise3(strata*4.7+.5*fleck+.33*cloud+.08*grain)-.55);
    vein += exp(-seamlet*36.) * (.25+.6*vein) * microBand(30.,pxWorld);
    float inclusion = microOctave(rock,134.,.00021,pxWorld,microHeight,extraAlpha2);
    float pinhole = smoothstep(.25,.435,inclusion+.21*grain);
    diffuseColor.rgb *= 1.+.12*grain+.15*pore+.071*fleck-.103*vein+.14*inclusion-.31*pinhole;
    microHeight -= .00073*pinhole;
    microAO *= 1.-.35*pinhole;
  #endif
  float pits = smoothstep(0.23, 0.44, pore + 0.23 * crystal);
  microHeight -= 0.00044 * vein + 0.00018 * pits;
  diffuseColor.rgb *= vec3(0.985) + cloud * vec3(0.142, 0.108, 0.059)
                    + 0.062*fleck + 0.12*grain + 0.16*pore + 0.12*crystal
                    - vein * vec3(0.123, 0.155, 0.176) - 0.13*pits;
  roughnessFactor += 0.074 * fleck + 0.103 * grain + 0.11 * pore + 0.05 * pits - 0.04 * vein;

  // Optional arcade shade and column-foot contact. The scene supplies the
  // first column's xz and the spacing along z.
  if (uArcade.z > 0.0) {
    vec2 pier = p.xz - uArcade.xy;
    diffuseColor.rgb *= mix(0.69, 1.0, smoothstep(-1.4, 0.6, pier.x));
    #ifdef MICRO_TILE
      pier.y -= uArcade.z * round(pier.y / uArcade.z);
      diffuseColor.rgb *= 1.0 - 0.35 * exp(-3.0 * length(pier));
    #endif
  }

  #ifdef MICRO_RELIEF
    vec3 panelN = transformNormalByInverseViewMatrix(microGeometricNormal(), viewMatrix);
    #ifdef MICRO_RADIAL
      // Match the 32 sectors and two-metre courses of the pearl terrace.
      float leaf = 0., incisionShadow = 0.;
      vec2 panelUV = vec2((mod(angle,sector)-.5*sector)*radius, mod(radius+1.,2.)-1.);
      radialHalf = vec2(.5*sector*radius,1.);
    #else
      vec2 panelUV = vMicroPanel.xy;
    #endif
    #ifdef MICRO_RADIAL
      // Analytic frame stays continuous across a sector's modulo seam.
      vec3 radial = vec3(sin(angle),0.,cos(angle));
      mat3 frame = mat3(vec3(radial.z,0.,-radial.x), radial, panelN);
    #else
      mat3 frame = cotangentFrame(panelN, p, panelUV);
    #endif
    #ifdef MICRO_PAVING
      // Differentiate the continuous panel coordinates before wrapping.
      panelUV = mod(panelUV + 1.2, 2.4) - 1.2;
    #endif
    vec3 viewTS = normalize(cameraPosition - p) * frame;
    float facing = saturate(viewTS.z);
    float fade = (1.0 - smoothstep(uFadeStart, uFadeEnd, length(vViewPosition))) * uDetailScale;
    #ifdef MICRO_TILE
      fade *= step(0.99, panelN.y);
      #ifdef MICRO_RADIAL
        const float depth = 0.021;
      #else
        const float depth = 0.013;
      #endif
    #else
      fade *= step(0.99, abs(vMicroPanel.z));
      const float depth = 0.016;
    #endif
    float resolved = microBand(31.0, pxWorld);
    float cut = 0.0;
    vec3 reliefSlope = vec3(0.0);
    if (fade * resolved > 0.0) {
      vec2 ray = viewTS.xy * (depth * fade * resolved / max(facing, 0.22));
      cut = microTrace(panelUV, ray, facing);
      panelUV -= ray * cut;
      if (cut > 0.0) {
        vec2 slope = pomSlope(panelUV, pxWorld) * (depth * fade * resolved);
        reliefSlope = mat3(viewMatrix) * (frame[0] * slope.x + frame[1] * slope.y);
        ${mobile ? '' : `#ifdef MICRO_RADIAL
          if (uDetailScale > 0.75) {
            // Trace towards the terrace sun from the actual parallax hit.
            vec3 L = normalize(vec3(-.72,.67,-.4)) * frame;
            for (int i=1; i<=5; ++i) {
              float rise = cut * float(i) / 5.;
              vec2 hit = panelUV + L.xy / L.z * (rise * depth * fade * resolved);
              float obstruction = pomHeight(hit) - (1.-cut+rise);
              incisionShadow = max(incisionShadow, smoothstep(.015,.19,obstruction));
            }
          }
        #endif`}
      }
    }
    // Let the small incisions disappear before the much wider mortar joint.
    #ifdef MICRO_TILE
      vec2 edge = abs(PANEL_HALF - abs(panelUV));
      float joint = min(edge.x, edge.y);
      float width = 0.014 + pxWorld * 0.8;
      float mortar = (1.0 - smoothstep(0.0, width, joint)) * (0.014 / width);
      cut = mix(mortar, cut, resolved);
      diffuseColor.rgb *= 1.0 - 0.29 * mortar * step(0.99, panelN.y);
      // Weathered, warm cut faces and fine granules in the lime mortar.
      float incision = cut * smoothstep(0.02, 0.04, joint) * fade;
      diffuseColor.rgb *= 1.0 - vec3(0.09, 0.31, 0.56) * incision;
      microHeight += mortar * grain * 0.00059;
      #ifdef MICRO_RADIAL
        vec2 squares = microSquares(panelUV);
        float star = min(squares.x,squares.y);
        // Burnished leaf inset into the V cut. Integrate a 3.6 mm line over the pixel.
        float path = min(abs(star-.155), abs(star-.048));
        float halfPx = max(.00025,.55*pxWorld);
        leaf = clamp((min(path+halfPx,.0018)-max(path-halfPx,-.0018))/(2.*halfPx),0.,1.);
        leaf *= fade * (1.-smoothstep(.008,.026,pxWorld));
        diffuseColor.rgb *= 1.-.28*cut;
      #endif
    #else
      cut *= resolved;
    #endif
    cut *= fade;
    microAO *= 1.0 - 0.61 * cut;
    diffuseColor.rgb *= 1.0 - vec3(0.29, 0.42, 0.55) * cut;
    roughnessFactor += 0.13 * cut;
  #endif

  #if defined(MICRO_WET) || defined(MICRO_RIVER)
    #ifdef MICRO_RIVER
      float wetLevel = riverDistance(p) + .28*cloud + .11*fleck + .045*grain;
    #else
    // Signed distance to the nearer water rectangle, including the vertical
    // return of the coping. Use a wider capillary band than the glossy film.
    vec2 q = vec2(abs(p.x - uPools.x), min(abs(p.z - uPools.y), abs(p.z - uPools.z))) - uHalfPool;
    float edgeDistance = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
    float wetLevel = max(0.0, edgeDistance) + 0.65 * abs(p.y - uPools.w)
                   + 0.39 * cloud + 0.19 * fleck + 0.075 * grain;
    #endif
    float wetDiffuse = 1.0 - smoothstep(0.16, 0.91, wetLevel);
    float wetFilm = 1.0 - smoothstep(0.14, 0.52, wetLevel);
    float porosity = clamp(0.66 + 0.14*cloud + 0.18*grain, 0.0, 1.0);
    diffuseColor.rgb *= mix(1.0, mix(1.0, 0.25, porosity), wetDiffuse);
    diffuseColor.rgb = mix(vec3(dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722))),
                           diffuseColor.rgb, 1.0 + 0.20 * wetDiffuse);
    // The film fills the fine pores. Scale the missing slope variance too.
    float damping = 1.0 - 0.80 * wetFilm;
    microHeight *= damping;
    extraAlpha2 *= damping * damping;
    roughnessFactor = mix(clamp(roughnessFactor, 0.68, 0.82), 0.116 + 0.032*grain, wetFilm);
  #endif
`;

// Embedded pearl gravel, with a few crimson stones. One jittered site per
// cell, filtered out before the highlight can shimmer at subpixel scale.
export const pearlGravel = threshold => /* glsl */`
  vec2 gravelUV=mat2(.8,.6,-.6,.8)*vMicroWorldPos.xz*8.;
  ivec2 gravelId=ivec2(floor(gravelUV));
  vec4 site=microHash4(uint(gravelId.x)+uint(gravelId.y)*3812015801u);
  vec2 delta=fract(gravelUV)-.5-.43*(site.xy-.5);
  float radius=.096+.144*site.z;
  float edgeWidth=max(.012,4.*pxWorld);
  float stoneMask=(1.-smoothstep(radius-edgeWidth,radius+edgeWidth,length(delta)))
                 *microBand(15.,pxWorld)*step(${threshold},site.w);
  vec3 stoneColor=site.z<.24 ? vec3(.76,.004,.041) : vec3(1.,.969,.94);
  float crown=1.-smoothstep(.0,radius,length(delta));
  float pointLight=1.-smoothstep(.02,.083+edgeWidth,length(delta+vec2(.047,.033)));
  diffuseColor.rgb=mix(diffuseColor.rgb,stoneColor*(.46+.79*crown),stoneMask);
  totalEmissiveRadiance+=stoneMask*(.15*stoneColor+vec3(.97,1.,1.16)*pointLight);
  roughnessFactor=mix(roughnessFactor,.18,stoneMask);
  microHeight+=.004*stoneMask*crown;
`;

const metal = /* glsl */`
  // Pristine metal. Filter machining at the footprint of the pixel.
  p = vMicroBrushPos;
  vec3 brushCoord = vec3(p.x, p.y * 36.0, p.z * 36.0);
  // Express frequency along the densest axis, so even an end-on view is filtered.
  float burnish = microOctave(brushCoord / 36.0, 107.0, 0.00025, pxWorld, microHeight, extraAlpha2);
  float hair = microOctave(brushCoord / 36.0, 362.0, 0.00011, pxWorld, microHeight, extraAlpha2);
  float score = microOctave(brushCoord / 36.0, 1150.0, 0.000037, pxWorld, microHeight, extraAlpha2);
  diffuseColor.rgb *= 1.0 + 0.054 * burnish + 0.1 * hair + 0.075 * score;
  roughnessFactor += 0.04 * burnish + 0.08 * hair;
  #if !defined(FLAT_SHADED) && !defined(MICRO_DAYLIGHT)
    vec3 nx = dFdx(normalize(vNormal)), ny = dFdy(normalize(vNormal));
    const float variance = 0.15, threshold = 0.10;
    extraAlpha2 += min(2.0 * variance * (dot(nx, nx) + dot(ny, ny)), threshold);
  #endif
`;

const fabric = /* glsl */`
  float slub = microOctave(p, 82.0, 0.00072, pxWorld, microHeight, extraAlpha2);
  float nap = microOctave(p, 480.0, 0.00015, pxWorld, microHeight, extraAlpha2);
  vec2 loom = vec2(p.x + p.y, p.z + 0.31*p.y);
  float weave = 0.0;
  for (int i = 0; i < 2; ++i) {
    float freq = i == 0 ? 96.0 : 276.0;
    float amp = 0.097 / freq;
    float w = microBand(freq, pxWorld);
    vec2 yarn = abs(fract(loom * freq) * 2.0 - 1.0);
    float stitch = w * (yarn.x - 0.5) * (2.0*yarn.y - 1.0);
    weave += stitch;
    microHeight += amp * stitch;
    extraAlpha2 += (1.0 - w) * pow2(amp * freq);
  }
  diffuseColor.rgb *= 1.0 + 0.22 * slub + 0.15 * nap + 0.38 * weave;
  roughnessFactor += 0.18 * weave + 0.14 * slub;
  #ifdef MICRO_CUSHION
    // Gilt thread set into the fabric, following the rounded face of the sham.
    vec2 q = abs(vMicroPanel.xy);
    vec2 roundRect = max(q - 0.278, vec2(0.0));
    float piping = abs(abs(length(roundRect) - 0.101) - 0.014);
    float star = min(max(q.x, q.y), dot(q, vec2(0.70710678)));
    float knot = min(abs(star - 0.129), abs(star - 0.162));
    float thread = min(piping, min(knot, abs(star - 0.047)));
    float stitch = (1.0 - smoothstep(0.001, 0.008 + pxWorld, thread))
                 * smoothstep(0.64, 0.92, vMicroPanel.z) * microBand(14.0, pxWorld);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0, 0.62, 0.19), stitch * (0.73 + 0.26 * weave));
    microHeight += 0.00083 * stitch;
    diffuseColor.rgb *= 0.62 + 0.38 * smoothstep(-0.50, -0.18, vMicroPanel.y);
  #endif
  #ifdef MICRO_RUG
    vec2 rug = abs(vMicroPanel.xy), edge = vMicroPanel.zw - rug;
    float border = min(edge.x, edge.y);
    vec2 q = abs(mod(rug + 0.155, 0.31) - 0.155);
    float star = min(max(q.x, q.y), dot(q, vec2(0.70710678)));
    float thread = min(min(abs(star - 0.10), abs(star - 0.064)), abs(star - 0.019));
    float rule = min(abs(border - 0.032), abs(border - 0.114));
    float pattern = mix(rule, thread, step(0.13, border));
    float brocade = 1.0 - smoothstep(0.002, 0.009 + 0.44 * pxWorld, pattern);
    brocade = mix(0.18, brocade, microBand(7.0, pxWorld));
    vec3 dye = mix(vec3(0.065, 0.21, 0.20), diffuseColor.rgb, step(0.13, border));
    diffuseColor.rgb = mix(dye, vec3(0.96, 0.55, 0.13), brocade * (0.89 + 0.15 * slub));
    microHeight += 0.00076 * brocade;
  #endif
`;

// Mikkelsen's surface gradient in the view-space metric. Normalizing either
// screen derivative here would make the strength depend on camera distance.
const perturb = /* glsl */`
  vec3 vSigmaX = dFdx(-vViewPosition);
  vec3 vSigmaY = dFdy(-vViewPosition);
  float dHdx = dFdx(microHeight);
  float dHdy = dFdy(microHeight);
  vec3 R1 = cross(vSigmaY, normal);
  vec3 R2 = cross(normal, vSigmaX);
  float fDet = dot(vSigmaX, R1) * faceDirection;
  if (abs(fDet) > 1e-12) {
    normal = normalize(abs(fDet) * normal - sign(fDet) * (dHdx * R1 + dHdy * R2));
  }
  #ifdef MICRO_RELIEF
    // Add the two surface gradients in the original tangent plane.
    normal = normalize(normal - dot(normal, nonPerturbedNormal) * reliefSlope);
  #endif
`;

const lighting = /* glsl */`
  float microNoV = saturate(dot(geometryNormal, geometryViewDir));
  #if defined(MICRO_METAL) || defined(MICRO_WET)
    vec3 microF = material.specularColorBlended * material.dfg.x + material.dfg.y;
  #endif
  #ifdef MICRO_METAL
    // A mathematical point light can sit millimetres behind the pierced
    // cage. Roll off its specular peak before bloom, preserving the hue.
    float peak = max3(reflectedLight.directSpecular);
    reflectedLight.directSpecular *= 1.0 / (1.0 + peak / 1.18);
    // The overlook has no environment map. Approximate the broad lobes of
    // the cool sky, pale terrace and lantern arcade in the polished metal.
    vec3 r = transformDirectionByInverseViewMatrix(reflect(-geometryViewDir, normal), viewMatrix);
    vec3 sky = mix(vec3(0.105, 0.127, 0.17), vec3(0.22, 0.34, 0.50), smoothstep(0.0, 0.8, r.y));
    vec3 env = mix(vec3(0.21, 0.175, 0.154), sky, smoothstep(-0.5, 0.1, r.y));
    env += vec3(0.45, 0.27, 0.12) * smoothstep(0.1, 0.95, -r.x) * exp(-3.0 * abs(r.y - 0.16));
    env += vec3(0.33, 0.36, 0.40) * exp(-9.0 * abs(r.y + 0.14));
    reflectedLight.indirectSpecular += env * microF;
  #endif
  #ifdef MICRO_SHORE
    if (film > 0.) {
      vec3 ray=transformDirectionByInverseViewMatrix(reflect(-geometryViewDir,normal),viewMatrix);
      float fresnel=.09+.91*pow(1.-microNoV,3.6);
      float sunGlint=pow(max(0.,dot(ray,normalize(vec3(-.54,.79,-.31)))),64.);
      reflectedLight.indirectSpecular+=film*fresnel*1.65*wetRadiance(p,ray)*smoothstep(-.04,.12,ray.y);
      reflectedLight.directSpecular+=film*vec3(1.15,.98,.72)*sunGlint*.85;
    }
  #endif
  #ifdef MICRO_RADIAL
    reflectedLight.directDiffuse *= 1.-.85*incisionShadow;
    reflectedLight.directSpecular *= 1.-.85*incisionShadow;
    reflectedLight.indirectSpecular += leaf*vec3(.49,.27,.047)*(.71+.29*microNoV);
  #endif
  #ifdef MICRO_WET
    // Reproject only the wet, upward-facing rim into the existing planar
    // reflection. Its texture matrix expects reflector-local coordinates.
    vec3 filmN = transformNormalByInverseViewMatrix(normal, viewMatrix);
    float film = wetFilm * smoothstep(0.76, 0.99, filmN.y);
    if (film > 0.0 && cameraPosition.y > uPools.w) {
      vec4 proj = uMirrorMatrix * vec4(p.x, -p.z, p.y - uPools.w, 1.0);
      vec2 uv = proj.xy / max(proj.w, 1e-5) + filmN.xz * 0.067;
      vec2 edge = min(uv, 1.0 - uv);
      float valid = smoothstep(0.0, 0.037, min(edge.x, edge.y));
      vec3 radiance = textureLod(uMirror, uv, 0.6 + 4.0 * material.roughness).rgb;
      reflectedLight.indirectSpecular += microF * radiance * film * valid;
    }
  #endif
  #if defined(MICRO_TRANSLUCENT) && NUM_POINT_LIGHTS > 0
    // Barré-Brisebois distorted back-light lobe, with the actual lantern
    // positions and falloff. #ff8f24 converted from sRGB to linear.
    const vec3 amber = vec3(1.0, 0.2747, 0.01764);
    float scatter = 0.0;
    for (int i = 0; i < NUM_POINT_LIGHTS; ++i) {
      IncidentLight lamp;
      getPointLightInfo(pointLights[i], geometryPosition, lamp);
      vec3 back = -normalize(lamp.direction + normal * 0.29);
      float lobe = pow4(saturate(dot(geometryViewDir, back)));
      scatter += (0.009 + 0.077 * lobe) * min(lamp.color.r, 3.0);
    }
    reflectedLight.indirectDiffuse += amber * scatter * diffuseColor.rgb;
  #endif
  reflectedLight.indirectDiffuse *= microAO;
  // Three's Lagarde/Frostbite fit, also active without a baked AO map.
  reflectedLight.indirectSpecular *= computeSpecularOcclusion(microNoV, microAO, material.roughness);
`;

/** Shared quality uniforms for runtime HQ/Lite switching without recompiling. */
export function createMicroQuality({ mobile = false, high = true } = {}) {
  const uniforms = {
    uFadeStart: { value: 12.0 },
    uFadeEnd: { value: 28.0 },
    uDetailScale: { value: 1.0 }
  };
  function setQuality(isHigh) {
    if (isHigh) {
      uniforms.uFadeStart.value = mobile ? 8.0 : 12.0;
      uniforms.uFadeEnd.value = mobile ? 18.0 : 28.0;
      uniforms.uDetailScale.value = 1.0;
    } else {
      uniforms.uFadeStart.value = 5.0;
      uniforms.uFadeEnd.value = 12.0;
      uniforms.uDetailScale.value = 0.5;
    }
  }
  setQuality(high);
  return { mobile, uniforms, setQuality };
}

/** Add a metre-scaled finish to a MeshStandardMaterial or MeshPhysicalMaterial. */
export function withMicroDetail(material, variant, { arcade, pools, shore, surfaceGLSL, helpers = '', key, daylight = false, metalnessGLSL = '', mobile = false, quality } = {}) {
  const isMobile = quality?.mobile ?? mobile;
  const qualityUniforms = quality?.uniforms ?? createMicroQuality({ mobile: isMobile }).uniforms;
  const features = variants[variant];
  const defines = (isMobile ? '#define MICRO_MOBILE\n' : '') + (shore ? '#define MICRO_SHORE\n' : '') + (daylight ? '#define MICRO_DAYLIGHT\n' : '') + features.map(f => '#define MICRO_' + f + '\n').join('');
  const useDefaultStone = !surfaceGLSL && !features.includes('METAL') && !features.includes('FABRIC');
  const surface = surfaceGLSL ?? (features.includes('METAL') ? metal : features.includes('FABRIC') ? fabric : stoneGLSL(isMobile));
  const relief = reliefGLSL(isMobile);
  const existingKey = Object.hasOwn(material, 'customProgramCacheKey') ? material.customProgramCacheKey() : '';
  const baseKey = key ?? ((daylight ? 'micro-daylight/' : 'micro-v7/') + variant + (shore ? '+shore' : ''));
  const composedKey = !key && existingKey && existingKey !== baseKey ? `${baseKey}/${existingKey}` : baseKey;
  const cacheKey = isMobile ? `${composedKey}/mobile` : composedKey;
  material.customProgramCacheKey = () => cacheKey;
  const finish = material.onBeforeCompile;
  material.onBeforeCompile = (shader, renderer) => {
    finish.call(material, shader, renderer);
    shader.uniforms.uDetailScale = qualityUniforms.uDetailScale;
    if (shore) shader.uniforms.bankSurvey = {value:shore.survey};
    if (useDefaultStone) shader.uniforms.uArcade = { value: arcade ?? [0, 0, 0] };
    if (features.includes('WET')) Object.assign(shader.uniforms, pools);
    if (features.includes('RELIEF')) {
      shader.uniforms.uFadeStart = qualityUniforms.uFadeStart;
      shader.uniforms.uFadeEnd = qualityUniforms.uFadeEnd;
    }
    shader.vertexShader = defines + varyings + shader.vertexShader.replace(
      '#include <project_vertex>', '#include <project_vertex>\n' + vertex);
    shader.fragmentShader = defines + varyings + shader.fragmentShader
      .replace('void main() {', /* glsl */`
        uniform float uDetailScale;
        ${noise}
        ${helpers}
        ${shore?.helpers ?? ''}
        ${relief}
        uniform vec3 uArcade;
        #ifdef MICRO_WET
          uniform vec4 uPools;
          uniform vec2 uHalfPool;
          uniform sampler2D uMirror;
          uniform mat4 uMirrorMatrix;
        #endif
        void main() {`)
      .replace('#include <roughnessmap_fragment>', /* glsl */`
        #include <roughnessmap_fragment>
        vec3 p = vMicroWorldPos;
        float pxWorld = max(length(dFdx(p)), length(dFdy(p)));
        float microHeight = 0.0, extraAlpha2 = 0.0, microAO = 1.0;
        ${surface}
        roughnessFactor = sqrt(sqrt(clamp(pow4(roughnessFactor) + extraAlpha2, 0.0, 1.0)));`)
      .replace('#include <metalnessmap_fragment>', `
        #include <metalnessmap_fragment>
        #ifdef MICRO_RADIAL
          diffuseColor.rgb = mix(diffuseColor.rgb,vec3(1.,.55,.083),leaf);
          metalnessFactor = mix(metalnessFactor,.94,leaf);
          roughnessFactor = mix(roughnessFactor,.24,leaf);
          microAO = mix(microAO,.87,leaf);
        #endif
        ${metalnessGLSL}
        #ifdef MICRO_SHORE
          float margin = bankDistance(p);
          float film = 0.;
          if (margin < 1.85) {
            float pool = margin + .92*(micro_noise3(p*1.45)-.5)
                         + .34*(micro_noise3(p*6.2)-.5);
            film = 1.-smoothstep(.45,.78,pool);
            diffuseColor.rgb *= mix(1.,.46,film);
          }
        #endif`)
      .replace('#include <normal_fragment_maps>', `
        #include <normal_fragment_maps>
        ${perturb}
        #ifdef MICRO_DAYLIGHT
          // Tokuyoshi–Kaplanyan on the resolved relief, in GGX alpha squared.
          // microOctave already transferred out-of-band variance above.
          vec3 dNx=dFdx(normal), dNy=dFdy(normal);
          float filterWidth=min(.30*(dot(dNx,dNx)+dot(dNy,dNy)),.10);
          roughnessFactor=sqrt(sqrt(min(1.,pow4(roughnessFactor)+filterWidth)));
        #endif
        #ifdef MICRO_SHORE
          normal=normalize(mix(normal,nonPerturbedNormal,.97*film));
          roughnessFactor=mix(roughnessFactor,.035+.035*clamp(margin,0.,1.),film);
        #endif`)
      .replace('#include <aomap_fragment>', '#include <aomap_fragment>\n' + lighting);
  };
  return material;
}
