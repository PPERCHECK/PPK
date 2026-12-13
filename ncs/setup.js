'use strict';
const setups = [
  {
    name: 'Баланс',
    description: 'Заводские передаточные числа и нейтральная подвеска.',
    acc: 1,
    max: 1,
    grip: 1,
  },
  {
    name: 'Серпантин',
    description: 'Короткие передачи и цепкие шины. Разгон +9%, сцепление +8%, максимальная скорость −7%.',
    acc: 1.09,
    max: 0.93,
    grip: 1.08,
  },
  {
    name: 'Скоростная',
    description:
      'Длинные передачи и меньше прижимной силы. Максимальная скорость +6%, разгон −6%, сцепление −5%.',
    acc: 0.94,
    max: 1.06,
    grip: 0.95,
  },
];
function specs(id, setup = prefs.setups[id] || 0) {
  const car = models[id],
    tune = setups[setup];
  const [engine, brakes, tires, nitro] = prefs.team.parts[id];
  return {
    ...car,
    acc: car.acc * tune.acc * (1 + engine * 0.04),
    max: car.max * tune.max * (1 + engine * 0.02),
    grip: car.grip * tune.grip * (1 + tires * 0.04),
    brakes: 1 + brakes * 0.06,
    nitro,
  };
}
function tuning() {
  const rows = [];
  setups.forEach((s, i) => {
    const spec = specs(prefs.car, i),
      active = i === (prefs.setups[prefs.car] || 0);
    rows.push(
      button(
        (active ? '✓  ' : '') + s.name + '   ·   ' + Math.round(spec.max * 3.6) + ' км/ч',
        () => {
          prefs.setups[prefs.car] = i;
          save();
          garage();
        },
        active,
      ),
      para(s.description),
    );
  });
  panel(
    'Настройка машины',
    [
      para(models[prefs.car].name + ' · Профиль хранится отдельно для этой машины.'),
      button('Улучшения　 ·　 ' + credits(), upgrades),
      ...rows,
      button('Назад', closePanel),
    ],
    'club',
  );
}
function addGuide() {
  const positions = [],
    colors = [];
  for (let s = 0; s < length - 3; s += 5) {
    const bend = sample(s + 22).bend,
      offset = clamp(-bend * 125, -3.15, 3.15);
    const c = new T.Color(Math.abs(bend) > 0.023 ? 0xff6345 : Math.abs(bend) > 0.012 ? 0xf9cb58 : 0x7de0ce);
    for (const [ds, d] of [
      [0, -0.52],
      [0.75, 0],
      [1.3, 0],
      [0, -0.52],
      [1.3, 0],
      [0.15, -0.68],
      [0, 0.52],
      [1.3, 0],
      [0.75, 0],
      [0, 0.52],
      [0.15, 0.68],
      [1.3, 0],
    ]) {
      const a = at(s + ds, offset + d);
      positions.push(a.x, a.y + 0.068, a.z);
      colors.push(c.r, c.g, c.b);
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  const guide = mesh(
    g,
    new T.MeshBasicMaterial({
      side: T.DoubleSide,
      transparent: true,
      opacity: 0.77,
      depthWrite: false,
      vertexColors: true,
    }),
    landGroup,
  );
  guide.name = 'line';
  guide.visible = false;
  return guide;
}
let racingLine;
function guideVisibility() {
  if (racingLine) racingLine.visible = Boolean(prefs.guide) && mode !== 'garage';
}
