'use strict';
// One face per frame during ordinary driving. A new circuit or a recovery needs a complete capture.
const trackCube = new T.WebGLCubeRenderTarget(512, {
  generateMipmaps: true,
  minFilter: T.LinearMipmapLinearFilter,
});
const trackProbe = new T.CubeCamera(0.32, 1750, trackCube);
const roadLight = { value: trackCube.texture },
  reflectionWeight = { value: 0 };
let lastCapture = 0,
  probePass = 0;
let lastCircuit = null,
  lastVehicle = null,
  nextPair = 0;
function liveReflections() {
  const focusCar = viewpointCar();
  reflectionWeight.value = 0;
  diffuseProbe.disable();
  if (prefs.quality !== 2 || startup.assets) return;
  if (mode === 'garage') {
    if (!el('showroom').hidden && probeScene === landGroup) {
      roadLight.value = probeTarget.texture;
      diffuseProbe.refresh(probeTarget.texture, probe.position);
      reflectionWeight.value = 0.8;
    }
    return;
  }
  roadLight.value = trackCube.texture;
  const fresh =
    lastCircuit !== landGroup ||
    lastVehicle !== focusCar ||
    trackProbe.position.distanceTo(focusCar.o.position) > 30;
  const now = performance.now();
  const stationary =
    Math.hypot(trackProbe.position.x - focusCar.o.position.x, trackProbe.position.z - focusCar.o.position.z) <
    0.36;
  if (
    !fresh &&
    ((modal && modal !== 'replay') ||
      (stationary && now - lastCapture < 120) ||
      ++probePass % renderBudget.interval() !== 0)
  ) {
    reflectionWeight.value = 1;
    diffuseProbe.resume();
    return;
  }
  lastCapture = now;
  const objects = [
    ...landGroup.children.filter((o) => o.userData.probeSkip),
    ...cars
      .filter((c) => c === focusCar || c.o.position.distanceToSquared(focusCar.o.position) > 30 ** 2)
      .map((c) => c.o),
    ghost,
    rain,
    sprayCloud,
    dust,
    skids,
  ].filter(Boolean);
  const visible = objects.map((o) => o.visible);
  const original = renderer.getRenderTarget(),
    shadows = renderer.shadowMap.autoUpdate;
  try {
    renderer.shadowMap.autoUpdate = false;
    objects.forEach((o) => (o.visible = false));
    // Nearby rivals are included in the live reflection. Their own environment
    // sampler must not point at the cubemap currently being written.
    roadLight.value = probeTarget.texture;
    trackProbe.position.copy(focusCar.o.position);
    trackProbe.position.y += 1.17;
    if (fresh) {
      trackProbe.update(renderer, scene);
      lastCircuit = landGroup;
      lastVehicle = focusCar;
      nextPair = 0;
    } else {
      trackProbe.updateMatrixWorld(true);
      // The visible horizon changes faster than the ground and zenith.
      const face = [0, 4, 1, 5, 2, 0, 4, 1, 5, 3][nextPair];
      renderer.setRenderTarget(trackCube, face);
      renderer.render(scene, trackProbe.children[face]);
      nextPair = (nextPair + 1) % 10;
    }
  } finally {
    renderer.setRenderTarget(original);
    renderer.shadowMap.autoUpdate = shadows;
    trackCube.texture.generateMipmaps = true;
    roadLight.value = trackCube.texture;
    objects.forEach((o, i) => (o.visible = visible[i]));
  }
  diffuseProbe.refresh(trackCube.texture, trackProbe.position, fresh);
  reflectionWeight.value = 1;
}
function lacquerReflection(shader, windowOnly = false) {
  diffuseProbe.bind(shader);
  shader.uniforms.streetSky = roadLight;
  shader.uniforms.reflectLevel = reflectionWeight;
  shader.uniforms.lensSurface = { value: windowOnly ? 1 : 0 };
  shader.fragmentShader =
    'uniform samplerCube streetSky; uniform float reflectLevel,lensSurface;\n' +
    shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `
 if(reflectLevel>.01){
 vec3 nView=normalize(normal);
 vec3 rayView=normalize(vViewPosition);
 float edgeCoat=pow(1.-clamp(dot(nView,rayView),0.,1.),4.);
 vec3 dirWorld=inverseTransformDirection(reflect(-rayView,nView),viewMatrix);
 vec3 skyCar=textureCube(streetSky,dirWorld,.32+roughnessFactor*2.7).rgb;
 float specularMask=1.-smoothstep(.35,.9,roughnessFactor);
 // Tinted metallic base underneath a neutral dielectric top coat.
 float graz=1.-clamp(dot(nView,rayView),0.,1.);
 float reflectivity=mix(.084+.47*edgeCoat,.34+.43*edgeCoat,lensSurface);
 vec3 pigment=diffuseColor.rgb;
 float chroma=max(pigment.r,max(pigment.g,pigment.b));
 vec3 irradiance=ambientAt(inverseTransformDirection(nView,viewMatrix));
 // Image based local bounce. The capture is refreshed as the car passes through shade and tunnels.
 vec3 here=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
 float localFade=1.-smoothstep(10.,40.,length(here-originLight));
 float amount=localFade*reflectLevel*probeGain;
 outgoingLight+=irradiance*pigment*amount*.54*(1.-lensSurface);
 outgoingLight+=irradiance*amount*.045*edgeCoat;
 vec3 pearl=pigment/max(chroma,.02);
 vec3 flakeLight=textureCube(streetSky,dirWorld,3.8).rgb;
 outgoingLight+=flakeLight*pearl*pow(graz,1.4)*.26*specularMask*(1.-lensSurface)*reflectLevel;
 outgoingLight*=mix(vec3(1.),vec3(.73,.88,.96),lensSurface*(1.-graz));
 skyCar*=1.+.38*smoothstep(.35,1.,max(max(skyCar.r,skyCar.g),skyCar.b));
 outgoingLight=mix(outgoingLight,skyCar,reflectivity*reflectLevel*specularMask);
 }
 #include <opaque_fragment>`,
    );
}
function tyreSurface(rally) {
  const key = rally ? 'rally tread' : 'street tread';
  let pattern = textures.get(key);
  if (!pattern) {
    const c = document.createElement('canvas');
    c.width = 2048;
    c.height = 512;
    const g = c.getContext('2d');
    const r = rng(476);
    g.fillStyle = '#898989';
    g.fillRect(0, 0, c.width, c.height);
    for (let i = 0; i < 60000; i++) {
      g.fillStyle = r() > 0.5 ? '#ffffff24' : '#0505052c';
      g.fillRect(r() * 2048, r() * 512, 1 + r() * 2, 1.5);
    }
    for (let y of [168, 200, 248, 292, 325]) {
      g.fillStyle = '#252525';
      g.fillRect(0, y, 2048, rally ? 8 : 4);
      g.fillStyle = '#b2b2b2';
      g.fillRect(0, y + 6, 2048, 2);
    }
    const step = rally ? 64 : 32;
    for (let x = -64; x < 2100; x += step)
      for (let s of [-1, 1]) {
        g.beginPath();
        g.moveTo(x, 245);
        g.lineTo(x + step * 0.67, 245 + s * 53);
        g.lineTo(x + step * 0.44, 245 + s * 82);
        g.lineTo(x + step, 245 + s * 116);
        g.lineWidth = rally ? 10 : 4;
        g.strokeStyle = '#393939';
        g.stroke();
      }
    g.fillStyle = '#dddddd';
    g.font = 'bold 22px Arial';
    g.textAlign = 'center';
    for (let i = 0; i < 4; i++) {
      g.fillText(rally ? 'NCS     GRAVEL    R18' : 'NCS     SPORT     ZR20', 256 + 512 * i, 448);
      g.fillText('RADIAL   •   295 / 35', 256 + 512 * i, 83);
    }
    pattern = new T.CanvasTexture(c);
    pattern.anisotropy = 16;
    pattern.wrapS = T.RepeatWrapping;
    textures.set(key, pattern);
  }
  return mat(route.wet ? 0x1e2228 : 0x292b2e, {
    roughness: route.wet ? 0.49 : 0.78,
    bumpMap: pattern,
    bumpScale: 0.006,
    map: pattern,
    side: T.DoubleSide,
  });
}
function carbonFinish() {
  let weave = textures.get('twill');
  if (!weave) {
    const pixels = new Uint8Array(128 * 128 * 4);
    for (let y = 0; y < 128; y++)
      for (let x = 0; x < 128; x++) {
        const across = ((x >> 3) + (y >> 3)) % 4 < 2,
          n = across ? x : y;
        const a = (across ? 135 : 68) + 26 * Math.sin(n * 0.7854) + 13 * (n % 2);
        pixels.set([a, a, a, 255], 4 * (y * 128 + x));
      }
    weave = new T.DataTexture(pixels, 128, 128);
    weave.magFilter = T.LinearFilter;
    weave.minFilter = T.LinearMipmapLinearFilter;
    weave.generateMipmaps = true;
    weave.wrapS = weave.wrapT = T.RepeatWrapping;
    weave.needsUpdate = true;
    textures.set('twill', weave);
  }
  const m = mat(0x282e37, { roughness: 0.31, metalness: 0.43 });
  m.onBeforeCompile = (shader) => {
    shader.uniforms.twill = { value: weave };
    shader.vertexShader =
      'varying vec3 partPos;\n' +
      shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\npartPos=position;');
    shader.fragmentShader =
      'varying vec3 partPos;uniform sampler2D twill;\n' +
      shader.fragmentShader.replace(
        '#include <map_fragment>',
        `
 #include <map_fragment>
 vec2 coords=partPos.xz+partPos.y*vec2(.8,.94);
 diffuseColor.rgb*=.39+texture2D(twill,coords*11.).r*1.35;
 `,
      );
  };
  return m;
}
function sportVinyl(shader, id) {
  const design = bodyStyle(id).vinyl;
  shader.uniforms.designNCS = { value: design };
  shader.vertexShader =
    'varying vec3 decalPos;\n' +
    shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n decalPos=position;');
  shader.fragmentShader =
    'varying vec3 decalPos;uniform float designNCS;\n' +
    shader.fragmentShader.replace(
      '#include <color_fragment>',
      `
 #include <color_fragment>
 if(designNCS>3.5){
   float stripeX=abs(decalPos.x);
   float hood=smoothstep(.43,.64,decalPos.y);
   float f=max(fwidth(stripeX),.001);
   vec2 squares=decalPos.xz*9.;
   float checker=mod(floor(squares.x)+floor(squares.y),2.);
   checker=mix(checker,.5,smoothstep(.25,.85,length(fwidth(squares))));
   vec3 gold=mix(vec3(.86,.34,.027),vec3(1.,.79,.28),smoothstep(.0,.48,stripeX));
   float flank=abs(decalPos.y-.49-.09*sin(decalPos.z*2.7));
   float sash=(1.-smoothstep(.052,.069,flank))*smoothstep(.68,.84,stripeX);
   diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.009,.012,.017),gold,checker),hood*(1.-smoothstep(.221-f,.221+f,stripeX)));
   diffuseColor.rgb=mix(diffuseColor.rgb,gold,max(sash,hood*(1.-smoothstep(.014-f,.014+f,abs(stripeX-.262)))));
 }else if(designNCS>.5){
 float offset=designNCS>2.5?.24:0.;
 float sx=abs(decalPos.x-offset);
 float aa=max(.001,fwidth(decalPos.x));
 float stripe=1.-smoothstep(.067-aa,.067+aa,abs(sx-.094));
 float pin=1.-smoothstep(.008-aa,.008+aa,abs(sx-.185));
 vec3 baseVinyl=designNCS<1.5?vec3(.82,.83,.8):vec3(.008,.011,.016);
 vec3 pinColor=designNCS>2.5?vec3(.98,.20,.025):baseVinyl;
 float hood=smoothstep(.43,.64,decalPos.y);
 diffuseColor.rgb=mix(diffuseColor.rgb,baseVinyl,hood*stripe);
 diffuseColor.rgb=mix(diffuseColor.rgb,pinColor,hood*pin);
 }
 `,
    );
  wrapDesign(shader, id);
}
// Sample the door skin separately on each side so the trim follows the original mesh.
function sillTrim(p, body, id, axles, height, carbon, chrome) {
  const { line, panel } = coachwork(p),
    ray = new T.Raycaster();
  const memory = (body.geometry.userData.trimFit ??= new Map());
  const sorted = axles.map((x) => x[1]).sort((a, b) => a - b);
  const aft = sorted[0] + 0.5,
    fore = sorted[1] - 0.5;
  if (!(fore > aft)) return;
  for (let side of [-1, 1]) {
    const flank = (y, z, delta = 0.006) => {
      const key = [side, y, z].join('/');
      if (!memory.has(key)) {
        ray.set(new T.Vector3(side * 3, y, z), new T.Vector3(-side, 0, 0));
        const hit = ray.intersectObject(body, false)[0];
        memory.set(key, Math.max(0.715, Math.abs(hit?.point.x ?? 0.77)));
      }
      return [side * (memory.get(key) + delta), y, z];
    };
    const profile = Array.from({ length: 31 }, (_, i) => flank(0.25, mix(aft, fore, i / 30), 0.028));
    panel(carbon, 30, 3, (u, v) => {
      const [x, y, z] = profile[Math.round(u * 30)];
      return [x + side * (0.04 - 0.07 * v), 0.125 + 0.1 * v + 0.042 * (2 * u - 1) ** 6, z];
    });
    line(
      carbon,
      0.013,
      profile.map(([x, y, z], i) => [x + side * 0.043, 0.129 + 0.042 * (i / 15 - 1) ** 6, z]),
    );
    const belt = height * [0, 0.547, 0.579, 0.613, 0.553, 0.558, 0.55, 0.548, 0.585][id];
    for (let k of [0.18, 0.872]) {
      const path = [];
      for (let i = 0; i < 19; i++) {
        let t = i / 18,
          y = mix(belt, 0.245, t),
          z = mix(aft, fore, k - 0.069 * Math.sin(t * 2.7));
        path.push(flank(y, z, 0.003));
      }
      line(carbon, 0.0046, path);
    }
    const grip = Array.from({ length: 10 }, (_, i) =>
      flank(belt - 0.057, mix(aft, fore, 0.205) + i * 0.018, 0.009),
    );
    line(carbon, 0.017, grip);
    line(
      chrome,
      0.005,
      grip.map(([x, y, z]) => [x + side * 0.015, y + 0.006, z]),
    );
  }
}
const breezeTime = { value: 0 };
function animateFoliage(shader) {
  shader.uniforms.gustPhase = breezeTime;
  shader.uniforms.heavyWind = stormPower;
  shader.vertexShader =
    'uniform float gustPhase,heavyWind; varying float leafTone;\n' +
    shader.vertexShader.replace(
      '#include <begin_vertex>',
      `
 #include <begin_vertex>
 vec2 origin=instanceMatrix[3].xz;
 float sizeY=length(instanceMatrix[1].xyz);
 float phase=dot(origin,vec2(.19,.084));
 float sway=(sin(phase+gustPhase*1.72)+.42*sin(phase*1.9+gustPhase*3.1))*(.035+.053*heavyWind);
 float heightMask=position.y*position.y;
 transformed.x+=heightMask*sway*mix(1.,.26,smoothstep(2.,6.,sizeY));
 leafTone=(.58+.52*smoothstep(.0,.63,position.y))*(.93+.14*sin(phase*2.7));
 `,
    );
  shader.fragmentShader =
    'varying float leafTone;\n' +
    shader.fragmentShader.replace(
      '#include <map_fragment>',
      `
 #include <map_fragment>
 diffuseColor.rgb*=leafTone;
 `,
    );
}
