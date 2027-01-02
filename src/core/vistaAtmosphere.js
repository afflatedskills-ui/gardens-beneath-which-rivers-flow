import { AdditiveBlending, InstancedMesh, Matrix4, PlaneGeometry, ShaderMaterial } from 'three';

// Optical depth is integrated on the eye-to-surface segment, including the
// virtual eye of the planar mirror. Evaluate from the denser end to avoid
// exp(+falloff * dy). The Taylor branch handles horizontal rays.
function layers({floor,air,base,falloff,haze,tint,key,veil,sun,level,depth,scaleHeight=50,far='68.,196.',terraces=false}) {
  return /* glsl */`
  uniform float vistaTime;
  float meanDensity(float y0, float y1, float baseY, float falloff) {
    float hMin = min(y0, y1) - baseY;
    float u = falloff * abs(y1 - y0);
    float integral = u < 1e-3 ? 1.0 - 0.5*u + u*u/6.0 : (1.0 - exp(-u))/u;
    return exp(clamp(-falloff*hMin, -80.0, 20.0)) * integral;
  }
  vec3 twilightFog(vec3 light, vec3 wp) {
    vec3 ray = wp-cameraPosition;
    float path = length(ray);
    float mist = path * ${floor} * meanDensity(cameraPosition.y, wp.y, ${base}, ${falloff});
    float air  = path * ${air} * meanDensity(cameraPosition.y, wp.y, 0., 1./${scaleHeight}.);
    float tau = air + mist;
    vec3 scatter = (air*vec3(${haze}) + mist*vec3(${tint})) / max(tau, 1e-6);
    if (path <= 15.) return mix(scatter, light, exp(-tau));

    // A low, cool floor and a separate drifting temperature inversion.
    // sech^2 has a bounded primitive, so even a very steep ray through
    // the thin upper bank cannot turn it into a solid wall.
    float mid = smoothstep(15.,44.,path);
    float farPlane = smoothstep(${far},path);
    vec2 flow = wp.xz + vec2(.41,-.18)*vistaTime;
    float swell = sin(flow.x*.102+flow.y*.063)+.6*sin(.17*flow.y-.031*flow.x);
    vec2 span = (vec2(cameraPosition.y,wp.y)-(${level}+1.35*swell))/${depth};
    float dy = span.y-span.x;
    // Subpixel grazing triangles can extrapolate the endpoints far
    // outside the layer. tanh has saturated here at float precision.
    vec2 integrated=tanh(clamp(span,vec2(-9.),vec2(9.)));
    float density = abs(dy)<.002 ? 1.-integrated.x*integrated.x
                                 : (integrated.y-integrated.x)/dy;
    float bank = density*path*(.0029+.0032*farPlane)*(.85+.29*swell);
    float clearAir = air*(.74+1.25*farPlane);
    float valley = mist*(.51+.37*farPlane);
    // High overlooks see the courtyard through a short layer of haze.
    float highLookout=smoothstep(38.,112.,cameraPosition.y);
    float ridge=smoothstep(95.,186.,length(wp.xz));
    float thinning = mix(1.,.31+1.68*ridge,highLookout);
    bank*=thinning;clearAir*=thinning;valley*=thinning;
    float extinction = bank+clearAir+valley;
    // Henyey-Greenstein, g = 0.63, relative to isotropic scattering.
    float mu = clamp(dot(ray/path,normalize(vec3(${key}))),-1.,1.);
    float phase = .6031*pow(1.3969-1.26*mu,-1.5);
    vec3 sky = mix(vec3(${haze})*.74,vec3(${haze}),farPlane);
    ${terraces ? `
    float altitude=smoothstep(35.,210.,wp.y);
    sky=mix(sky,vec3(.51,.79,.78),smoothstep(0.,.42,altitude));
    sky=mix(sky,vec3(.98,.85,.62),smoothstep(.42,1.,altitude));` : ''}
    vec3 glow = (clearAir*sky + valley*vec3(${tint})*.74 + bank*vec3(${veil}))
                /max(extinction,1e-6) + vec3(${sun})*phase;
    return mix(mix(scatter, light, exp(-tau)),mix(glow,light,exp(-extinction)),mid);
  }
`;
}

export const heightFog = layers({
  floor:'.023',air:'.0068',base:'-16.',falloff:'1./7.2',key:'12.,19.,6.',
  haze:'.036,.108,.176',tint:'.069,.241,.246',veil:'.112,.167,.291',sun:'.009,.016,.033',
  level:'-6.',depth:'3.4'
});
export const springFog = layers({
  floor:'.0105',air:'.0056',base:'0.',falloff:'1./3.5',key:'.44,.84,-.38',
  haze:'.083,.251,.248',tint:'.325,.462,.342',veil:'.57,.48,.205',sun:'.045,.034,.012',
  level:'5.6',depth:'3.8'
});
export const pearlFog = layers({
  floor:'.0098',air:'.0056',base:'-5.',falloff:'1./6.',key:'-.72,.67,-.4',
  haze:'.119,.277,.298',tint:'.73,.519,.293',veil:'.39,.531,.372',sun:'.067,.041,.017',
  level:'1.7',depth:'3.9'
});
// Keep the terrace's own fog and finishes independent. r186 may omit
// worldPosition altogether, and its stock fog runs after the output transform.
export function vistaMaterial(material, key, decorate, world = 'vVistaWorld', fog = heightFog, time = {value:0}) {
  material.fog = false;
  const existingKey = Object.hasOwn(material, 'customProgramCacheKey') ? material.customProgramCacheKey() : '';
  const programKey = existingKey && existingKey !== key
    ? (key ? `${key}/${existingKey}` : existingKey)
    : (key || existingKey);
  material.customProgramCacheKey = () => programKey;
  material.onBeforeCompile = (shader,renderer) => {
    shader.uniforms.vistaTime = time;
    const varying = `varying vec3 ${world};\n`;
    shader.vertexShader = varying + shader.vertexShader.replace('#include <worldpos_vertex>', `
      #include <worldpos_vertex>
      vec4 vistaPosition = vec4(transformed, 1.);
      #ifdef USE_INSTANCING
        vistaPosition = instanceMatrix * vistaPosition;
      #endif
      ${world} = (modelMatrix * vistaPosition).xyz;
    `);
    shader.fragmentShader = varying + fog + shader.fragmentShader
      .replace('#include <fog_fragment>', '')
      .replace('#include <tonemapping_fragment>', `
        gl_FragColor.rgb = twilightFog(gl_FragColor.rgb, ${world});
        #include <tonemapping_fragment>
      `);
    decorate?.(shader,renderer);
  };
  return material;
}

// Compose with pre-existing material finishes without changing their cache keys.
export function dawnMaterial(material, fog, key = material.customProgramCacheKey()) {
  return vistaMaterial(material, key, material.onBeforeCompile.bind(material), 'vVistaWorld', fog);
}

// One height-dependent optical depth from the spring to the high ridges.
export const valleyFog = layers({
  floor:'.0032', air:'.0014', base:'0.', falloff:'1./6.5', key:'-.54,.79,-.31',
  haze:'.177,.363,.405', tint:'.556,.442,.304', veil:'.44,.476,.387', sun:'.021,.014,.009',
  level:'10.5', depth:'3.8', scaleHeight:95, far:'140.,360.', terraces:true
});

// Remote upper chambers, seen as a few points of pearl light over the
// eastern and western ridges. All sites share one depth-tested billboard draw.
export function horizonChambers(group,time) {
  const material=new ShaderMaterial({
    name:'Al-kawkab al-durri • distant Ghuraf',uniforms:{time},
    transparent:true,depthWrite:false,blending:AdditiveBlending,
    vertexShader:/* glsl */`
      uniform float time;
      varying vec2 q;
      varying float light;
      void main() {
        vec4 center=modelMatrix*instanceMatrix[3];
        vec4 eye=viewMatrix*center;
        eye.xy+=position.xy*length(instanceMatrix[0].xyz);
        q=uv*2.-1.;
        float phase=dot(center.xz,vec2(.541,.237));
        light=(.79+.16*sin(.87*time+phase)+.05*sin(1.32*time-phase))
              *(1.-smoothstep(65.,180.,cameraPosition.y));
        gl_Position=projectionMatrix*eye;
      }`,
    fragmentShader:/* glsl */`
      varying vec2 q;
      varying float light;
      void main(){
        vec2 p=abs(q);
        float r=length(p);
        float rays=exp(-42.*min(p.x,p.y))*exp(-4.1*r);
        float glint=2.9*exp(-136.*r*r)+.31*exp(-11.*r*r)+1.56*rays;
        // Two short luminous cornices and a narrow interval of crystal.
        vec2 bay=vec2(p.x,abs(q.y+.142));
        float ledge=max(bay.x-.127,abs(bay.y-.048)-.012);
        float rooms=1.-smoothstep(-.01,.01+fwidth(ledge),ledge);
        gl_FragColor=vec4(vec3(.92,1.,1.09),light*(glint+.43*rooms)*(1.-smoothstep(.7,1.,r)));
      }`
  });
  const sites=[
    // Western & Eastern upper horizon tiers (Bukhari 3256, 6555-6556; Muslim 2831).
    [-296,163,-59,30],[-318,193,19,38],[-281,141,89,27],[-375,233,54,34],
    [301,151,-65,28],[319,184,-12,37],[287,170,95,32],[369,207,46,30],
    // Open eastern arc above the stepped roofs, clear of the shade tree canopy.
    [144,191,-280,35],[161,159,-272,27],[178,217,-264,32],
    [212,183,-243,36],[229,144,-231,31],[251,164,-212,29],
    // Widening-upward (muqabbabah, Hadi al-Arwah j.1 p.134) higher celestial Ghuraf ring
    // spanning far eastern, western, and upper northern horizons without blocking the zenith.
    [-156,214,-294,34],[-198,242,-268,36],[-248,266,-222,38],[-342,278,-128,40],
    [-412,292,-18,42],[-428,286,104,38],
    [152,238,-298,35],[204,256,-266,37],[262,272,-216,39],[348,284,-122,40],
    [418,295,-14,42],[432,288,108,38]
  ];
  const lights=new InstancedMesh(new PlaneGeometry(),material,sites.length);
  lights.name=material.name;
  sites.forEach(([x,y,z,w],i)=>lights.setMatrixAt(i,new Matrix4().makeScale(w,w,w).setPosition(x,y,z)));
  group.add(lights);
}
