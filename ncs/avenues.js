'use strict';
// Detail the race-side pavement in the three districts. The road, widths and
// barriers stay in the original locations. Expansion joints use actual metres.
function flagstones() {
  const basalt = route.zone === 'neon',
    limestone = route.zone === 'old';
  const base = mat(basalt ? 0x353853 : limestone ? 0xb7a586 : 0xbfc6bf, {
    map: photo('gravel_floor', 1),
    roughness: 0.72,
    side: T.DoubleSide,
  });
  base.onBeforeCompile = (shader) => {
    shader.uniforms.streetWater = weatherFront.wetness;
    shader.fragmentShader =
      'uniform float streetWater;\n' +
      shader.fragmentShader
        .replace(
          '#include <map_fragment>',
          `
      vec2 p=vMapUv*vec2(3.96,12.);
      vec2 st=p*vec2(2.5,1.3);
      st.y+=.5*mod(floor(st.x),2.);
      vec2 f=abs(fract(st)-.5);
      float a=max(f.x,f.y);
      vec2 fw=max(fwidth(st),vec2(.002));
      float size=min(.24,.5*max(fw.x,fw.y));
      float mortar=smoothstep(.479-size,.498+size,a);
      float fade=1.-smoothstep(.085,.29,size);
      float slab=fract(sin(dot(floor(st),vec2(24.238,13.74)))*4358.21);
      float weathering=texture2D(map,p*.18).r;
      float joint=1.-smoothstep(.007,.032+size,abs(fract(p.y*.174)-.5));
      float metal=(1.-smoothstep(.03,.07+size,abs(p.x-.18)))*step(.81,fract(p.y*.28));
      diffuseColor.rgb*=clamp(.65+weathering*1.52+slab*.21,.65,1.34);
      diffuseColor.rgb*=1.-.39*mortar*fade-.32*joint*fade-.13*streetWater;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.048,.057,.073),metal);
    `,
        )
        .replace(
          '#include <roughnessmap_fragment>',
          `
      #include <roughnessmap_fragment>
      roughnessFactor=mix(.78,.32,streetWater)+.07*slab;
    `,
        );
  };
  return base;
}
function balconies(put, pos, w, yaw, h, old, seed) {
  const cellCount = Math.floor(w / (old ? 3.25 : 2.65));
  const storeys = Math.floor(h / 3.35);
  const W = w / cellCount;
  const metal = old ? 0x303039 : 0x71899a;
  function trim(x, y, z, dx, dy, dz, color) {
    const [a, b] = pos(x, z);
    put(box, a, y, b, dx, dy, dz, color, 0, yaw);
  }
  for (let i = 1; i < Math.min(5, storeys); i++) {
    const y = 4 + (h * (i + 0.1)) / storeys;
    if (y < 8.05) continue;
    for (let n = 0; n < cellCount; n++) {
      if ((n + i * 2 + seed) % 3 !== 0) continue;
      const x = -w * 0.5 + (n + 0.5) * W,
        b = W * 0.42;
      trim(x, y, 0.49, b * 2, 0.15, 1.12, old ? 0xe5caa5 : 0xbcc9c8);
      trim(x, y + 0.93, 1.02, b * 2, 0.058, 0.056, metal);
      trim(x, y + 0.24, 1.02, b * 2, 0.045, 0.045, metal);
      for (let j = 0; j <= 7; j++) trim(x + (j / 3.5 - 1) * b, y + 0.54, 1.02, 0.054, 0.87, 0.054, metal);
      for (let s of [-1, 1]) trim(x + s * b, y + 0.93, 0.5, 0.057, 0.055, 1.08, metal);
      if ((i + seed) % 2) continue;
      trim(x, y + 0.84, 1.07, b * 1.46, 0.21, 0.27, 0x995543);
      trim(x, y + 0.99, 1.08, b * 1.61, 0.17, 0.29, 0x506136);
      for (let j = -2; j <= 2; j++)
        trim(x + b * j * 0.33, y + 1.09, 1.12, 0.19, 0.15, 0.23, seed % 2 ? 0xb63534 : 0xffe6c6);
    }
  }
}
function promenade(put, beam, glow, nearest, night, old) {
  const cypress = new T.CylinderGeometry(0.81, 1, 1, 10);
  const top = new T.ConeGeometry(1, 1, 8);
  const ball = new T.IcosahedronGeometry(1, 1);
  const shadow = night ? 0x293153 : 0x2a3739;
  for (let i = 0, s = 5; s < length - 6; s += 22, i++) {
    if (covered(s)) continue;
    for (const side of [-1, 1]) {
      const q = at(s, side * 10.48);
      if (nearest(q.x, q.z)[0] < 9.83) continue;
      const y = q.y;
      const post = (shape, w, h, height, color) => put(shape, q.x, y + height, q.z, w, h, w, color, 0, q.yaw);
      post(cypress, 0.129, 0.44, 0.22, shadow);
      post(cylinder, 0.072, 4.32, 2.38, shadow);
      post(cylinder, 0.129, 0.12, 4.49, shadow);
      if (night) {
        const tint = side === 1 ? 0xff4076 : 0x42caff;
        const u = at(s, side * 10.11);
        put(box, u.x, y + 3.1, u.z, 0.58, 2.48, 0.13, 0x202838, 0, q.yaw);
        for (let j = 0; j < 4; j++) glow(u.x, y + 2.29 + j * 0.49, u.z, 0.37, 0.11, 0.152, tint, q.yaw);
        post(cylinder, 0.067, 0.35, 4.69, 0xbfb8c8);
      } else {
        post(top, 0.295, 0.25, 5.25, shadow);
        post(cylinder, 0.059, 0.172, 5.39, shadow);
        for (let n = 0; n < 4; n++) {
          const a = Math.PI * 0.5 * n + Math.PI * 0.25;
          put(box, q.x + 0.23 * Math.sin(a), y + 4.85, q.z + 0.23 * Math.cos(a), 0.024, 0.62, 0.024, shadow);
        }
        glow(q.x, y + 4.84, q.z, 0.302, 0.526, 0.302, 0xffdb94, 0);
        if (i % 2 === 0) {
          const a = at(s + 2.7, side * 11.74),
            tone = old ? 0x693f27 : 0x957153;
          for (let j = -2; j <= 2; j++) {
            const l = at(s + 2.7, side * 11.74 + j * 0.122);
            put(box, l.x, y + 0.52, l.z, 0.093, 0.069, 2.28, tone, 0, a.yaw);
          }
          for (let k of [-0.89, 0.89]) {
            const foot = at(s + 2.7 + k, side * 11.74);
            put(box, foot.x, y + 0.22, foot.z, 0.47, 0.52, 0.116, shadow, 0, foot.yaw);
          }
        }
      }
      if (!old || i % 3 !== 1) continue;
      const p = at(s + 3, side * 15.25);
      if (nearest(p.x, p.z)[0] < 14) continue;
      const terracotta = i % 2 ? 0xbb4739 : 0xe9d196;
      put(cylinder, p.x, y + 1.26, p.z, 0.042, 2.56, 0.042, 0x4c3b33);
      put(top, p.x, y + 2.75, p.z, 1.82, 0.73, 1.82, terracotta);
      put(cylinder, p.x, y + 2.358, p.z, 1.664, 0.12, 1.664, 0xffe5b7);
      put(cylinder, p.x, y + 0.82, p.z, 0.63, 0.1, 0.63, 0xe2dabf);
      put(ball, p.x, y + 3.15, p.z, 0.072, 0.126, 0.072, 0xe0b75a);
      for (const az of [0, 2.09, 4.19]) {
        const x = p.x + Math.sin(az) * 0.96,
          z = p.z + Math.cos(az) * 0.96;
        put(cylinder, x, y + 0.47, z, 0.258, 0.071, 0.258, shadow);
        put(cylinder, x, y + 0.218, z, 0.046, 0.44, 0.046, shadow);
        put(
          box,
          x + 0.184 * Math.sin(az),
          y + 0.688,
          z + 0.184 * Math.cos(az),
          0.44,
          0.37,
          0.056,
          terracotta,
          0,
          az,
        );
      }
    }
  }
}
