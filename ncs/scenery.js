'use strict';
// A frond, bough or trunk is built once. Clusters use independent bounding spheres for shadow and view culling.
function roadForest(ground, nearest, ravine) {
  const id = prefs.track,
    coastal = id === 0 || id === 8,
    highland = id === 1 || id === 4;
  if (!coastal && !highland && ![2, 5, 11].includes(id)) return;
  const random = rng(17169 + id);
  const clusters = new Map(),
    tmp = new T.Object3D();
  const repeat = (type, p, rx, ry, rz, w, h, d, color) => {
    const key = type + '/' + Math.floor(p.x / 105) + '/' + Math.floor(p.z / 105);
    if (!clusters.has(key)) clusters.set(key, { type, items: [] });
    tmp.position.copy(p);
    tmp.rotation.set(rx, ry, rz, 'YXZ');
    tmp.scale.set(w, h, d);
    tmp.updateMatrix();
    clusters.get(key).items.push([tmp.matrix.clone(), new T.Color(color)]);
  };
  const trunk = (a, b, x, y, shade) => {
    const v = b.clone().sub(a);
    const yaw = Math.atan2(v.x, v.z),
      pitch = Math.atan2(Math.hypot(v.x, v.z), v.y);
    repeat('wood', a.clone().lerp(b, 0.5), pitch, yaw, 0, x, v.length() + 0.017, y, shade);
  };
  function palm(a, h) {
    const wind = random() * TAU,
      lean = h * (random() * 0.13 + 0.038);
    const pole = (t) =>
      a.clone().add(new T.Vector3(Math.cos(wind) * lean * t * t, h * t, Math.sin(wind) * lean * t * t));
    for (let j = 0; j < 9; j++) {
      let r = h * 0.023 * (j < 2 ? 1.27 - j * 0.11 : 1 - j * 0.026);
      trunk(pole(j / 9), pole((j + 1) / 9), r, r, j % 2 ? 0x856349 : 0x735640);
    }
    for (let k = 0; k < 19; k++) {
      const a0 = k * 2.39996 + wind,
        t = k / 19,
        sc = Math.min(1.2, h * 0.103) * (0.74 + random() * 0.34);
      repeat(
        'palm',
        pole(0.958 + 0.044 * t),
        0.98 - 2.03 * t,
        a0,
        random() * 0.48 - 0.24,
        sc * (1 + random() * 0.4),
        sc,
        sc * (1.22 - 0.38 * t),
        k < 2 ? 0xaa7b35 : k < 7 ? 0x72933b : 0x9caf4a,
      );
    }
  }
  function fir(a, h) {
    trunk(a, a.clone().add(new T.Vector3(0, 0.965 * h, 0)), 0.012 * h, 0.012 * h, 0x51352b);
    const rot = random() * TAU;
    for (let j = 0; j < 61; j++) {
      const t = j / 61,
        L = (1 - 0.77 * t) * h * (0.183 + random() * 0.117),
        p = a.clone();
      p.y += h * (0.12 + t * 0.9);
      repeat(
        'fir',
        p,
        0.12 + random() * 0.29 - t * 0.44,
        rot + j * 2.399,
        random() * 0.33 - 0.16,
        L,
        L,
        L,
        j % 3 ? 0x315a41 : 0x3e684c,
      );
    }
  }
  function desert(a, h) {
    const above = (y, x = 0, z = 0) => a.clone().add(new T.Vector3(x, y, z));
    const hue = random() > 0.5 ? 0x7d985c : 0x566e41;
    const r = h * 0.05;
    trunk(a, above(h), r, r, hue);
    for (const sign of [-1, 1]) {
      const bend = h * (0.37 + random() * 0.26);
      const x = sign * h * 0.155;
      trunk(above(bend), above(bend + h * 0.05, x), r * 0.78, r * 0.78, hue);
      trunk(
        above(bend + h * 0.05, x),
        above(bend + h * (0.12 + random() * 0.25), x),
        r * 0.77,
        r * 0.77,
        hue,
      );
    }
  }
  for (let s = coastal ? 32 : 10; s < length - 15; s += highland ? 6 : coastal ? 14 : 11) {
    if (covered(s) || Math.abs(s - Math.round(s / (length / 4)) * (length / 4)) < 10) continue;
    for (const side of [-1, 1]) {
      if (random() < (coastal ? 0.32 : 0.43)) continue;
      const dist = (id === 8 ? 18 : 11.6) + random() * (highland ? 14 : coastal ? 7 : 13);
      const p = at(s + random() * 5, dist * side);
      if (
        nearest(p.x, p.z)[0] < 10.6 ||
        (highland && ravine(p.x, p.z) > 0.1) ||
        (id === 0 && p.x > 43) ||
        (id === 11 && s < 112 && side < 0)
      )
        continue;
      const base = route.zone ? p.y - 0.12 : ground(p.x, p.z) - 0.29;
      if (base < p.y - 2.6 || base > p.y + 2.7) continue;
      const a = new T.Vector3(p.x, base, p.z);
      if (coastal) palm(a, 6.6 + random() * 5.4);
      else if (highland) fir(a, 7 + random() * 10);
      else desert(a, 1.8 + random() * 3.3);
    }
  }
  const bark = new T.CylinderGeometry(0.935, 1.04, 1, 10);
  const mm = mat(0xffffff, { roughness: 0.92 });
  const leaves = coastal ? fronds() : null;
  if (leaves) {
    const tint = leaves.getAttribute('color');
    for (let i = 0; i < tint.count; i++) {
      const c = tint.getY(i) * 5;
      tint.setXYZ(i, c, c, c);
    }
  }
  const leafy = new T.MeshLambertMaterial({ side: T.DoubleSide, vertexColors: true });
  leafy.onBeforeCompile = (shader) => {
    shader.uniforms.windTime = breezeTime;
    shader.uniforms.gale = stormPower;
    shader.vertexShader =
      'uniform float windTime,gale;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
   #include <begin_vertex>
   float bending=sin(windTime*1.56+instanceMatrix[3].x*.9+position.z*.85);
   transformed.y+=bending*position.z*position.z*(.005+gale*.01);
   `,
      );
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `
   outgoingLight+=diffuseColor.rgb*(.12+.07*max(0.,dot(normal,normalize(vViewPosition))));
   #include <opaque_fragment>`,
    );
  };
  let needles;
  if (highland) {
    const pos = [],
      rgb = [];
    function v(t, x, y, g) {
      pos.push(x, -0.3 * t * (1 - t) + y, t);
      rgb.push(g, g, g);
    }
    for (let i = 0; i < 18; i++) {
      const t = i / 19,
        shade = 0.61 + random() * 0.67;
      for (const sign of [-1, 1]) {
        const x = sign * (1 - t) * (0.26 + random() * 0.32),
          y = random() * 0.22 - 0.15;
        v(t, 0, 0.03, shade);
        v(t + 0.15, 0, 0.04, shade);
        v(t + 0.24, x, y, shade * 1.32);
        v(t + 0.09, 0.03, 0.01, shade);
        v(t + 0.24, x, y, shade * 1.18);
        v(t + 0.305, x * 0.56, y * 0.72, shade);
        v(t, -0.024, -0.01, shade);
        v(t, 0.024, 0.01, shade);
        v(t + 0.14, 0, 0.01, shade);
      }
    }
    needles = new T.BufferGeometry();
    needles.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    needles.setAttribute('color', new T.Float32BufferAttribute(rgb, 3));
    needles.computeVertexNormals();
  }
  for (const { type, items } of clusters.values()) {
    const wood = type === 'wood';
    const batch = new T.InstancedMesh(
      wood ? bark : type === 'fir' ? needles : leaves,
      wood ? mm : leafy,
      items.length,
    );
    items.forEach(([mx, c], i) => {
      batch.setMatrixAt(i, mx);
      batch.setColorAt(i, c);
    });
    batch.receiveShadow = batch.castShadow = true;
    batch.userData.reflectNature = true;
    batch.computeBoundingSphere();
    landGroup.add(batch);
  }
}
function village(put, beam, x, y, z, id) {
  const dark = 0x323839,
    white = id ? 0xd4bea1 : 0xfdf4d5,
    shade = id ? 0x473a2b : 0x286270;
  for (const side of [-1, 1]) {
    const face = z + side * 2.55;
    for (const dx of [-2, 1.85]) {
      put(box, x + dx, y + 2, face, 1.47, 1.34, 0.1, white);
      put(box, x + dx, y + 2, face + side * 0.083, 1.21, 1.06, 0.08, dark);
      for (const sign of [-1, 1]) {
        put(box, x + dx + sign * 0.94, y + 2, face + side * 0.09, 0.43, 1.31, 0.1, shade);
        put(box, x + dx + sign * 0.31, y + 2, face + side * 0.13, 0.54, 0.88, 0.04, 0x6a898e);
      }
      put(box, x + dx, y + 1.26, face + side * 0.13, 1.68, 0.12, 0.29, white);
    }
    put(box, x + 0.3, y + 1.15, face + side * 0.08, 0.85, 2.1, 0.12, shade);
    put(box, x + 0.3, y + 2.67, face + side * 0.43, 1.86, 0.13, 1.23, dark, side * 0.12);
    for (let i = 0; i < 6; i++)
      put(
        box,
        x,
        y + 3.68 + 0.187 * i,
        z + side * (2.76 - 0.43 * i),
        7.92,
        0.1,
        0.13,
        id ? 0x454742 : 0xad5941,
      );
    put(box, x, y + 3.55, z + side * 2.82, 7.99, 0.16, 0.17, white);
  }
  put(box, x - 2.22, y + 5.51, z - 0.75, 0.83, 0.14, 0.8, dark);
  for (let i = 0; i < 12; i++) {
    const sx = x - 4 + i * 0.74;
    put(box, sx, y + 0.45, z - 4.9, 0.095, 0.99, 0.09, white);
  }
  for (const h of [0.31, 0.77]) put(box, x, y + h, z - 4.9, 8.48, 0.085, 0.081, white);
}
function beachDetails(put, beam, ground) {
  const x = 41,
    z = 103,
    y = ground(x, z);
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * TAU;
    const point = (t, r, h) => new T.Vector3(x + Math.cos(t) * r, y + h, z + Math.sin(t) * r);
    beam(point(a, 2.4, 10.81), point(a, 2.4, 11.67), 0.038, 0.039, 0x243849);
    for (const h of [11.11, 11.64])
      beam(point(a, 2.4, h), point(a + TAU / 18, 2.4, h), 0.045, 0.045, 0x26374a);
  }
  for (let j = 0; j < 4; j++) {
    put(box, x - 2.36, y + 1.6 + j * 2.18, z, 0.12, 1.1, 0.66, 0xeed9b7);
    put(box, x - 2.43, y + 1.6 + j * 2.18, z, 0.11, 0.84, 0.42, 0x283545);
  }
  put(cylinder, x, y + 10.72, z, 2.53, 0.21, 2.53, 0x252938);
  put(cylinder, x, y + 12.89, z, 0.67, 0.67, 0.67, 0x6f2523);
  put(cylinder, x, y + 14.31, z, 0.052, 2.8, 0.052, 0xf1eddb);
  const lens = mesh(
    cylinder,
    new T.MeshBasicMaterial({ color: new T.Color(3.1, 1.7, 0.67) }),
    landGroup,
    x,
    y + 11.58,
    z,
  );
  lens.scale.set(1.49, 0.84, 1.49);
}
