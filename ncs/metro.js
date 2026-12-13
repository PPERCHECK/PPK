'use strict';
// Raised express line crossing the long opening straight in Neon City.
let metro = null;
function buildMetro() {
  const q = at(106),
    root = new T.Group(),
    bridge = new T.Group(),
    train = new T.Group();
  root.position.set(q.x, q.y, q.z);
  root.rotation.y = q.yaw;
  root.userData.reflectCity = true;
  landGroup.add(root);
  root.add(bridge, train);
  const steel = mat(0x26354d, { metalness: 0.65, roughness: 0.36 }),
    rim = mat(0x596777),
    shell = mat(0xc5cfe3, { metalness: 0.44, roughness: 0.24 }),
    glass = mat(0x0d1523, { metalness: 0.65, roughness: 0.11 });
  const neon = (r, g, b) => new T.MeshBasicMaterial({ color: new T.Color(r, g, b) });
  const blue = neon(0.04, 1.38, 2.4),
    pink = neon(2.4, 0.035, 0.43),
    ice = neon(1.58, 1.73, 2.04),
    amber = neon(1.64, 0.74, 0.28);
  block(bridge, steel, 0, 9, 0, 70, 0.86, 4.7);
  for (const side of [-1, 1]) {
    const tint = side > 0 ? blue : pink;
    block(bridge, rim, side * 13, 4.4, 0, 1.6, 9, 3.8);
    block(bridge, steel, side * 13, 7.88, 0, 5.3, 1.6, 4.5);
    block(bridge, tint, side * 13, 4.3, -1.96, 0.12, 8.6, 0.12);
    block(bridge, rim, 0, 9.52, side * 0.95, 70, 0.18, 0.21);
    block(bridge, steel, 0, 8.64, side * 2.35, 70, 1.4, 0.27);
    block(bridge, tint, 0, 8.02, side * 2.51, 70, 0.086, 0.092);
    block(bridge, steel, side * 29, 10, 0, 12, 22, 10);
    block(bridge, glass, side * 29, 16, -5.1, 11, 8, 0.35);
    for (let i = 0; i < 7; i++) {
      block(bridge, tint, side * 29, 13 + i, -5.36, 9.6 - i * 0.89, 0.14, 0.12);
    }
    block(bridge, shell, side * 29, 21, 0, 12.4, 0.4, 10.4);
    for (let i = 0; i < 6; i++) block(bridge, ice, side * (2 + i * 3.5), 8.43, 0, 1.9, 0.13, 1.9);
  }
  for (let x = -32; x < 33; x += 2) {
    block(bridge, rim, x, 8.67, -2.53, 0.1, 1.58, 0.08).rotation.z = 0.82;
    block(bridge, rim, x, 8.67, 2.53, 0.1, 1.58, 0.08).rotation.z = -0.82;
  }
  batchPanels(bridge, new Set());
  // A rounded roof, sloping cab, dark continuous glazing and independent door frames.
  for (let i = 0; i < 5; i++) {
    const x = -i * 10.6;
    block(train, steel, x, 9.97, 0, 10.56, 0.64, 2.37);
    block(train, shell, x, 10.6, 0, 10.32, 0.82, 2.93);
    block(train, glass, x, 11.58, 0, 10.28, 1.23, 2.88);
    block(train, shell, x, 12.28, 0, 10.32, 0.23, 2.86);
    block(train, rim, x, 12.54, 0, 8.94, 0.37, 2.19);
    for (const side of [-1, 1]) {
      block(train, blue, x, 10.57, side * 1.48, 10.3, 0.12, 0.04);
      for (let j = -4; j <= 4; j++) {
        if (Math.abs(j) === 3) {
          block(train, rim, x + j, 11.3, side * 1.49, 0.97, 2.1, 0.07);
          block(train, glass, x + j, 11.61, side * 1.54, 0.72, 0.83, 0.03);
          block(train, amber, x + j, 12.17, side * 1.54, 0.66, 0.07, 0.03);
        } else {
          block(train, (j + i) % 3 ? ice : amber, x + j, 11.66, side * 1.45, 0.82, 0.72, 0.03);
          block(train, steel, x + j, 11.65, side * 1.48, 0.055, 0.8, 0.04);
        }
      }
      for (const end of [-1, 1]) block(train, rim, x + 3.7 * end, 9.82, side * 1.19, 1.57, 0.48, 0.21);
    }
  }
  for (const side of [-1, 1]) {
    const x = side === 1 ? 5.15 : -47.55;
    block(train, shell, x, 10.94, 0, 0.91, 1.35, 2.84).rotation.z = side * 0.28;
    block(train, glass, x, 11.8, 0, 0.63, 1.04, 2.8).rotation.z = side * 0.44;
    block(train, side === 1 ? ice : pink, x + side * 0.49, 10.88, 0, 0.21, 0.17, 2.55);
  }
  batchPanels(train, new Set());
  // Hide cars inside the station portals, including in the reflection pass.
  for (const material of new Set(train.children.map((o) => o.material))) {
    material.onBeforeCompile = (shader) => {
      shader.vertexShader =
        'varying float railX;\n' +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          '#include <begin_vertex>\n railX=position.x+railOffset;',
        );
      shader.vertexShader = 'uniform float railOffset;\n' + shader.vertexShader;
      shader.uniforms.railOffset = offset;
      shader.fragmentShader =
        'varying float railX;\n' +
        shader.fragmentShader.replace(
          '#include <clipping_planes_fragment>',
          '#include <clipping_planes_fragment>\n if(abs(railX)>26.)discard;',
        );
    };
  }
  const offset = { value: 0 };
  for (const o of train.children) o.castShadow = false;
  metro = { root, train, offset, last: -1 };
}
function metroFrame() {
  if (!metro) return;
  const t =
    mode === 'garage'
      ? breezeTime.value
      : mode === 'count'
        ? -countdown
        : modal === 'replay'
          ? elapsed - film.length / 15 + replayTime
          : elapsed;
  const phase = (t + 3) % 14;
  metro.train.position.x = (phase - 6.55) * 19;
  metro.offset.value = metro.train.position.x;
  metro.train.visible = phase > 1.8 && phase < 13;
  if (
    mode === 'racing' &&
    !modal &&
    phase >= 5.85 &&
    phase < 6.7 &&
    metro.last !== Math.floor((t + 3) / 14)
  ) {
    metro.last = Math.floor((t + 3) / 14);
    if (human.o.position.distanceTo(metro.root.position) < 105) soundCue('metro');
  }
}
