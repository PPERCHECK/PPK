'use strict';
// A single panoramic integration per weather change, shared by all camera and reflection passes.
function inStudio() {
  return !!scene.userData.card || (mode === 'garage' && !el('showroom').hidden && !!scene.userData.studio);
}
const cloudVolume = (() => {
  if (!renderer.capabilities.isWebGL2) return null;
  const n = 64,
    data = new Uint8Array(n ** 3),
    rand = rng(8707);
  for (let i = 0; i < data.length; i++) data[i] = rand() * 256;
  const volume = new T.Data3DTexture(data, n, n, n);
  volume.format = T.RedFormat;
  volume.minFilter = volume.magFilter = T.LinearFilter;
  volume.wrapS = volume.wrapT = volume.wrapR = T.RepeatWrapping;
  volume.needsUpdate = true;
  const target = new T.WebGLRenderTarget(1536, 384, { depthBuffer: false });
  target.texture.wrapS = T.RepeatWrapping;
  const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const uniforms = {
    field: { value: volume },
    sun: { value: new T.Vector3() },
    cover: { value: 0 },
    offset: { value: 0 },
  };
  const bake = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      uniforms,
      depthTest: false,
      depthWrite: false,
      vertexShader: 'varying vec2 v;void main(){v=uv; gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: `
 varying vec2 v;
 uniform highp sampler3D field;
 uniform float cover,offset;
 uniform vec3 sun;
 float noiseAt(vec3 p){
 return texture(field,p/64.).r;
 }
 float mass(vec3 p){
   float h=clamp((p.y-1.)*1.25,0.,1.);
   vec3 q=p*vec3(1.48,2.4,1.48)+vec3(offset,0.,2.);
   float body=.52*noiseAt(q)+.26*noiseAt(q*2.07)+.14*noiseAt(q*4.15)+.08*noiseAt(q*9.1);
   return smoothstep(.47-.12*cover,.68,body-.78*(h-.43)*(h-.43))*smoothstep(.0,.14,h)*(1.-smoothstep(.63,1.,h));
 }
 void main(){
  float a=6.2831853*(v.x-.5),e=v.y*1.570796;
  vec3 ray=vec3(cos(a)*cos(e),sin(e),sin(a)*cos(e));
  float stepSize=.8/(26.*max(.09,ray.y));
  vec3 p=ray*(1./max(.09,ray.y)+.5*stepSize);
  float tr=1.,glow=0.,sky=0.;
  for(int j=0;j<26;j++){
    float m=mass(p);
    if(m>.001){
     float occlusion=mass(p+sun*.15)+.65*mass(p+sun*.38)+.4*mass(p+sun*.78);
     float opacity=1.-exp(-m*stepSize*7.);
     glow+=tr*opacity*exp(-occlusion*2.8);
     sky+=tr*opacity*clamp((p.y-1.)*1.4,0.,1.);
     tr*=1.-opacity;
    }
    if(tr<.015)break;
    p+=ray*stepSize;
  }
  gl_FragColor=vec4(glow,sky,1.-tr,1.);
 }`,
    }),
  );
  bake.frustumCulled = false;
  let last = '';
  return (sun, amount, seed) => {
    const key = [...sun.toArray(), amount, seed].join('/');
    if (last !== key) {
      uniforms.sun.value.copy(sun);
      uniforms.offset.value = seed % 31;
      uniforms.cover.value = amount;
      const prev = renderer.getRenderTarget();
      try {
        renderer.setRenderTarget(target);
        renderer.render(bake, camera);
        last = key;
      } finally {
        renderer.setRenderTarget(prev);
      }
    }
    return target.texture;
  };
})();
function daylight() {
  rememberDay();
  if (route.zone === 'neon' || route.zone === 'luna' || jovian()) return;
  const sunset = [0, 3, 5, 8, 11].includes(prefs.track);
  const wet = route.wet,
    storm = skyMode() === 3,
    fog = skyMode() === 4;
  if (prefs.track === 0) sky.sun.set(0.565, 0.147, 1).normalize();
  if (prefs.track === 11) sky.sun.set(-0.42, 0.235, 1).normalize();
  if (prefs.track === 2) sky.sun.set(0.69, 0.31, 0.93).normalize();
  if (!wet && !fog) {
    light.color.set(sunset ? 0xffd5a5 : 0xfff0d7);
    light.intensity = sunset ? 3.46 : 3.12;
    hemi.color.set(sunset ? 0xbdd7ff : 0xc2dcff);
    hemi.groundColor.set(0x88755e);
    hemi.intensity = sunset ? 1.12 : 1.28;
    scene.fog.color.set(sunset ? 0xdeb399 : 0xb8cfe1);
    scene.fog.density *= 0.9;
  } else if (wet) {
    light.intensity = storm ? 1.18 : 1.39;
    hemi.color.set(0xc0d9fc);
    hemi.groundColor.set(0x6a7289);
    scene.fog.color.set(storm ? 0x6b7e98 : 0x9caec9);
  }
  if (!cloudVolume) return;
  setDayBase();
  const m = new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    uniforms: {
      skyPhoto: { value: scene.background },
      clouds: {
        value: cloudVolume(sky.sun, skyMode() === 5 ? 0.78 : wet ? 1 : fog ? 0.75 : 0.2, route.seed),
      },
      sun: { value: sky.sun },
      tint: { value: scene.fog.color },
      time: breezeTime,
      flash: lightning,
      warmth: { value: sunset ? 1 : 0 },
      midnight: dusk.amount,
      golden: dusk.warm,
      rain: weatherFront.cover,
      foggy: { value: fog ? 1 : 0 },
    },
    vertexShader: `varying vec3 ray;
 void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}`,
    fragmentShader: `
 varying vec3 ray;
 uniform sampler2D skyPhoto,clouds;
 uniform float warmth,rain,time,flash,foggy,midnight,golden;
 uniform vec3 sun,tint;
 void main(){
 vec3 n=normalize(ray);
 float u=.5+atan(n.z,n.x)*.15915494, e=asin(clamp(n.y,-1.,1.))*.31830989;
 vec3 back=texture2D(skyPhoto,vec2(u,.5+e)).rgb;
 vec3 cloud=texture2D(clouds,vec2(fract(u+time*.00054),2.*e)).rgb;
 if(${skyMode() === 5 ? 'true' : 'false'}){
   float formation=smoothstep(.26,.88,rain);
   cloud*=mix(.48,1.,formation);
 }
 float above=smoothstep(.03,.34,n.y);
 vec3 top=mix(vec3(.064,.229,.51),vec3(.07,.17,.34),warmth);
 vec3 base=mix(mix(tint,top,above),back,.44+.1*warmth);
 base=mix(back,base,smoothstep(-.02,.08,n.y));
 vec3 amber=mix(vec3(1.,.96,.84),vec3(1.,.57,.25),warmth);
 float facing=max(0.,dot(n,sun));
 float haze=pow(facing,14.);
 base+=amber*(haze*.195+pow(facing,98.)*.18);
 base=mix(base,mix(tint,vec3(.037,.062,.117),above),rain);
 vec3 lightColor=mix(amber,vec3(.8,.87,1.),rain);
 vec3 cumulus=vec3(.136,.17,.24)*cloud.b+vec3(.26,.26,.27)*cloud.g;
 cumulus+=lightColor*cloud.r*(1.13+1.85*haze);
 cumulus*=1.-rain*.61;
 float cover=smoothstep(.02,.175,n.y);
 vec3 skyRGB=base*(1.-cloud.b*cover)+cumulus*cover;
 float dist=length(n-sun);
 float star=1.-smoothstep(.010,.012,dist);
 float disk=star*8.+.0038/(dist*dist+.0016);
 skyRGB+=amber*(1.-rain)*(1.-cloud.b*cover*.92)*disk;
 if(golden>.001){
   vec3 glowing=vec3(1.,.276,.066)*pow(1.-clamp(n.y,0.,1.),5.)*(.1+.51*pow(facing,4.));
   skyRGB=mix(skyRGB,skyRGB*vec3(1.05,.86,.73)+glowing,golden*(1.-rain*.75));
 }
 if(midnight>.001){
   vec3 moonlight=vec3(.49,.69,1.);
   float glass=pow(max(0.,1.-cover*cloud.b),.93);
   vec3 vault=mix(tint,vec3(.003,.008,.036),smoothstep(.0,.48,n.y));
   vec2 space=vec2(u,e)*vec2(571.,286.);
   vec2 starGrid=floor(space);
   float starSeed=fract(sin(dot(starGrid,vec2(127.1,311.7)))*43758.54);
   float starDist=length(fract(space)-.2-.6*fract(starSeed*vec2(5.1,9.3)));
   float starAlpha=1.-smoothstep(.018,.19,starDist);
   vault+=starAlpha*step(.977,starSeed)*smoothstep(.02,.23,n.y)*moonlight*.78;
   vec2 moonUV=vec2(dot(n,normalize(cross(sun,vec3(0.,1.,0.)))),n.y-sun.y)*39.;
   float moonR=length(moonUV);
   float face=1.-smoothstep(.955,1.015,moonR);
   float maria=.82+.17*sin(11.*moonUV.x+sin(moonUV.y*14.))*cos(17.*moonUV.y);
   vec3 lunar=moonlight*(face*maria*1.55+.002/(.012+dist*dist))*smoothstep(.7,.99,facing);
   vec3 nightSky=mix(vault,vec3(.018,.033,.071)*(.52+cloud.g+.74*haze),cover*cloud.b)+lunar*glass;
   skyRGB=mix(skyRGB,nightSky,1.-pow(1.-midnight,2.1));
 }
 skyRGB+=flash*vec3(.52,.67,1.)*(.25+cloud.b);
 skyRGB=mix(skyRGB,tint,foggy*(.96-.45*above));
 gl_FragColor=vec4(max(skyRGB,vec3(0.)),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`,
  });
  const skyMesh = mesh(new T.SphereGeometry(1540, 48, 32), m, landGroup);
  skyMesh.frustumCulled = false;
  skyMesh.renderOrder = -5;
}
// Retain the compact embedded atlas as a fallback, even if a high resolution file fails to load.
let pavement = null;
const roadFiles = new T.TextureLoader(new T.LoadingManager());
function updatePavement() {
  if (!pavement) return;
  const entry = pavement;
  const { material, kind, base } = entry;
  if (prefs.quality !== 2 || renderer.capabilities.maxTextureSize < 4096) {
    Object.assign(material, base);
    return;
  }
  const maps = { map: 'Diffuse', normalMap: 'nor_gl', roughnessMap: 'Rough' };
  for (const [slot, file] of Object.entries(maps)) {
    if (entry.hi[slot]) {
      if (entry.hi[slot].image) material[slot] = entry.hi[slot];
      continue;
    }
    const url = 'road/' + kind + '_' + file;
    entry.hi[slot] = { dispose() {} };
    function load(src) {
      if (pavement !== entry) return;
      const texture = roadFiles.load(src, (t) => {
        if (pavement !== entry) return;
        if (prefs.quality === 2) material[slot] = t;
      });
      texture.wrapS = texture.wrapT = T.RepeatWrapping;
      texture.anisotropy = Math.min(16, renderer.capabilities.getMaxAnisotropy());
      texture.colorSpace = base[slot].colorSpace;
      entry.hi[slot] = texture;
    }
    if (location.protocol === 'file:') {
      // Local file origins cannot upload neighbouring JPGs directly to WebGL.
      const tag = document.createElement('script');
      tag.payload = load;
      tag.src = url + '.js';
      tag.onload = tag.onerror = () => tag.remove();
      document.head.append(tag);
    } else load(url + '.jpg');
  }
}
function highResSurface(material, kind) {
  const { map, normalMap, roughnessMap } = material;
  pavement = { kind, material, base: { map, normalMap, roughnessMap }, hi: {} };
  updatePavement();
}
function releasePavement() {
  if (!pavement) return;
  Object.assign(pavement.material, pavement.base);
  Object.values(pavement.hi).forEach((t) => t.dispose());
  pavement = null;
}
