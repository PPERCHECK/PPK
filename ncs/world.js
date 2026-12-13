'use strict';
const T = THREE,
  TAU = 2 * Math.PI,
  clamp = (x, a, b) => Math.max(a, Math.min(b, x)),
  mix = (a, b, t) => a + (b - a) * t;
function rng(seed) {
  return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
}
const routes = [
  {
    name: 'Медная бухта',
    desc: 'Тёплый ветер с моря и быстрые дуги вдоль скал Медной бухты.',
    place: 'Южное побережье',
    land: 0xb69b66,
    grass: 0x858849,
    sky: 0x397595,
    haze: 0xffcb96,
    sun: [0.8, 0.21, 0.56],
    points: [
      [0, 0],
      [12, 138],
      [-48, 252],
      [-170, 296],
      [-266, 208],
      [-220, 106],
      [-287, -12],
      [-176, -141],
      [-52, -132],
    ],
    height: (x, z) => 8 + 3 * Math.sin(z * 0.016) + 2 * Math.cos(x * 0.023),
    seed: 57,
  },
  {
    name: 'Хвойный перевал',
    desc: 'Холодный утренний свет пробивается сквозь ели на горном серпантине.',
    place: 'Северное нагорье',
    land: 0x77836b,
    grass: 0x536e45,
    sky: 0x4c799a,
    haze: 0xd9e2d5,
    sun: [0.72, 0.45, 0.4],
    points: [
      [0, 0],
      [52, 96],
      [19, 204],
      [-96, 255],
      [-165, 191],
      [-86, 121],
      [-141, 58],
      [-262, 101],
      [-305, -3],
      [-218, -115],
      [-110, -76],
      [-62, -134],
    ],
    height: (x, z) => 16 + 9 * Math.sin(z * 0.013) + 4 * Math.cos(x * 0.02),
    seed: 77,
  },
  {
    name: 'Алый каньон',
    desc: 'Раскалённое плато, красный песчаник и длинная прямая через каньон.',
    place: 'Восточная пустыня',
    land: 0xc78756,
    grass: 0xb38a48,
    sky: 0x497eaa,
    haze: 0xf9bd93,
    sun: [-0.65, 0.4, -0.48],
    points: [
      [0, 0],
      [-8, 155],
      [-45, 340],
      [-155, 365],
      [-198, 233],
      [-302, 202],
      [-308, 83],
      [-222, 11],
      [-210, -136],
      [-109, -204],
      [-24, -124],
    ],
    height: (x, z) => 11 + 5 * Math.sin(x * 0.019) + 3 * Math.cos(z * 0.022),
    seed: 91,
  },
];
const models = [
  {
    name: 'Vela GT',
    type: 'Гран-туризмо',
    paint: 0xe25626,
    max: 71,
    acc: 12.3,
    grip: 1.04,
    w: 1.04,
    h: 0.98,
    spoiler: false,
  },
  {
    name: 'Kestrel R',
    type: 'Раллийное купе',
    paint: 0xeab63e,
    max: 63,
    acc: 14.4,
    grip: 1.26,
    w: 0.97,
    h: 1.1,
    spoiler: true,
  },
  {
    name: 'Nox RS',
    type: 'Спортпрототип',
    paint: 0x197e86,
    max: 78,
    acc: 10.8,
    grip: 0.96,
    w: 1.11,
    h: 0.86,
    spoiler: true,
  },
];
const el = (id) => document.getElementById(id);
let renderer;
try {
  renderer = new T.WebGLRenderer({
    canvas: el('world'),
    antialias: true,
    powerPreference: 'high-performance',
  });
} catch (e) {
  startup.fail('Для гонки требуется WebGL. Включите аппаратное ускорение в браузере и перезагрузите игру.');
  throw e;
}
renderer.outputColorSpace = T.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFSoftShadowMap;
const scene = new T.Scene(),
  camera = new T.PerspectiveCamera(54, 1, 0.12, 2100);
const light = new T.DirectionalLight(0xffe0b0, 2.1),
  hemi = new T.HemisphereLight(0xdcecf3, 0xa18b70, 1.65);
scene.add(light, light.target, hemi);
light.castShadow = true;
light.shadow.mapSize.set(1024, 1024);
Object.assign(light.shadow.camera, { left: -54, right: 54, top: 54, bottom: -54, near: 1, far: 265 });
light.shadow.normalBias = 0.014;
light.shadow.bias = -0.00013;
light.shadow.radius = 2.2;
const mat = (color, opts = {}) => new T.MeshStandardMaterial({ color, roughness: 0.82, ...opts });
function mesh(g, m, parent, x = 0, y = 0, z = 0) {
  const o = new T.Mesh(g, m);
  o.position.set(x, y, z);
  parent.add(o);
  return o;
}
const box = new T.BoxGeometry(1, 1, 1),
  cylinder = new T.CylinderGeometry(1, 1, 1, 16),
  sphere = new T.SphereGeometry(1, 16, 10);
const permanent = new Set([box, cylinder, sphere]);
const textures = new Map();
function photo(key, scale = 0) {
  if (textures.has(key)) return textures.get(key);
  const texture = new T.TextureLoader().load(surfaceImages[key]);
  texture.colorSpace = T.SRGBColorSpace;
  if (scale) {
    texture.wrapS = texture.wrapT = T.RepeatWrapping;
    texture.repeat.set(scale, scale);
    texture.anisotropy = Math.min(16, renderer.capabilities.getMaxAnisotropy());
  } else texture.mapping = T.EquirectangularReflectionMapping;
  textures.set(key, texture);
  return texture;
}
function block(p, m, x, y, z, w, h, d) {
  const o = mesh(box, m, p, x, y, z);
  o.scale.set(w, h, d);
  return o;
}
function disposeTree(root) {
  const gs = new Set(),
    ms = new Set(),
    ts = new Set();
  root.traverse((o) => {
    if (o.geometry && !permanent.has(o.geometry)) gs.add(o.geometry);
    if (o.material)
      for (const m of [].concat(o.material)) {
        ms.add(m);
        if (m.map) ts.add(m.map);
      }
    if (o.customDepthMaterial) ms.add(o.customDepthMaterial);
    if (o.isInstancedMesh) o.dispose();
  });
  root.removeFromParent();
  gs.forEach((g) => g.dispose());
  ms.forEach((m) => m.dispose());
  ts.forEach((t) => {
    if (![...textures.values()].includes(t)) t.dispose();
  });
}
// Static panels share a draw call per material. Wheels retain independent rotational transforms.
function batchPanels(parent, skip) {
  const batches = new Map();
  parent.updateMatrixWorld(true);
  for (const obj of [...parent.children]) {
    if (!obj.isMesh || skip.has(obj)) continue;
    obj.updateMatrix();
    let g = obj.geometry.index ? obj.geometry.toNonIndexed() : obj.geometry.clone();
    g.applyMatrix4(obj.matrix);
    let batch = batches.get(obj.material);
    if (!batch) {
      batch = { pos: [], norm: [] };
      batches.set(obj.material, batch);
    }
    for (const v of g.attributes.position.array) batch.pos.push(v);
    for (const n of g.attributes.normal.array) batch.norm.push(n);
    parent.remove(obj);
    if (!permanent.has(obj.geometry)) obj.geometry.dispose();
    g.dispose();
  }
  for (const [m, b] of batches) {
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(b.pos, 3));
    g.setAttribute('normal', new T.Float32BufferAttribute(b.norm, 3));
    const piece = mesh(g, m, parent);
    piece.castShadow = true;
  }
}
let landGroup,
  route,
  curve,
  path = [],
  length = 0,
  sky,
  waterSurface,
  signalLights = [];
const rails = [new Uint8Array(900), new Uint8Array(900)];
const N = 900;
function sample(s) {
  const u = ((((s % length) + length) % length) / length) * N,
    i = Math.floor(u) % N,
    a = path[i],
    b = path[(i + 1) % N],
    t = u - Math.floor(u);
  return {
    x: mix(a.x, b.x, t),
    y: mix(a.y, b.y, t),
    z: mix(a.z, b.z, t),
    yaw: a.yaw + angle(b.yaw - a.yaw) * t,
    grade: mix(a.grade, b.grade, t),
    bend: mix(a.bend, b.bend, t),
  };
}
function angle(a) {
  return Math.atan2(Math.sin(a), Math.cos(a));
}
function at(s, d = 0) {
  const a = sample(s);
  a.x -= Math.cos(a.yaw) * d;
  a.z += Math.sin(a.yaw) * d;
  return a;
}
function buildPath(r) {
  curve = new T.CatmullRomCurve3(
    r.points.map(([x, z]) => new T.Vector3(x, 0, z)),
    true,
  );
  curve.arcLengthDivisions = 3600;
  length = curve.getLength();
  path = [];
  for (let i = 0; i < N; i++) {
    const p = curve.getPointAt(i / N),
      v = curve.getTangentAt(i / N);
    path.push({ x: p.x, z: p.z, y: r.height(p.x, p.z) + 0.18, yaw: Math.atan2(v.x, v.z) });
  }
  for (let i = 0; i < N; i++) {
    let a = path[(i + N - 1) % N],
      b = path[(i + 1) % N];
    path[i].grade = ((b.y - a.y) * N) / (2 * length);
    path[i].bend = (angle(b.yaw - a.yaw) * N) / (2 * length);
  }
}
function strip(left, right, m, lift, filter = () => true) {
  let pos = [],
    uv = [],
    idx = [];
  for (let i = 0; i <= N; i++) {
    const s = (i * length) / N;
    for (const [j, d] of [left, right].entries()) {
      const a = at(s, d);
      pos.push(a.x, a.y + lift, a.z);
      uv.push(j, s / 12);
    }
    if (i < N && filter(i)) {
      let k = i * 2;
      idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  m.side = T.DoubleSide;
  const o = mesh(g, m, landGroup);
  o.receiveShadow = true;
}
function makeSky() {
  const key =
      ([3, 4].includes(skyMode())
        ? 'kloofendal_misty_morning_puresky'
        : route.wet
          ? 'qwantani_dusk_2_puresky'
          : null) ??
      route.skyKey ??
      ['qwantani_sunset_puresky', 'kloofendal_48d_partly_cloudy_puresky', 'kiara_7_late-afternoon'][
        routes.indexOf(route)
      ],
    panorama = photo(key);
  scene.background = panorama;
  scene.environment = panorama;
  sky = { sun: new T.Vector3(...route.sun).normalize() };
}
function scannedStone() {
  const part = stoneScan.nodes[0].pieces[0],
    decode = (type, data) => new type(Uint8Array.from(atob(data), (c) => c.charCodeAt(0)).buffer),
    g = new T.BufferGeometry();
  for (const [name, field, stride] of [
    ['position', 'p', 3],
    ['normal', 'n', 3],
    ['uv', 't', 2],
  ])
    g.setAttribute(name, new T.BufferAttribute(decode(Float32Array, part[field]), stride));
  g.setIndex(new T.BufferAttribute(decode(Uint16Array, part.i), 1));
  g.computeBoundingBox();
  const center = g.boundingBox.getCenter(new T.Vector3()),
    size = g.boundingBox.getSize(new T.Vector3());
  g.translate(-center.x, -center.y, -center.z);
  g.scale(2 / size.x, 2 / size.y, 2 / size.z);
  return g;
}
function landscape(track) {
  const id = track % 3;
  releasePavement();
  if (landGroup) disposeTree(landGroup);
  landGroup = new T.Group();
  scene.add(landGroup);
  metro = null;
  route = routes[track];
  route.wet = [2, 3].includes(skyMode());
  buildPath(route);
  paintMap = null;
  rails.forEach((r) => r.fill(0));
  waterSurface = null;
  signalLights = [];
  const rand = rng(route.seed);
  scene.fog = new T.FogExp2(route.haze, track === 4 ? 0.0038 : id === 1 ? 0.00195 : 0.00148);
  light.intensity = track === 3 ? 0.62 : track === 4 ? 1.26 : 2.1;
  hemi.intensity = track === 3 ? 0.87 : 1.32;
  light.color.set(track === 4 ? 0xecf5ff : 0xffe0b0);
  scene.background = new T.Color(route.haze);
  makeSky();
  hemi.groundColor.set(0xa18b70);
  setupStorm();
  keyActors.length = 0;
  if (jovian()) gasGiant();
  else {
    hemi.color.set(0xdcecf3);
    districtSky();
    if (route.zone === 'neon') buildMetro();
  }
  daylight();
  const cell = 32,
    grid = new Map();
  for (const a of path) {
    const key = Math.floor(a.x / cell) + ',' + Math.floor(a.z / cell);
    if (!grid.has(key)) grid.set(key, []);
    grid.get(key).push(a);
  }
  function nearest(x, z) {
    let best = Infinity,
      pt = null;
    const u = Math.floor(x / cell),
      v = Math.floor(z / cell);
    for (let dx = -1; dx <= 1; dx++)
      for (let dz = -1; dz <= 1; dz++) {
        const group = grid.get(u + dx + ',' + (v + dz));
        if (group)
          for (const a of group) {
            let d = (a.x - x) ** 2 + (a.z - z) ** 2;
            if (d < best) {
              best = d;
              pt = a;
            }
          }
      }
    return [Math.sqrt(best), pt];
  }
  let featureS = length * 0.48,
    straightScore = Infinity;
  for (let s = length * 0.32; s < length * 0.65; s += 5) {
    let score = 0;
    for (let ds = -28; ds <= 28; ds += 4) score += Math.abs(sample(s + ds).bend);
    if (score < straightScore) {
      straightScore = score;
      featureS = s;
    }
  }
  const feature = sample(featureS),
    fx = Math.sin(feature.yaw),
    fz = Math.cos(feature.yaw);
  function ravine(x, z) {
    const dx = x - feature.x,
      dz = z - feature.z;
    return Math.exp(-(((dx * fx + dz * fz) / 19) ** 4) - ((dx * fz - dz * fx) / 86) ** 4);
  }
  function ground(x, z) {
    const [d, p] = nearest(x, z),
      w = clamp((d - 9) / 15, 0, 1);
    let base = route.height(x, z) - 0.48;
    if (id === 0) base -= clamp((x - 33) * 0.58, 0, 29);
    if (p) base = mix(p.y - 0.52, base, w);
    if (id === 1) base -= ravine(x, z) * 24;
    if (track === 4 && d > 14) {
      const radius = Math.hypot((x + 224) / 61, (z - 57) / 74);
      base = mix(base, 6, clamp((1.09 - radius) * 10, 0, 1) * clamp((d - 14) / 15, 0, 1));
    }
    return base;
  }
  if (route.zone) {
    if (!jovian()) districtFloor();
  } else {
    let g = new T.PlaneGeometry(1280, 1280, 236, 236);
    g.rotateX(-Math.PI / 2);
    g.translate(-120, 0, 60);
    let v = g.attributes.position,
      colors = [],
      col = new T.Color(route.land),
      green = new T.Color(route.grass),
      tmp = new T.Color();
    for (let i = 0; i < v.count; i++) {
      let x = v.getX(i),
        z = v.getZ(i);
      v.setY(i, ground(x, z));
      tmp
        .copy(col)
        .lerp(
          green,
          clamp(
            0.4 +
              0.25 * Math.sin(x * 0.038 + Math.cos(z * 0.036)) +
              0.22 * Math.sin(z * 0.09) +
              rand() * 0.16,
            0,
            1,
          ),
        )
        .multiplyScalar(0.92 + rand() * 0.12)
        .lerp(new T.Color(0xffffff), 0.58);
      colors.push(tmp.r, tmp.g, tmp.b);
    }
    g.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
    g.computeVertexNormals();
    mesh(g, terrainMaterial(id), landGroup).receiveShadow = true;
    roadsideGrass(id, ground);
    shoulderDetails(id);
    strip(-9.2, 9.2, mat(id === 2 ? 0xd79c77 : 0xd9cdb6, { map: photo('gravel_floor', 1) }), -0.045);
  }
  strip(-7.3, 7.3, jovian() ? plasmaDeck() : roadSurface(), 0.005);
  const white = enamel(0xe9e3ce);
  strip(-7, -6.84, white, 0.027);
  strip(6.84, 7, white, 0.027);
  strip(-0.075, 0.075, enamel(id === 1 ? 0xfacf79 : 0xe6dbb9), 0.03, (i) => i % 8 < 3);
  for (let side of [-1, 1]) {
    strip(side * 7.35, side * 7.94, mat(0xdeceae), 0.008, (i) => path[i].bend * side < -0.009);
    strip(side * 7.35, side * 7.94, mat(0xae5337), 0.018, (i) => path[i].bend * side < -0.009 && i % 4 < 2);
  }
  // Instance repeated scenery to keep draw calls independent of the number of plants.
  const batches = new Map(),
    obj = new T.Object3D(),
    rock = scannedStone(),
    mesa = id === 2 ? mesaGeometry() : null,
    slab = new T.CylinderGeometry(0.78, 1, 1, 8);
  function put(geo, x, y, z, sx, sy, sz, color, rx = 0, ry = 0, rz = 0) {
    if (!batches.has(geo)) batches.set(geo, []);
    obj.position.set(x, y, z);
    obj.rotation.set(rx, ry, rz);
    obj.scale.set(sx, sy, sz);
    obj.updateMatrix();
    batches.get(geo).push([obj.matrix.clone(), new T.Color(color).multiplyScalar(0.93 + rand() * 0.12)]);
  }
  function beam(a, b, w, h, color) {
    let av = new T.Vector3(a.x, a.y, a.z),
      bv = new T.Vector3(b.x, b.y, b.z),
      v = bv.sub(av),
      len = v.length();
    obj.position.copy(av).addScaledVector(v, 0.5);
    obj.scale.set(w, len, h);
    obj.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), v.normalize());
    obj.updateMatrix();
    if (!batches.has(box)) batches.set(box, []);
    batches.get(box).push([obj.matrix.clone(), new T.Color(color)]);
  }
  function elevated(s, d, height) {
    let a = at(s, d);
    a.y += height;
    return a;
  }
  if (jovian()) jupiterTrack(put, beam, nearest);
  else if (route.zone) districts(put, beam, nearest);
  else {
    if (id === 1) {
      // Timber and weathered steel span a meltwater gorge, with X-braced sides and concrete abutments.
      const span = 26;
      for (const side of [-1, 1]) {
        for (let ds = -span; ds < span; ds += 6.5) {
          let s = featureS + ds;
          const l = elevated(s, side * 8.15, 0.42),
            u = elevated(s, side * 8.15, 3.8),
            r = elevated(s + 6.5, side * 8.15, 0.42),
            v = elevated(s + 6.5, side * 8.15, 3.8);
          beam(l, u, 0.2, 0.2, 0x546560);
          beam(l, r, 0.28, 0.32, 0x454e4b);
          beam(u, v, 0.26, 0.24, 0x546560);
          beam(l, v, 0.15, 0.13, 0x647670);
          beam(u, r, 0.13, 0.13, 0x647670);
          beam(elevated(s, side * 7.7, -0.4), elevated(s + 6.5, side * 7.7, -0.4), 0.44, 0.68, 0x655947);
          if (side === 1) {
            const p = elevated(s, -8, -0.25),
              q = elevated(s, 8, -0.25);
            beam(p, q, 0.38, 0.48, 0x5d5c50);
          }
          for (let i = 0; i < 5; i++) {
            let ri = Math.floor((((s + i * 1.3) % length) * N) / length);
            rails[side > 0 ? 1 : 0][ri] = 1;
          }
        }
        for (let sign of [-1, 1]) {
          let foot = at(featureS + span * sign, side * 7.6);
          put(box, foot.x, foot.y - 2.8, foot.z, 1.3, 5.6, 2.4, 0x949186, 0, foot.yaw);
        }
      }
      for (let sign of [-1, 1]) {
        let s = featureS + sign * 24;
        beam(elevated(s, 8, 3.78), elevated(s, -8, 3.78), 0.2, 0.22, 0x61746f);
      }
      const river = mesh(
        new T.PlaneGeometry(125, 14),
        mat(0x467c7e, { roughness: 0.21, metalness: 0.15, side: T.DoubleSide }),
        landGroup,
        feature.x,
        feature.y - 17,
        feature.z,
      );
      river.rotation.order = 'YXZ';
      river.rotation.set(-Math.PI / 2, feature.yaw, 0, 'YXZ');
    } else if (id === 2) {
      // Eroded sandstone arch. Continuous inner and outer profiles leave clear space above the road.
      const arch = new T.Group();
      arch.position.set(feature.x, feature.y - 1.6, feature.z);
      arch.rotation.y = feature.yaw;
      landGroup.add(arch);
      const pos = [],
        uv = [],
        idx = [],
        rows = 60,
        around = 12;
      for (let i = 0; i <= rows; i++) {
        const t = (i / rows) * Math.PI,
          x = 14.5 * Math.cos(t),
          y = 1.5 + 11.7 * Math.sin(t),
          radius = 2.2 + 1.25 * Math.cos(t) ** 2 + 0.36 * Math.sin(t * 5.2);
        for (let j = 0; j <= around; j++) {
          const a = (j / around) * TAU,
            r = radius * (1 + 0.11 * Math.sin(11 * t + 3 * a) + 0.06 * Math.cos(21 * t - 2 * a));
          pos.push(
            x + Math.cos(t) * r * Math.cos(a),
            y + Math.sin(t) * r * Math.cos(a),
            r * 1.45 * Math.sin(a) + 0.72 * Math.sin(t * 5),
          );
          uv.push((i / rows) * 4, (j / around) * 1.65);
          if (i < rows && j < around) {
            let k = i * (around + 1) + j;
            idx.push(k, k + 1, k + around + 1, k + 1, k + around + 2, k + around + 1);
          }
        }
      }
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      g.setIndex(idx);
      g.computeVertexNormals();
      let archMesh = mesh(
        g,
        mat(0xe5a47a, { map: photo('red_sandstone_wall', 1), side: T.DoubleSide }),
        arch,
      );
      archMesh.castShadow = archMesh.receiveShadow = true;
      for (const side of [-1, 1])
        for (let n = 0; n < 12; n++) {
          const q = at(featureS + rand() * 12 - 6, side * (15 + rand() * 5));
          put(
            rock,
            q.x,
            q.y + rand(),
            q.z,
            2 + rand() * 3,
            2 + rand() * 3,
            2 + rand() * 2,
            0xd39872,
            0,
            rand() * 3,
          );
        }
    }
    // Small timing pavilion, event flags, and six painted starting boxes.
    for (let n = 0; n < 7; n++) {
      const a = at(10 + n * 6.4, 10.6),
        h = 4.2 + 0.22 * Math.sin(n);
      put(box, a.x, a.y + h * 0.5, a.z, 0.053, h, 0.053, 0x727d7b);
      const flag = new T.BufferGeometry(),
        pts = [],
        idx = [];
      for (let j = 0; j <= 8; j++) {
        const t = j / 8,
          xx = a.x + 0.09 + Math.sin(t * 3.1) * 0.08,
          zz = a.z + 0.11 * Math.sin(t * 4.8 + n);
        pts.push(
          xx,
          a.y + 0.92 + t * (h - 0.92),
          zz,
          xx + 0.66 * (0.8 + 0.2 * Math.sin(t * Math.PI)),
          a.y + 1.09 + t * (h - 1.09),
          zz + 0.14 * Math.sin(t * 4 + n),
        );
        if (j < 8) {
          let k = j * 2;
          idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
        }
      }
      flag.setAttribute('position', new T.Float32BufferAttribute(pts, 3));
      flag.setIndex(idx);
      flag.computeVertexNormals();
      mesh(flag, mat(n % 3 ? 0xdd6b3f : 0x274551, { side: T.DoubleSide }), landGroup);
    }
    const pavilion = at(-4, 15.2),
      tentY = ground(pavilion.x, pavilion.z),
      tent = new T.Group();
    tent.position.set(pavilion.x, tentY, pavilion.z);
    tent.rotation.y = pavilion.yaw;
    landGroup.add(tent);
    const steel = mat(0x5c6e71),
      fabric = mat(0xe3d8bf),
      navy = mat(0x2b4651);
    for (const x of [-2.4, 2.4])
      for (const z of [-1.6, 1.6]) block(tent, steel, x, 1.55, z, 0.075, 3.1, 0.075);
    for (const sign of [-1, 1])
      block(tent, fabric, 0, 3.28, sign * 0.91, 5.35, 0.12, 2.02).rotation.x = sign * 0.33;
    block(tent, navy, 0, 2.93, 1.79, 5.35, 0.27, 0.11);
    block(tent, navy, 0, 2.93, -1.79, 5.35, 0.27, 0.11);
    block(tent, steel, 0, 1.02, 0, 3.5, 0.12, 1);
    for (const sign of [-1, 1]) block(tent, navy, sign * 1.45, 0.49, 0, 0.12, 1, 0.75);
    block(tent, navy, 0.48, 1.42, 0.09, 0.92, 0.6, 0.11);
    // Layered ridgelines share a continuous silhouette and a weathered vertical profile.
    for (let ring = 0; ring < 2; ring++) {
      const steps = 1344,
        levels = 29,
        pos = [],
        indices = [],
        rgb = [],
        uv = [];
      for (let i = 0; i <= steps; i++) {
        let a = (i / steps) * TAU;
        const peak =
          0.53 +
          0.22 * Math.sin(7 * a + id) +
          0.15 * Math.cos(13 * a + ring) +
          0.095 * Math.sin(27 * a + 0.6) +
          0.05 * Math.cos(53 * a) +
          0.028 * Math.sin(91 * a + ring) +
          0.014 * Math.sin(183 * a + 1.6) +
          0.012 * Math.cos(371 * a) +
          0.007 * Math.sin(643 * a);
        const ocean = id === 0 ? clamp((0.55 - Math.cos(a)) * 1.6, 0, 1) : 1;
        for (let j = 0; j <= levels; j++) {
          let t = j / levels,
            r = 455 + ring * 255 + t * 176 + 26 * Math.sin(6 * a + ring) + 13 * Math.cos(17 * a + 2 * t);
          let h =
            -12 + Math.pow(t, 0.88) * (peak * (id === 1 ? 237 : id === 2 ? 174 : 138) + ring * 48) * ocean;
          if (id === 2) h += Math.sin(t * 23) * 3 * ocean;
          const cut =
            (Math.sin(a * 101 + t * 11) +
              0.53 * Math.cos(a * 237 - t * 17) +
              0.29 * Math.sin(a * 353 + t * 41)) *
            3.2;
          const erosion =
            Math.abs(Math.sin(34 * a + 2.5 * t + Math.sin(91 * a + t) * 0.46)) +
            0.44 * Math.abs(Math.sin(81 * a - 4.5 * t + 0.74 * Math.sin(176 * a))) +
            0.19 * Math.abs(Math.cos(205 * a + 6.1 * t));
          // Rounded slopes on coastal tracks, an eroded crest in the Alps and a
          // terraced plateau on the desert circuit. Vary strata with altitude.
          if (id === 1) h += (cut * 0.54 + (erosion - 0.87) * (7 + 18 * (1 - t))) * t * ocean;
          else if (id === 2 || id === 11) {
            const cap = 89 + ring * 61 + 8 * Math.cos(5 * a + ring);
            const plateau = Math.min(h, cap + Math.log(1 + Math.max(0, h - cap)) * 0.9);
            h = plateau + (cut * 0.29 + 3.1 * (erosion - 0.87)) * t * ocean;
          } else h = (h + 12) * 0.81 - 12 + (cut * 0.23 + (erosion - 0.87) * (3 + 12 * (1 - t))) * t * ocean;
          pos.push(Math.cos(a) * r - 100, h, Math.sin(a) * r + 60);
          uv.push((i / steps) * 105, t * 5.2 + h * 0.023);
          const c = new T.Color(id === 1 ? 0x848692 : id === 2 ? 0xd39b77 : 0xbeb9a3).multiplyScalar(
            0.86 + 0.14 * Math.sin(a * 119 + t * 3) + 0.09 * Math.cos(t * 33 + a * 9),
          );
          if (id === 1)
            c.lerp(new T.Color(0xfffbf4), clamp((h - 165 + cut * 5.2 + 64 * (erosion - 0.9)) / 34, 0, 1));
          rgb.push(c.r, c.g, c.b);
          if (i < steps && j < levels) {
            let k = i * (levels + 1) + j;
            indices.push(k, k + 1, k + levels + 1, k + 1, k + levels + 2, k + levels + 1);
          }
        }
      }
      const ridge = new T.BufferGeometry();
      ridge.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      ridge.setAttribute('color', new T.Float32BufferAttribute(rgb, 3));
      ridge.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      ridge.setIndex(indices);
      ridge.computeVertexNormals();
      const cliff = mat(0xffffff, {
        vertexColors: true,
        side: T.DoubleSide,
        map: photo(id === 2 ? 'red_sandstone_wall' : 'rock_face_03', 1),
      });
      // Keep high summits above the dense layer of haze in the valley.
      cliff.onBeforeCompile = (shader) => {
        shader.vertexShader =
          'varying float summit;\n' +
          shader.vertexShader.replace(
            '#include <fog_vertex>',
            `
          #include <fog_vertex>
          summit=smoothstep(22.,155.,position.y);
          #ifdef USE_FOG
            vFogDepth *= 1.-summit*${skyMode() === 1 ? '.56' : skyMode() === 3 ? '.78' : '.63'};
          #endif`,
          );
        shader.fragmentShader =
          'varying float summit;\n' +
          shader.fragmentShader.replace(
            '#include <map_fragment>',
            `
          #include <map_fragment>
          vec3 strata = texture2D(map,vMapUv*vec2(4.21,3.8)).rgb;
          diffuseColor.rgb *= (1.13+1.52*strata);
          float ridgeLight=smoothstep(.35,.8,summit)*smoothstep(.4,.6,vColor.r);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.69,.78,.85),ridgeLight*${id === 1 ? '0.74' : '0.'});
          ${id === 1 ? 'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.98,.99,1.),smoothstep(.54,.91,vColor.r)*summit*.71);' : ''}
          `,
          );
      };
      cliff.customProgramCacheKey = () => 'cliff-' + id + '-' + skyMode();
      mesh(ridge, cliff, landGroup).userData.reflectNature = true;
    }
    if (id === 0) {
      const oceanMat = new T.ShaderMaterial({
        uniforms: {
          clock: { value: 0 },
          skyTint: { value: scene.fog.color },
          wetOcean: rainCoat,
          sun: { value: sky.sun },
        },
        vertexShader: `varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
        fragmentShader: `varying vec3 w;uniform float clock,wetOcean;uniform vec3 skyTint,sun;
 float wave(vec2 p){return sin(p.x*.31+p.y*.19+clock*1.6)+.5*sin(p.y*.77-p.x*.21+clock*2.7)+.17*sin(p.x*1.93+p.y*1.08-clock*3.1);}
 void main(){vec3 v=normalize(cameraPosition-w);float range=length(cameraPosition-w);vec2 p=w.xz;float h=wave(p);vec3 n=normalize(vec3((h-wave(p+vec2(.13,0)))*.68,1.,(h-wave(p+vec2(0,.13)))*.72));float fr=pow(1.-clamp(dot(n,v),0.,1.),3.);
 vec3 c=mix(vec3(.036,.16,.17),skyTint*.69,fr*.83);c+=vec3(1.,.72,.38)*pow(max(dot(reflect(-sun,n),v),0.),110.)*(.95-.92*wetOcean);c=mix(c,skyTint,1.-exp(-range*(.0015+wetOcean*.006)));gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`,
      });
      waterSurface = mesh(new T.PlaneGeometry(2300, 2300), oceanMat, landGroup, 620, -3.3, 0);
      waterSurface.rotation.x = -Math.PI / 2;
      // A lighthouse and its keeper's cottage identify the exposed end of the bay.
      const lx = 41,
        lz = 103,
        ly = ground(lx, lz);
      put(slab, lx, ly + 4.4, lz, 2.4, 8.8, 2.4, 0xe2d6c1);
      put(slab, lx, ly + 9.4, lz, 1.91, 1.42, 1.91, 0x964a3c);
      put(slab, lx, ly + 10.7, lz, 2.2, 0.3, 2.2, 0x47535a);
      put(slab, lx, ly + 11.5, lz, 1.46, 1.5, 1.46, 0x7d9e9c);
      put(slab, lx, ly + 12.47, lz, 1.92, 0.58, 1.92, 0x973f31);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * TAU;
        put(box, lx + Math.cos(a) * 1.44, ly + 11.52, lz + Math.sin(a) * 1.44, 0.095, 1.5, 0.095, 0x303f43);
      }
      for (let i = 0; i < 9; i++) {
        let x = 96 + rand() * 130,
          z = rand() * 280 - 80;
        put(slab, x, -3.14, z, 0.9, 0.57, 2.2, 0x334f58, 0, 0.4);
        put(box, x, -0.16, z, 0.065, 5.7, 0.065, 0xe0d4b8);
        const sail = new T.BufferGeometry();
        sail.setAttribute(
          'position',
          new T.Float32BufferAttribute([x, -2.62, z + 0.17, x, 2.6, z + 0.17, x + 0.64, -2.57, z + 2.17], 3),
        );
        sail.computeVertexNormals();
        mesh(sail, mat(i % 3 === 0 ? 0xc47755 : 0xe9dfc9, { side: T.DoubleSide }), landGroup);
      }
    }
    const plants = new Map(),
      plantPlane = new T.PlaneGeometry(1, 1, 1, 4);
    plantPlane.translate(0, 0.5, 0);
    function plant(kind, x, y, z, w, h) {
      const key = kind + (rand() < 0.5 ? '0' : '1');
      if (!plants.has(key)) plants.set(key, []);
      const a = rand() * Math.PI;
      for (let side = 0; side < 2; side++) {
        obj.position.set(x, y - 0.05, z);
        obj.rotation.set(0, a + (side * Math.PI) / 2, 0);
        obj.scale.set(w, h, 1);
        obj.updateMatrix();
        plants.get(key).push(obj.matrix.clone());
      }
    }
    for (let i = 0; i < 8900; i++) {
      const x = rand() * 900 - 566,
        z = rand() * 825 - 330,
        [d] = nearest(x, z);
      if (d < 10.1 || (id === 0 && x > 51) || (id === 1 && ravine(x, z) > 0.15)) continue;
      const y = ground(x, z);
      if (track === 4 && y < 10) continue;
      const h = 0.73 + rand() * 1.04,
        t = rand(),
        cluster = 0.5 + 0.24 * Math.sin(x * 0.044) + 0.23 * Math.cos(z * 0.036 - x * 0.008);
      if (t < 0.055) {
        put(
          rock,
          x,
          y + 0.48 * h,
          z,
          h * (1 + rand() * 1.6),
          h * (0.6 + rand()),
          h * 1.6,
          id === 2 ? 0xedb294 : 0xe2ddc7,
          0,
          rand() * 6,
        );
        if (id === 2 && t < 0.019 && d > 29) {
          const a = 5 + rand() * 10;
          put(mesa, x, y - 1.6, z, a * 0.91, a * 1.52, a * 0.8, 0xe29d74, 0, rand() * TAU);
        }
      } else if (id !== 2 && t < cluster * (id === 1 ? 0.79 : 0.3) && d > 13) {
        const high = (id === 1 ? 10 : 9) * h;
        plant(id === 1 ? 'fir' : 'pine', x, y, z, high * (id === 1 ? 0.77 : 1), high);
      } else if (t < 0.59)
        plant(id === 2 ? (t < 0.36 ? 'dry' : 'yucca') : 'scrub', x, y, z, 2.1 * h, 1.9 * h);
      else if (d < 95) plant('grass', x, y, z, 1.9 * h, 1.64 * h);
    }
    for (let s = 0; s < length; s += 1.8) {
      const a = at(s, (rand() < 0.5 ? 1 : -1) * (9.8 + rand() * 2.5));
      plant(id === 2 ? 'dry' : 'grass', a.x, ground(a.x, a.z), a.z, 1.6 + rand() * 0.6, 1.1 + rand() * 0.45);
    }
    for (const [key, list] of plants) {
      let tex = textures.get(key);
      if (!tex) {
        tex = new T.TextureLoader().load(plantImages[key]);
        tex.colorSpace = T.SRGBColorSpace;
        textures.set(key, tex);
      }
      const m = new T.MeshLambertMaterial({
        map: tex,
        color: id === 1 ? 0xcad4c8 : 0xffe6c6,
        alphaTest: 0.42,
        side: T.DoubleSide,
      });
      m.onBeforeCompile = animateFoliage;
      const inst = new T.InstancedMesh(plantPlane, m, list.length);
      inst.customDepthMaterial = new T.MeshDepthMaterial({
        map: tex,
        alphaTest: 0.42,
        side: T.DoubleSide,
        depthPacking: T.RGBADepthPacking,
      });
      inst.customDepthMaterial.onBeforeCompile = animateFoliage;
      list.forEach((mx, i) => inst.setMatrixAt(i, mx));
      inst.castShadow = true;
      inst.receiveShadow = true;
      if (key.startsWith('fir') || key.startsWith('pine')) inst.userData.reflectNature = true;
      landGroup.add(inst);
    }
    for (let s = 0; s < length; s += 11) {
      // The galleries already have concrete crash barriers.
      if (covered(s) || covered(s + 5.5)) continue;
      for (const side of [-1, 1]) {
        const a = at(s, side * 8.6),
          bend = sample(s).bend;
        put(box, a.x, a.y + 0.48, a.z, 0.15, 0.96, 0.16, 0xd5cfb6, 0, a.yaw);
        put(box, a.x, a.y + 0.76, a.z, 0.16, 0.17, 0.17, 0xef8040, 0, a.yaw);
        if (bend * side > 0.008 || (id === 0 && a.x > -10 && side === -1)) {
          for (let step = 0; step < 11; step += 0.5)
            rails[side > 0 ? 1 : 0][Math.floor((((s + step) % length) * N) / length)] = 1;
          const b = at(s + 11, side * 8.6),
            dx = b.x - a.x,
            dz = b.z - a.z,
            dy = b.y - a.y;
          for (const [height, thick, col] of [
            [0.45, 0.052, 0x69757a],
            [0.55, 0.14, 0xa0a9ab],
            [0.65, 0.048, 0xc0c6c3],
          ]) {
            put(
              box,
              (a.x + b.x) * 0.5,
              (a.y + b.y) * 0.5 + height,
              (a.z + b.z) * 0.5,
              0.15,
              thick,
              Math.hypot(dx, dz, dy) + 0.05,
              col,
              -Math.atan2(dy, Math.hypot(dx, dz)),
              Math.atan2(dx, dz),
            );
          }
          for (const f of [0.25, 0.5, 0.75]) {
            const x = a.x + dx * f,
              y = a.y + dy * f,
              z = a.z + dz * f;
            put(box, x, y + 0.31, z, 0.115, 0.7, 0.14, 0x596366, 0, a.yaw);
            if (f === 0.5) put(box, x, y + 0.72, z, 0.135, 0.08, 0.17, 0xf39742, 0, a.yaw);
          }
        }
      }
    }
    // Alpine cabins / coastal stucco cottages, sited away from the racing surface.
    if (id !== 2)
      for (let i = 0; i < 25; i++) {
        const a = at(rand() * length, (rand() < 0.5 ? -1 : 1) * (27 + rand() * 32));
        if (nearest(a.x, a.z)[0] < 17 || (id === 0 && a.x > 35) || (id === 1 && ravine(a.x, a.z) > 0.1))
          continue;
        let y = ground(a.x, a.z);
        village(put, beam, a.x, y, a.z, id);
        put(box, a.x, y + 1.6, a.z, 7, 3.8, 5, id === 0 ? 0xe3cdb0 : 0x907455);
        for (const sign of [-1, 1])
          put(
            box,
            a.x,
            y + 4.15,
            a.z + sign * 1.36,
            7.8,
            0.26,
            3.15,
            id === 0 ? 0xb16e53 : 0x545e5d,
            sign * 0.4,
          );
        put(box, a.x + 0.3, y + 1.12, a.z + 2.53, 1.04, 2.17, 0.09, 0x6a594a);
        put(box, a.x - 2.22, y + 4.79, a.z - 0.75, 0.66, 1.43, 0.68, id === 1 ? 0x77766b : 0xaf8b73);
        for (const dx of [-2, 1.85]) {
          put(box, a.x + dx, y + 2, a.z + 2.52, 1.46, 1.27, 0.09, 0xd2c7af);
          put(box, a.x + dx, y + 2, a.z + 2.58, 1.21, 1.04, 0.05, 0x43575c);
          put(box, a.x + dx, y + 2, a.z + 2.621, 0.06, 1.06, 0.04, 0xb6b29f);
        }
        for (let j = 0; j < 2; j++) put(box, a.x + 3.52, y + 2, a.z + j * 2 - 1, 0.06, 0.98, 1.0, 0x465b61);
      }
  }
  function trackSign(s, d, label, w, h, body, ink, height) {
    const a = at(s, d),
      group = new T.Group();
    group.position.set(a.x, a.y, a.z);
    group.rotation.y = a.yaw;
    landGroup.add(group);
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = body;
    ctx.fillRect(0, 0, 256, 128);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 7;
    ctx.strokeRect(6, 6, 244, 116);
    ctx.font = 'bold 80px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = ink;
    ctx.fillText(label, 128, 65);
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    const board = mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ map: tex, side: T.DoubleSide }),
      group,
      0,
      height,
      0,
    );
    board.rotation.y = Math.PI;
    put(box, a.x, a.y + height * 0.48, a.z, 0.11, height * 0.96, 0.12, 0x677278, 0, a.yaw);
  }
  let lastBend = -100;
  for (let s = 40; s < length - 15; s += 7) {
    let b = sample(s).bend;
    if (Math.abs(b) < 0.022 || s - lastBend < 95) continue;
    lastBend = s;
    let outside = Math.sign(b);
    trackSign(s - 47, outside * 9.3, '50', 1.25, 0.84, '#e1ddc8', '#243b3c', 1.32);
    for (let n = 0; n < 3; n++)
      trackSign(s + n * 10, outside * 10, b > 0 ? '❮' : '❯', 1.4, 1.04, '#f1bd57', '#293b3a', 1.62);
  }
  gantries.length = 0;
  for (let cp = 0; cp < 4; cp++) {
    const a = sample((cp * length) / 4),
      gantry = new T.Group();
    gantry.position.set(a.x, a.y, a.z);
    gantry.rotation.y = a.yaw;
    landGroup.add(gantry);
    decorateGantry(gantry, cp);
    const dark = mat(0x131723),
      orange = mat(0x393e50);
    for (const side of [-1, 1]) {
      block(gantry, dark, side * 8, 3, 0, 0.31, 6, 0.45);
      block(gantry, orange, side * 8, 1.7, 0, 0.36, 2.4, 0.51);
    }
    block(gantry, dark, 0, 5.9, 0, 16.3, 0.77, 0.48);
    for (const side of [-1, 1]) block(gantry, orange, side * 6.6, 5.9, 0, 1.9, 0.78, 0.5);
    const c = document.createElement('canvas');
    c.width = 768;
    c.height = 64;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#121620';
    ctx.fillRect(0, 0, 768, 64);
    ctx.fillStyle = '#edffbf';
    ctx.font = 'italic 900 46px Exo2, Arial';
    ctx.textAlign = 'center';
    ctx.fillText(cp ? 'СЕКТОР   /   0' + (cp + 1) : 'N C S    /    С Т А Р Т', 384, 47);
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    const sign = mesh(
      new T.PlaneGeometry(8.7, 0.73),
      new T.MeshBasicMaterial({ map: tex }),
      gantry,
      0,
      5.91,
      -0.251,
    );
    sign.rotation.y = Math.PI;
    if (cp === 0) {
      block(gantry, dark, 0, 5.25, -0.03, 1.85, 0.49, 0.35);
      for (let j = 0; j < 3; j++) {
        const m = new T.MeshBasicMaterial({ color: 0x493d32 }),
          lens = mesh(sphere, m, gantry, (j - 1) * 0.52, 5.25, -0.24);
        lens.scale.set(0.18, 0.18, 0.05);
        signalLights.push(m);
      }
      for (let row = 0; row < 2; row++)
        for (let j = 0; j < 28; j++) {
          const q = at((row - 0.5) * 0.51, (j - 13.5) * 0.51);
          put(
            box,
            q.x,
            q.y + 0.047,
            q.z,
            0.51,
            0.018,
            0.51,
            (j + row) % 2 ? 0x273337 : 0xe9e5d7,
            -Math.atan(q.grade),
            q.yaw,
          );
        }
    }
  }

  if (!jovian()) circuitLights(put);
  if (!route.zone) landmarks(track, put, beam, ground, nearest);
  roadForest(ground, nearest, ravine);
  if (track === 0) beachDetails(put, beam, ground);
  racingLine = addGuide();
  for (let i = 0; i < 6; i++) {
    const s = gridPlace(i).s,
      d = gridPlace(i).d;
    beam(elevated(s + 2.35, d - 1.35, 0.052), elevated(s + 2.35, d + 1.35, 0.052), 0.105, 0.018, 0xe1d9c5);
    for (let sign of [-1, 1])
      beam(
        elevated(s + 2.35, d + sign * 1.35, 0.05),
        elevated(s + 0.85, d + sign * 1.35, 0.05),
        0.1,
        0.02,
        0xe1d9c5,
      );
  }
  circuitWorks(put, beam, elevated);
  for (const [geo, list] of batches) {
    let material = mat(0xffffff, { flatShading: geo !== rock });
    if (geo === mesa) {
      material.map = photo('rock_face_03', 1);
      material.flatShading = false;
    }
    if (geo === rock) {
      let tex = textures.get('stone');
      if (!tex) {
        tex = new T.TextureLoader().load(stoneScan.images[0]);
        tex.colorSpace = T.SRGBColorSpace;
        tex.flipY = false;
        textures.set('stone', tex);
      }
      material.map = tex;
    }
    const groups = new Map();
    const dense = geo === rock || geo === mesa;
    for (const entry of list) {
      const e = entry[0].elements;
      const key = dense ? Math.floor(e[12] / 134) + ',' + Math.floor(e[14] / 134) : 'all';
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(entry);
    }
    for (const group of groups.values()) {
      const inst = new T.InstancedMesh(geo, material, group.length);
      group.forEach(([mx, c], i) => {
        inst.setMatrixAt(i, mx);
        inst.setColorAt(i, c);
      });
      landGroup.add(inst);
      if (!route.zone && geo === box) inst.userData.reflectNature = true;
      if (dense) inst.userData.probeSkip = true;
      inst.receiveShadow = true;
      inst.castShadow = true;
    }
  }
}
function placeCar(o, s, d, turn = 0) {
  const a = at(s, d);
  o.position.set(a.x, a.y + 0.04, a.z);
  o.rotation.order = 'YXZ';
  o.rotation.set(-Math.atan(a.grade), a.yaw + turn, 0, 'YXZ');
  return a;
}
function sunAt(p) {
  const target = light.target.position.copy(p);
  if (mode === 'racing' || mode === 'count') {
    const road = sample(human.s + 14);
    target.set(road.x, road.y, road.z);
  }
  const step = 108 / light.shadow.mapSize.x;
  target.set(
    Math.round(target.x / step) * step,
    Math.round(target.y / step) * step,
    Math.round(target.z / step) * step,
  );
  light.position.copy(target).addScaledVector(sky.sun, 148);
}
