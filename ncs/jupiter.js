'use strict';
// The centre line measures 2011 metres in the same units as the other circuits.
{
  const outline = [
    [0, 0],
    [0, 183],
    [-64, 299],
    [-215, 320],
    [-302, 249],
    [-410, 307],
    [-493, 236],
    [-439, 126],
    [-312, 119],
    [-185, 162],
    [-99, 88],
    [-202, 24],
    [-337, 4],
    [-405, -111],
    [-346, -227],
    [-201, -196],
    [-143, -95],
    [-37, -124],
  ];
  const spline = new T.CatmullRomCurve3(
    outline.map(([x, z]) => new T.Vector3(x, 0, z)),
    true,
  );
  spline.arcLengthDivisions = 3600;
  const scale = 2011 / spline.getLength();
  routes.push({
    ...routes[9],
    name: 'Юпитер 2011',
    place: 'Живые ключи',
    zone: 'jupiter',
    seed: 2011,
    haze: 0x37283d,
    sun: [0.5, 0.4, 0.7],
    points: outline.map((p) => p.map((x) => x * scale)),
    height: (x, z) =>
      24 + 5 * Math.sin(0.018 * z) + 6 * Math.sin(x * 0.021) + 2.4 * Math.cos((x + z) * 0.03),
  });
}
const jovian = () => route?.zone === 'jupiter';
const keyActors = [];
function gasGiant() {
  scene.fog = new T.FogExp2(0x401e39, 0.00156);
  scene.backgroundIntensity = 0.13;
  hemi.intensity = 0.93;
  light.intensity = 2.54;
  light.color.set(0xffc692);
  hemi.color.set(0xb7d2ff);
  const seed = rng(2011),
    pixels = Uint8Array.from({ length: 512 * 512 }, () => seed() * 256);
  const field = new T.DataTexture(pixels, 512, 512, T.RedFormat);
  field.wrapS = field.wrapT = T.RepeatWrapping;
  field.minFilter = field.magFilter = T.LinearFilter;
  field.needsUpdate = true;
  const m = new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    uniforms: { field: { value: field }, age: breezeTime },
    vertexShader: `varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}`,
    fragmentShader: `
 uniform sampler2D field;
 uniform float age;varying vec3 dir;
 float noiseAt(vec2 uv){return texture2D(field,uv/512.).r;}
 float whirl(vec2 uv){
 float f=0.,s=.53;
 for(int i=0;i<6;i++){f+=s*noiseAt(uv);s*=.51;uv=mat2(1.71,-1.16,1.16,1.71)*uv+19.5;}
 return f;
 }
 vec3 stars(vec2 uv,float scale){
 vec2 cell=uv*scale; float brightness=noiseAt(floor(cell)+.5);
 float dist=length(fract(cell)-.5);
 return mix(vec3(.4,.8,1.),vec3(1.,.81,.61),brightness)*step(.976,brightness)*exp(-dist*8.)*(brightness-.975)*110.;
 }
 vec3 jupiter(vec2 uv,vec3 norm){
 float spin=age*.012;
 float y=uv.y;
 float longitude=atan(uv.x,max(.01,norm.z));
 float curl=whirl(vec2(longitude*5.+spin,y*18.));
 y+=.016*sin(longitude*14.+y*49.+curl*6.)*curl+.018*(curl-.5);
 vec2 spot=(uv-vec2(-.34+.055*sin(spin),-.107))*vec2(4.32,8.48);
 float r=length(spot);
 float angle=atan(spot.y,spot.x)+5.*exp(-r*r*.74)+spin*2.;
 vec2 flow=vec2(longitude*6.+spin+sin(y*35.)*.48,y*29.);
 float warp=whirl(flow+vec2(spin,.1));
 float bands=y+.029*warp+.014*whirl(flow*2.7)+.043*spot.y*exp(-r*r*.33);
 float lat=sin(bands*26.+.7*sin(bands*15.))*.29+.10*sin(bands*63.)+.06*sin(bands*145.);
 float fine=whirl(vec2(longitude*19.+warp*3.+spin,bands*117.+curl*1.6));
 vec3 dust=mix(vec3(.28,.071,.032),vec3(.96,.61,.32),smoothstep(-.37,.19,lat+fine*.21));
 dust=mix(dust,vec3(1.,.87,.67),smoothstep(.15,.43,lat+.24*fine));
 dust*=.55+.72*fine;dust=mix(dust,vec3(.23,.18,.205)*(.61+fine),smoothstep(.72,.99,abs(y)));
 float stripe=sin(28.*r+2.*sin(angle*3.)+warp*5.+curl*3.);
 vec3 vortex=mix(vec3(.46,.065,.024),vec3(1.12,.34,.11),.5+.28*stripe+.21*fine);
 dust=mix(dust,vec3(1.,.75,.48),1.-smoothstep(.85,1.28,r+.13*stripe));
 dust=mix(dust,vortex,1.-smoothstep(.72,.99,r+.08*stripe));
 float day=smoothstep(-.16,.85,dot(norm,normalize(vec3(-.72,.44,.49))));
 vec3 rim=vec3(1.,.56,.31)*pow(1.-norm.z,3.)*(day+.18);
 return dust*(.043+day*.99)+rim;
 }
 void main(){
 vec3 n=normalize(dir);vec2 uv=vec2(atan(n.x,n.z),asin(clamp(n.y,-1.,1.)));
 float gas=whirl(n.xy*4.8+n.z*3.);
 float belt=exp(-abs(n.y+.22*n.x+.15-.25*gas)*7.);
 vec3 color=vec3(.004,.006,.029)+vec3(.21,.032,.17)*gas*gas*belt+vec3(.018,.056,.12)*gas;
 color+=stars(uv,320.)*.55+stars(uv+2.3,136.)*.9;
 vec3 axis=normalize(vec3(.225,.135,1.)),east=normalize(cross(vec3(0.,1.,0.),axis)),north=cross(axis,east);
 vec2 p=vec2(dot(n,east),dot(n,north))/.352;
 float r=length(p);
 if(dot(axis,n)>0.){
 color+=vec3(.93,.27,.078)*exp(-abs(r-1.)*21.)*(.46-.31*p.x);
 if(r<1.){
 vec3 norm=vec3(p,sqrt(max(0.,1.-r*r)));
 color=jupiter(mat2(.973,-.23,.23,.973)*p,norm);
 }
 }
 for(int i=0;i<3;i++){
 vec3 a=normalize(i==0?vec3(-.42,.155,1.):i==1?vec3(1.,.23,-.81):vec3(-1.,.07,-.35));
 float size=i==0?.047:i==1?.125:.085;
 vec3 right=normalize(cross(vec3(0.,1.,0.),a));vec2 u=vec2(dot(n,right),dot(n,cross(a,right)))/size;
 if(dot(n,a)>0.&&length(u)<1.){
 vec3 q=vec3(u,sqrt(1.-dot(u,u)));float shine=max(0.,dot(q,normalize(vec3(.87,.41,.13))));
 color=mix(vec3(.44,.55,.69),vec3(1.,.77,.41),float(i)*.45)*(.015+shine)*(.26+whirl(u*7.));
 }
 }
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
 }`,
  });
  m.map = field;
  const dome = mesh(new T.SphereGeometry(1600, 48, 32), m, landGroup);
  dome.frustumCulled = false;
  dome.renderOrder = -5;
}
function plasmaDeck() {
  const deck = mat(0x67718b, { metalness: 0.39, roughness: 0.54, map: photo('worn_asphalt_Diffuse', 1) });
  deck.onBeforeCompile = (shader) => {
    shader.uniforms.deckTime = breezeTime;
    shader.fragmentShader =
      'uniform float deckTime;\n' +
      shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
 float x=abs(vMapUv.x-.5)*14.6;
 float s=vMapUv.y*12.;
 float transverse=smoothstep(.48,.498,abs(fract(s/6.)-.5));
 float joint=1.-smoothstep(.012,.036,abs(x-4.85));
 outgoingLight*=1.-.52*max(transverse,joint);
 float bolts=length(vec2(abs(x-4.68),mod(s+.27,6.)-.5));
 outgoingLight*=1.-.6*(1.-smoothstep(.024,.068,bolts));
 float hatch=smoothstep(.57,.98,sin((s+2.*x)*28.))*(1.-smoothstep(.035,.087,abs(x-5.31)));
 outgoingLight+=vec3(.14,.14,.17)*hatch;
 float inlay=1.-smoothstep(.025,.055,abs(x-5.91));
 float chaser=pow(.5+.5*cos(s*.24+deckTime*2.6),7.);
 float arrow=smoothstep(.80,.94,fract((s+.82*x)/4.))*smoothstep(6.11,6.21,x);
 vec3 lightColor=mix(vec3(.02,.72,1.3),vec3(1.35,.27,.036),step(.5,vMapUv.x));
 outgoingLight+=lightColor*((.24+chaser)*inlay+.33*arrow+.11*exp(-abs(x-6.)*1.72));
 #include <opaque_fragment>`,
      );
  };
  return deck;
}
function makeKey(s, side, id) {
  const q = at(s, side * 9.15);
  const root = new T.Group(),
    body = new T.Group();
  landGroup.add(root);
  root.add(body);
  root.position.set(q.x, q.y + 3.46, q.z);
  const metal = mat([0xffae24, 0x1acbd3, 0xff658c][id % 3], {
    metalness: 0.48,
    roughness: 0.23,
    emissive: [0x673405, 0x034658, 0x6a1431][id % 3],
    emissiveIntensity: 0.72,
  });
  const trim = mat(0xffe6a1, { metalness: 0.54, roughness: 0.21 });
  const ink = mat(0x0b102b, { roughness: 0.46 }),
    white = new T.MeshBasicMaterial({ color: 0xfff9e3 });
  const pink = new T.MeshBasicMaterial({ color: 0xff6558 });
  const halo = new T.MeshBasicMaterial({ color: new T.Color(1.7, 0.69, 0.14) });
  const eyes = [],
    arms = [];
  const loop = new T.Shape();
  loop.absarc(0, 0, 1.04, 0, TAU, false);
  const hole = new T.Path();
  hole.absarc(0, 0.61, 0.233, 0, TAU, true);
  loop.holes.push(hole);
  const rim = mesh(
    new T.ExtrudeGeometry(loop, {
      depth: 0.26,
      bevelThickness: 0.063,
      bevelSize: 0.057,
      bevelSegments: 4,
      curveSegments: 26,
    }),
    metal,
    body,
    0,
    0,
    -0.13,
  );
  mesh(new T.TorusGeometry(0.24, 0.044, 8, 36), trim, body, 0, 0.61, 0.181);
  const shaft = new T.Shape();
  const pts = [
    [-0.17, -0.76],
    [0.17, -0.76],
    [0.17, -1.47],
    [0.53, -1.47],
    [0.53, -1.71],
    [0.17, -1.71],
    [0.17, -1.95],
    [0.67, -1.95],
    [0.67, -2.27],
    [-0.17, -2.27],
  ];
  pts.forEach(([x, y], i) => (i ? shaft.lineTo(x, y) : shaft.moveTo(x, y)));
  shaft.closePath();
  mesh(
    new T.ExtrudeGeometry(shaft, {
      depth: 0.19,
      bevelThickness: 0.045,
      bevelSize: 0.036,
      bevelSegments: 3,
    }),
    metal,
    body,
    0,
    0,
    -0.095,
  );
  block(body, trim, 0, -1.17, 0, 0.63, 0.123, 0.36);
  block(body, trim, -0.075, -1.706, 0.145, 0.05, 1.02, 0.024);
  for (const sign of [-1, 1]) {
    const eye = new T.Group();
    body.add(eye);
    eye.position.set(sign * 0.365, 0.018, 0.215);
    mesh(sphere, ink, eye).scale.set(0.315, 0.39, 0.117);
    mesh(sphere, white, eye, 0, 0, 0.056).scale.set(0.283, 0.348, 0.112);
    const iris = new T.Group();
    eye.add(iris);
    mesh(sphere, ink, iris, 0, 0, 0.155).scale.set(0.15, 0.212, 0.056);
    mesh(sphere, white, iris, -0.047, 0.096, 0.212).scale.setScalar(0.05);
    mesh(sphere, pink, body, sign * 0.67, -0.324, 0.212).scale.set(0.147, 0.07, 0.029);
    eyes.push({ eye, iris });
    const arm = new T.Group();
    body.add(arm);
    arm.position.set(sign * 0.912, -0.235, 0);
    const limb = mesh(cylinder, ink, arm, sign * 0.335, 0, 0);
    limb.scale.set(0.074, 0.69, 0.074);
    limb.rotation.z = Math.PI / 2;
    mesh(sphere, white, arm, sign * 0.755, 0, 0.022).scale.set(0.187, 0.214, 0.18);
    mesh(sphere, white, arm, sign * 0.692, 0.163, 0.048).scale.set(0.079, 0.151, 0.093);
    arms.push({ arm, sign });
  }
  const smile = new T.CatmullRomCurve3([
    new T.Vector3(-0.285, -0.412, 0.231),
    new T.Vector3(0, -0.569, 0.254),
    new T.Vector3(0.285, -0.412, 0.231),
  ]);
  mesh(new T.TubeGeometry(smile, 20, 0.044, 7), ink, body);
  const base = mesh(new T.TorusGeometry(0.87, 0.037, 7, 48), halo, root, 0, -2.51, 0);
  base.rotation.x = Math.PI / 2;
  const glints = [];
  for (let i = 0; i < 6; i++) glints.push(mesh(new T.OctahedronGeometry(0.081), halo, root));
  root.traverse((o) => {
    if (o.isMesh) o.castShadow = true;
  });
  keyActors.push({ root, body, eyes, arms, glints, base, s, side, id, yaw: q.yaw });
}
function animateKeys() {
  const t = breezeTime.value;
  for (const k of keyActors) {
    const dist = k.root.position.distanceTo(camera.position);
    k.root.visible = dist < 205;
    if (!k.root.visible) continue;
    const phase = k.id * 1.73,
      near = 1 - clamp((dist - 9) / 33, 0, 1);
    const delta = human.o.position.clone().sub(k.root.position);
    const a = angle(Math.atan2(delta.x, delta.z) - k.yaw - Math.PI);
    k.root.rotation.y = k.yaw + Math.PI + clamp(a, -1.2, 1.2) * 0.79;
    k.body.position.y = 0.17 * Math.sin(t * 2.7 + phase) + near * (0.15 + 0.22 * Math.sin(t * 5 + phase));
    k.body.rotation.z = 0.115 * Math.sin(t * 2.6 + phase) + near * 0.06 * Math.cos(t * 7);
    const blink = 1 - 0.96 * Math.pow(Math.max(0, Math.sin(t * 1.78 + phase)), 165);
    for (const { eye, iris } of k.eyes) {
      eye.scale.y = blink;
      iris.position.x = 0.096 * clamp(a, -1, 1);
      iris.position.y = -0.065 * near + 0.018 * Math.sin(t * 2.5 + phase);
    }
    for (const { arm, sign } of k.arms) {
      const wave = sign === k.side ? 1 : 0.55;
      arm.rotation.z =
        sign *
        (0.16 + 0.2 * Math.cos(t * 3 + phase) + wave * near * (0.68 + 0.54 * Math.sin(t * 10 + phase)));
    }
    k.base.scale.setScalar(0.87 + 0.09 * Math.sin(t * 3 + phase));
    k.glints.forEach((g, i) => {
      const u = (t * 0.45 + i / 6) % 1;
      g.position.set(Math.sin(6 * u + phase) * 1.13, -2.6 + 3.92 * u, Math.cos(6 * u + phase) * 0.92);
      g.scale.setScalar(Math.sin(Math.PI * u));
      g.rotation.z = t * 4;
    });
  }
}
function jupiterTrack(put, beam, nearest) {
  rotors.length = 0;
  rails.forEach((a) => a.fill(1));
  const random = rng(20011),
    lights = [[], []],
    o = new T.Object3D();
  const signal = (i, p, x, y, z) => {
    o.position.set(p.x, p.y, p.z);
    o.scale.set(x, y, z);
    o.rotation.set(-Math.atan(p.grade || 0), p.yaw || 0, 0, 'YXZ');
    o.updateMatrix();
    lights[i].push(o.matrix.clone());
  };
  strip(-10.2, 10.2, mat(0x283247, { metalness: 0.44 }), -0.038);
  for (let s = 0; s < length; s += 4) {
    const p = sample(s);
    put(box, p.x, p.y - 0.94, p.z, 20.2, 1.53, 4.7, 0x343959, -Math.atan(p.grade), p.yaw);
    for (let side of [-1, 1]) {
      const a = at(s, side * 8.78),
        i = side === 1 ? 1 : 0;
      put(box, a.x, a.y + 0.28, a.z, 0.5, 0.75, 4.18, 0x182439, -Math.atan(p.grade), p.yaw);
      signal(i, { ...a, y: a.y + 0.688 }, 0.44, 0.095, 3.8);
      if (s % 32 === 0) {
        const mast = at(s, side * 10.15),
          tip = at(s, side * 12.05);
        tip.y += 4.55;
        beam(mast, tip, 0.45, 0.6, 0x648098);
        signal(i, tip, 0.57, 0.45, 0.68);
      }
    }
  }
  const rock = scannedStone();
  for (let i = 0; i < 490; i++) {
    const x = random() * 1320 - 800,
      z = random() * 1120 - 520,
      r = 1 + random() ** 3 * 16;
    if (nearest(x, z)[0] < 42) continue;
    put(
      rock,
      x,
      random() * 124 - 78,
      z,
      r * 0.84,
      r,
      r * 0.75,
      0x776278,
      random() * 3,
      random() * 3,
      random() * 3,
    );
  }
  for (let i = 0; i < 29; i++) {
    const p = at((i * length) / 29, (i % 2 ? 1 : -1) * (72 + random() * 84));
    if (nearest(p.x, p.z)[0] < 48) continue;
    const h = p.y + random() * 22 - 21;
    put(cylinder, p.x, h, p.z, 4, 22, 4, 0xb5b7cd);
    put(cylinder, p.x, h, p.z, 9, 3, 9, 0x353853);
    for (const side of [-1, 1]) {
      put(box, p.x + side * 13, h + 3, p.z, 19, 0.25, 6.4, 0x183f6d);
      for (let j = 0; j <= 6; j++)
        put(box, p.x + side * (4 + j * 3), h + 3.18, p.z, 0.12, 0.17, 6.49, 0x92b0d1);
    }
    signal(i % 2, { ...p, y: h + 11 }, 1.7, 1.9, 1.7);
  }
  for (let i = 0; i < 2; i++) {
    const glow = new T.MeshBasicMaterial({
      color: i ? new T.Color(2.4, 0.51, 0.043) : new T.Color(0.045, 1.46, 2.4),
    });
    const row = new T.InstancedMesh(box, glow, lights[i].length);
    lights[i].forEach((m, j) => row.setMatrixAt(j, m));
    landGroup.add(row);
  }
  for (const side of [-1, 1]) {
    makeKey(-10, side, side + 1);
    makeKey(68, side, side + 2);
  }
  for (let i = 1; i <= 16; i++) makeKey((i * length) / 17, i % 2 ? 1 : -1, i + 5);
}
