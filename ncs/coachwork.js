'use strict';
// Parametric panels use metres. +Z points forward, Y=0 is the contact patch.
function coachwork(group) {
  const V = (...xyz) => new T.Vector3(...xyz);
  function panel(mat, cols, rows, point) {
    const pos = [],
      uv = [],
      idx = [];
    for (let j = 0; j <= rows; j++)
      for (let i = 0; i <= cols; i++) {
        const u = i / cols,
          v = j / rows,
          k = pos.length / 3;
        pos.push(...point(u, v));
        uv.push(u, v);
        if (i < cols && j < rows) idx.push(k, k + 1, k + cols + 1, k + 1, k + cols + 2, k + cols + 1);
      }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    mat.side = T.DoubleSide;
    const o = mesh(g, mat, group);
    o.receiveShadow = true;
    return o;
  }
  function line(m, r, points) {
    const spline = new T.CatmullRomCurve3(points.map((a) => V(...a)));
    return mesh(new T.TubeGeometry(spline, Math.max(10, points.length * 2), r, 8, false), m, group);
  }
  function oval(m, x, y, z, w, h, d) {
    const o = mesh(new T.SphereGeometry(1, 28, 14), m, group, x, y, z);
    o.scale.set(w, h, d);
    return o;
  }
  return { panel, line, oval };
}
function buildVela(p, tint, carbon, red, lamp, chrome) {
  const first = p.children.length;
  const { panel, line, oval } = coachwork(p);
  const paint = new T.MeshPhysicalMaterial({
    color: tint,
    metalness: 0.51,
    roughness: 0.245,
    clearcoat: 1,
    clearcoatRoughness: 0.068,
    envMapIntensity: 1.55,
  });
  const dark = mat(0x080a10, { metalness: 0.16, roughness: 0.51 });
  const glass = new T.MeshPhysicalMaterial({
    color: 0x0b1c2a,
    metalness: 0.64,
    roughness: 0.095,
    clearcoat: 1,
    clearcoatRoughness: 0.04,
    envMapIntensity: 1.08,
  });
  const smoked = mat(0x37030a, { metalness: 0.36, roughness: 0.24 });
  applyLacquer(paint, bodyStyle(0).finish);
  for (const m of [glass, paint]) {
    m.onBeforeCompile = (shader) => {
      shader.uniforms.coatWet = rainCoat;
      shader.vertexShader =
        'varying vec3 skinPos;\n' +
        shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n skinPos=position;');
      shader.fragmentShader =
        'varying vec3 skinPos;uniform float coatWet;\n' +
        shader.fragmentShader.replace(
          '#include <opaque_fragment>',
          `
 if(coatWet>.5){
 vec2 uvRain=(skinPos.xz+skinPos.y*vec2(.73,.61))*39.;
 vec2 gridRain=floor(uvRain);
 vec2 centerRain=fract(sin(vec2(dot(gridRain,vec2(54.65,33.85)),dot(gridRain,vec2(48.76,99.97))))*4182.);
 vec2 bead=(fract(uvRain)-.5+(centerRain-.5)*.62)*vec2(1.,.85);
 float radius=.063+.104*centerRain.y;
 float aa=max(.001,fwidth(uvRain.x));
 float cover=(1.-smoothstep(radius-aa*.5,radius+aa*.5,length(bead)))*(1.-smoothstep(.19,.62,aa));
 outgoingLight=mix(outgoingLight,outgoingLight*.34+vec3(.31,.44,.55)*smoothstep(-.05,.10,bead.y),cover*.64);
 }
 #include <opaque_fragment>`,
        );
      if (m === paint) sportVinyl(shader, 0);
      lacquerReflection(shader, m === glass);
      if (m === paint) surfaceWear(shader, p, 0);
    };
  }
  // Centre spine, hip width and shoulder heights along the body.
  const keys = [
    [-2.28, 0.85, 0.882, 0.83],
    [-2.16, 0.896, 0.974, 0.88],
    [-1.88, 0.878, 1.012, 0.906],
    [-1.38, 0.861, 1.041, 0.949],
    [-0.89, 0.814, 0.998, 0.838],
    [-0.24, 0.783, 0.95, 0.785],
    [0.57, 0.76, 0.966, 0.784],
    [0.98, 0.735, 1.009, 0.85],
    [1.39, 0.69, 1.025, 0.916],
    [1.77, 0.616, 0.999, 0.794],
    [2.08, 0.544, 0.949, 0.626],
    [2.28, 0.485, 0.816, 0.507],
  ];
  function sampleBody(z, i) {
    let j = 0;
    while (j < keys.length - 2 && keys[j + 1][0] < z) j++;
    const a = keys[j],
      b = keys[j + 1],
      c = keys[Math.max(0, j - 1)],
      d = keys[Math.min(keys.length - 1, j + 2)],
      dz = b[0] - a[0],
      t = clamp((z - a[0]) / dz, 0, 1);
    return (
      mix(a[i], b[i], t * t * (3 - 2 * t)) +
      t * (1 - t) * dz * (((1 - t) * (b[i] - c[i])) / (b[0] - c[0]) - (t * (d[i] - a[i])) / (d[0] - a[0]))
    );
  }
  const w = (z) => sampleBody(z, 2);
  function top(x, z) {
    const t = Math.abs(x) / w(z);
    return (
      mix(sampleBody(z, 1), sampleBody(z, 3), clamp(t ** 3 * 1.23, 0, 1)) -
      0.049 * Math.pow(t, 22) +
      0.014 * Math.exp(-(((t - 0.73) * 21) ** 2))
    );
  }
  const arch = (z) => {
    let dx = Math.abs(Math.abs(z) - 1.385);
    return dx < 0.435 ? 0.375 + Math.sqrt(0.435 ** 2 - dx ** 2) : Math.max(0.163, 0.375 - (dx - 0.435) * 4.5);
  };
  const flank = (t, z) =>
    w(z) -
    0.024 * t -
    0.058 * Math.sin(t * Math.PI) * Math.exp(-((z / 0.97) ** 4)) +
    0.012 * Math.sin(2 * t * Math.PI);
  const along = (fn, n = 28) => Array.from({ length: n + 1 }, (_, i) => fn(i / n));
  panel(paint, 68, 124, (u, v) => {
    const z = v * 4.56 - 2.28,
      x = (u * 2 - 1) * w(z);
    return [x, top(x, z), z];
  });
  block(p, dark, 0, 0.19, 0, 1.62, 0.12, 4.27);
  for (const side of [-1, 1]) {
    const edge = (t, z) => [side * flank(t, z), mix(top(w(z), z), arch(z), t), z];
    panel(paint, 14, 350, (u, v) => edge(u, 4.56 * v - 2.28));
    for (const axle of [-1.385, 1.385]) {
      panel(dark, 64, 1, (u, v) => {
        const z = axle + 0.49 * (u * 2 - 1);
        return [side * (flank(1, z) - v * 0.29), arch(z) - 0.004, z];
      });
      panel(dark, 64, 2, (u, v) => {
        const z = axle + 0.49 * (u * 2 - 1);
        return [side * 0.708, mix(0.16, arch(z) + 0.014, v), z];
      });
      line(
        carbon,
        0.013,
        along((t) => edge(1, axle - 0.483 + 0.966 * t), 62),
      );
    }
    line(
      carbon,
      0.028,
      along((t) => edge(1, -0.91 + 1.82 * t)),
    );
    line(
      dark,
      0.005,
      along((t) => edge(0.028, -1.92 + 3.89 * t), 80),
    );
    for (const end of [-0.655, 0.708])
      line(
        dark,
        0.005,
        along((t) => edge(t, end - 0.115 * Math.sin(t * 1.92))),
      );
    line(
      carbon,
      0.016,
      along((t) => edge(0.171, -0.54 + 0.172 * t)),
    );
    panel(dark, 18, 8, (u, v) => {
      const z = -0.84 + 0.345 * u,
        t = 0.22 + 0.65 * u * 0.36 + 0.49 * v * (1 - u);
      let q = edge(t, z);
      q[0] += side * 0.007;
      return q;
    });
    for (let j = 0; j < 3; j++)
      line(
        carbon,
        0.011,
        along((t) => {
          let q = edge(0.315 + 0.108 * j + 0.13 * t, -0.8 + 0.17 * t);
          q[0] += side * 0.016;
          return q;
        }),
      );
    // Sculpted bonnet seams, recessed lamp pods and twin daytime-running lights.
    line(
      dark,
      0.005,
      along((t) => {
        let z = 0.83 + 1.35 * t,
          x = side * (0.66 - 0.265 * t);
        return [x, top(x, z), z];
      }),
    );
    const head = (u, v, lift) => {
      const z = 1.77 + 0.425 * u,
        x = side * (0.771 - 0.253 * u + v * (0.11 + 0.066 * u));
      return [x, top(x, z) + lift, z];
    };
    panel(carbon, 24, 12, (u, v) => head(u, v, 0.007));
    for (const n of [0.2, 0.7])
      line(
        lamp,
        0.012,
        along((t) => head(0.1 + 0.81 * t, n, 0.017)),
      );
    for (let j = 0; j < 4; j++)
      line(
        dark,
        0.014,
        along((t) => {
          let x = side * (0.22 + 0.214 * t),
            z = 1.065 + j * 0.076 + 0.058 * t;
          return [x, top(x, z), z];
        }),
      );
  }
  // Continuous glazed canopy, ceramic borders and painted roof.
  function canopy(t, z) {
    let h = 0.492 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs((z + 0.23) / 1.44), 1.75)), 1.6);
    let x = t * (0.874 - 0.12 * h);
    return [x, top(x, z) + h * Math.pow(Math.max(0, 1 - Math.abs(t) ** 5), 0.66), z];
  }
  panel(glass, 84, 86, (u, v) => canopy(u * 2 - 1, -1.67 + 2.88 * v));
  function skin(t, z, lift = 0.009) {
    const q = canopy(t, z);
    q[1] += lift;
    q[0] += lift * t;
    return q;
  }
  panel(paint, 30, 20, (u, v) => skin((2 * u - 1) * 0.774, -0.685 + 0.784 * v));
  for (const s of [-1, 1]) {
    line(
      paint,
      0.024,
      along((t) => skin(s * 0.771, -1.52 + 2.64 * t)),
    );
    line(
      carbon,
      0.016,
      along((t) => skin(s * 0.986, -1.61 + 2.75 * t)),
    );
    line(
      carbon,
      0.032,
      along((t) => skin(s * (0.765 + 0.225 * t), -0.51 - 0.23 * t)),
    );
    for (const [a, b] of [
      [-0.67, -1.51],
      [0.078, 1.097],
    ]) {
      panel(paint, 9, 24, (u, v) => skin(s * (0.755 + u * 0.045), mix(a, b, v)));
    }
    line(carbon, 0.022, [
      [s * 0.806, 0.827, 0.645],
      [s * 0.943, 0.909, 0.573],
      [s * 1.029, 0.926, 0.54],
    ]);
    oval(carbon, s * 1.057, 0.94, 0.523, 0.147, 0.058, 0.099);
    oval(paint, s * 1.057, 0.963, 0.523, 0.142, 0.042, 0.098);
    oval(chrome, s * 1.057, 0.939, 0.449, 0.114, 0.036, 0.023);
  }
  for (let i = 0; i < 6; i++)
    line(
      carbon,
      0.015,
      along((t) => skin(1.43 * (t - 0.5), -1.42 + 0.1 * i)),
    );
  // Fascias and aero. Fascia depth matches the ends of the bonnet and deck.
  for (const s of [-1, 1]) {
    const z = 2.28 * s;
    panel(paint, 56, 10, (u, v) => {
      const x = (2 * u - 1) * w(z);
      return [x * (1 - 0.025 * v), mix(top(x, z), 0.16, v), z];
    });
    panel(carbon, 52, 4, (u, v) => {
      const x = (u * 2 - 1) * (0.793 + 0.062 * v);
      return [x, 0.144 + 0.035 * v, z + s * (0.078 * v - 0.02 - 0.074 * x * x)];
    });
  }
  const strip = (material, x0, x1, y0, y1, z, curve = 0) =>
    panel(material, 36, 3, (u, v) => {
      let x = mix(x0, x1, u);
      return [x, mix(y0, y1, v) + curve * x * x, z];
    });
  // Raised front corner projectors, lower air blades and front number recess.
  for (const s of [-1, 1]) {
    const pod = (u, v, offset) => [
      s * (0.407 + 0.367 * u + 0.042 * v),
      0.446 + 0.061 * u + 0.096 * v,
      2.293 + offset,
    ];
    panel(dark, 29, 6, (u, v) => pod(u, v, 0));
    panel(smoked, 29, 6, (u, v) => pod(0.02 + 0.94 * u, 0.07 + 0.86 * v, 0.004));
    for (let i = 0; i < 3; i++) {
      panel(lamp, 8, 2, (u, v) => pod(0.068 + 0.22 * i + u * 0.155, 0.32 + v * 0.32, 0.014));
    }
    line(
      lamp,
      0.011,
      along((t) => pod(0.025 + 0.917 * t, 0.85, 0.014)),
    );
    line(
      lamp,
      0.01,
      along((t) => pod(0.924, 0.85 - t * 0.73, 0.016)),
    );
    line(
      carbon,
      0.013,
      along((t) => [s * (0.75 + 0.066 * t), 0.208 + 0.224 * t, 2.296]),
    );
    line(
      chrome,
      0.008,
      along((t) => [s * (0.021 + 0.06 * t), 0.497 + 0.032 * t, 2.298]),
    );
  }
  strip(dark, -0.742, 0.742, 0.196, 0.411, 2.288, 0.018);
  for (let i = -16; i <= 16; i++) block(p, carbon, i * 0.042, 0.301, 2.297, 0.009, 0.194, 0.015);
  strip(dark, -0.804, 0.804, 0.569, 0.795, -2.287, -0.045);
  strip(smoked, -0.77, 0.77, 0.652, 0.72, -2.292, 0.017);
  strip(red, -0.76, 0.76, 0.681, 0.704, -2.299, 0.017);
  strip(dark, -0.787, 0.787, 0.178, 0.422, -2.29, 0.047);
  for (let n = -8; n <= 8; n++) block(p, carbon, n * 0.089, 0.307, -2.306, 0.011, 0.197, 0.024);
  for (const s of [-1, 1]) {
    for (let i = 0; i < 8; i++) {
      const x = s * (0.373 + i * 0.052);
      block(p, red, x, 0.633, -2.302, 0.023, 0.06, 0.014).rotation.z = -s * 0.48;
    }
    for (let i = 0; i < 3; i++) block(p, carbon, s * (0.184 + 0.102 * i), 0.185, -2.31, 0.019, 0.13, 0.144);
    for (let i = 0; i < 2; i++) {
      let x = s * (0.565 + i * 0.146);
      const ring = mesh(new T.TorusGeometry(0.064, 0.009, 9, 32), chrome, p, x, 0.299, -2.352);
      oval(dark, x, 0.299, -2.339, 0.065, 0.065, 0.02);
    }
  }
  line(
    carbon,
    0.024,
    along((t) => [(2 * t - 1) * 0.87, 0.86 + 0.018 * Math.cos(t * Math.PI * 2), -2.276]),
  );
  detailVela(p, chrome, carbon, red);
  for (const o of p.children.slice(first)) {
    if (permanent.has(o.geometry)) o.geometry = o.geometry.clone();
    o.updateMatrix();
    const inv = o.matrix.clone().invert(),
      attr = o.geometry.attributes.position,
      v = new T.Vector3();
    for (let i = 0; i < attr.count; i++) {
      v.fromBufferAttribute(attr, i).applyMatrix4(o.matrix);
      const front = v.z > 0,
        k = clamp((Math.abs(v.z) - 1.87) / 0.41, 0, 1),
        x = Math.abs(v.x);
      const depth = (front ? 0.37 : 0.22) * x * x + (front ? 0.07 : 0.082) * Math.sin((v.y - 0.12) * 5.7);
      v.z -= Math.sign(v.z) * depth * k * k * (3 - 2 * k);
      v.y += k * (front ? 0.045 : 0.085) * x * x;
      v.x *= 1 - k * 0.035 * (1 - v.y);
      v.applyMatrix4(inv);
      attr.setXYZ(i, v.x, v.y, v.z);
    }
    o.geometry.computeVertexNormals();
  }
  if (bodyStyle(0).wing) {
    for (const side of [-1, 1]) {
      const x = side * 0.51;
      panel(carbon, 3, 7, (u, v) => [x + 0.012 * side * v, 0.819 + v * 0.338, -1.89 - 0.24 * v + 0.156 * u]);
      line(carbon, 0.018, [
        [x, 0.85, -1.9],
        [x, 1.02, -1.965],
        [x, 1.15, -2.083],
      ]);
      panel(carbon, 12, 4, (u, v) => [side * 0.994, 1.035 + 0.185 * v + 0.056 * u, -1.868 - 0.36 * u]);
      line(red, 0.005, [
        [side * 0.997, 1.19, -1.89],
        [side * 0.997, 1.235, -2.205],
      ]);
    }
    panel(carbon, 48, 8, (u, v) => {
      let x = (u * 2 - 1) * 0.998;
      return [
        x,
        1.133 + 0.039 * x * x + 0.034 * v + 0.012 * Math.sin(v * Math.PI),
        -1.91 - 0.265 * v + 0.035 * x * x,
      ];
    });
    line(
      carbon,
      0.014,
      along((t) => {
        let x = (t * 2 - 1) * 0.99;
        return [x, 1.17 + 0.039 * x * x, -2.175 + 0.035 * x * x];
      }),
    );
  }
  return -2.26;
}
// Project light housings onto the actual body before adding lenses and trim.
function fitLighting(p, body, id, width, height, depth, carbon, red, lamp, chrome) {
  const { line, oval, panel } = coachwork(p),
    ray = new T.Raycaster();
  const dark = mat(0x080910, { roughness: 0.48, metalness: 0.26 });
  const ruby = mat(0x600510, { roughness: 0.22, metalness: 0.44 });
  const rearY = [0, 0.473, 0.525, 0.539, 0.529, 0.516, 0.512, 0.441, 0.551][id] * height;
  const noseY = [0, 0.361, 0.407, 0.4, 0.409, 0.433, 0.411, 0.354, 0.414][id] * height;
  const cache = (body.geometry.userData.lightFit ??= new Map());
  function surface(x, y, dir) {
    const key = dir + ':' + x.toFixed(3) + ':' + y.toFixed(3);
    if (cache.has(key)) return cache.get(key);
    ray.set(new T.Vector3(x, y, dir * 4), new T.Vector3(0, 0, -dir));
    const hit = ray.intersectObject(body, false)[0];
    const z = dir * Math.max(0.392 * depth, hit ? dir * hit.point.z : 0.442 * depth);
    cache.set(key, z);
    return z;
  }
  const half = width * 0.5;
  function band(dir, side, a, b, base, slope, rise, material, lift = 0.016, style = 0) {
    const pts = Array.from({ length: 15 }, (_, j) => {
      const t = j / 14,
        x = side * half * mix(a, b, t),
        y = base + slope * t + style * Math.sin(t * Math.PI);
      return [x, y, surface(x, y, dir) + lift * dir];
    });
    panel(material, 14, 2, (u, v) => {
      const [x, y, z] = pts[Math.round(u * 14)];
      return [x, y + (v - 0.5) * rise, z + dir * (v === 0.5 ? 0.005 : 0)];
    });
  }
  const circle = (s, x, y, rad, dir, material) => {
    const cx = s * x * half,
      cz = surface(cx, y, dir);
    oval(carbon, cx, y, cz + dir * 0.018, rad + 0.019, rad + 0.019, 0.039);
    const ring = mesh(new T.TorusGeometry(rad * 0.79, 0.013, 8, 36), material, p, cx, y, cz + dir * 0.055);
    oval(dark, cx, y, cz + dir * 0.051, rad * 0.58, rad * 0.58, 0.011);
  };
  for (const s of [-1, 1]) {
    const rear = (a, b, y, tilt, h, material, z, bow) =>
      band(-1, s, a, b, rearY + y, tilt, h, material, z, bow);
    const front = (a, b, y, tilt, h, material, z, bow) =>
      band(1, s, a, b, noseY + y, tilt, h, material, z, bow);
    const rally = id === 1 || id === 7;
    if (id === 4 || id === 3) {
      for (const x of [0.465, 0.699]) circle(s, x, rearY, id === 4 ? 0.093 : 0.078, -1, red);
      if (id === 3) rear(0, 0.35, 0, 0, 0.014, red, 0.02);
    } else if (id === 5) {
      rear(0.315, 0.825, 0, 0, 0.194, dark, 0.027);
      for (let i = 0; i < 3; i++) {
        let x = 0.344 + i * 0.161;
        rear(x, x + 0.104, 0, 0.007, 0.13, ruby, 0.045);
        rear(x + 0.019, x + 0.074, 0, 0.006, 0.104, red, 0.055);
      }
    } else if (rally) {
      const x = id === 1 ? 0.623 : 0.53;
      rear(x, x + 0.219, 0, 0.003, 0.218, carbon, 0.027);
      rear(x + 0.02, x + 0.201, 0.029, 0, 0.119, ruby, 0.047);
      for (let i = 0; i < 3; i++) rear(x + 0.027, x + 0.192, -0.011 + 0.04 * i, 0, 0.019, red, 0.062);
      rear(x + 0.03, x + 0.19, -0.058, 0, 0.018, chrome, 0.052);
    } else {
      const up = id === 2 ? 0.067 : id === 6 ? -0.025 : 0.056,
        start = id === 2 ? 0 : 0.262;
      rear(start, 0.843, 0, up, 0.138, dark, 0.024);
      rear(start, 0.824, 0.021, up, 0.026, red, 0.043);
      if (id === 6)
        for (let i = 0; i < 6; i++) rear(0.33 + i * 0.08, 0.37 + i * 0.08, -0.033, -0.006, 0.03, red, 0.047);
      else rear(id === 8 ? 0.357 : 0.61, 0.805, id === 8 ? -0.019 : 0.015, up * 0.25, 0.014, red, 0.042);
    }
    if (!rally) {
      rear(0.285, 0.716, height * 0.312 - rearY, -0.003, 0.086, dark, 0.023);
      for (let j = 0; j < 2; j++)
        rear(0.308, 0.686, height * 0.312 - rearY + 0.036 * j - 0.018, -0.003, 0.009, carbon, 0.035);
      rear(0.603, 0.7, height * 0.312 - rearY + 0.004, 0, 0.012, ruby, 0.045);
    } else {
      rear(0.41, 0.736, height * 0.308 - rearY, 0, 0.04, dark, 0.02);
      rear(0.45, 0.704, height * 0.308 - rearY, 0, 0.017, ruby, 0.032);
    }
    if (rally) {
      circle(s, 0.69, noseY, 0.092, 1, lamp);
    } else {
      const tilt = id === 5 ? 0 : id === 2 ? 0.067 : 0.041;
      front(0.43, 0.817, 0, tilt, 0.112, dark, 0.02);
      front(0.447, 0.806, -0.023, tilt, 0.018, lamp, 0.043);
      if (id === 8 || id === 3) front(0.5, 0.806, 0.019, tilt, 0.018, lamp, 0.041);
      else
        for (let j = 0; j < 3; j++)
          front(0.54 + j * 0.075, 0.58 + j * 0.075, 0.017 + tilt * 0.3, 0, 0.019, lamp, 0.042);
    }
    const mz = [0, 0.56, 0.47, 0.54, 0.56, 0.58, 0.48, 0.56, 0.5][id],
      my = height * (rally ? 0.601 : 0.661);
    line(carbon, 0.018, [
      [s * width * 0.379, my - 0.067, mz + 0.052],
      [s * width * 0.455, my + 0.01, mz],
      [s * width * 0.498, my + 0.022, mz],
    ]);
    oval(carbon, s * width * 0.512, my + 0.036, mz, 0.123, 0.051, 0.081);
    oval(chrome, s * width * 0.512, my + 0.036, mz - 0.057, 0.094, 0.035, 0.02);
  }
}
