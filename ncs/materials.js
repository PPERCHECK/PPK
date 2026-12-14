'use strict';
// Coordinates are fractions of the original model length measured from its centre.
// Rear glass, windshield and belt line are fitted separately for each silhouette.
const glazingProfiles = [
  [-0.365, -0.142, 0.055, 0.224, 0.695],
  [-0.477, -0.398, 0.064, 0.216, 0.644],
  [-0.36, -0.126, 0.081, 0.302, 0.68],
  [-0.341, -0.152, 0.046, 0.202, 0.695],
  [-0.361, -0.202, 0.034, 0.195, 0.676],
  [-0.342, -0.201, 0.049, 0.204, 0.701],
  [-0.344, -0.135, 0.059, 0.236, 0.672],
  [-0.353, -0.245, 0.071, 0.203, 0.626],
  [-0.325, -0.139, 0.053, 0.262, 0.686],
];
function installGlass(shader, id, width, height, depth) {
  const [backA, backB, frontA, frontB, belt] = glazingProfiles[id];
  shader.uniforms.rainCoat = rainCoat;
  shader.uniforms.skyGlass = { value: scene.background };
  shader.uniforms.glassSize = { value: new T.Vector3(width, height, depth) };
  shader.uniforms.glassFit = { value: new T.Vector4(backA, backB, frontA, frontB) };
  shader.uniforms.beltHeight = { value: belt };
  shader.vertexShader =
    'varying vec3 localPanel;varying vec3 glassWorld;varying vec3 panelNormal;\n' +
    shader.vertexShader.replace(
      '#include <begin_vertex>',
      `
 #include <begin_vertex>
 localPanel=position;
 glassWorld=(modelMatrix*vec4(position,1.)).xyz;
 panelNormal=mat3(modelMatrix)*normal;
 `,
    );
  shader.fragmentShader =
    `varying vec3 localPanel;varying vec3 glassWorld;varying vec3 panelNormal;
 uniform sampler2D skyGlass;
 uniform vec3 glassSize;
 uniform vec4 glassFit;
 uniform float beltHeight;uniform float rainCoat;
 ` +
    shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `
 vec3 eye=normalize(cameraPosition-glassWorld);
 vec3 face=normalize(panelNormal);
 float nearCar=1.-smoothstep(4.,15.,length(cameraPosition-glassWorld));
 vec2 panelUV=localPanel.xz+localPanel.y*vec2(.55,.78);
 float flakes=fract(sin(dot(floor(panelUV*550.),vec2(16.34,67.1)))*4667.);
 outgoingLight+=nearCar*pow(flakes,9.)*.011*smoothstep(.04,.32,length(diffuseColor.rgb));
 vec3 pGlass=localPanel/glassSize;
 float gx=abs(pGlass.x);
 float gz=pGlass.z;
 float gy=pGlass.y;
 float rearFraction=(gz-glassFit.x)/(glassFit.y-glassFit.x);
 float frontFraction=(gz-glassFit.z)/(glassFit.w-glassFit.z);
 float rearEdge=min(min(rearFraction,1.-rearFraction)*.23,.338-.066*rearFraction-gx);
 float frontEdge=min(min(frontFraction,1.-frontFraction)*.23,.287+.091*frontFraction-gx);
 float windEdge=max(rearEdge,frontEdge);
 windEdge=min(windEdge,gy-beltHeight+.015);
 float sideLeft=max(glassFit.x+.08,glassFit.y-.058)+(gy-beltHeight)*.29;
 float sideRight=glassFit.w-.024-(gy-beltHeight)*.61;
 float sideEdge=min(min(gz-sideLeft,sideRight-gz),min(gy-beltHeight-.047*abs(gz),.944-gy));
 sideEdge=min(sideEdge,gx-.319);
 sideEdge=min(sideEdge,abs(gz+.072)-.009);
 float outline=max(windEdge,sideEdge);
 if(outline>-.006){
  vec3 norm=normalize(panelNormal);
  vec3 eyeRay=normalize(cameraPosition-glassWorld);
  float grazing=pow(1.-clamp(dot(norm,eyeRay),0.,1.),3.);
  vec3 reflected=reflect(-eyeRay,norm);
  vec2 sphereUV=vec2(atan(reflected.z,reflected.x)*.15915494+.5,asin(clamp(reflected.y,-1.,1.))*.31830989+.5);
  vec3 skyLight=texture2D(skyGlass,sphereUV,1.5).rgb;
  skyLight=mix(skyLight,textureCube(streetSky,reflected,1.3).rgb,reflectLevel*.8);
  vec3 windowColor=vec3(.008,.018,.026)+skyLight*vec3(.16,.23,.29)*(.64+grazing*1.72);
  if(rearEdge>0.)windowColor+=.013*pow(abs(cos(rearFraction*39.27)),40.);
  vec3 seal=vec3(.009,.011,.014);
  outgoingLight=mix(outgoingLight,mix(seal,windowColor,smoothstep(.001,.005,outline)),smoothstep(-.006,-.003,outline));
 }
 if(rainCoat>.5 && nearCar>.01){
 vec2 uvDrop=panelUV*36.;
 vec2 cellDrop=floor(uvDrop);
 vec2 wobble=fract(sin(vec2(dot(cellDrop,vec2(15.,61.)),dot(cellDrop,vec2(89.,31.))))*1492.);
 vec2 bead=(fract(uvDrop)-.5+(wobble-.5)*.64)*vec2(1.,.85);
 float radius=.045+.12*wobble.x;
 float aa=min(.14,fwidth(bead.x)*.5);
 float cover=1.-smoothstep(radius-aa,radius+aa+.001,length(bead));
 outgoingLight=mix(outgoingLight,outgoingLight*.51+vec3(.39,.5,.61)*smoothstep(-.05,.08,bead.y),cover*nearCar*.48*(1.-smoothstep(.06,.18,aa)));
 }
 #include <opaque_fragment>
 `,
    );
}
function terrainMaterial(id) {
  const maps = ['rocky_terrain_02_Diffuse', 'forest_ground_05_Diffuse', 'sandy_gravel_02_Diffuse'];
  const map = photo(maps[id], 121);
  const material = mat(0xffffff, {
    vertexColors: true,
    map,
    bumpMap: map,
    bumpScale: 0.117,
    roughness: route.wet ? 0.65 : 0.93,
  });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.soaked = rainCoat;
    shader.uniforms.secondarySoil = { value: photo('aerial_rocks_04_Diffuse', 1) };
    shader.fragmentShader =
      'uniform sampler2D secondarySoil;uniform float soaked;\n' +
      shader.fragmentShader.replace(
        '#include <map_fragment>',
        `
  #include <map_fragment>
  vec2 uvLand=vMapUv;
  vec3 detail=texture2D(secondarySoil,uvLand*.43).rgb;
  float change=smoothstep(.03,.34,texture2D(secondarySoil,uvLand*.079).r);
  diffuseColor.rgb=mix(diffuseColor.rgb,detail*vec3(1.02,.97,.94),change*.38);
  float gravel=texture2D(secondarySoil,mat2(2.24,1.27,-1.27,2.24)*uvLand).g;
 float damp=soaked*smoothstep(.04,.31,texture2D(secondarySoil,uvLand*.29).g);
 diffuseColor.rgb*=(.80+.20*change+gravel*.72)*(1.-.39*damp);
  `,
      );
  };
  return material;
}
// Group the detailed shoulders into short, independently culled sections.
function shoulderDetails(id) {
  const rand = rng(route.seed + 894);
  const gravel = new T.DodecahedronGeometry(1, 0);
  const flower = new T.IcosahedronGeometry(1, 0);
  const stalk = new T.CylinderGeometry(0.44, 1, 1, 4);
  const pebbles = [0x7d6855, 0xa88e72, 0x64584d, 0xcbbb98];
  const blooms = id === 1 ? [0xa393ff, 0xdedaff, 0xffd166] : [0xffc441, 0xffe6a1, 0xe54c21];
  const material = new T.MeshStandardMaterial({ roughness: 0.93 });
  const obj = new T.Object3D();
  for (let start = 0; start < length; start += 85) {
    const groups = new Map();
    function add(geo, x, y, z, w, h, d, tint) {
      if (!groups.has(geo)) groups.set(geo, []);
      obj.position.set(x, y, z);
      obj.rotation.set(geo === stalk ? 0 : rand() * 0.28, rand() * TAU, geo === flower ? rand() * 0.7 : 0);
      obj.scale.set(w, h, d);
      obj.updateMatrix();
      groups.get(geo).push([obj.matrix.clone(), new T.Color(tint).multiplyScalar(0.76 + 0.46 * rand())]);
    }
    for (let s = start; s < Math.min(length, start + 85); s += 0.53) {
      const side = rand() < 0.5 ? -1 : 1;
      const a = at(s, side * (7.54 + rand() * 1.55));
      for (let j = 0; j < 4; j++) {
        const r = 0.015 + rand() ** 3 * 0.068;
        add(
          gravel,
          a.x + rand() * 0.32 - 0.16,
          a.y - 0.041,
          a.z + rand() * 0.28 - 0.14,
          r,
          r * 0.49,
          r * 0.79,
          pebbles[j],
        );
      }
      if (rand() > (id === 2 ? 0.07 : 0.31)) continue;
      const tint = blooms[Math.floor(rand() * 3)];
      for (let j = 0; j < 9; j++) {
        const b = at(s + rand() * 1.72, side * (8.87 + rand() * 0.32));
        const h = 0.14 + rand() * 0.39,
          r = 0.032 + rand() * 0.04;
        add(stalk, b.x, b.y + h * 0.5 - 0.065, b.z, 0.012, h, 0.012, 0x64752d);
        add(flower, b.x, b.y + h - 0.064, b.z, r, r * 0.45, r, tint);
      }
    }
    groups.forEach((list, geo) => {
      const batch = new T.InstancedMesh(geo, material, list.length);
      list.forEach(([mx, color], i) => {
        batch.setMatrixAt(i, mx);
        batch.setColorAt(i, color);
      });
      batch.receiveShadow = true;
      batch.userData.shoulder = start + 42.5;
      batch.userData.probeSkip = true;
      batch.castShadow = geo !== gravel;
      landGroup.add(batch);
    });
  }
}
function roadsideGrass(id, ground) {
  const random = rng(route.seed + 114),
    pos = [],
    colors = [],
    indices = [];
  const base = new T.Color(id === 1 ? 0x374829 : id === 2 ? 0x886239 : 0x696230);
  const tip = new T.Color(id === 1 ? 0x91a260 : id === 2 ? 0xd4b275 : 0xc2b367);
  for (let s = 0; s < length; s += 0.23) {
    for (const side of [-1, 1]) {
      const off = 9.36 + random() * 3.6,
        a = at(s, off * side);
      const y = ground(a.x, a.z) - 0.04;
      const h = (0.49 + random() * 0.68) * (id === 2 ? 0.76 : 1);
      const tint = 0.7 + random() * 0.56;
      for (let j = 0; j < 7; j++) {
        const x = a.x + random() * 0.58 - 0.29,
          z = a.z + random() * 0.58 - 0.29,
          theta = random() * TAU;
        const dx = Math.cos(theta) * 0.043,
          dz = Math.sin(theta) * 0.043,
          k = pos.length / 3;
        pos.push(
          x - dx,
          y,
          z - dz,
          x + dx,
          y,
          z + dz,
          x + 0.09 + random() * 0.13,
          y + h * (0.6 + random() * 0.44),
          z + random() * 0.14,
        );
        indices.push(k, k + 1, k + 2);
        for (const c of [base, base, tip]) colors.push(c.r * tint, c.g * tint, c.b * tint);
      }
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  const stems = mesh(g, new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }), landGroup);
  const flex = new Float32Array(pos.length / 3);
  for (let i = 2; i < flex.length; i += 3) flex[i] = 1;
  g.setAttribute('flex', new T.BufferAttribute(flex, 1));
  stems.material.onBeforeCompile = (shader) => {
    shader.uniforms.gustPhase = breezeTime;
    shader.uniforms.heavyWind = stormPower;
    shader.vertexShader =
      'uniform float gustPhase,heavyWind;attribute float flex;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
 #include <begin_vertex>
 float gust=sin(.19*position.x+.084*position.z+1.72*gustPhase);
 transformed.x+=flex*(.085+.14*heavyWind)*gust;
 transformed.z+=flex*.053*cos(2.4*gustPhase+position.x);
 `,
      );
  };
  stems.receiveShadow = true;
  stems.userData.probeSkip = true;
  clusterLandscape(stems, Math.ceil(length / 95));
}
// A local tangent plane approximates the wet pavement immediately around the camera.
const reflectedCamera = new T.PerspectiveCamera();
const reflectionTarget = new T.WebGLRenderTarget(1536, 864, {
  minFilter: T.LinearFilter,
  magFilter: T.LinearFilter,
});
const reflectionMatrix = new T.Matrix4(),
  wetEnabled = { value: 0 };
const mirrorNormal = new T.Vector3(),
  mirrorCenter = new T.Vector3(),
  forwardPoint = new T.Vector3();
function reflectedVehicles() {
  wetEnabled.value = 0;
  if (
    !route.wet ||
    weatherFront.wetness.value < 0.003 ||
    prefs.quality === 0 ||
    (mode === 'garage' && el('showroom').hidden)
  )
    return;
  const road = sample(viewpointCar().s + viewpointCar().runout);
  mirrorCenter.set(road.x, road.y, road.z);
  mirrorNormal.set(-road.grade * Math.sin(road.yaw), 1, -road.grade * Math.cos(road.yaw)).normalize();
  function mirror(v) {
    return v.sub(mirrorCenter).reflect(mirrorNormal).add(mirrorCenter);
  }
  reflectedCamera.position.copy(camera.position);
  mirror(reflectedCamera.position);
  camera.getWorldDirection(forwardPoint);
  forwardPoint.add(camera.position);
  reflectedCamera.up.set(0, 1, 0).applyQuaternion(camera.quaternion).reflect(mirrorNormal);
  reflectedCamera.lookAt(mirror(forwardPoint));
  reflectedCamera.projectionMatrix.copy(camera.projectionMatrix);
  reflectedCamera.updateMatrixWorld();
  reflectionMatrix.multiplyMatrices(reflectedCamera.projectionMatrix, reflectedCamera.matrixWorldInverse);
  const oldTarget = renderer.getRenderTarget(),
    oldBackground = scene.background,
    oldAlpha = renderer.getClearAlpha(),
    oldColor = renderer.getClearColor(new T.Color());
  const city = route.zone && route.zone !== 'luna';
  const hidden = [
      ...landGroup.children.filter((o) => !o.userData.reflectCity && !o.userData.reflectNature),
      rain,
      dust,
      skids,
      sprayCloud,
    ],
    flags = hidden.map((o) => o.visible);
  const shadows = renderer.shadowMap.autoUpdate;
  try {
    hidden.forEach((o) => (o.visible = false));
    scene.background = null;
    renderer.shadowMap.autoUpdate = false;
    renderer.setRenderTarget(reflectionTarget);
    renderer.setClearColor(0x000000, 0);
    renderer.clear();
    renderer.render(scene, reflectedCamera);
    wetEnabled.value = weatherFront.wetness.value;
  } finally {
    renderer.setRenderTarget(oldTarget);
    renderer.setClearColor(oldColor, oldAlpha);
    scene.background = oldBackground;
    renderer.shadowMap.autoUpdate = shadows;
    hidden.forEach((o, i) => (o.visible = flags[i]));
  }
}
function wetShader(shader) {
  shader.uniforms.reflectedCars = { value: reflectionTarget.texture };
  shader.uniforms.mirrorVP = { value: reflectionMatrix };
  shader.uniforms.useMirror = wetEnabled;
  shader.vertexShader =
    'uniform mat4 mirrorVP;varying vec4 projectedRoad;\n' +
    shader.vertexShader.replace(
      '#include <project_vertex>',
      `
 #include <project_vertex>
 projectedRoad=mirrorVP*modelMatrix*vec4(transformed,1.);
 `,
    );
  shader.fragmentShader =
    'uniform sampler2D reflectedCars;uniform float useMirror;varying vec4 projectedRoad;\n' +
    shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `
 float lampDist=mod(roadXY.y+6.,36.)-18.;
 float lampSide=mod(floor((roadXY.y+6.)/36.),2.)*2.-1.;
 float across=abs(roadXY.x-6.7*lampSide);
 float cone=exp(-.073*lampDist*lampDist-.26*across*across);
 float glint=exp(-.019*lampDist*lampDist-abs(across+.6*grain)*2.1);
 outgoingLight+=vec3(1.,.72,.38)*(.063*cone+glint*(.32+grain*3.1));
 outgoingLight+=vec3(.045,.075,.105)*pool+vec3(.43,.58,.68)*ring;
 if(useMirror>.002 && outsideBore>.5 && projectedRoad.w>0.){
  vec2 reflectionUV=projectedRoad.xy/projectedRoad.w*.5+.5;
  reflectionUV.x+=(grain-.11)*.016;reflectionUV.y+=(grain-.09)*mix(.066,.014,pool)+ring*.008;
  if(all(greaterThan(reflectionUV,vec2(.002)))&&all(lessThan(reflectionUV,vec2(.998)))){
   // Rough pavement diffuses light into streaks. Standing water keeps a sharp image.
   float film=clamp(pool+.24*grooves+.35*smoothstep(.05,.21,mottling),0.,1.);
   float spread=mix(.024,.001,film)*(.58+3.1*aggregate);
   vec4 reflected=texture2D(reflectedCars,reflectionUV)*4.;
   for(int i=1;i<=5;i++){
    float t=float(i)*.2;
    vec2 shift=vec2(.14*sin(float(i)*2.4),t)*spread;
    reflected+=(texture2D(reflectedCars,reflectionUV+shift)+texture2D(reflectedCars,reflectionUV-shift))*(2.-t);
   }
   reflected/=18.;
   float grazing=1.-abs(dot(normalize(vViewPosition),normal));
   float strength=useMirror*(.24+.27*grazing+.31*film)*(1.-smoothstep(21.,65.,length(vViewPosition)));
   outgoingLight=outgoingLight*(1.-strength*reflected.a)+strength*reflected.rgb;
  }
 }
 #include <opaque_fragment>
 `,
    );
}
