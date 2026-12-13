'use strict';
routes.push(
  {
    ...routes[0],
    name: 'Порт Аврора',
    place: 'Сумерки',
    desc: 'Мимо грузовых кранов к огням порта. На мокрой дороге тормозите перед поворотом.',
    seed: 183,
    haze: 0x9a8d9f,
    sun: [0.5, 0.18, -0.6],
    skyKey: 'qwantani_dusk_2_puresky',
    points: [
      [0, 0],
      [4, 216],
      [-65, 324],
      [-174, 311],
      [-208, 182],
      [-336, 176],
      [-391, 57],
      [-349, -116],
      [-233, -189],
      [-153, -108],
      [-222, -32],
      [-125, 42],
      [-68, -89],
    ],
    height: (x, z) => 6 + 1.6 * Math.cos(x * 0.023) + 1.4 * Math.sin(z * 0.019),
    wet: true,
  },
  {
    ...routes[1],
    name: 'Озёрный край',
    place: 'Утренний туман',
    desc: 'Затяжной подъём через хвойный лес, стальной мост и спуск к озеру.',
    seed: 273,
    haze: 0xc2d1d1,
    sun: [-0.3, 0.5, -0.4],
    skyKey: 'kloofendal_misty_morning_puresky',
    points: [
      [0, 0],
      [45, 128],
      [-75, 218],
      [-172, 156],
      [-243, 251],
      [-366, 226],
      [-404, 127],
      [-312, 77],
      [-349, -51],
      [-242, -186],
      [-147, -149],
      [-174, -47],
      [-105, -25],
      [-56, -143],
    ],
    height: (x, z) => 22 + 9 * Math.sin(x * 0.019) + 6 * Math.sin(z * 0.016),
  },
  {
    ...routes[2],
    name: 'Ветровой хребет',
    place: 'Закат',
    desc: 'Длинные прямые среди ветряков. За каменной аркой начинается связка крутых поворотов.',
    seed: 384,
    haze: 0xf0b591,
    sun: [-0.8, 0.25, 0.3],
    skyKey: 'evening_road_01_puresky',
    points: [
      [0, 0],
      [12, 283],
      [-86, 368],
      [-167, 329],
      [-194, 199],
      [-311, 240],
      [-403, 174],
      [-390, 43],
      [-270, -30],
      [-342, -138],
      [-254, -208],
      [-132, -151],
      [-62, -216],
      [-2, -150],
    ],
    height: (x, z) => 17 + 5 * Math.sin(x * 0.017) + 6 * Math.cos(z * 0.013),
  },
);
models.push(
  {
    name: 'Orion S',
    type: 'Фастбэк',
    paint: 0x3159bd,
    max: 74,
    acc: 11.9,
    grip: 1.09,
    w: 1.055,
    h: 0.95,
    depth: 1.07,
    body: 0,
  },
  {
    name: 'Mica XR',
    type: 'Хот-хэтч',
    paint: 0x86b839,
    max: 61,
    acc: 15.7,
    grip: 1.36,
    w: 0.94,
    h: 1.085,
    depth: 0.86,
    body: 1,
    spoiler: true,
  },
  {
    name: 'Talon V8',
    type: 'Маслкар',
    paint: 0x962639,
    max: 76,
    acc: 13.6,
    grip: 0.91,
    w: 1.1,
    h: 1.02,
    depth: 1.12,
    body: 0,
  },
  {
    name: 'Astra LM',
    type: 'Эндюранс',
    paint: 0xd9dfe4,
    max: 81,
    acc: 11.3,
    grip: 0.99,
    w: 1.13,
    h: 0.82,
    depth: 1.09,
    body: 2,
    spoiler: true,
  },
  {
    name: 'Polar X',
    type: 'Ралли-рейд',
    paint: 0x427469,
    max: 65,
    acc: 14.8,
    grip: 1.23,
    w: 1.07,
    h: 1.16,
    depth: 0.98,
    body: 1,
  },
  {
    name: 'Flux 09',
    type: 'Гиперкар',
    paint: 0x994bc3,
    max: 84,
    acc: 12.4,
    grip: 1.06,
    w: 1.12,
    h: 0.87,
    depth: 1.035,
    body: 2,
    spoiler: true,
  },
);
const rotors = [];
function landmarks(track, put, beam, ground, nearest) {
  rotors.length = 0;
  if (track === 3) {
    for (let n = 0; n < 6; n++) {
      const x = 34 + (n % 2) * 4,
        z = -90 + n * 74,
        y = ground(x, z);
      put(box, x, y + 11, z, 1.3, 22, 1.3, 0x985442);
      put(box, x + 7, y + 20, z, 30, 0.8, 1, 0xc67344);
      put(box, x - 4, y + 18.7, z, 4, 2, 2, 0x344c50);
      for (const dx of [-7, 20])
        beam({ x: x + dx, y: y + 20, z }, { x, y: y + 25, z }, 0.12, 0.12, 0x36424b);
      put(box, x, y + 22.5, z, 0.38, 5.6, 0.38, 0xc97241);
      for (const sign of [-1, 1]) {
        beam({ x: x + sign * 3.4, y, z: z + sign * 1.25 }, { x, y: y + 11, z }, 0.47, 0.54, 0x985442);
        put(box, x + 15, y + 15, z + sign * 0.45, 0.055, 10, 0.055, 0x384145);
      }
      put(box, x + 15, y + 9.9, z, 2.4, 0.4, 1.65, 0xe29d38);
      for (let j = 0; j < 5; j++) {
        const cx = x - 4,
          cz = z + 7 + j * 4,
          cy = ground(cx, cz) + 1.32;
        const tint = [0x326576, 0x9e593e, 0x526557][j % 3];
        put(box, cx, cy, cz, 9, 3, 3.3, tint);
        for (const sign of [-1, 1]) {
          for (let k = 0; k < 24; k++)
            put(box, cx - 4.31 + k * 0.375, cy, cz + sign * 1.665, 0.18, 2.77, 0.066, tint);
          put(box, cx, cy + sign * 1.43, cz, 9.12, 0.13, 3.43, 0x474e51);
          put(box, cx - 4.53, cy, cz + sign * 0.79, 0.09, 2.71, 1.47, tint);
          for (const d of [0.32, 1.26]) {
            put(box, cx - 4.61, cy, cz + sign * d, 0.072, 2.75, 0.065, 0xafb1a7);
            put(box, cx - 4.66, cy - 0.28, cz + sign * d, 0.06, 0.085, 0.33, 0x737d80);
          }
          put(box, cx - 4.54, cy, cz + sign * 1.595, 0.11, 2.91, 0.094, 0x363e41);
        }
        put(box, cx - 4.63, cy + 0.65, cz - 0.8, 0.03, 0.35, 0.59, 0xddd4b3);
        put(box, cx - 4.65, cy + 0.61, cz - 0.8, 0.035, 0.035, 0.42, 0x454947);
      }
    }
    for (let s = 0; s < length; s += 31) {
      const side = s % 62 ? 1 : -1,
        a = at(s, side * 10);
      put(box, a.x, a.y + 3.45, a.z, 0.12, 7, 0.12, 0x313d49);
      const tip = at(s, side * 7.9);
      tip.y = a.y + 7;
      beam({ ...a, y: a.y + 6.6 }, tip, 0.1, 0.1, 0x3a4850);
      const bulb = mesh(
        sphere,
        new T.MeshBasicMaterial({ color: 0xffe6a8 }),
        landGroup,
        tip.x,
        tip.y,
        tip.z,
      );
      bulb.scale.set(0.32, 0.095, 0.34);
      const pool = mesh(
        new T.PlaneGeometry(9, 18),
        new T.MeshBasicMaterial({
          map: featherTexture('lamp', [
            [0, '#ffb071'],
            [1, 'rgba(255,172,80,0)'],
          ]),
          transparent: true,
          opacity: 0.22,
          blending: T.AdditiveBlending,
          depthWrite: false,
        }),
        landGroup,
        tip.x,
        tip.y - 6.94,
        tip.z,
      );
      pool.rotation.set(-Math.PI / 2 - Math.atan(a.grade), a.yaw, 0, 'YXZ');
    }
  }
  if (track === 4) {
    const pond = mesh(
      new T.CircleGeometry(1, 80),
      mat(0x507987, { metalness: 0.65, roughness: 0.2 }),
      landGroup,
      -224,
      10,
      57,
    );
    pond.scale.set(61, 74, 1);
    pond.rotation.x = -Math.PI / 2;
  }
  if (track === 5) {
    for (let i = 0; i < 17; i++) {
      const a = at((i * length) / 17, (i % 2 ? 1 : -1) * (57 + (i % 4) * 19));
      if (nearest(a.x, a.z)[0] < 32) continue;
      const y = ground(a.x, a.z);
      put(cylinder, a.x, y + 19, a.z, 1.05, 38, 1.05, 0xd7d3bf);
      const rotor = new T.Group();
      rotor.position.set(a.x, y + 38, a.z + 1.5);
      rotor.rotation.z = i;
      landGroup.add(rotor);
      rotors.push(rotor);
      const ivory = mat(0xe4ddca);
      mesh(sphere, ivory, rotor);
      for (let n = 0; n < 3; n++) {
        const q = (n * TAU) / 3,
          b = mesh(new T.ConeGeometry(0.8, 17, 5), ivory, rotor, -Math.sin(q) * 8.5, Math.cos(q) * 8.5, 0);
        b.rotation.z = q;
      }
    }
  }
}
