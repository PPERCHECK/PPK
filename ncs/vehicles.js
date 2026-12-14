'use strict';
const showroomCache = new Map();
const fleetColors = [
  0xef200e, 0x3371b5, 0xe3e6ee, 0x9756b8, 0x454667, 0x494f59, 0xf06e25, 0xed3f41, 0x233d9b,
];
models.forEach((car, i) => (car.paint = fleetColors[i]));
function prepareBody(id) {
  if (showroomCache.has(id)) return showroomCache.get(id);
  if (id === 0)
    return {
      width: 2.08,
      height: 1.28,
      depth: 4.56,
      axles: [
        [0.98, 1.385],
        [0.98, -1.385],
      ],
    };
  const asset = fleet[id],
    geo = new T.BufferGeometry();
  function read(encoded, Type = Float32Array) {
    const bytes = atob(encoded),
      out = new Uint8Array(bytes.length);
    for (let i = 0; i < bytes.length; i++) out[i] = bytes.charCodeAt(i);
    return new Type(out.buffer);
  }
  for (const [name, field, size] of [
    ['position', 'pos', 3],
    ['normal', 'normal', 3],
    ['uv', 'uv', 2],
  ])
    geo.setAttribute(name, new T.BufferAttribute(read(asset[field]), size));
  geo.setIndex(new T.BufferAttribute(read(asset.indices, Uint32Array), 1));
  geo.computeBoundingBox();
  const center = geo.boundingBox.getCenter(new T.Vector3()),
    size = geo.boundingBox.getSize(new T.Vector3());
  const width = [2.09, 1.94, 2.14, 2.04, 1.98, 2.16, 2.13, 2.02, 2.14][id],
    depth = [4.56, 4.03, 4.76, 4.59, 4.36, 4.88, 4.7, 4.21, 4.61][id];
  const height = [1.28, 1.52, 1.16, 1.3, 1.38, 1.41, 1.22, 1.53, 1.22][id];
  const sx = width / size.x,
    sz = depth / size.z;
  geo.translate(-center.x, -geo.boundingBox.min.y, -center.z);
  geo.scale(sx, height / size.y, sz);
  geo.computeBoundingBox();
  permanent.add(geo);
  const maps = asset.images.map((image, i) => {
    const t = new T.TextureLoader().load('data:image/jpeg;base64,' + image);
    t.flipY = false;
    t.anisotropy = 16;
    if (i === 0) t.colorSpace = T.SRGBColorSpace;
    textures.set('car' + id + '/' + i, t);
    return t;
  });
  const axles = asset.axles.map(([x, z]) => [x * sx, (z - center.z) * sz]);
  const body = { geo, maps, axles, width, depth, height };
  showroomCache.set(id, body);
  return body;
}
function carModel(id, override) {
  const { geo, maps, axles, width, height, depth } = prepareBody(id),
    p = new T.Group();
  p.userData.film = { value: 0 };
  let body;
  if (id !== 0) {
    const [map, orm, normalMap] = maps;
    const coat = new T.MeshPhysicalMaterial({
      map,
      metalnessMap: orm,
      roughnessMap: orm,
      normalMap,
      metalness: 0.66,
      roughness: 0.47,
      clearcoat: 0.94,
      clearcoatRoughness: route.wet ? 0.042 : 0.076,
      envMapIntensity: 1.24,
    });
    coat.normalScale.set(0.66, 0.66);
    body = mesh(geo, coat, p);
    body.castShadow = true;
    body.receiveShadow = true;
    const paintColor = new T.Color(override ?? fleetColors[id]);
    coat.onBeforeCompile = (shader) => {
      installGlass(shader, id, width, height, depth);
      shader.uniforms.paintColor = { value: paintColor };
      shader.uniforms.customColor = { value: override == null ? 0 : 1 };
      shader.fragmentShader =
        'uniform vec3 paintColor;uniform float customColor;\n' +
        shader.fragmentShader.replace(
          '#include <map_fragment>',
          `
   #include <map_fragment>
   vec3 base=diffuseColor.rgb;
   float hi=max(base.r,max(base.g,base.b)),lo=min(base.r,min(base.g,base.b));
   float sat=(hi-lo)/(hi+0.001);
   float mask=smoothstep(.22,.55,sat)*smoothstep(.032,.16,hi);
   if(${[2, 5].includes(id) ? 'true' : 'false'})mask=max(mask,smoothstep(.045,.15,hi)*(1.-smoothstep(.76,.98,hi)));
   diffuseColor.rgb=mix(base,paintColor*(.46+.76*hi),mask*customColor);
   diffuseColor.rgb=mix(diffuseColor.rgb,paintColor*(.38+.96*hi),mask*.44);diffuseColor.rgb*=.92;
   if(hi<.055)diffuseColor.rgb*=.62;

  `,
        );
      sportVinyl(shader, id);
      lacquerReflection(shader);
      surfaceWear(shader, p, id);
    };
    coat.customProgramCacheKey = () => 'paint-' + id;
  }
  const brakeSteel = machinedRotor(),
    caliper = mat(id % 2 ? 0xff9010 : 0xd31808, { metalness: 0.43, roughness: 0.28 });
  const red = mat(0xee1910, { emissive: new T.Color(3.47, 0.041, 0.012), emissiveIntensity: 0.7 }),
    carbon = carbonFinish(),
    chrome = mat(0xabb5bd, { roughness: 0.21, metalness: 0.88 }),
    rim = mat(
      [0x393e47, 0xe6e1d3, 0x353942, 0x303033, 0xab7747, 0x373a40, 0x39393b, 0xf5eddb, 0x262c34][id],
      { roughness: 0.25, metalness: 0.77 },
    ),
    rubber = tyreSurface(id === 1 || id === 7),
    lamp = new T.MeshBasicMaterial({ color: new T.Color(2.6, 2.52, 2.35) });
  p.userData.wheels = [];
  p.userData.red = red;
  const style = bodyStyle(id);
  if (style.rim) rim.color.set(rimFinishes[style.rim]);
  if (body) applyLacquer(body.material, style.finish);
  if (style.rim === 2) rim.metalness = 0.45;
  const ray = new T.Raycaster();
  const customPlateZ = id === 0 ? buildVela(p, override ?? fleetColors[id], carbon, red, lamp, chrome) : null;
  if (id !== 0) sillTrim(p, body, id, axles, height, carbon, chrome);
  if (id !== 0) fitLighting(p, body, id, width, height, depth, carbon, red, lamp, chrome);
  for (const side of [-1, 1]) {
    for (const [outer, z] of axles) {
      const radius = [0.374, 0.354, 0.386, 0.385, 0.363, 0.386, 0.374, 0.35, 0.384][id];
      const wheel = new T.Group();
      p.add(wheel);
      p.userData.wheels.push(wheel);
      const x = outer - 0.081;
      wheel.position.set(side * x, radius, z);
      wheel.scale.setScalar(radius / 0.424);
      const profile = [
        [0.282, -0.106],
        [0.357, -0.12],
        [0.403, -0.1],
        [0.421, -0.073],
        [0.424, 0.055],
        [0.416, 0.09],
        [0.39, 0.11],
        [0.32, 0.128],
        [0.282, 0.12],
      ];
      const tire = mesh(
        new T.LatheGeometry(
          profile.map(([r, d]) => new T.Vector2(r, d)),
          84,
        ),
        rubber,
        wheel,
      );
      tire.rotation.z = -Math.PI / 2;
      rubber.side = T.DoubleSide;
      const disk = mesh(cylinder, carbon, wheel, side * 0.117);
      disk.scale.set(0.301, 0.014, 0.301);
      disk.rotation.z = Math.PI / 2;
      function ring(r, t, d, m) {
        const o = mesh(new T.TorusGeometry(r, t, 5, 40), m, wheel, side * d);
        o.rotation.y = Math.PI / 2;
      }
      const rotor = mesh(new T.RingGeometry(0.071, 0.238, 72), brakeSteel, wheel, side * 0.129);
      rotor.rotation.y = (side * Math.PI) / 2;
      const factor = radius / 0.424;
      const pad = block(
        p,
        caliper,
        side * (x + 0.139 * factor),
        radius,
        z - 0.172 * factor,
        0.026 * factor,
        0.176 * factor,
        0.067 * factor,
      );
      pad.rotation.x = 0.15;
      pad.userData.unsprung = true;
      Object.assign(wheel.userData, { rest: radius, caliper: pad, deflect: 0, deflectV: 0 });
      for (let j = 0; j < 5; j++) {
        const t = (j * TAU) / 5;
        const bolt = mesh(cylinder, chrome, wheel, side * 0.18, 0.046 * Math.sin(t), 0.046 * Math.cos(t));
        bolt.scale.set(0.009, 0.012, 0.009);
        bolt.rotation.z = Math.PI / 2;
      }
      ring(0.305, 0.012, 0.136, chrome);
      ring(0.262, 0.008, 0.14, rim);
      ring(0.072, 0.01, 0.17, chrome);
      const spokes = [5, 12, 6][style.spokes - 1] || [5, 8, 7, 6, 5, 5, 9, 10, 6][id];
      for (let j = 0; j < spokes; j++) {
        const a = (TAU * j) / spokes;
        const width = [0.023, 0.032, 0.014, 0.038][style.spokes || 0];
        const twist = [0.11, 0.09, -0.07, 0.33][style.spokes || 0];
        forgedSpoke(wheel, rim, side, a, twist, width, false);
        if (!style.spokes || style.spokes === 1) {
          forgedSpoke(wheel, rim, side, a, twist - 0.245, 0.011, true);
        }
      }
      ring(0.367, 0.0035, 0.12, rubber);
      ring(0.341, 0.004, 0.126, rubber);
      const hub = mesh(cylinder, rim, wheel, side * 0.166);
      hub.scale.set(0.062, 0.025, 0.062);
      hub.rotation.z = Math.PI / 2;
      const cap = mesh(cylinder, chrome, wheel, side * 0.184);
      cap.scale.set(0.028, 0.012, 0.028);
      cap.rotation.z = Math.PI / 2;
      batchPanels(wheel, new Set([tire, rotor]));
      detailLevel(wheel, side, spokes, rubber, rim, tire, carbon);
    }
  }
  function rearPoint(x, y) {
    ray.set(new T.Vector3(x, y, -4), new T.Vector3(0, 0, 1));
    return ray.intersectObject(body, false)[0]?.point.z ?? -depth * 0.46;
  }
  const fasciaY = id === 0 ? 0.332 : height * 0.37;
  const badge = document.createElement('canvas');
  badge.width = 256;
  badge.height = 64;
  const ctx = badge.getContext('2d');
  paintPlate(ctx, style);
  const label = new T.CanvasTexture(badge);
  label.colorSpace = T.SRGBColorSpace;
  const zPlate = customPlateZ ?? rearPoint(0, fasciaY) - 0.028;
  block(p, carbon, 0, fasciaY, zPlate, 0.505, 0.142, 0.046);
  const plate = mesh(
    new T.PlaneGeometry(0.465, 0.112),
    new T.MeshBasicMaterial({ map: label }),
    p,
    0,
    fasciaY,
    zPlate - 0.024,
  );
  plate.rotation.y = Math.PI;
  if (id !== 0 && id !== 2)
    for (const side of [-1, 1]) {
      const exhaustZ = rearPoint(side * width * 0.275, 0.285);
      const tip = mesh(cylinder, chrome, p, side * width * 0.275, 0.285, exhaustZ + 0.014);
      tip.scale.set(0.066, 0.12, 0.066);
      tip.rotation.x = Math.PI / 2;
      const opening = mesh(cylinder, carbon, p, side * width * 0.275, 0.285, exhaustZ - 0.05);
      opening.scale.set(0.054, 0.017, 0.054);
      opening.rotation.x = Math.PI / 2;
    }
  if (![0, 1, 7].includes(id)) {
    const lip = [];
    for (let i = 0; i < 25; i++) {
      const x = (i / 24 - 0.5) * width * 0.79,
        y = height * 0.206 + 0.036 * Math.pow(x, 2);
      lip.push(new T.Vector3(x, y, rearPoint(x, y) - 0.022));
    }
    mesh(new T.TubeGeometry(new T.CatmullRomCurve3(lip), 32, 0.029, 5, false), carbon, p);
    for (let i = -2; i <= 2; i++) {
      const x = i * 0.135;
      block(p, carbon, x, height * 0.192, rearPoint(x, height * 0.2) + 0.025, 0.018, 0.116, 0.16);
    }
  }
  batchPanels(p, new Set([body, plate, ...p.children.filter((o) => o.userData.unsprung)]));
  carRig(p, body, plate, brakeSteel, axles);
  p.traverse((o) => {
    if (o.isMesh) o.castShadow = !o.userData.noCast && !o.userData.unsprung;
  });
  if (mode !== 'garage') jetMesh(p, id, width, rearPoint);
  if (route.wet && !(mode === 'garage' && !prefs.outdoor)) {
    const glow = featherTexture('brakeReflection', [
      [0, 'rgba(255,66,23,.88)'],
      [0.3, 'rgba(225,35,17,.4)'],
      [1, 'rgba(213,31,20,0)'],
    ]);
    const m = new T.MeshBasicMaterial({
      map: glow,
      transparent: true,
      opacity: 0.82,
      blending: T.AdditiveBlending,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
    });
    for (const sign of [-1, 1]) {
      p.userData.reflectedStop = m;
      const pool = mesh(new T.PlaneGeometry(0.53, 2.7), m, p, sign * width * 0.29, 0.034, -depth * 0.62);
      pool.rotation.x = -Math.PI / 2;
      pool.renderOrder = 3;
    }
  }
  wheelShadow(p);
  return p;
}

// The brake face uses polar machining marks, countersunk holes and a separate
// floating bell. The texture stays on the rotating rotor, away from the caliper.
function machinedRotor() {
  let map = textures.get('track-rotor');
  if (!map) {
    const disk = document.createElement('canvas');
    disk.width = disk.height = 768;
    const g = disk.getContext('2d');
    g.translate(384, 384);
    const rand = rng(7754);
    function circle(x, y, r, color) {
      g.fillStyle = color;
      g.beginPath();
      g.arc(x, y, r, 0, TAU);
      g.fill();
    }
    function arc(r, a, b, w, color) {
      g.beginPath();
      g.arc(0, 0, r, a, b);
      g.lineWidth = w;
      g.strokeStyle = color;
      g.stroke();
    }
    circle(0, 0, 390, '#303844');
    circle(0, 0, 381, '#adb5c0');
    for (let i = 0; i < 440; i++) {
      const r = 177 + rand() * 201,
        a = rand() * TAU;
      arc(r, a, a + 3 + rand() * 3, rand() * 2.5 + 0.25, rand() > 0.42 ? '#222b3935' : '#ffffff53');
    }
    circle(0, 0, 204, '#313641');
    circle(0, 0, 165, '#687081');
    arc(168, 0, TAU, 3, '#11151c');
    for (let i = 0; i < 24; i++) {
      g.rotate(TAU / 24);
      if (i % 2 === 0) {
        circle(180, 0, 14, '#171a22');
        circle(180, 0, 10, '#c7c9c4');
        circle(180, 0, 5, '#4e4b46');
      }
      for (let j = 0; j < 3; j++) {
        const x = 245 + 54 * j,
          y = 3 * j * j;
        circle(x, y, 10, '#494c54');
        circle(x + 1.5, y + 1.5, 8.5, '#f1f3fd');
        circle(x, y, 7.5, '#121417');
      }
      g.beginPath();
      g.moveTo(215, -21);
      g.quadraticCurveTo(284, -51, 365, -32);
      g.lineWidth = 5;
      g.strokeStyle = '#313546';
      g.stroke();
    }
    map = new T.CanvasTexture(disk);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    textures.set('track-rotor', map);
  }
  return mat(0xe4e9ef, { map, metalness: 0.66, roughness: 0.36, bumpMap: map, bumpScale: 0.00125 });
}
// Loft a chamfered section from the recessed centre to the outer bead. Spoke
// directions mirror across the car so both wheels sweep towards the tail.
function forgedSpoke(group, material, side, angle, twist, halfWidth, fork) {
  const pos = [],
    ix = [];
  const profile = [
    [0.66, 1],
    [-0.66, 1],
    [-1, 0.66],
    [-1, -0.77],
    [-0.65, -1],
    [0.65, -1],
    [1, -0.77],
    [1, 0.66],
  ];
  const rows = fork
    ? [
        [0.126, 0.165, 1.3],
        [0.164, 0.176, 1],
        [0.226, 0.184, 0.71],
        [0.284, 0.151, 1.06],
      ]
    : [
        [0.041, 0.17, 1.14],
        [0.098, 0.159, 0.94],
        [0.171, 0.175, 0.84],
        [0.239, 0.181, 0.76],
        [0.286, 0.154, 1.12],
      ];
  for (let i = 0; i < rows.length; i++) {
    const [r, x, scale] = rows[i],
      t = i / (rows.length - 1);
    const a = angle + (fork ? 0.051 : 0) + t * (twist + (fork ? -0.024 : 0));
    const s = Math.sin(a),
      c = Math.cos(a);
    for (let k = 0; k < 8; k++) {
      const [u, v] = profile[k],
        offset = u * halfWidth * scale;
      pos.push(side * (x + 0.013 * v), r * c - offset * s, r * s + offset * c);
      if (!i) continue;
      const j = 8 * i + k,
        l = 8 * i + ((k + 1) % 8);
      if (side > 0) ix.push(j, j - 8, l, l, j - 8, l - 8);
      else ix.push(j, l, j - 8, l, l - 8, j - 8);
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  geo.setIndex(ix);
  geo.computeVertexNormals();
  mesh(geo, material, group);
}
// One shadow silhouette per wheel. A second rolling assembly omits subpixel
// hardware in mid-distance shots. It rotates and steers with the original rim.
function detailLevel(wheel, side, spokes, rubber, rim, tire, carbon) {
  const parts = [...wheel.children];
  for (const o of parts) {
    o.userData.noCast = o !== tire;
    o.receiveShadow = true;
  }
  const mid = new T.Group();
  const edge = mesh(
    new T.LatheGeometry(
      [
        [0.268, -0.09],
        [0.389, -0.102],
        [0.424, -0.072],
        [0.424, 0.072],
        [0.39, 0.103],
        [0.268, 0.115],
      ].map((p) => new T.Vector2(...p)),
      28,
    ),
    rubber,
    mid,
  );
  edge.rotation.z = -Math.PI * 0.5;
  const ring = mesh(new T.TorusGeometry(0.273, 0.021, 4, 22), rim, mid, side * 0.123);
  ring.rotation.y = Math.PI / 2;
  for (let i = 0; i < spokes; i++) {
    const a = (TAU * i) / spokes;
    const strut = block(
      mid,
      rim,
      side * 0.137,
      0.134 * Math.cos(a),
      0.134 * Math.sin(a),
      0.017,
      0.278,
      0.043,
    );
    strut.rotation.x = a + 0.07;
  }
  const back = mesh(cylinder, carbon, mid, side * 0.08);
  back.scale.set(0.269, 0.02, 0.269);
  back.rotation.z = Math.PI * 0.5;
  batchPanels(mid, new Set([edge]));
  for (const item of mid.children) {
    item.userData.noCast = item !== edge;
    item.receiveShadow = true;
  }
  mid.visible = false;
  wheel.add(mid);
  Object.assign(wheel.userData, { parts, mid });
}
function rollingDetail(rig, level) {
  if (rig.level === level) return;
  rig.level = level;
  rig.far.visible = level === 2;
  rig.plate.visible = level < 2;
  for (const wheel of rig.wheels) {
    const u = wheel.userData;
    wheel.visible = level < 2;
    u.caliper.visible = level === 0;
    u.mid.visible = level === 1;
    for (const o of u.parts) o.visible = level === 0;
  }
}
