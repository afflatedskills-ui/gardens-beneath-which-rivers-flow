import { pbrTexture } from '../core/pbrAssets.js';
import * as THREE from 'three';
import { withMicroDetail } from '../core/microDetail.js';
import { valleyFog, dawnMaterial } from '../core/vistaAtmosphere.js';
import { tree } from './valleyPlan.js';
import { ribbon } from './valleyCraft.js';
import { CANOPY, foliageMask, leafCutout } from './foliage.js';

const V = THREE.Vector3;
const { sin, cos, exp, abs, hypot, PI } = Math;
const TAU = PI * 2;
const golden = THREE.MathUtils.degToRad(137.5);
const smooth = THREE.MathUtils.smoothstep;
const sun = new V(-0.54, 0.79, -0.31).normalize();
const polar = (a, r, y) => new V(cos(a) * r, y, sin(a) * r);

// The loft's unwrapped longitude and arc length follow every root and fork.
// Map the longitude to a circle so even the finest splits meet at the seam.
const barkField = /* glsl */`
  vec3 axisWood(vec2 q) {
    float a = 6.2831853*q.x;
    return vec3(cos(a),sin(a),q.y*2.2);
  }
  vec2 cambium(vec2 q, float footprint) {
    vec3 s = axisWood(q);
    float grain = micro_noise3(s*vec3(3.1,3.1,1.9))-.5;
    float crack = micro_noise3(s*vec3(7.,7.,3.3)+3.2)*.48-.24;
    float vein = abs(grain+.69*crack*microBand(11.,footprint));
    return vec2(smoothstep(.014,.143,vein),grain);
  }
`;

function barkMaterial(quality) {
  const bark = new THREE.MeshStandardMaterial({
    name:'Shade tree • chased gold', color:0xe6b450, metalness:.88, roughness:.29,
    normalMap:pbrTexture('bark_nor_gl.jpg',2), normalScale:new THREE.Vector2(.85,.85),
    roughnessMap:pbrTexture('bark_rough.jpg',2),
    envMapIntensity:1.2, emissive:0x3b2205, emissiveIntensity:.25
  });
  bark.onBeforeCompile = shader => {
    const varyings = 'varying vec2 vWood; varying vec3 vBast; varying float vFilament, vHollow;\n';
    shader.vertexShader = 'attribute float filament, hollow; attribute vec3 bast;\n'+varyings+
      shader.vertexShader.replace('#include <begin_vertex>', `
        #include <begin_vertex>
        vWood=uv;
        vBast=bast;
        vFilament=filament;
        vHollow=hollow;
      `);
    shader.fragmentShader = varyings + shader.fragmentShader.replace('#include <opaque_fragment>', `
      // The wood transmits warm light at the rim. Ease the point light's
      // near-field peak in linear space before the composer extracts bloom.
      float rim = pow(1.-microNoV,2.);
      outgoingLight += vec3(.51,.216,.031)*rim*(1.-moss)*(.37+.63*crest);
      outgoingLight *= mix(1.-.23*smoothstep(.1,.37,-shear),.89+.33*tufts+.42*grit+.28*speck,moss);
      outgoingLight *= 1.-fissure*(.48-.32*moss)-.29*hairline;
      outgoingLight *= 1.+(.29*lip-.65*cleft)*(1.-.84*moss);
      outgoingLight *= 1.+.15*hair+.16*grit+.26*fibreGrain+.20*speck;
      outgoingLight += moss*vec3(.028,.072,.017)*rim;
      float peak = max3(outgoingLight);
      float shoulder = 1.33+.78*smoothstep(4.,10.,p.y)+1.19*vFilament;
      if (peak>.84) outgoingLight *= (.84+shoulder*(1.-exp((.84-peak)/shoulder)))/peak;
      #include <opaque_fragment>
    `);
  };
  return springFinish(bark, 'bark', /* glsl */`
    vec3 Nw = transformNormalByInverseViewMatrix(microGeometricNormal(),viewMatrix);
    vec3 Vw = normalize(cameraPosition-p);
    vec2 q = vWood;
    float footprint = max(length(dFdx(q)),length(dFdy(q)))*3.2;
    vec3 growth = axisWood(q);
    q.x += .109*(micro_noise3(growth*1.36)-.5)
         + .026*(micro_noise3(growth*4.2)-.5) * microBand(8.,footprint)
         + .005*(micro_noise3(growth*14.)-.5) * microBand(24.,footprint);
    // Invert the surface Jacobian for a metric parallax ray in bark UV.
    vec3 dx=dFdx(p), dy=dFdy(p);
    vec3 rx=cross(dy,Nw), ry=cross(Nw,dx);
    float det=dot(rx,dx);
    vec2 uvRay=(dot(Vw,rx)*dFdx(q)+dot(Vw,ry)*dFdy(q))*sign(det)/max(1e-10,abs(det));
    float reliefFade=microBand(8.,footprint)*(1.-smoothstep(6.,15.,length(vViewPosition)));
    uvRay*=.023*reliefFade/max(.32,dot(Nw,Vw));
    vec2 field=cambium(q,footprint);
    if(reliefFade>0. && field.x<1.) {
      float previous=1.-field.x;
      for(int i=1;i<=5;i++) {
        float t=float(i)*.2;
        float residual=1.-cambium(q-uvRay*t,footprint).x-t;
        if(residual<=0.) {
          q-=uvRay*(t-.2+.2*previous/max(1e-6,previous-residual));
          break;
        }
        previous=residual;
      }
      field=cambium(q,footprint);
    }
    vec3 fibres=axisWood(q)*vec3(1.,1.,.67);
    float filament=microOctave(fibres*.18,68.,.0021,footprint,microHeight,extraAlpha2);
    float thread=microOctave(fibres*.18,172.,.00065,footprint,microHeight,extraAlpha2);
    vec3 striation=vBast+.14*(micro_noise3(vBast*1.41)-.5)+.038*(micro_noise3(vBast*5.)-.5);
    float fibrePx=max(length(dFdx(vBast)),length(dFdy(vBast)));
    float flake=microOctave(striation,9.,.017,fibrePx,microHeight,extraAlpha2);
    float hair=microOctave(striation,26.,.0048,fibrePx,microHeight,extraAlpha2);
    float splinter=microOctave(striation,62.,.0012,fibrePx,microHeight,extraAlpha2);
    float split=(1.-field.x)*microBand(4.,footprint);
    // The buttress flares faster than the cylindrical UVs. Add a second
    // grain field in metres to keep the exposed sides as fine as the crest.
    vec3 bast=p*vec3(1.,.127,1.);
    bast.xz+=.082*micro_noise3(bast*2.)+.024*micro_noise3(bast*8.);
    float reed=microOctave(bast,12.,.012,pxWorld,microHeight,extraAlpha2);
    float strand=microOctave(bast,39.,.0027,pxWorld,microHeight,extraAlpha2);
    float shear=smoothstep(.72,2.47,p.y)*(reed+.69*strand);
    float hairline=exp(-27.*abs(reed+.43*strand-.036))*microBand(34.,pxWorld)
                   *smoothstep(.72,2.4,p.y);
    microHeight-=.0036*hairline;
    // Across the expanded sides of the trunk, trace secondary splits in
    // metres, independent of the angular spacing of the loft. Integrate
    // their dark core and raised lip over the projected pixel footprint.
    float seam=micro_noise3(bast*vec3(6.8,2.9,7.7))-.5+.23*reed+.067*strand;
    float span=max(.001,fwidth(seam));
    float mantle=smoothstep(2.2,4.,length(vBast.xy))*microBand(11.,pxWorld)
                *smoothstep(.03,.57,patches+.36*reed+.31*tufts);
    float coverage=mantle*min(1.,.063/span);
    float cleft=coverage*(1.-smoothstep(.012,.048+.56*span,abs(seam)));
    float lip=coverage*(1.-smoothstep(.003,.029+.58*span,abs(seam-.054)));
    microHeight+=.0021*lip-.0052*cleft;
    float fissure=smoothstep(.16,.39,abs(flake+.57*hair+.19*strand));
    microHeight-=.005*fissure;
    float fibre=flake+.73*hair+.62*splinter+.18*grit+.24*tufts+.56*shear;
    float crest=clamp(.61+.48*field.y+.62*filament+.49*thread-.28*split+.62*fibre,0.,1.);
    float hollow=clamp(.52*split+.56*vHollow-.32*field.y-.34*fibre,0.,1.);
    float damp=1.-smoothstep(.04,.44,p.y+.07*grit);
    float shelf=smoothstep(-.13,.81,Nw.y);
    float seat=1.-smoothstep(.04,1.63,p.y-.36*shelf);
    float moss=smoothstep(.59,.94,seat*(.67+.54*shelf)+.58*damp+
      .39*hollow+.4*(patches-.5)+.26*grit+.14*speck+.36*tufts);
    moss*=1.-smoothstep(1.44,2.36,p.y);
    moss*=.15;
    vec3 gold=mix(vec3(.52,.34,.08),vec3(1.,.82,.42),crest);
    diffuseColor.rgb=mix(gold*(1.-.66*hollow),mossColor,moss);
    float light=(.092+1.28*crest*crest)*(1.-.87*hollow);
    light*=(.31+.69*smoothstep(.25,3.,p.y))*(.73+.54*Nw.y+.23*patches);
    float crown=smoothstep(3.,11.,p.y);
    float solar=pow(saturate(.61+fibre+.23*field.y),4.)*(1.-.78*hollow);
    light+=.17*crown+.81*solar*smoothstep(.74,3.75,p.y);
    light+=.55*crown*exp(-.34*abs(p.y-11.8));
    totalEmissiveRadiance*=mix(light,2.27,vFilament)*(1.-moss)*(1.-.72*damp);
    microHeight+=.014*(field.x-.7)*microBand(6.,footprint)+.012*moss;
    microHeight+=.0021*moss*(grit+speck);
    microAO*=max(0.,1.-.76*hollow-.26*damp);
    roughnessFactor=mix(roughnessFactor+.064+.071*hollow-.205*crest*crest-.04*damp,.88,moss);
  `,barkField,'metalnessFactor*=1.-moss;',quality);
}

function springFinish(material, name, surface, helpers = '', metalnessGLSL = '', quality) {
  const key = 'v14/'+name;
  const surfaceGLSL = /* glsl */`
    vec3 ground = mat3(.8,.36,-.48,0.,.8,.6,.6,-.48,.64)*p;
    float patches = micro_noise3(ground*2.48+.46*micro_noise3(ground*5.));
    float grit = microOctave(ground,32.,.0029,pxWorld,microHeight,extraAlpha2);
    float fibreGrain = microOctave(ground,57.,.0012,pxWorld,microHeight,extraAlpha2);
    vec3 fine = ground + .008*(grit+fibreGrain);
    float speck = microOctave(fine,121.,.00081,pxWorld,microHeight,extraAlpha2);
    float down = microOctave(ground,348.,.00024,pxWorld,microHeight,extraAlpha2);
    float tufts = microOctave(ground,12.,.0047,pxWorld,microHeight,extraAlpha2);
    vec3 mossColor = mix(vec3(.002,.016,.011),vec3(.061,.166,.038),
                         saturate(.12+.71*patches+.81*tufts+.66*grit+.52*speck+.56*fibreGrain+.55*down));
    ${surface}
  `;
  return dawnMaterial(withMicroDetail(material,'stone',{
    surfaceGLSL,key,helpers,metalnessGLSL,daylight:true,quality
  }),valleyFog);
}

// Parallel transport keeps the ridges and grain continuous through bends.
// Batch the entire hierarchy and weld shading across the duplicated UV seam.
function buildTree(group, random, bark) {
  const branchCounts = [7, 7, 11, 0];
  const levelSteps = [68, 26, 20, 6];
  const levelSides = [112, 22, 9, 4];
  const rootCount = 10, rootSteps = 39, rootSides = 42;
  const joinRingCount = steps => {
    let rings = 0;
    for (let i = 0; i <= steps; i++) if (i / steps < 0.55) rings++;
    return rings;
  };
  let totalVerts = 0, totalIndices = 0, totalSeams = 0, totalJoins = 0;
  let branchesAtLevel = 1;
  for (let level = 0; level < 4; level++) {
    const steps = levelSteps[level], sides = levelSides[level];
    totalVerts += branchesAtLevel * (steps + 1) * (sides + 1);
    totalIndices += branchesAtLevel * steps * sides * 6;
    totalSeams += branchesAtLevel * (steps + 1);
    if (level > 0) totalJoins += branchesAtLevel * joinRingCount(steps) * (sides + 1);
    branchesAtLevel *= branchCounts[level];
  }
  totalVerts += rootCount * (rootSteps + 1) * (rootSides + 1);
  totalIndices += rootCount * rootSteps * rootSides * 6;
  totalSeams += rootCount * (rootSteps + 1);
  totalJoins += rootCount * joinRingCount(rootSteps) * (rootSides + 1);

  const positions = new Float32Array(totalVerts * 3);
  const bast = new Float32Array(totalVerts * 3);
  const hollows = new Float32Array(totalVerts);
  const filaments = new Float32Array(totalVerts);
  const uv = new Float32Array(totalVerts * 2);
  const indices = new (totalVerts <= 65535 ? Uint16Array : Uint32Array)(totalIndices);
  const seams = new Uint32Array(totalSeams * 2);
  const joinIdx = new Uint32Array(totalJoins);
  const joinRadial = new Float32Array(totalJoins * 3);
  const joinBlend = new Float32Array(totalJoins);
  const crowns = [];
  let vertCursor = 0, idxCursor = 0, seamCursor = 0, joinCursor = 0;

  const center = new V(), prevCenter = new V(), pPlus = new V(), pMinus = new V();
  const tangent = new V(), axis = new V(), across = new V();
  const spine = (t, out = new V()) => out.set(
    0.74 * sin(6 * t) - 0.84 * t,
    -1.4 + 18.8 * t,
    0.53 * sin(8 * t) + 0.21 * sin(14 * t)
  );
  function loft(path, radius, steps, sides, order, phase, parent = null) {
    let hasAxis = false, hasLast = false, length = 0;
    const repeats = Math.max(1, Math.round(radius(0) * 1.7));
    const radius0 = order < 0 ? 1.96 : order === 0 ? 4.67 : .85;
    const hasGrain = order <= 0;
    const uvTwistScale = hasGrain ? .085 : .19;
    const invUvLen = 1 / (order >= 2 ? 2.8 : 6);
    const invSides = 1 / sides;
    const pox = parent ? parent.origin.x : 0;
    const poy = parent ? parent.origin.y : 0;
    const poz = parent ? parent.origin.z : 0;
    const pdx = parent ? parent.direction.x : 0;
    const pdy = parent ? parent.direction.y : 0;
    const pdz = parent ? parent.direction.z : 0;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      path(t, center);
      path(Math.min(1, t + 0.002), pPlus);
      path(Math.max(0, t - 0.002), pMinus);
      tangent.subVectors(pPlus, pMinus).normalize();
      if (!hasAxis) {
        if (abs(tangent.x) < 0.9) axis.set(1, 0, 0);
        else axis.set(0, 0, 1);
        hasAxis = true;
      }
      axis.addScaledVector(tangent, -axis.dot(tangent)).normalize();
      across.crossVectors(tangent, axis);
      if (hasLast) length += prevCenter.distanceTo(center);
      prevCenter.copy(center);
      hasLast = true;
      const start = vertCursor;
      seams[seamCursor++] = start;
      seams[seamCursor++] = start + sides;
      const twist = phase + 1.42 * t + 0.27 * sin(t * 7 + phase);
      const flare = order === 0 ? 0.14 + 0.79 * exp(-7 * Math.max(0, t - 0.07)) : 0.12;
      const ringRadius = radius(t);
      const filament = order === 3 ? 0.77 + 0.18 * t : order === 2 ? 0.29 * t : 0;
      const uvV = length * invUvLen;
      const bastZ = length * .16;
      const twistUv = twist * uvTwistScale;
      const twistBast = twist * .22;
      const doJoin = parent && t < 0.55;
      const blend = doJoin ? 1 - smooth(t, 0.12, 0.55) : 0;
      const cx = center.x, cy = center.y, cz = center.z;
      const ax = axis.x, ay = axis.y, az = axis.z;
      const bx = across.x, by = across.y, bz = across.z;
      for (let j = 0; j <= sides; j++) {
        const uFrac = j * invSides;
        const a = TAU * uFrac;
        const c4 = cos(4 * a + twist), c4_2 = c4 * c4;
        const c7 = cos(7 * a - twist), c7_2 = c7 * c7;
        const c11 = cos(11 * a + 2 * twist), c11_2 = c11 * c11;
        const lobes = c4_2 * c4_2 * c4_2 + 0.49 * c7_2 * c7_2 + 0.22 * c11_2 * c11_2;
        const grain = hasGrain ? .019 * sin(22 * a + 3 * twist) + .009 * sin(41 * a - 5 * twist) : 0;
        const r = ringRadius * (1 + flare * lobes + 0.043 * sin(3 * a + twist) + grain);
        const k = vertCursor++;
        const v3 = k * 3;
        const ba = a + twistBast;
        bast[v3] = radius0 * cos(ba);
        bast[v3 + 1] = radius0 * sin(ba);
        bast[v3 + 2] = bastZ;
        hollows[k] = 1 - smooth(lobes, .018, .81);
        const rca = r * cos(a), rsa = r * sin(a);
        const px = cx + ax * rca + bx * rsa;
        const py = cy + ay * rca + by * rsa;
        const pz = cz + az * rca + bz * rsa;
        positions[v3] = px;
        positions[v3 + 1] = py;
        positions[v3 + 2] = pz;
        filaments[k] = filament;
        const v2 = k * 2;
        uv[v2] = repeats * uFrac + twistUv;
        uv[v2 + 1] = uvV;
        if (doJoin) {
          let dx = px - pox, dy = py - poy, dz = pz - poz;
          const dot = dx * pdx + dy * pdy + dz * pdz;
          dx -= pdx * dot; dy -= pdy * dot; dz -= pdz * dot;
          const len = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
          const jc = joinCursor++;
          joinIdx[jc] = k;
          const j3 = jc * 3;
          joinRadial[j3] = dx / len;
          joinRadial[j3 + 1] = dy / len;
          joinRadial[j3 + 2] = dz / len;
          joinBlend[jc] = blend;
        }
        if (i && j < sides) {
          const b = k - sides - 1;
          indices[idxCursor++] = b;
          indices[idxCursor++] = b + 1;
          indices[idxCursor++] = k;
          indices[idxCursor++] = k;
          indices[idxCursor++] = b + 1;
          indices[idxCursor++] = k + 1;
        }
      }
    }
  }

  function fork(level, path, baseRadius, angle, phase = 0, join = null) {
    const count = branchCounts[level];
    const weights = Array.from({ length: count }, () => 0.72 + random() * 0.56);
    const area = weights.reduce((s, w) => s + w ** 2.25, 0);
    const first = level ? 0.32 : 0.62;
    const pipeRadius = level ? baseRadius * 0.72 : 2.42;
    const splits = weights.map((w, i) => ({
      t: first + (0.96 - first) * i / (count - 1),
      fraction: w ** 2.25 / area
    }));
    // Remove each daughter's share of the conducting area over a short
    // collar. The final ring converges inside the last ascending daughter.
    function taper(u) {
      if (level === 3) return baseRadius * (1 - u) ** 0.81;
      if (u < first) return THREE.MathUtils.lerp(baseRadius, pipeRadius, u / first);
      let remaining = 0;
      for (const split of splits) {
        remaining += split.fraction * (1 - smooth(u, split.t, Math.min(1, split.t + 0.085)));
      }
      return pipeRadius * remaining ** (1 / 2.25);
    }
    loft(path, taper, levelSteps[level], levelSides[level], level, phase, join);
    for (let i = 0; i < count; i++) {
      const { t, fraction } = splits[i];
      const childRadius = pipeRadius * fraction ** (1 / 2.25);
      const origin = path(t), direction = path(t + 0.01).sub(path(t - 0.01)).normalize();
      const a = angle + i * golden;
      const reach = [0, 11.9, 6.2, 2.6][level + 1] * (0.72 + 0.51 * random());
      const rise = [5.7, 3.1, 1.45][level] * (0.48 + random()) + (level ? 0 : i * 0.53);
      const outward = polar(a, 1, 0);
      if (level) outward.lerp(polar(angle, 1, 0), 0.41).normalize();
      const side = new V(-outward.z, 0, outward.x);
      const phase = random() * TAU;
      const ox = origin.x, oy = origin.y, oz = origin.z;
      const dirX = direction.x, dirY = direction.y, dirZ = direction.z;
      const outX = outward.x, outY = outward.y, outZ = outward.z;
      const sideX = side.x, sideZ = side.z;
      const limb = (u, out = new V()) => {
        const bow = sin(PI * u);
        const dS = reach * 0.24 * bow;
        const oS = reach * u * (0.6 + 0.4 * u);
        const sS = reach * (0.14 * bow * sin(5 * u + phase) + 0.029 * u * sin(19 * u + phase));
        return out.set(
          ox + dirX * dS + outX * oS + sideX * sS,
          oy + dirY * dS + outY * oS + rise * (0.46 * u + 0.54 * u * u * u) + reach * 0.066 * sin(8 * u + phase) * bow,
          oz + dirZ * dS + outZ * oS + sideZ * sS
        );
      };
      fork(level + 1, limb, childRadius, Math.atan2(outward.z, outward.x), phase, { origin, direction });
      if (level === 1 || (level === 2 && random() < 0.72)) {
        crowns.push({ center: limb(level === 1 ? 0.65 : 0.92), size: (level === 1 ? 3.7 : 1.85) * (0.7 + random() * 0.65) });
      }
    }
  }
  fork(0, spine, 3.44, 0.23);

  for (let i = 0; i < rootCount; i++) {
    const a = i * TAU / rootCount + 0.08 * sin(i * 7);
    const reach = 8 + random() * 5, high = 3.8 + 2.6 * random();
    const root = (t, out = new V()) => {
      const ang = a + 0.15 * sin(6 * t + i) * t;
      const rad = 0.6 + t * reach;
      const omt = 1 - t;
      return out.set(
        cos(ang) * rad,
        high * omt * omt * omt + 0.8 * sin(PI * t) + 0.29 * sin(10 * t) - 1.12 * t,
        sin(ang) * rad
      );
    };
    loft(root, t => (2.18 - 1.6 * t) * (1 - t) ** 0.6, rootSteps, rootSides, -1, a,
      { origin: spine((high + 1.4) / 18.8), direction: new V(0, 1, 0) });
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('bast', new THREE.BufferAttribute(bast, 3));
  geo.setAttribute('hollow', new THREE.BufferAttribute(hollows, 1));
  geo.setAttribute('filament', new THREE.BufferAttribute(filaments, 1));
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geo.setIndex(new THREE.BufferAttribute(indices, 1));
  geo.computeVertexNormals();
  const normArr = geo.attributes.normal.array;
  for (let idx = 0; idx < joinCursor; idx++) {
    const k3 = joinIdx[idx] * 3, j3 = idx * 3, b = joinBlend[idx], omb = 1 - b;
    const nx = normArr[k3] * omb + joinRadial[j3] * b;
    const ny = normArr[k3 + 1] * omb + joinRadial[j3 + 1] * b;
    const nz = normArr[k3 + 2] * omb + joinRadial[j3 + 2] * b;
    const len = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
    normArr[k3] = nx / len;
    normArr[k3 + 1] = ny / len;
    normArr[k3 + 2] = nz / len;
  }
  for (let s = 0; s < seamCursor; s += 2) {
    const i3 = seams[s] * 3, j3 = seams[s + 1] * 3;
    const nx = normArr[i3] + normArr[j3];
    const ny = normArr[i3 + 1] + normArr[j3 + 1];
    const nz = normArr[i3 + 2] + normArr[j3 + 2];
    const len = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
    const ux = nx / len, uy = ny / len, uz = nz / len;
    normArr[i3] = normArr[j3] = ux;
    normArr[i3 + 1] = normArr[j3 + 1] = uy;
    normArr[i3 + 2] = normArr[j3 + 2] = uz;
  }
  group.add(new THREE.Mesh(geo, bark));
  return { crowns, wood: geo };
}

// Bend each spray along its midrib and curl the two margins back at
// different heights. All crowns still share a single instanced draw.
function canopySpray() {
  const rows = [];
  for (let j = 0; j <= 2; j++) {
    const v = j / 2, arch = sin(PI * v);
    const row = [];
    for (let i = 0; i <= 2; i++) {
      const u = i - 1;
      const x = .5 * u * (.79 + .21 * arch) + .042 * arch;
      const y = v - .5 + .07 * u * sin(4 * v);
      const z = .163 * arch - .113 * u * u + .062 * u * (2 * v - 1) + .026 * u * u * sin(9 * v + u);
      row.push([x, y, z, .5 + .5 * u, v]);
    }
    rows.push(row);
  }
  return ribbon(rows);
}

function canopy(group, crowns, random, time, fog = valleyFog) {
  const singleSample={value:true};
  const material = new THREE.MeshStandardMaterial({
    alphaMap: foliageMask(CANOPY), alphaToCoverage:true, side: THREE.DoubleSide, roughness: 0.84
  });
  material.onBeforeCompile = shader => {
    shader.uniforms.singleSample = singleSample;
    shader.uniforms.time = time;
    shader.uniforms.sunDir = { value: sun };
    shader.vertexShader = `
      attribute vec3 crownCenter;
      varying float exposureLeaf;
      uniform float time;
    ` + shader.vertexShader.replace('#include <normal_vertex>', `
      vec3 worldPos = (modelMatrix * instanceMatrix * vec4(position, 1.)).xyz;
      vec3 dome = normalize(worldPos - (modelMatrix*vec4(crownCenter,1.)).xyz);
      float shell = smoothstep(5., 17., length(worldPos.xz-modelMatrix[3].xz));
      float lift = smoothstep(13., 26., worldPos.y);
      exposureLeaf = smoothstep(0.25, 1., 0.52 * shell + 0.52 * lift + 0.24 * dome.y);
      transformedNormal = normalize(mix(normalize(transformedNormal), mat3(viewMatrix) * dome, 0.8));
      #include <normal_vertex>
    `).replace('#include <begin_vertex>', `
      #include <begin_vertex>
      transformed.x += uv.y * (0.046 * sin(time * 1.6 + worldPos.x * 0.65 + worldPos.z)
                              + 0.021 * sin(time * 3.2 + worldPos.y * 2.));
    `);
    shader.fragmentShader = `${leafCutout}
      uniform bool singleSample;
      uniform vec3 sunDir;
      varying float exposureLeaf;
    ` + shader.fragmentShader
      .replace('#include <alphamap_fragment>', `
        vec3 blade = texture2D(alphaMap,vAlphaMapUv).rgb;
        float lamina = blade.r / max(blade.g,.11);
        float veins = blade.b;
        float margin = 1.-smoothstep(.48,.97,blade.g);
        diffuseColor.a = leafCoverage(blade.g-.45,singleSample);
        diffuseColor.rgb *= clamp(.03+2.09*lamina+.34*veins,.24,2.04);
      `)
      .replace('#include <normal_fragment_begin>', `
        #include <normal_fragment_begin>
        normal = normalize(vNormal);
      `).replace('#include <opaque_fragment>', `
        vec3 viewDir = normalize(vViewPosition);
        float transmit = pow(clamp(dot(viewDir, -mat3(viewMatrix) * sunDir), 0.0, 1.0), 3.0);
        float edge = pow(1. - abs(clamp(dot(normal, viewDir), -1., 1.)), 2.);
        float rimLight = (.17+.83*exposureLeaf)*transmit;
        // Cool the sheltered leaves while retaining transmitted light at the rim.
        outgoingLight *= mix(vec3(.29,.36,.39),vec3(.94),exposureLeaf);
        outgoingLight += diffuseColor.rgb * (.22 + 1.31 * rimLight)
                       + vec3(.15,.34,.064) * edge * rimLight * (.23+lamina);
        // Reflected light from the gold picks out the undersides of the
        // closest leaves. Keep the interior cool between the veins.
        float underside = (1.-exposureLeaf)*smoothstep(.14,.88,lamina);
        outgoingLight += vec3(.023,.049,.007)*underside*(.31+.86*veins+.23*edge);
        outgoingLight += vec3(.21,.31,.052)*transmit*(.074+.54*exposureLeaf)
                       * (.04+.78*lamina+.62*veins+.39*margin);
        #include <opaque_fragment>
      `);
  };
  material.customProgramCacheKey = () => 'v15-mudhammatan';
  dawnMaterial(material,fog,'v15-mudhammatan');
  const sprayCount=size=>Math.ceil(8.1*size*size);
  const count = crowns.reduce((sum, c) => sum + sprayCount(c.size), 0);
  const geometry = canopySpray();
  const centers = new THREE.InstancedBufferAttribute(new Float32Array(3 * count), 3);
  geometry.setAttribute('crownCenter', centers);
  const leaves = new THREE.InstancedMesh(geometry, material, count);
  leaves.onBeforeRender=renderer=>{
    singleSample.value=(renderer.getRenderTarget()?.samples ?? 0)===0;
  };
  const dummy = new THREE.Object3D(), tint = new THREE.Color();
  const core = new THREE.Color(0x043428), lime = new THREE.Color(0x30753c), jade = new THREE.Color(0x016240);
  let i = 0;
  for (const { center, size } of crowns) {
    const height = 0.45 + 0.42 * random();
    const base = 0.55 + 0.7 * random();
    const cx = center.x, cy = center.y, cz = center.z;
    const crownArchOffset = 0.9 * cos(5 * Math.atan2(cz, cx));
    const sprays = sprayCount(size);
    for (let j = 0; j < sprays; j++) {
      const y = random() * 2 - 1, r = Math.cbrt(random()) * size * 1.095;
      const a = j * golden, radial = r * Math.sqrt(1 - y * y);
      const px = cx + cos(a) * radial;
      const py = cy + height * y * r;
      const pz = cz + sin(a) * radial;
      dummy.position.set(px, py, pz);
      dummy.rotation.set(-random() * PI, random() * TAU, random() * TAU);
      const width = 0.95 + random() * 0.96;
      // Scallop the undersides of the inner sprays around the rising forks.
      const radius = hypot(px, pz);
      const arch = 17.4 - 0.37 * radius + crownArchOffset;
      const fleck = random();
      if (py < arch) continue;
      dummy.scale.set(width, width * 1.16, width);
      dummy.updateMatrix();
      leaves.setMatrixAt(i, dummy.matrix);
      const light = smooth(radius * 0.52 + py * 0.55 + 1.5 * y, 10, 21);
      tint.setHex(0x021914).lerp(core, 0.4 + 0.55 * fleck).lerp(fleck < 0.25 ? lime : jade, light)
        .multiplyScalar(base * (0.85 + 0.33 * y));
      leaves.setColorAt(i, tint);
      centers.setXYZ(i++, cx, cy, cz);
    }
  }
  // Interleave crowns so the Lite prefix thins the whole tree evenly.
  const matArr = leaves.instanceMatrix.array;
  const colArr = leaves.instanceColor?.array;
  const cenArr = centers.array;
  for (let k = i - 1; k > 0; k--) {
    const j = Math.floor(random() * (k + 1));
    if (j === k) continue;
    const mk = k * 16, mj = j * 16;
    for (let m = 0; m < 16; m++) {
      const tmp = matArr[mk + m];
      matArr[mk + m] = matArr[mj + m];
      matArr[mj + m] = tmp;
    }
    const ck = k * 3, cj = j * 3;
    if (colArr) {
      for (let c = 0; c < 3; c++) {
        const tmp = colArr[ck + c];
        colArr[ck + c] = colArr[cj + c];
        colArr[cj + c] = tmp;
      }
    }
    for (let c = 0; c < 3; c++) {
      const tmp = cenArr[ck + c];
      cenArr[ck + c] = cenArr[cj + c];
      cenArr[cj + c] = tmp;
    }
  }
  leaves.instanceMatrix.needsUpdate = true;
  if (leaves.instanceColor) leaves.instanceColor.needsUpdate = true;
  centers.needsUpdate = true;
  leaves.count = i;
  group.add(leaves);
  return leaves;
}

export function seeded(seed) {
  return () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
}

export function buildShadeTree(parent,time,nav,quality) {
  const group=new THREE.Group();
  group.name='Mudhammatan • shade tree';
  group.position.set(tree.x,0,tree.z);
  group.scale.setScalar(tree.scale);
  parent.add(group);
  const random=seeded(3121752331);
  const {crowns,wood}=buildTree(group,random,barkMaterial(quality));
  nav.disc(tree.x,tree.z,3.8);
  // Sample the actual buttresses at shin and eye height.
  const p=wood.attributes.position;
  for(let i=0;i<p.count;i+=12) {
    if(p.getY(i)<.2 || p.getY(i)>2.6) continue;
    nav.disc(tree.x+p.getX(i)*tree.scale,tree.z+p.getZ(i)*tree.scale,.3);
  }
  // Generate the alpha mask only when the renderer needs foliage.
  return () => canopy(group,crowns,random,time);
}
