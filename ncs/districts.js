'use strict';
const urbanBase = { ...routes[0], height: () => 4, skyKey: 'evening_road_01_puresky' };
routes.push(
  {
    ...urbanBase,
    name: 'Неон-Сити',
    place: 'Ночной центр',
    seed: 991,
    zone: 'neon',
    haze: 0x30345a,
    sun: [-0.4, 0.65, 0.1],
    skyKey: 'qwantani_dusk_2_puresky',
    points: [
      [0, 0],
      [0, 212],
      [-26, 287],
      [-121, 312],
      [-245, 298],
      [-271, 210],
      [-190, 173],
      [-158, 99],
      [-264, 54],
      [-378, 61],
      [-413, -54],
      [-374, -163],
      [-199, -176],
      [-72, -161],
      [-1, -104],
    ],
  },
  {
    ...urbanBase,
    name: 'Вальдора',
    place: 'Старый город',
    seed: 992,
    zone: 'old',
    haze: 0xf2d6af,
    sun: [-0.56, 0.56, 0.47],
    skyKey: 'kloofendal_48d_partly_cloudy_puresky',
    points: [
      [0, 0],
      [45, 146],
      [-12, 224],
      [-143, 223],
      [-229, 310],
      [-321, 272],
      [-372, 148],
      [-324, 63],
      [-206, 101],
      [-127, 50],
      [-181, -27],
      [-322, -83],
      [-304, -180],
      [-143, -220],
      [-39, -132],
    ],
  },
  {
    ...urbanBase,
    name: 'Коста-Соль',
    place: 'Южная набережная',
    seed: 993,
    zone: 'coast',
    haze: 0xfac7a5,
    sun: [0.72, 0.23, 0.47],
    skyKey: 'qwantani_sunset_puresky',
    points: [
      [0, 0],
      [5, 193],
      [-39, 339],
      [-123, 355],
      [-187, 242],
      [-310, 195],
      [-399, 257],
      [-465, 163],
      [-372, 21],
      [-214, 52],
      [-131, -2],
      [-236, -135],
      [-140, -231],
      [-32, -201],
    ],
  },
  {
    ...urbanBase,
    name: 'Орбита IX',
    place: 'Лунная станция',
    seed: 994,
    zone: 'luna',
    haze: 0x1d1b3c,
    sun: [0.67, 0.43, -0.65],
    skyKey: 'qwantani_dusk_2_puresky',
    height: (x, z) => 15 + 5 * Math.sin(z * 0.014) + 4 * Math.cos(x * 0.019),
    points: [
      [0, 0],
      [0, 190],
      [-84, 307],
      [-227, 312],
      [-319, 207],
      [-263, 122],
      [-140, 95],
      [-162, 11],
      [-363, 24],
      [-460, -81],
      [-384, -199],
      [-274, -171],
      [-153, -245],
      [-35, -166],
    ],
  },
);
function districtSky() {
  const moon = route.zone === 'luna',
    night = route.zone === 'neon';
  if (!night && !moon) return;
  scene.fog = new T.FogExp2(
    moon ? 0x282647 : 0x263055,
    moon ? 0.00129 : skyMode() === 4 ? 0.011 : skyMode() === 3 ? 0.0058 : 0.0036,
  );
  hemi.intensity = moon ? 0.69 : 0.64;
  light.intensity = moon ? 2.45 : 0.66;
  light.color.set(moon ? 0xffead9 : 0x8bcaff);
  scene.backgroundIntensity = 0.19;
  const field = rng(142),
    pixels = new Uint8Array(512 * 512);
  for (let i = 0; i < pixels.length; i++) pixels[i] = field() * 256;
  const noise = new T.DataTexture(pixels, 512, 512, T.RedFormat);
  noise.magFilter = noise.minFilter = T.LinearFilter;
  noise.wrapS = noise.wrapT = T.RepeatWrapping;
  noise.needsUpdate = true;
  const material = new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    uniforms: { space: { value: moon ? 1 : 0 }, noiseMap: { value: noise }, skyTime: breezeTime },
    vertexShader: `varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}`,
    fragmentShader: `varying vec3 dir;uniform sampler2D noiseMap;uniform float space,skyTime;
 float clouds(vec2 p){float total=0.,scale=.55;for(int i=0;i<6;i++){total+=scale*texture2D(noiseMap,p/512.).r;scale*=.52;p=mat2(1.7,-1.25,1.25,1.7)*p+7.;}return total;}
 void main(){
 vec3 n=normalize(dir);float h=max(n.y,0.);
 vec2 uv=vec2(atan(n.x,n.z),asin(clamp(n.y,-1.,1.)));
 float gas=clouds(uv*5.+vec2(3.1,7.));
 vec3 col=mix(vec3(.085,.074,.21),vec3(.002,.003,.022),smoothstep(.0,.44,h));
 if(space>.5){
 col*=.38;col+=vec3(.13,.049,.19)*pow(gas,3.)*exp(-abs(n.y-.48-.25*n.x)*6.);
 vec2 st=uv*265.;vec2 cell=floor(st);float star=texture2D(noiseMap,(cell+.5)/512.).r;
 col+=step(.973,star)*vec3(.88,.9,1.)*exp(-length(fract(st)-.5)*7.)*(star-.972)*92.;
 vec3 center=normalize(vec3(.32,.199,1.)),east=normalize(cross(vec3(0.,1.,0.),center)),north=cross(center,east);
 vec2 p=vec2(dot(n,east),dot(n,north))/.168;
 if(dot(n,center)>0.){
 float r=length(p);vec2 tilted=mat2(.963,-.27,.27,.963)*p;
 float ring=length(tilted*vec2(1.,4.7));
 col+=vec3(.16,.27,.54)*exp(-abs(r-1.)*26.);
 if(r<1.){
 vec3 norm=vec3(p,sqrt(1.-r*r));
 float bands=clouds(vec2(tilted.x*2.,tilted.y*38.+gas));
 float sun=max(0.,dot(norm,normalize(vec3(-.84,.54,.24))));
 col=mix(vec3(.15,.21,.56),vec3(.83,.62,.48),bands)*(.055+sun*1.35)+vec3(.28,.65,1.)*pow(1.-norm.z,3.);
 }
 if((r>1.||tilted.y<0.)&&ring>1.21&&ring<2.1){
 float a=(.35+.32*texture2D(noiseMap,vec2(ring*.24,.67)).r+.15*sin(85.*ring))*smoothstep(1.21,1.28,ring)*(1.-smoothstep(1.94,2.1,ring));
 col=mix(col,vec3(.91,.67,.47),a*smoothstep(.011,.026,abs(ring-1.66)));
 }
 }
 }else{
 float cloud=clouds(n.xz*1.9/max(.05,h+.05)+vec2(skyTime*.038,0.));
 col+=vec3(.22,.072,.16)*cloud*exp(-h*4.);
 col+=vec3(.035,.081,.17)*smoothstep(.36,.84,cloud);
 }
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`,
  });
  material.map = noise;
  const skyMesh = mesh(new T.SphereGeometry(1540, 48, 32), material, landGroup);
  skyMesh.frustumCulled = false;
  skyMesh.renderOrder = -4;
}
function districtFloor() {
  const moon = route.zone === 'luna',
    beach = route.zone === 'coast';
  if (moon) {
    const g = new T.PlaneGeometry(1780, 1780, 270, 270);
    g.rotateX(-Math.PI / 2);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i),
        z = pos.getZ(i);
      let h = Math.sin(x * 0.076) * 1.5 + Math.cos(z * 0.051) * 1.8 + Math.sin((x - z) * 0.099);
      h +=
        Math.max(0, Math.hypot(x + 180, z - 40) - 430) *
        (0.23 + 0.085 * Math.sin(x * 0.034) + 0.084 * Math.cos(z * 0.037));
      for (const [a, b, r] of [
        [85, 135, 56],
        [-206, -90, 74],
        [-105, 208, 55],
        [-490, 107, 94],
      ]) {
        const q = Math.hypot(x - a, z - b) / r;
        h += 5 * Math.exp(-((q - 1) ** 2) * 75) - 13 * Math.max(0, 1 - q * q);
      }
      pos.setY(i, h - 2);
    }
    g.computeVertexNormals();
    mesh(
      g,
      mat(0x9ca5c5, {
        map: photo('aerial_rocks_04_Diffuse', 1),
        bumpMap: photo('rocky_terrain_02_Diffuse', 121),
        bumpScale: 0.38,
      }),
      landGroup,
    ).receiveShadow = true;
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 71, uv.getY(i) * 71);
  } else {
    const g = new T.PlaneGeometry(1450, 1450);
    g.rotateX(-Math.PI / 2);
    const base = mat(route.zone === 'old' ? 0xd4bea6 : 0x828496, { map: photo('gravel_floor', 1) });
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 138, uv.getY(i) * 138);
    mesh(g, base, landGroup, beach ? -705 : -145, 3.98, 60).receiveShadow = true;
    for (const sign of [-1, 1]) {
      const tiles = mat(route.zone === 'old' ? 0xb9997e : 0x687488, { map: photo('gravel_floor', 1) });
      tiles.onBeforeCompile = (shader) => {
        shader.fragmentShader = shader.fragmentShader.replace(
          '#include <map_fragment>',
          `
 #include <map_fragment>
 vec2 grout=fract(vMapUv*vec2(6.,9.));diffuseColor.rgb*=.57+.61*smoothstep(.0,.034,min(grout.x,grout.y));
 `,
        );
      };
      strip(sign * 9.5, sign * 17, tiles, -0.078);
    }
    if (beach) {
      const sea = mesh(
        new T.PlaneGeometry(2600, 2600),
        new T.ShaderMaterial({
          uniforms: { t: breezeTime },
          vertexShader: `varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
          fragmentShader: `varying vec3 p;uniform float t;void main(){
 float waves=sin(p.x*.61+t)*cos(p.z*.82-t*.46)+.4*sin(2.4*p.x+1.6*p.z+t);
 vec3 d=normalize(p-cameraPosition);float sun=pow(max(0.,dot(normalize(vec3(.8,0.,.57)),d)+.012*waves),85.);
 vec3 c=mix(vec3(.013,.18,.23),vec3(.74,.52,.39),exp(-abs(d.y)*12.))+vec3(1.,.52,.17)*sun;
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`,
        }),
        landGroup,
        0,
        1.2,
        0,
      );
      sea.rotation.x = -Math.PI / 2;
    }
  }
  for (const sign of [-1, 1]) {
    strip(sign * 7.24, sign * 11.2, moon ? mat(0x3f4356) : flagstones(), -0.031);
    strip(
      sign * 7.54,
      sign * 7.72,
      new T.MeshBasicMaterial({ color: moon ? 0x54f7ff : route.zone === 'neon' ? 0xff4c95 : 0xffe6ba }),
      0.015,
    );
  }
}
function districts(put, beam, nearest) {
  rotors.length = 0;
  rails.forEach((side) => side.fill(1));
  const r = rng(route.seed + 94),
    night = route.zone === 'neon',
    old = route.zone === 'old',
    moon = route.zone === 'luna',
    coast = route.zone === 'coast';
  const trees = [],
    palms = [],
    emit = new Map(),
    blocks = [],
    o = new T.Object3D();
  function glow(x, y, z, w, h, d, color, angle = 0) {
    if (!emit.has(color)) emit.set(color, []);
    o.position.set(x, y, z);
    o.rotation.set(0, angle, 0);
    o.scale.set(w, h, d);
    o.updateMatrix();
    emit.get(color).push(o.matrix.clone());
  }
  function batch(geometry, material, list, shadow) {
    const inst = new T.InstancedMesh(geometry, material, list.length);
    list.forEach((m, i) => inst.setMatrixAt(i, m));
    inst.userData.reflectCity = true;
    inst.castShadow = inst.receiveShadow = shadow;
    landGroup.add(inst);
  }
  const spire = new T.ConeGeometry(1, 1, 16),
    ring = new T.TorusGeometry(1, 0.052, 10, 64);
  const gold = 0xffbd69,
    cyan = 0x65faff,
    rose = 0xff338c;
  if (moon) {
    for (let i = 0; i < 235; i++) {
      const x = r() * 1030 - 680,
        z = r() * 920 - 430,
        k = r() * 7 + 1;
      if (nearest(x, z)[0] > 23) put(sphere, x, -2, z, k * 1.6, k * 0.85, k, 0x59607c, r(), r(), r());
    }
    for (let s = 0; s < length; s += 5) {
      const a = sample(s);
      put(box, a.x, a.y - 0.81, a.z, 21.6, 1.37, 5.62, 0x30374a, -Math.atan(a.grade), a.yaw);
      if (s % 35 === 0) put(cylinder, a.x, a.y / 2 - 3, a.z, 2.1, a.y + 6, 2.1, 0x747e8f);
      if (s % 75 === 0) {
        put(ring, a.x, a.y + 1, a.z, 12, 12, 12, 0x7d89a8, 0, a.yaw);
        for (let j = 0; j < 13; j++) {
          let t = (j * Math.PI) / 12,
            q = at(s, Math.cos(t) * 11.42);
          glow(q.x, q.y + 1 + Math.sin(t) * 11.42, q.z, 0.49, 0.5, 0.75, j % 3 ? cyan : gold, a.yaw);
        }
      }
    }
    for (let i = 0; i < 54; i++) {
      const q = at((length * i) / 54, (i % 2 ? 1 : -1) * (48 + r() * 77)),
        k = 7 + 9 * r();
      if (nearest(q.x, q.z)[0] < k + 20) continue;
      put(cylinder, q.x, 4, q.z, k, 14, k, 0xb7bdd1);
      put(sphere, q.x, 11, q.z, k * 0.98, k * 0.71, k * 0.98, 0x455975);
      for (let j = 0; j < 18; j++) {
        let u = (TAU * j) / 18;
        glow(q.x + Math.sin(u) * k, 8, q.z + Math.cos(u) * k, k * 0.22, 1.42, 0.37, j % 4 ? cyan : gold, u);
      }
      put(cylinder, q.x, 17, q.z, 0.43, 24, 0.43, 0x75849d);
      glow(q.x, 29, q.z, 1, 1, 1, rose);
    }
  } else {
    const pitch = old ? 22 : 34;
    for (let i = -22; i < 10; i++)
      for (let j = -15; j <= 20; j++) {
        const x = i * pitch + 2,
          z = j * pitch + 2,
          dist = nearest(x, z)[0];
        if ((coast && x > 0) || dist < (old ? 24 : 31) || r() < (old ? 0.13 : coast ? 0.44 : 0.21)) continue;
        const w = pitch * (0.58 + r() * 0.26),
          d = pitch * (0.54 + r() * 0.28),
          h = old ? 9 + r() * 12 : night ? 18 + r() ** 2 * 116 : 10 + r() ** 2 * 48;
        const tint = [cyan, rose, gold, 0x947dff][(r() * 4) | 0];
        o.position.set(x, 4 + h / 2, z);
        o.scale.set(w, h, d);
        o.rotation.set(0, 0, 0);
        o.updateMatrix();
        blocks.push(o.matrix.clone());
        if (dist < 54) {
          const shop = night ? 0x182338 : old ? 0xd4ad87 : 0xd9eae8;
          put(box, x, 5.84, z, w + 0.59, 3.8, d + 0.6, shop);
          put(box, x, 7.88, z, w + 1.12, 0.29, d + 1.12, night ? 0x323d57 : 0xffe6c6);
          for (let face = 0; face < 4; face++) {
            const yaw = face * Math.PI * 0.5,
              W = face % 2 ? d : w,
              D = face % 2 ? w : d;
            if (!night && dist < 45) {
              const nearX = x + Math.sin(yaw) * D * 0.5,
                nearZ = z + Math.cos(yaw) * D * 0.5;
              const wall = (u, v) => [
                nearX + Math.cos(yaw) * u + Math.sin(yaw) * v,
                nearZ - Math.sin(yaw) * u + Math.cos(yaw) * v,
              ];
              if (nearest(nearX, nearZ)[0] < dist - 1)
                balconies(put, wall, W, yaw, h, old, Math.abs(i * 9 + j * 3 + face));
            }
            const pieces = Math.max(2, Math.floor(W / 3.8));
            for (let k = 0; k < pieces; k++) {
              const dx = W * ((k + 0.5) / pieces - 0.5);
              const pos = (u, v) => [
                x + Math.cos(yaw) * u + Math.sin(yaw) * v,
                z - Math.sin(yaw) * u + Math.cos(yaw) * v,
              ];
              const [px, pz] = pos(dx, D * 0.5 + 0.35);
              put(box, px, 5.63, pz, W / pieces - 0.38, 2.77, 0.12, night ? 0x162037 : 0x344656, 0, yaw);
              const [ax, az] = pos(dx, D * 0.5 + 0.82);
              put(
                box,
                ax,
                7.1,
                az,
                W / pieces - 0.14,
                0.22,
                1.38,
                night ? 0x191b37 : old ? (i % 2 ? 0xa33724 : 0x285454) : 0x16877c,
                0,
                yaw,
              );
              const [bx, bz] = pos(dx, D * 0.5 + 0.46);
              glow(bx, 6.68, bz, W / pieces - 0.53, night ? 0.19 : 0.075, 0.09, night ? tint : gold, yaw);
              put(box, bx, 5.47, bz, 0.072, 2.6, 0.12, 0x829398, 0, yaw);
            }
          }
        }
        put(box, x, h + 4, z, w + 0.59, 0.55, d + 0.59, old ? 0xffdda8 : 0x434a5d);
        if (old) {
          for (let s of [-1, 1])
            put(
              box,
              x,
              h + 5.68,
              z + s * d * 0.25,
              w + 0.95,
              0.53,
              d * 0.58,
              [0x9f4b37, 0xad6241, 0x7d493b][Math.abs(i + j) % 3],
              s * 0.51,
            );
          put(box, x + w * 0.23, h + 7, z - 1, 0.93, 3.8, 0.89, 0xeac6a0);
          if (r() < 0.054) {
            put(box, x, h + 10, z, 5, 16, 5, 0xd7b985);
            put(spire, x, h + 24, z, 4.2, 13, 4.2, 0x405e56);
            for (const side of [-1, 1]) put(box, x, h + 15, z + side * 2.52, 2.6, 3, 0.12, 0x493c31);
          }
        } else {
          put(box, x, h + 5.8, z, w * 0.63, 4, d * 0.6, 0x3b4056);
          if (night) {
            for (let k of [-1, 1]) {
              glow(x + k * w * 0.5, 4 + h * 0.54, z + d * 0.5, 0.39, h * 0.91, 0.38, tint);
              glow(x + k * w * 0.5, 4 + h * 0.54, z - d * 0.5, 0.39, h * 0.91, 0.38, tint);
            }
            glow(x, h + 3.45, z, w + 0.36, 0.51, d + 0.36, tint);
            if (r() < 0.34) {
              put(cylinder, x, h + 14, z, 0.31, 19, 0.31, 0x343652);
              glow(x, h + 24, z, 0.77, 0.94, 0.77, rose);
            }
          } else for (let k = 4; k < h; k += 4) put(box, x, 4 + k, z, w + 1, 0.32, d + 1, 0xfcebd4);
        }
      }
    if (blocks.length) {
      const facade = mat(0xffffff, { roughness: 0.48, metalness: 0.18 });
      facade.customProgramCacheKey = () => 'urban-' + (night ? 'night' : old ? 'old' : 'coast');
      facade.onBeforeCompile = (shader) => {
        shader.uniforms.streetDusk = dusk.amount;
        shader.uniforms.overcast = weatherFront.cover;
        shader.vertexShader =
          'varying vec3 unitPos,extent;varying float seedBlock;\n' +
          shader.vertexShader.replace(
            '#include <begin_vertex>',
            `
 #include <begin_vertex>
 unitPos=position;extent=vec3(instanceMatrix[0].x,instanceMatrix[1].y,instanceMatrix[2].z);
 seedBlock=fract(sin(dot(instanceMatrix[3].xz,vec2(34.56,13.245)))*4819.);
 `,
          );
        shader.fragmentShader =
          'uniform float streetDusk,overcast;varying vec3 unitPos,extent;varying float seedBlock;\n' +
          shader.fragmentShader
            .replace(
              '#include <map_fragment>',
              `
 vec2 faceUV=abs(unitPos.x)>.49999?unitPos.zy:unitPos.xy;
 float wallWidth=abs(unitPos.x)>.49999?extent.z:extent.x;
 vec2 grid=(faceUV+.5)*floor(vec2(wallWidth/${old ? '3.25' : '2.65'},extent.y/3.35));
 vec2 cell=abs(fract(grid)-.5);
 float randomWindow=fract(sin(dot(floor(grid),vec2(121.71,31.29))+seedBlock)*1351.);
 vec3 wall=${old ? 'mix(vec3(.74,.42,.23),vec3(.96,.81,.62),seedBlock)' : night ? 'mix(vec3(.013,.024,.054),vec3(.064,.091,.16),seedBlock)' : 'mix(vec3(.46,.79,.78),vec3(1.,.72,.59),seedBlock)'};
 vec2 aperture=${old ? 'vec2(.238,.337)' : 'vec2(.44,.353)'};
 vec2 f=max(fwidth(grid)*.48,vec2(.005));
 vec2 win=1.-smoothstep(aperture-f,aperture+f,cell);
 float pane=win.x*win.y;
 float distant=1.-smoothstep(.072,.25,max(f.x,f.y));
 vec2 mul=smoothstep(vec2(.01),vec2(.031),cell);
 float shade=1.-.56*step(.22,fract(grid.y))*step(.69,randomWindow);
 pane*=mix(1.,(.29+.71*mul.x*mul.y)*shade,distant);
 float course=fract(grid.y*10.);
 float brick=fract(grid.x*5.+.5*mod(floor(grid.y*10.),2.));
 wall*=1.-.13*distant*(1.-smoothstep(.02,.086,min(course,brick)));
 wall*=.87+.13*smoothstep(.04,.22,fract(grid.y));
 
 float rim=step(cell.x,aperture.x+.042)*step(cell.y,aperture.y+.045);
 vec3 glass=mix(vec3(.024,.051,.083),vec3(.16,.29,.39),seedBlock)*(.62+unitPos.y*.64);
 wall*=.87+.13*smoothstep(.0,.13,fract(grid.y));
 diffuseColor.rgb=mix(mix(wall,wall*.52,rim),glass,pane);
 float lit=step(${night ? '.57' : '.957'},randomWindow);
 // Intersect viewing rays with a virtual room behind each facade opening.
 float roomLight=1.;
 vec3 roomTint=mix(vec3(1.,.62,.29),vec3(.39,.73,1.),step(.58,seedBlock));
 float nightLight=${night ? '1.' : 'streetDusk'};
 lit=max(lit,smoothstep(.15,.83,nightLight)*step(.54,randomWindow));
 if(pane>.025&&distant>.01){
    vec3 incoming=inverseTransformDirection(-vViewPosition,viewMatrix);
    bool sideX=abs(unitPos.x)>.49999;
    vec3 local=sideX?incoming.zyx:incoming.xyz;
    vec2 raySlope=local.xy/max(.055,abs(local.z));
    vec2 startPos=fract(grid);
    vec2 faceT=(step(vec2(0.),raySlope)-startPos)/(mix(vec2(-1.),vec2(1.),step(vec2(0.),raySlope))*max(abs(raySlope),vec2(.0001)));
    float backZ=.78+.67*fract(randomWindow*14.37);
    float zHit=min(min(faceT.x,faceT.y),backZ);
    vec2 roomPt=startPos+raySlope*zHit;
    float ceiling=step(faceT.y,min(backZ,faceT.x))*step(.5,roomPt.y);
    float floorMask=step(faceT.y,min(backZ,faceT.x))*step(roomPt.y,.5);
    float sideWall=step(faceT.x,min(backZ,faceT.y));
    float interior=mix(.41,.32,sideWall);
    float bulb=ceiling*(1.-smoothstep(.056,.116,abs(fract(zHit*2.35)-.5)))*smoothstep(.07,.24,min(roomPt.x,1.-roomPt.x));
    interior+=ceiling*(.32+bulb*1.35);
    interior*=1.-.53*floorMask;
    float drape=step(.73,fract(randomWindow*31.21))*smoothstep(.19,.57,startPos.x);
    float slat=sin(100.*startPos.y+seedBlock*5.)*.18;
    float blind=step(.72,randomWindow)*smoothstep(.44,.49,startPos.y);
    interior=mix(interior,.41+slat,blind);
    interior=mix(interior,.21+.06*sin(110.*startPos.x),drape);
    // Horizontal rails and occasional partitions continue across lit rooms.
    float paneDivider=step(.71,fract(randomWindow*77.1))*(1.-smoothstep(.014,.032,abs(startPos.x-.313)));
    float shelf=(1.-smoothstep(.014,.041,abs(roomPt.y-.31)))*(1.-ceiling);
    interior*=1.-.74*max(paneDivider,shelf);
    float skyStrip=smoothstep(.0,.44,abs(local.y))*smoothstep(.31,.97,abs(local.z));
    float frame=max(1.-smoothstep(.009,.027,cell.x),1.-smoothstep(.007,.018,abs(cell.y-.236)));
    roomLight=mix(.56,interior*(1.-.83*frame),distant);
    vec3 ricochet=mix(vec3(.08,.14,.21),vec3(.35,.68,.94),skyStrip);
    ricochet=mix(ricochet,vec3(.065,.13,.32)+.078*vec3(seedBlock,.74,1.),nightLight);
    diffuseColor.rgb=mix(diffuseColor.rgb,ricochet,.49*pane*(1.-.67*overcast));
    diffuseColor.rgb*=1.-.71*frame*distant;
 }
 if(cell.x<.012||cell.y<.012)diffuseColor.rgb*=.57;
 `,
            )
            .replace(
              '#include <emissivemap_fragment>',
              `
 totalEmissiveRadiance+=pane*lit*roomTint*(.21+randomWindow*.72)*roomLight*1.32;
 totalEmissiveRadiance+=pane*vec3(.014,.038,.071)*nightLight*(1.-lit)*(.52+seedBlock*.68);
 `,
            );
      };
      batch(box, facade, blocks, true);
    }
    for (let s = 14; s < length; s += old ? 18 : 26) {
      for (let side of [-1, 1]) {
        const q = at(s, side * 13.4);
        if (nearest(q.x, q.z)[0] < 12 || (coast && q.x > 11)) continue;
        const tone = old ? 0x8a6e53 : 0x47505e;
        put(box, q.x, 4.27, q.z, 2.52, 0.62, 3.81, tone, 0, q.yaw);
        put(box, q.x, 4.63, q.z, 2.24, 0.24, 3.54, 0x3e613f, 0, q.yaw);
        if (!night) {
          let h = 2.2 + r() * 2;
          put(cylinder, q.x, 4.4 + h / 2, q.z, 0.16, h, 0.16, 0x564738);
          for (let j = 0; j < 6; j++) {
            const t = j * 2.4,
              dx = Math.sin(t) * 0.84,
              dz = Math.cos(t) * 0.84;
            beam(
              { x: q.x, y: h + 3.4, z: q.z },
              { x: q.x + dx, y: h + 5.25, z: q.z + dz },
              0.098,
              0.091,
              0x514024,
            );
            o.position.set(q.x + dx, 4 + h + r() * 1.7, q.z + dz);
            o.scale.set(3.72 + r(), 3.94 + r(), 1);
            o.rotation.set(0.15 * r(), t, 0);
            o.updateMatrix();
            trees.push(o.matrix.clone());
          }
        }
      }
    }
    if (trees.length)
      batch(
        new T.PlaneGeometry(1, 1),
        new T.MeshLambertMaterial({ map: canopyTexture(), alphaTest: 0.38, side: T.DoubleSide }),
        trees,
        true,
      );
    if (coast) {
      for (let z = -220; z < 401; z += 19) {
        let x = 18,
          h = 7 + r() * 4;
        if (nearest(x, z)[0] < 11) continue;
        put(cylinder, x, 4 + h / 2, z, 0.24, h, 0.24, 0x875b39);
        for (let j = 0; j < 16; j++) {
          let a = j * 2.4,
            L = 2.65 + r() * 2.04;
          o.position.set(x, h + 4, z);
          o.rotation.set(-0.42 + (j % 5) * 0.177, a, 0, 'YXZ');
          o.scale.set(1, 1, L * 0.25);
          o.updateMatrix();
          palms.push(o.matrix.clone());
        }
      }
      batch(fronds(), new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }), palms, true);
      for (let i = 0; i < 17; i++) {
        const x = 75 + r() * 269,
          z = -230 + r() * 630;
        put(sphere, x, 1.55, z, 2.1, 0.98, 6, 0xf6ede5);
        put(cylinder, x, 7, z, 0.087, 12, 0.087, 0x777779);
        for (let j = 0; j < 14; j++)
          put(
            box,
            x,
            2.3 + j * 0.69,
            z + 2 * (1 - j / 14),
            0.089,
            0.73,
            3.94 * (1 - j / 14),
            i % 4 ? 0xfff0da : 0xeb6131,
          );
      }
    }
  }
  for (let s = 2; s < length; s += 4)
    for (let side of [-1, 1]) {
      const q = at(s, side * 8.78);
      put(
        box,
        q.x,
        q.y + 0.32,
        q.z,
        0.46,
        0.74,
        4.22,
        moon ? 0x475275 : night ? 0x1d253d : old ? 0xb5a180 : 0xf9ebe0,
        -Math.atan(q.grade),
        q.yaw,
      );
      glow(
        q.x,
        q.y + 0.71,
        q.z,
        0.49,
        0.081,
        3.93,
        night || moon ? (side < 0 ? cyan : rose) : s % 8 === 2 ? gold : 0xffffff,
        q.yaw,
      );
      if (night && s % 24 === 2) {
        const a = at(s, side * 12);
        put(box, a.x, a.y + 2.35, a.z, 0.24, 4.7, 0.24, 0x30304a, 0, a.yaw);
        for (let k = 0; k < 5; k++)
          glow(a.x, a.y + 2.1 + k * 0.57, a.z, 0.23, 0.26, 3.85 - k * 0.51, side < 0 ? cyan : rose, a.yaw);
      }
    }
  if (!moon) promenade(put, beam, glow, nearest, night, old);
  for (const [color, list] of emit) {
    const m = new T.MeshBasicMaterial({ color });
    m.color.multiplyScalar(night || moon ? 2.45 : 1);
    batch(box, m, list, false);
  }
}
function canopyTexture() {
  if (textures.has('streetLeaves')) return textures.get('streetLeaves');
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const g = c.getContext('2d'),
    rand = rng(6431);
  for (let i = 0; i < 180; i++) {
    const a = i * 2.4,
      r = Math.sqrt(rand()) * 198,
      x = 256 + Math.sin(a) * r,
      y = 256 + Math.cos(a) * r;
    g.strokeStyle = '#483f2e';
    g.lineWidth = 2.1;
    g.beginPath();
    g.moveTo(256, 415);
    g.quadraticCurveTo(x, 320, x, y);
    g.stroke();
    for (let j = 0; j < 68; j++) {
      const u = rand() * 6.28,
        d = Math.sqrt(rand()) * 46;
      g.fillStyle =
        'hsl(' +
        (72 + rand() * 39) +
        ', ' +
        (24 + rand() * 31) +
        '%, ' +
        (15 + rand() * 23 + (380 - y) * 0.062) +
        '%)';
      g.beginPath();
      g.ellipse(
        x + d * Math.cos(u),
        y + d * Math.sin(u),
        4 + rand() * 6,
        2.2 + rand() * 2.9,
        u + 0.4,
        0,
        TAU,
      );
      g.fill();
    }
  }
  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  textures.set('streetLeaves', tex);
  return tex;
}
function fronds() {
  const points = [],
    indices = [],
    colors = [];
  const sample = (t, side, light) => {
    let i = points.length / 3,
      reach = 0.55 * Math.sin(Math.PI * t) ** 0.66;
    points.push(side * reach, 1.05 * t - 1.6 * t * t - 0.22 * Math.abs(side), t * 4 + 0.24 * Math.abs(side));
    colors.push(0.048 * light, 0.185 * light, 0.051 * light);
    return i;
  };
  for (let i = 0; i < 30; i++) {
    const t = i / 30;
    for (let side of [-1, 1]) {
      const j = sample(t, 0, 0.92);
      sample(t, side, 1.05);
      sample(t + 0.028, side, 0.52);
      sample(t + 1 / 30, 0, 0.82);
      indices.push(j, j + 1, j + 2, j, j + 2, j + 3);
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(points, 3));
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}
