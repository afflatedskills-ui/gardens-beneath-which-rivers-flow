import * as T from 'three';

const shellVertex = `
  varying vec2 sky;
  void main() {
    sky = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }`;

const atmosphere = `
  uniform float time;
  uniform vec3 horizon;
  varying vec2 sky;
  const float tau = 6.2831853;
  float bell(float x) { return exp(-x*x); }
  float fade() {
    vec2 edge = min(sky, 1.-sky);
    return smoothstep(0., .19, edge.x) * smoothstep(0., .16, edge.y);
  }
  // Attenuate fine threads before they reach the pixel sampling limit.
  float thread(float cycles) {
    return .5 + .5*cos(tau*cycles)*(1.-smoothstep(.24,.55,fwidth(cycles)));
  }
  float crest(float x) { return .398 - .29*x*x; }
  float folds(float x) {
    return .026*sin(10.*x + .085*time) + .012*sin(21.*x - .053*time)
         + .004*sin(46.*x + .09*time);
  }
`;

const rays = `
  void main() {
    float x = sky.x*2.-1., y = sky.y*.62;
    float h = crest(x) + folds(x) - y;
    float u = x + .026*x*h + .004*sin(12.*x+time*.07);
    float light = .5+.5*sin(37.*u + 1.6*sin(15.*u-time*.06));
    float shafts = light*light*(.32+.38*thread(34.*u)+.30*thread(89.*u));
    float mist = smoothstep(.04,.26,y)*smoothstep(-.04,.09,h);
    gl_FragColor = vec4(mix(horizon,vec3(.88,1.,.91),.81),
                        fade()*mist*(.024+.18*shafts));
  }`;

const silk = `
  uniform vec3 jade, emerald, deep;
  void main() {
    float x = sky.x*2.-1., y = sky.y*.62;
    float u = x + .011*sin(17.*x + .08*time) + .006*sin(28.*x-.04*time);
    float h = y - crest(x) + .064 - folds(x);
    float pleats = .55*thread(8.*u+.4*h) + .3*thread(19.*u-h) + .15*thread(51.*u);
    float weave = thread(93.*u+51.*h)*thread(93.*u-51.*h);
    float hem = bell((h+.032)/.01);
    float sheen = .41*pleats + .11*weave + .4*hem;
    vec3 dye = mix(deep,emerald,smoothstep(-.09,.015,h));
    dye = mix(dye,jade,sheen);
    float cloth = bell(h/.082)*(.57+.28*pleats) + .21*hem;
    gl_FragColor = vec4(dye, fade()*cloth);
  }`;

const arcs = `
  void main() {
    float x = sky.x*2.-1., y = sky.y*.62;
    float h = y - crest(x);
    // Spread the phase with elevation, keeping both ends fixed.
    float fan = 384.*(sky.x - .29*x*(1.-x*x)*(y-.32));
    float fine = thread(fan);
    float phase = fan/15. + .41*cos(27.*x) + .12*sin(68.*x);
    float groups = thread(phase) * (.38+.62*thread(fan/5.+.26*sin(32.*x)));
    float r = h + .005*cos(10.*x) - .004*sin(time*.07+6.*x*x);
    float fringe = thread(48.*r+2.6*x*x+.32*cos(15.*x));
    float bands = bell(r/.045) + .47*bell((r-.078)/.028);
    float glint = bell(r/.004) + .6*bell((r+.022)/.0028) + .41*bell((r-.075)/.003);
    float intensity = bands*(.023+.082*fringe+.083*fine+.16*groups)
                    + .39*glint + bell((h+.065+folds(x))/.103)*groups*.13;
    vec3 light = mix(vec3(.78,.94,1.),vec3(1.,.72,.31),.88*thread(14.*r+.28));
    gl_FragColor = vec4(light,fade()*intensity);
  }`;

function dawnMotes(time) {
  const geometry = new T.BufferGeometry();
  const positions = [];
  // Local deterministic sequence, independent of the terrace's planting.
  for (let i=1; i<=360; i++) {
    const x = 2*((i*.618033989)%1)-1;
    const depth = 16 - 32*((i*.41421356)%1);
    positions.push(x*65, (i*.73205081)%1, depth);
  }
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  const material = new T.ShaderMaterial({
    transparent:true, depthWrite:false, uniforms:{time},
    vertexShader:`
      uniform float time;
      varying vec3 tint;
      varying float gleam;
      void main() {
        float id = float(gl_VertexID);
        float seed = fract(sin(id*31.7)*4375.2);
        float rise = fract(position.y+time*(.009+.009*seed));
        float x = position.x/65.;
        vec3 p = vec3(position.x + 1.7*sin(seed*49.+time*.12),
                      94.*rise, position.z);
        vec4 v = modelViewMatrix*vec4(p,1.);
        gl_Position = projectionMatrix*v;
        float flash = pow(.5+.5*sin(id+time*(.39+.3*seed)),6.);
        gl_PointSize = clamp((3.+4.*seed+5.*flash)*180./max(1.,-v.z),2.,14.);
        gleam = (.13+.44*flash)*smoothstep(0.,.13,rise)
              *(1.-smoothstep(.64,1.,rise))*(1.-smoothstep(.75,1.,abs(x)));
        tint = vec3(1.15,1.32,1.30);
      }`,
    fragmentShader:`
      varying vec3 tint;
      varying float gleam;
      void main() {
        vec2 p = gl_PointCoord*2.-1.;
        float r = dot(p,p);
        float core = exp(-12.*r);
        float edge = exp(-60.*(r-.31)*(r-.31));
        vec3 color = tint*(.76+.37*core)+vec3(.19,.23,.27)*exp(-42.*dot(p+.14,p+.14));
        gl_FragColor = vec4(color, gleam*(core+.15*edge+.19*exp(-4.*r))
                                  *(1.-smoothstep(.54,1.,r)));
      }`
  });
  const points = new T.Points(geometry,material);
  // Elevation is animated entirely in the vertex shader.
  points.frustumCulled = false;
  return points;
}

export function buildNorthernDawnHorizon(group, time, horizonColor) {
  const layers = [];
  function shell(distance, fragment, blending, colors = {}) {
    const geometry = new T.PlaneGeometry(1,1,64,1);
    const {position, uv} = geometry.attributes;
    // Bow each sheet toward the valley, preserving the initial camera framing.
    for (let i=0; i<position.count; i++) {
      const x = uv.getX(i)*2-1;
      const depth = distance-39*x*x;
      position.setXYZ(i,x*depth,-28+.62*depth*uv.getY(i),155-depth);
    }
    const material = new T.ShaderMaterial({
      uniforms:{time,horizon:{value:horizonColor},...colors},
      vertexShader:shellVertex, fragmentShader:atmosphere+fragment,
      transparent:true, depthWrite:false, blending
    });
    layers.push(new T.Mesh(geometry,material));
  }
  shell(245,rays,T.AdditiveBlending);
  shell(224,silk,T.NormalBlending,{
    jade:{value:new T.Color(0x4ce0a8)}, emerald:{value:new T.Color(0x1ea87a)},
    deep:{value:new T.Color(0x0f5c4a)}
  });
  shell(206,arcs,T.AdditiveBlending);
  layers.push(dawnMotes(time));
  layers.forEach((layer,i) => {
    layer.renderOrder = i-5;
    group.add(layer);
  });
  return {
    dispose() {
      for (const layer of layers) {
        group.remove(layer);
        layer.geometry.dispose();
        layer.material.dispose();
      }
    }
  };
}
