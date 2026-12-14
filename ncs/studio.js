'use strict';
let studio = null;
function createStudio() {
  const room = new T.Scene(),
    group = new T.Group();
  room.background = new T.Color(0x171b25);
  room.add(group);
  const white = new T.MeshBasicMaterial({ color: new T.Color(3.2, 3.8, 4.2) }),
    amber = new T.MeshBasicMaterial({ color: new T.Color(2.6, 0.68, 0.13) }),
    mint = new T.MeshBasicMaterial({ color: new T.Color(0.14, 1.66, 2.1) }),
    coal = mat(0x171d24, { roughness: 0.48, metalness: 0.5 }),
    aluminum = mat(0x828b93, { metalness: 0.68, roughness: 0.31 }),
    granite = mat(0x293440, { roughness: 0.77 }),
    glass = mat(0x0d1521, { roughness: 0.17, metalness: 0.52 }),
    wall = mat(0x48525c, { roughness: 0.77 });
  const boxAt = (m, x, y, z, w, h, d) => block(group, m, x, y, z, w, h, d);
  // Twelve service bays around the polished turntable.
  for (let i = 0; i < 12; i++) {
    const a = (TAU * i) / 12;
    function bay(m, x, y, z, w, h, d, angle = 0) {
      const b = boxAt(m, x * Math.cos(a) + z * Math.sin(a), y, z * Math.cos(a) - x * Math.sin(a), w, h, d);
      b.rotation.set(0, a, angle, 'YXZ');
      return b;
    }
    bay(granite, 0, 3.22, 11.02, 6.12, 6.54, 0.35);
    bay(coal, 0, 2.46, 10.69, 5.71, 4.94, 0.27);
    bay(aluminum, -2.87, 2.63, 10.55, 0.14, 5.26, 0.55);
    bay(i % 3 === 0 ? amber : mint, -2.86, 2.64, 10.244, 0.055, 4.58, 0.05);
    bay(glass, 0, 2.6, 10.49, 5.27, 4.35, 0.1);
    bay(white, 0, 4.78, 10.29, 4.78, 0.054, 0.12);
    bay(white, 0, 5.65, 7.44, 3.99, 0.052, 0.28);
    bay(granite, 0, 5.95, 6.78, 0.25, 0.24, 7.44);
    bay(i % 3 === 0 ? amber : mint, 0, 0.26, 10.25, 5.67, 0.04, 0.06);
    if (i % 3 === 1) {
      for (let n = 0; n < 11; n++) {
        bay(coal, 0, 0.54 + n * 0.35, 10.32, 5.42, 0.3, 0.19);
        bay(aluminum, 0, 0.39 + n * 0.35, 10.25, 5.42, 0.016, 0.03);
      }
      for (const s of [-1, 1]) bay(white, s * 2.15, 2.52, 10.08, 0.12, 3, 0.14, -0.27);
    } else if (i % 3 === 2) {
      for (let n = 0; n < 27; n++) bay(granite, n * 0.19 - 2.47, 2.55, 10.26, 0.063, 4.26, 0.23);
      bay(aluminum, 0, 1.15, 9.97, 5.1, 0.09, 0.75);
      for (let k = -2; k <= 2; k++) {
        bay(coal, k, 0.64, 9.93, 0.94, 0.94, 0.67);
        for (let j = 0; j < 4; j++) bay(granite, k, 0.33 + 0.21 * j, 9.575, 0.85, 0.155, 0.026);
      }
      bay(white, 0, 2.79, 10.04, 4.83, 0.11, 0.14);
    } else {
      bay(wall, 0, 2.55, 10.3, 5.3, 4.03, 0.1);
      const canvas = document.createElement('canvas');
      canvas.width = 1024;
      canvas.height = 512;
      const c = canvas.getContext('2d');
      c.font = 'italic 1000 325px Arial';
      c.fillStyle = '#f0fbff';
      c.textAlign = 'center';
      c.fillText('NCS', 480, 362);
      c.fillStyle = '#d2ff40';
      c.transform(1, 0, -0.27, 1, 0, 0);
      c.fillRect(914, 168, 38, 194);
      c.fillRect(967, 168, 18, 194);
      const tex = new T.CanvasTexture(canvas);
      tex.colorSpace = T.SRGBColorSpace;
      const sign = mesh(
        new T.PlaneGeometry(4.44, 2.22),
        new T.MeshBasicMaterial({ map: tex, transparent: true }),
        room,
        Math.sin(a) * 10.19,
        2.57,
        Math.cos(a) * 10.19,
      );
      sign.rotation.y = a + Math.PI;
    }
  }
  boxAt(coal, 0, 6.25, 0, 26, 0.17, 26);
  for (let i = -3; i <= 3; i++) {
    boxAt(coal, i * 1.16, 4.99, 0, 0.94, 0.13, 7.6);
    boxAt(white, i * 1.16, 4.905, 0, 0.74, 0.03, 7.34);
  }
  for (const s of [-1, 1]) {
    boxAt(white, s * 5.25, 3.95, 0, 0.16, 0.19, 7.6);
    boxAt(white, 0, 3.95, s * 5.25, 7.6, 0.19, 0.16);
    boxAt(aluminum, s * 5.25, 5.03, 0, 0.04, 2.01, 0.04);
  }
  batchPanels(group, new Set());
  const cube = new T.WebGLCubeRenderTarget(512, {
    type: renderer.extensions.has('EXT_color_buffer_float') ? T.HalfFloatType : T.UnsignedByteType,
    generateMipmaps: true,
    minFilter: T.LinearMipmapLinearFilter,
  });
  const source = new T.CubeCamera(0.15, 36, cube);
  const key = new T.DirectionalLight(0xffeddb, 2.9),
    edge = new T.DirectionalLight(0xbde9ff, 2.3);
  key.position.set(-4, 7, -3);
  edge.position.set(1, 3, 6);
  room.add(new T.HemisphereLight(0xf1f7ff, 0x6a7280, 1.16), key, edge);
  const slab = mesh(new T.CircleGeometry(14, 80), mat(0x181b1e), room);
  slab.rotation.x = -Math.PI * 0.5;
  source.position.y = 1.03;
  source.update(renderer, room);
  room.environment = cube.texture;
  slab.material.dispose();
  const mirror = new T.PerspectiveCamera(),
    matrix = new T.Matrix4();
  slab.material = new T.ShaderMaterial({
    uniforms: {
      mirrorVP: { value: matrix },
      reflection: { value: reflectionTarget.texture },
      rough: { value: photo('worn_asphalt_Rough', 1) },
      gain: { value: 1 },
    },
    vertexShader: `varying vec3 floorP;varying vec4 proj;uniform mat4 mirrorVP;
 void main(){vec4 p=modelMatrix*vec4(position,1.);floorP=p.xyz;proj=mirrorVP*p;gl_Position=projectionMatrix*viewMatrix*p;}`,
    fragmentShader: `varying vec3 floorP;varying vec4 proj;uniform sampler2D reflection,rough;uniform float gain;
 void main(){
 vec2 uv=proj.xy/proj.w*.5+.5;
 float r=length(floorP.xz);
 float grain=texture2D(rough,floorP.xz*.58).r;
 float facing=1.-abs(normalize(cameraPosition-floorP).y);
 float width=fwidth(r)+.001;
 vec2 grid=abs(fract(floorP.xz/2.+.5)-.5);
 float tile=1.-smoothstep(.0,.002,min(grid.x,grid.y));
 vec3 base=mix(vec3(.045,.054,.071),vec3(.11,.124,.14),smoothstep(3.3,3.4,r))*(.8+.41*grain);
 base*=1.-.52*tile*smoothstep(3.4,3.48,r);
 float ring=abs(r-3.33);
 base*=.5+.5*smoothstep(.02,.068,ring);
 vec2 slope=vec2(.31,1.)*(grain-.55)*.018;
 vec3 refl=vec3(0.);
 if(gain>0.){
 for(int i=0;i<12;i++){
   float t=float(i)*2.39996;
   vec2 spread=vec2(cos(t)*.32,sin(t))*sqrt(float(i))*(.001+.0018*smoothstep(1.,5.,r));
   refl+=texture2D(reflection,uv+spread+slope).rgb;
 }
 base=mix(base,refl/12.,gain*(.18+.28*pow(facing,2.)));
 }
 float angle=atan(floorP.z,floorP.x);
 float marks=1.-smoothstep(.013,.014+width,abs(fract(angle*19.0986+.5)-.5));
 base+=vec3(.64,.74,.81)*marks*(1.-smoothstep(.025,.034,abs(r-3.18)));
 base+=vec3(.62,.85,.99)*(1.-smoothstep(.008,.015+width,ring))*2.2;
 base+=vec3(.15,.23,.27)*exp(-ring*18.);
 base*=1.-.52*exp(-dot(floorP.xz*vec2(.66,.45),floorP.xz*vec2(.66,.45)));
 gl_FragColor=vec4(base,1.);
 #include <colorspace_fragment>
 }`,
  });
  const point = new T.Vector3(),
    normal = new T.Vector3(0, 1, 0);
  function renderFloor() {
    slab.material.uniforms.gain.value = prefs.quality === 0 ? 0 : 1;
    if (prefs.quality === 0) return;
    mirror.position.copy(camera.position).reflect(normal);
    mirror.up.set(0, 1, 0).applyQuaternion(camera.quaternion).reflect(normal);
    camera.getWorldDirection(point);
    mirror.lookAt(point.add(camera.position).reflect(normal));
    mirror.projectionMatrix.copy(camera.projectionMatrix);
    mirror.updateMatrixWorld();
    matrix.multiplyMatrices(mirror.projectionMatrix, mirror.matrixWorldInverse);
    const old = renderer.getRenderTarget();
    slab.visible = false;
    try {
      renderer.setRenderTarget(reflectionTarget);
      renderer.render(room, mirror);
    } finally {
      slab.visible = true;
      renderer.setRenderTarget(old);
    }
  }
  return { room, renderFloor, cube };
}
function displayModel() {
  scene.userData.studio = !prefs.outdoor;
  el('studioToggle').textContent = prefs.outdoor ? 'В павильон' : 'На трассу';
  if (!inStudio()) return;
  studio ??= createStudio();
  studio.room.add(human.o);
  human.o.position.set(0, 0.01, 0);
  human.o.rotation.set(0, 0, 0);
}
function studioFrame() {
  rainCoat.value = 0;
  reflectionWeight.value = prefs.quality === 0 ? 0 : 0.89;
  roadLight.value = studio.cube.texture;
  if (prefs.quality === 2) diffuseProbe.refresh(studio.cube.texture, human.o.position);
  else diffuseProbe.disable();
  beamStart.value.forEach((v) => (v.w = 0));
  studio.renderFloor();
}
function renderScene() {
  renderer.render(inStudio() ? studio.room : scene, camera);
}
