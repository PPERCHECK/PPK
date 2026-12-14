'use strict';
// Local reflections for the showroom use the actual road, sky and surrounding scenery.
const probeTarget = new T.WebGLCubeRenderTarget(512, {
  generateMipmaps: true,
  minFilter: T.LinearMipmapLinearFilter,
});
const probe = new T.CubeCamera(0.35, 1200, probeTarget);
let probeScene = null,
  probeMap = null;
function showroomReflection() {
  if (mode !== 'garage' || el('showroom').hidden || startup.assets || prefs.quality === 0) return;
  if (probeScene !== landGroup || probeMap !== scene.background) {
    const wasVisible = human.o.visible;
    human.o.visible = false;
    probe.position.copy(human.o.position);
    probe.position.y += 1.3;
    const shadows = renderer.shadowMap.autoUpdate;
    renderer.shadowMap.autoUpdate = false;
    try {
      probe.update(renderer, scene);
    } finally {
      renderer.shadowMap.autoUpdate = shadows;
      human.o.visible = wasVisible;
    }
    probeScene = landGroup;
    probeMap = scene.background;
  }
  if (human.o.userData.reflected) return;
  human.o.traverse((o) => {
    if (o.isMesh && o.material.metalness > 0.38) {
      o.material.envMap = probeTarget.texture;
      o.material.envMapIntensity = 1.18;
      o.material.needsUpdate = true;
    }
  });
  human.o.userData.reflected = true;
}
const drops = 4600,
  rainGeometry = new T.BufferGeometry(),
  rainArray = new Float32Array(drops * 6);
const weatherRandom = rng(276);
for (let i = 0; i < drops; i++) {
  const j = i * 6,
    x = weatherRandom() * 36 - 18,
    y = weatherRandom() * 17,
    z = weatherRandom() * 36 - 18;
  rainArray.set([x, y, z, x + 0.063, y - 0.3 - weatherRandom() * 0.22, z - 0.04], j);
}
rainGeometry.setAttribute('position', new T.BufferAttribute(rainArray, 3).setUsage(T.DynamicDrawUsage));
const rain = new T.LineSegments(
  rainGeometry,
  new T.LineBasicMaterial({ color: 0xc2dcff, transparent: true, opacity: 0.27, depthWrite: false }),
);
rain.frustumCulled = false;
rain.visible = false;
scene.add(rain);
// Clip individual streaks against the nearest portal when looking in from outside.
const portalPlane = { value: new T.Vector4(0, 0, 0, 1) };
rain.material.onBeforeCompile = (shader) => {
  shader.uniforms.portalPlane = portalPlane;
  shader.vertexShader =
    'varying float rainSide;uniform vec4 portalPlane;\n' +
    shader.vertexShader.replace(
      '#include <begin_vertex>',
      '#include <begin_vertex>\n rainSide=dot(portalPlane,modelMatrix*vec4(position,1.));',
    );
  shader.fragmentShader =
    'varying float rainSide;\n' +
    shader.fragmentShader.replace(
      '#include <clipping_planes_fragment>',
      '#include <clipping_planes_fragment>\n if(rainSide<0.) discard;',
    );
};
function weatherFrame(dt) {
  rain.visible = Boolean(weatherFront.rain.value > 0.012 && !sheltered());
  if (!rain.visible || (modal && modal !== 'replay')) return;
  portalPlane.value.set(0, 0, 0, 1);
  if (route.tube) {
    const dist = (viewpointCar().s + viewpointCar().runout + length) % length;
    tunnelBounds().forEach((s, i) => {
      if (Math.abs(s - dist) > 45) return;
      const p = at(s),
        sign = i ? 1 : -1,
        x = sign * Math.sin(p.yaw),
        z = sign * Math.cos(p.yaw);
      portalPlane.value.set(x, 0, z, -p.x * x - p.z * z);
    });
  }
  rainGeometry.setDrawRange(
    0,
    skyMode() === 5 ? 2 * Math.floor(drops * weatherFront.rain.value) : skyMode() === 3 ? drops * 2 : 3900,
  );
  const gust = Math.sin(stormClock.value * 0.79) * 0.5 + 0.5;
  rain.material.opacity =
    skyMode() === 5
      ? 0.242 * Math.sqrt(weatherFront.rain.value)
      : skyMode() === 3
        ? 0.22 + 0.055 * gust
        : 0.135 + 0.045 * gust;
  rain.material.color.set(route.zone === 'neon' ? 0x9bcbff : 0xd5e7ff);
  const trail = camera
    .getWorldDirection(new T.Vector3())
    .multiplyScalar(mode === 'racing' || modal === 'replay' ? viewpointCar().v * 0.01 : 0);
  rain.position.copy(camera.position);
  rain.position.y -= 4;
  for (let j = 0; j < rainArray.length; j += 6) {
    const step = -dt * (14 + 5 * gust + 3 * Math.sin(j)) + (rainArray[j + 1] < 0 ? 17 : 0);
    rainArray[j + 1] += step;
    rainArray[j + 4] += step;
    rainArray[j + 3] = rainArray[j] + 0.045 + gust * 0.115 - trail.x;
    rainArray[j + 5] = rainArray[j + 2] - 0.07 - trail.z;
  }
  rainGeometry.attributes.position.needsUpdate = true;
}
// Each pair stores the rear axle, heading and current brake intensity in world space.
const tailPos = { value: Array.from({ length: 6 }, () => new T.Vector4()) };
const beamStart = { value: Array.from({ length: 6 }, () => new T.Vector4()) };
const beamDir = { value: Array.from({ length: 6 }, () => new T.Vector3()) };
const tailPower = { value: new Float32Array(6) };
function lightPavement() {
  tailPower.value.fill(0);
  beamStart.value.forEach((v) => (v.w = 0));
  if (prefs.quality !== 2 || jovian()) return;
  const night =
    dusk.amount.value > 0.18 ||
    weatherFront.rain.value > 0.11 ||
    route.zone === 'neon' ||
    route.zone === 'luna';
  cars.slice(0, 6).forEach(({ o }, i) => {
    if (!o.visible) return;
    const x = Math.sin(o.rotation.y),
      z = Math.cos(o.rotation.y);
    if ((night || skyMode() === 4) && mode !== 'garage') {
      const origin = o.localToWorld(new T.Vector3(0, 0.64, 2.1));
      beamStart.value[i].set(
        origin.x,
        origin.y,
        origin.z,
        skyMode() === 4 ? 1 : skyMode() === 3 ? 0.82 : 0.48,
      );
      beamDir.value[i].set(0, -0.041, 1).normalize().applyQuaternion(o.quaternion);
    }
    tailPos.value[i].set(o.position.x - 2.04 * x, o.position.z - 2.04 * z, x, z);
    tailPower.value[i] = (o.userData.red?.emissiveIntensity || 0) * (night ? 0.117 : 0.034);
  });
}
function roadSurface() {
  const kind = routes.indexOf(route) % 3 === 2 ? 'worn_asphalt' : 'asphalt_02';
  const normal = photo(kind + '_nor_gl', 1),
    rough = photo(kind + '_Rough', 1);
  normal.colorSpace = rough.colorSpace = T.NoColorSpace;
  const material = mat(route.wet ? 0x92969f : kind === 'asphalt_02' ? 0xb4b6bb : 0xe1e4eb, {
    map: photo(kind + '_Diffuse', 1),
    normalMap: normal,
    normalScale: new T.Vector2(0.65, 0.65),
    roughnessMap: rough,
    roughness: route.wet ? 0.28 : 0.89,
    metalness: route.wet ? 0.31 : 0.045,
  });
  highResSurface(material, kind);
  const wet = route.wet;
  material.customProgramCacheKey = () => (wet ? 'rain-road' : 'dry-road') + tunnelBounds().join('/');
  material.onBeforeCompile = (shader) => {
    if (wet) wetShader(shader);
    diffuseProbe.bind(shader);
    solarPenumbra(shader);
    shader.uniforms.beamStart = beamStart;
    shader.uniforms.tailPos = tailPos;
    shader.uniforms.tailPower = tailPower;
    shader.uniforms.streetNight = dusk.amount;
    shader.vertexShader =
      'varying vec2 worldRoad;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\n worldRoad=position.xz;',
      );
    shader.fragmentShader =
      'varying vec2 worldRoad;uniform vec4 beamStart[6],tailPos[6];uniform float tailPower[6],streetNight;\n' +
      shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
      float localFactor=probeGain*(1.-smoothstep(6.,26.,distance(originLight.xz,worldRoad)));
      if(localFactor>.001){
        vec3 roadIrradiance=ambientAt(inverseTransformDirection(normal,viewMatrix));
        outgoingLight+=roadIrradiance*diffuseColor.rgb*localFactor*.54;
      }
      if(streetNight>.002){
        float pole=floor((roadXY.y+6.)/36.);
        float dz=roadXY.y-(12.+pole*36.);
        float sideMark=mod(pole,2.)*2.-1.;
        float dx=roadXY.x-sideMark*6.35;
        float falloff=exp(-.027*dx*dx-.013*dz*dz);
        vec3 amberPole=vec3(1.,.51,.18);
        outgoingLight+=streetNight*amberPole*falloff*(.049+grain*.51+aggregate*.059);
      }
      ${tunnelAsphalt()}
      for(int k=0;k<6;k++){
        vec2 delta=tailPos[k].xy-worldRoad;
        if(k>0 && beamStart[k].w>0.){
          vec2 lightOff=worldRoad-beamStart[k].xz;
          vec2 heading=tailPos[k].zw;
          float along=dot(lightOff,heading);
          float width=abs(dot(lightOff,vec2(heading.y,-heading.x)));
          float cones=(width-.76)/max(.26,.26*along);
          float beam=smoothstep(.22,2.6,along)*(1.-smoothstep(4.,20.,along))*exp(-cones*cones);
          outgoingLight+=vec3(.76,.88,1.)*beam*.21*(.45+grain*5.);
        }
        if(tailPower[k]>.0 && dot(delta,delta)<24.){
          vec2 dir=tailPos[k].zw;
          float lat=abs(dot(delta,vec2(dir.y,-dir.x)))-.69;
          float lon=dot(delta,dir)-.32;
          float lightPool=exp(-lat*lat*4.4-lon*lon*1.23);
          outgoingLight+=vec3(1.,.019,.005)*tailPower[k]*lightPool*(.7+grain*3.);
        }
      }
      #include <opaque_fragment>`,
      );

    shader.uniforms.rate = weatherFront.rain;
    shader.uniforms.rainTime = stormClock;
    shader.uniforms.downpour = stormPower;
    shader.fragmentShader =
      'uniform float rate;uniform float rainTime;uniform float downpour;\n' + shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <map_fragment>',
        `
  #include <map_fragment>
  float lane=abs(vMapUv.x-.5);
  float grooves=exp(-pow(abs(lane-.166)*46.,2.))+exp(-pow(abs(lane-.318)*50.,2.));
  float grain=texture2D(map,vMapUv*vec2(4.,4.)).g;
  float seam=1.-smoothstep(.0008,.003,abs(lane-.25+.0018*sin(vMapUv.y*2.7)));
  vec2 roadXY=vec2((vMapUv.x-.5)*14.6,vMapUv.y*12.);
 float section=floor(roadXY.y/67.);
 vec2 basin=vec2((roadXY.x-3.5*sin(section*4.2+1.))/2.25,(mod(roadXY.y,67.)-34.)/8.6);
 float mottling=texture2D(map,roadXY*.048+vec2(.17,.33)).g;
 float outsideBore=1.-step(${tunnelBounds()[0].toFixed(3)},roadXY.y)*step(roadXY.y,${tunnelBounds()[1].toFixed(3)});
 float pool=outsideBore*downpour*(1.-smoothstep(.68,1.12,length(basin)+2.5*(mottling-.1)+1.4*(grain-.1)+.09*sin(roadXY.y*2.)));
 vec2 circles=roadXY*2.35;
 vec2 jitter=fract(sin(floor(circles)*vec2(118.45,39.3))*2292.);
 float radius=length(fract(circles)-.5+(jitter-.5)*.51);
 float phase=fract(rainTime*1.89+jitter.x*4.+jitter.y*3.);
 float ring=outsideBore*min(1.,rate*1.52)*exp(-abs(radius-.24*phase)*108.)*(1.-phase)*(pool+${wet ? '.21' : '0.'})*(1.-smoothstep(6.,22.,length(vViewPosition)));
 float rubber=1.-smoothstep(.002,.012,abs(lane-.19-.013*sin(roadXY.y*.23)));
 diffuseColor.rgb*=clamp(.87+mottling*1.35,.76,1.28)-.13*rubber-.19*pool;
 vec2 gritUV=mat2(.66,.75,-.75,.66)*roadXY;
 float aggregate=texture2D(map,gritUV*1.04).g;
 float asphaltVariation=texture2D(map,roadXY*vec2(.044,.018)).r;
 float crackWidth=abs(roadXY.x-4.8+.16*sin(.54*roadXY.y)+.08*sin(4.3*roadXY.y)+.21*aggregate);
 float tar=(1.-smoothstep(.007,.032,crackWidth))*smoothstep(.032,.15,asphaltVariation);
 diffuseColor.rgb*=clamp(.83+1.29*aggregate+.7*asphaltVariation,.76,1.36)-tar*.5;
 // Repairs, worn rubber, and the polished line through the bends.
 float travel=roadXY.y;
 float driftLine=abs(roadXY.x-1.6*sin(travel*.029)-.45*sin(travel*.12));
 float tread=exp(-pow(abs(driftLine-.84)*3.1,2.));
 float roadStain=smoothstep(.075,.21,mottling);
 float servicePatch=1.-smoothstep(.03,.065,abs(fract(travel/23.+.006*aggregate)-.3));
 float repair=smoothstep(.1,.8,servicePatch)*smoothstep(2.1,2.23,-roadXY.x)*smoothstep(-6.48,-6.32,roadXY.x);
 float joint=1.-smoothstep(.012,.036,abs(mod(travel+roadStain*.06+roadXY.x*.19,47.)-6.));
 diffuseColor.rgb*=1.08-.22*tread-.13*grooves-.35*joint-.29*repair+.08*roadStain;
 float dustEdge=smoothstep(.394,.502,lane+.18*grain);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.17,.145,.11),dustEdge*.27);
  diffuseColor.rgb*=1.-.24*seam;
  diffuseColor.rgb*=.80+grain*1.6-.23*grooves+.16*smoothstep(.43,.5,lane);
  `,
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `
  #include <roughnessmap_fragment>
  roughnessFactor=clamp(roughnessFactor-.115*grooves-.085*tread-.125*repair-.21*tar+grain*.8,.08,1.);roughnessFactor=mix(roughnessFactor,.065,pool);
  `,
      );
  };
  return material;
}
function mesaGeometry() {
  const points = [],
    uv = [],
    indices = [],
    random = rng(21),
    sides = 33;
  const profile = [
    [0, 1.3],
    [0.08, 1.03],
    [0.21, 0.9],
    [0.32, 0.93],
    [0.37, 0.78],
    [0.66, 0.74],
    [0.72, 0.69],
    [0.76, 0.75],
    [0.89, 0.71],
    [0.97, 0.68],
    [1, 0.61],
    [1.02, 0],
  ];
  for (let j = 0; j < profile.length; j++) {
    const [height, width] = profile[j];
    for (let i = 0; i <= sides; i++) {
      const a = (i / sides) * TAU,
        r =
          width * (1 + 0.1 * Math.sin(5 * a) + 0.06 * Math.sin(11 * a) + 0.025 * Math.cos(17 * a + j * 0.9));
      points.push(r * Math.cos(a), height + 0.012 * Math.sin(3 * a) + 0.004 * random(), r * Math.sin(a));
      uv.push((i / sides) * 4, height * 1.6);
      if (i < sides && j + 1 < profile.length) {
        const k = j * (sides + 1) + i;
        indices.push(k, k + sides + 1, k + 1, k + 1, k + sides + 1, k + sides + 2);
      }
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(points, 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}
