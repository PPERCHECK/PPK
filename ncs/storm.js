'use strict';
const climateNames = ['Авто', 'Сухо', 'Дождь', 'Ливень', 'Туман', 'Переменно'];
function skyMode() {
  return [9, 10].includes(prefs.track) ? 1 : prefs.climate || ([3, 6].includes(prefs.track) ? 2 : 1);
}
function weatherKey() {
  return skyMode() === ([3, 6].includes(prefs.track) ? 2 : 1) ? '' : 'sky' + skyMode() + '/';
}
const lightning = { value: 0 };
let lastThunder = -1;
function stormLight() {
  if (mode !== 'racing' || weatherFront.rain.value < 0.86 || sheltered()) {
    lightning.value = 0;
    lastThunder = sheltered() ? Math.floor(elapsed / 15) : -1;
    return;
  }
  if (modal) return;
  const cycle = Math.floor(elapsed / 15),
    phase = elapsed % 15;
  const peak = 4.2 + 1.6 * Math.sin(cycle * 7.1);
  const age = phase - peak;
  lightning.value = Math.exp(-Math.abs(age) * 4.7);
  if (age > 1.16 && lastThunder !== cycle) {
    lastThunder = cycle;
    soundCue('thunder', Math.sin(cycle * 2.7 + 0.86) * 0.77);
  }
}
const rainCoat = { value: 0 },
  stormClock = { value: 0 },
  stormPower = { value: 0 };
const headlamp = new T.SpotLight(0xfff2d2, 0, 49, 0.46, 0.74, 1.3);
scene.add(headlamp, headlamp.target);
function setupStorm() {
  const heavy = skyMode() === 3;
  rainCoat.value = route.wet ? 1 : 0;
  stormPower.value = heavy ? 1 : 0;
  scene.backgroundIntensity = heavy ? 0.43 : route.wet ? 0.86 : 1;
  if (skyMode() === 4) {
    scene.fog = new T.FogExp2(0x9caab5, 0.012);
    light.intensity = 0.78;
    hemi.intensity = 1.02;
    scene.backgroundIntensity = 0.72;
  }
  if (route.wet) {
    scene.fog = new T.FogExp2(heavy ? 0x71879f : 0xaca5b5, heavy ? 0.0064 : 0.003);
    if (!cloudVolume && route.zone !== 'neon') cloudDeck();
    light.color.set(heavy ? 0xb7d7ff : 0xffdac2);
    light.intensity = heavy ? 0.43 : 0.76;
    hemi.intensity = heavy ? 0.81 : 1;
  }
}
// Same basin centres and radii as in asphalt shader. Positions in metres.
function standingWater(c) {
  if (covered(c.s)) return 0;
  if (weatherFront.basins <= 0) return 0;
  const s = ((c.s % length) + length) % length;
  const i = Math.floor(s / 67);
  const distance = Math.hypot((s - i * 67 - 34) / 8.6, (c.d - 3.5 * Math.sin(i * 4.2 + 1)) / 2.25);
  return weatherFront.basins * clamp((1.1 - distance) * 3, 0, 1) * clamp((c.v - 12) / 32, 0, 1);
}
const sprayCount = 6 * 2 * 64,
  sprayPositions = new Float32Array(sprayCount * 3),
  sprayGeo = new T.BufferGeometry(),
  spraySeeds = Array.from({ length: sprayCount }, rng(745));
sprayGeo.setAttribute('position', new T.BufferAttribute(sprayPositions, 3).setUsage(T.DynamicDrawUsage));
sprayGeo.setAttribute('spraySeed', new T.Float32BufferAttribute(spraySeeds, 1));
const sprayCloud = new T.Points(
  sprayGeo,
  new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { cityRain: { value: 0 }, film: weatherFront.wetness },
    vertexShader: `attribute float spraySeed;varying float mist,seed;
 void main(){
   vec4 pos=modelViewMatrix*vec4(position,1.);
   seed=spraySeed;
   mist=smoothstep(1.7,5.,-pos.z)*(1.-smoothstep(18.,74.,-pos.z));
   gl_Position=projectionMatrix*pos;
   gl_PointSize=clamp(mix(135.,730.,seed)/max(1.,-pos.z),1.,156.);
 }`,
    fragmentShader: `varying float mist,seed;
 uniform float cityRain,film;
 void main(){
   vec2 p=gl_PointCoord-.5;
   float grain=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.005837))+seed));
   float opacity=mix(.14,.047,seed)*(.5+grain)*mist*exp(-dot(p,p)*21.);
   vec3 tint=mix(vec3(.59,.68,.77),vec3(.29,.38,.54),cityRain);
   gl_FragColor=vec4(tint,opacity*film);
   #include <colorspace_fragment>
 }`,
  }),
);
sprayCloud.frustumCulled = false;
scene.add(sprayCloud);
function stormFrame(dt) {
  tunnelFrame(dt);
  stormLight();
  const active =
    mode !== 'garage' &&
    (dusk.amount.value > 0.08 ||
      route.wet ||
      skyMode() === 4 ||
      route.zone === 'neon' ||
      route.zone === 'luna' ||
      jovian());
  headlamp.visible = active;
  sprayCloud.visible = active && weatherFront.wetness.value > 0.055 && !sheltered();
  if (!active) return;
  if (modal && modal !== 'replay') return;
  stormClock.value += dt;
  headlamp.position.copy(viewpointCar().o.localToWorld(new T.Vector3(0, 0.72, 2.4)));
  headlamp.target.position.copy(viewpointCar().o.localToWorld(new T.Vector3(0, -0.55, 15)));
  const dark = dusk.amount.value;
  const standard = skyMode() === 5 ? 142 * weatherFront.rain.value : skyMode() === 3 ? 142 : 77;
  headlamp.intensity =
    mode === 'garage' ? 0 : route.wet || skyMode() === 4 || !customSky() ? standard + dark * 48 : dark * 168;
  sprayCloud.material.uniforms.cityRain.value = route.zone === 'neon' ? 1 : 0;
  let n = 0;
  for (const c of cars) {
    if (covered(c.s) || c.v < 6 || n >= sprayCount || c.o.position.distanceTo(camera.position) > 76) continue;
    const speed = clamp(c.v / 54, 0, 1),
      surge = standingWater(c),
      width = (0.3 + surge) * speed;
    for (let j = 0; j < 128; j++) {
      const u = (stormClock.value * 2.7 + j / 128) % 1,
        sign = j % 2 ? 1 : -1;
      const r = spraySeeds[n],
        dist = u * (3.4 + speed * 7);
      if (covered(c.s + c.runout - 1.6 - dist)) continue;
      const a = at(
        c.s + c.runout - 1.6 - dist,
        c.d -
          c.sideV * u * 0.15 +
          sign *
            (0.83 + width * u * (1 + 4 * r) + (spraySeeds[(n + 13) % sprayCount] - 0.5) * (0.21 + u * 1.14)),
      );
      sprayPositions.set(
        [
          a.x,
          a.y +
            0.11 +
            (0.3 + r) *
              speed *
              (1.1 + surge) *
              Math.sin(u * 2.8) *
              (0.28 + spraySeeds[(n + 17) % sprayCount]),
          a.z,
        ],
        n++ * 3,
      );
    }
  }
  sprayGeo.setDrawRange(0, n);
  sprayGeo.attributes.position.needsUpdate = true;
}
function circuitLights(put) {
  const points = [],
    colors = [];
  const fixtures = new T.MeshBasicMaterial({ color: 0xfff5dd });
  const bulbs = [];
  for (let s = 12; s < length - 5; s += 36) {
    if (covered(s)) continue;
    const side = Math.floor(s / 36) % 2 ? 1 : -1,
      base = at(s, side * 10.4),
      top = at(s, side * 8.95),
      q = at(s, side * 7.7);
    put(cylinder, base.x, base.y + 3.9, base.z, 0.075, 8.2, 0.075, 0x354557);
    put(box, base.x, base.y + 0.63, base.z, 0.36, 1.48, 0.36, 0x69717a, 0, base.yaw);
    put(box, top.x, top.y + 7.94, top.z, 3.04, 0.105, 0.11, 0x3e4f60, 0, base.yaw);
    put(box, q.x, q.y + 7.91, q.z, 0.94, 0.18, 0.47, 0x263344, 0, base.yaw);
    bulbs.push(
      new T.Matrix4()
        .makeRotationY(q.yaw)
        .scale(new T.Vector3(0.84, 0.065, 0.41))
        .setPosition(q.x, q.y + 7.8, q.z),
    );
    points.push(q.x, q.y + 7.72, q.z);
    colors.push(1, 0.83, 0.57);
  }
  const lamps = new T.InstancedMesh(box, fixtures, bulbs.length);
  lamps.userData.reflectNature = true;
  fixtures.onBeforeCompile = (shader) => {
    shader.uniforms.streetNight = dusk.amount;
    shader.fragmentShader =
      'uniform float streetNight;\n' +
      shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        'outgoingLight+=vec3(4.,2.,.69)*streetNight;\n#include <opaque_fragment>',
      );
  };
  bulbs.forEach((m, i) => lamps.setMatrixAt(i, m));
  landGroup.add(lamps);
  for (let s = 3; s < length; s += 9)
    for (let side of [-1, 1]) {
      const q = at(s, side * 7.09);
      put(box, q.x, q.y + 0.057, q.z, 0.13, 0.06, 0.22, 0xead8b4, -Math.atan(q.grade), q.yaw);
      points.push(q.x, q.y + 0.092, q.z);
      colors.push(...(side === 1 ? [0.96, 0.28, 0.09] : [0.48, 0.79, 1]));
    }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.Float32BufferAttribute(points, 3));
  geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  landGroup.add(
    new T.Points(
      geometry,
      new T.ShaderMaterial({
        vertexColors: true,
        transparent: true,
        blending: T.AdditiveBlending,
        depthWrite: false,
        uniforms: { streetNight: dusk.amount },
        vertexShader: `uniform float streetNight;varying vec3 tint; varying float intensity;
 void main(){vec4 pos=modelViewMatrix*vec4(position,1.);tint=color;float lamp=step(.73,color.g)*step(.9,color.r);
 intensity=(1.-smoothstep(60.,260.,-pos.z))*mix(${route.wet ? '1.' : '.24'},1.38,streetNight);
 gl_Position=projectionMatrix*pos;gl_PointSize=clamp((lamp*2300.+175.)/max(1.,-pos.z),4.,160.);}`,
        fragmentShader: `varying vec3 tint;varying float intensity;
 void main(){vec2 p=gl_PointCoord-.5;float r=length(p);
 gl_FragColor=vec4(tint,intensity*(exp(-r*10.)*.7+exp(-r*42.)+exp(-abs(p.y)*105.-abs(p.x)*9.)*.46));}`,
      }),
    ),
  );
}
function cloudDeck() {
  const random = rng(54);
  const tex = new T.DataTexture(
    Uint8Array.from({ length: 256 * 256 }, () => random() * 256),
    256,
    256,
    T.RedFormat,
  );
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.magFilter = tex.minFilter = T.LinearFilter;
  tex.needsUpdate = true;
  const material = new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    uniforms: {
      flash: lightning,
      storm: stormPower,
      map: { value: tex },
      clock: stormClock,
      haze: { value: scene.fog.color },
    },
    vertexShader: `varying vec3 dir;
 void main(){dir=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}`,
    fragmentShader: `varying vec3 dir;uniform sampler2D map;uniform float clock;uniform vec3 haze;uniform float storm,flash;
 float f(vec2 p){
 float v=0.,amp=.54;
 for(int k=0;k<7;k++){v+=amp*texture2D(map,p/256.).r;p=mat2(1.63,-1.24,1.24,1.63)*p+13.;amp*=.52;}
 return v;
 }
 void main(){vec3 n=normalize(dir);vec2 p=n.xz*1.72/max(.05,n.y+.056)+vec2(clock*.042,0.);
 float cover=f(p);float edge=f(p+vec2(.11,.12));
 float shine=pow(max(0.,dot(n,normalize(vec3(.32,.23,.88)))),6.);
 vec3 sky=mix(vec3(.026,.05,.091),vec3(.48,.60,.69),smoothstep(.24,.83,cover));
 sky+=vec3(.49,.39,.30)*shine*smoothstep(.35,.68,cover);
 sky+=vec3((cover-edge)*.42);sky*=.79;sky=mix(sky*vec3(1.11,1.03,1.13)+vec3(.39,.21,.115)*shine,sky,storm);
 sky+=flash*vec3(.48,.65,1.)*pow(max(0.,cover),1.6);
 gl_FragColor=vec4(mix(haze,sky,smoothstep(.005,.235,n.y)),1.);
 #include <colorspace_fragment>
 }`,
  });
  material.map = tex;
  const dome = mesh(new T.SphereGeometry(1600, 48, 32), material, landGroup);
  dome.frustumCulled = false;
  dome.renderOrder = -5;
}
function enamel(tint) {
  const paint = mat(tint, { map: photo('worn_asphalt_Diffuse', 1), roughness: route.wet ? 0.28 : 0.68 });
  paint.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <map_fragment>',
      `
 vec2 coord=vMapUv*vec2(.09,6.);
 float grit=texture2D(map,coord).r;
 float scar=texture2D(map,coord*4.3).r;
 float edge=abs(vMapUv.x-.5);
 float wear=smoothstep(.34,.52,edge+scar*.5);
 diffuseColor.rgb*=clamp(.65+grit*2.+scar*.73,.52,1.06)*(1.-.36*wear);
 `,
    );
  };
  return paint;
}
