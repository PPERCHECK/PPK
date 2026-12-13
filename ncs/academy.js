'use strict';
// Special sessions run on the chosen route without touching race, ghost or cup records.
let activity = '',
  previousTrial = false;
const course = { gates: [], group: null, passed: 0, index: 0, held: 0, offset: 0 };
function initActivities() {
  prefs.stars = routes.map((_, i) => ([1, 2, 3].includes(prefs.stars?.[i]) ? prefs.stars[i] : 0));
  if (!prefs.slalomTimes || typeof prefs.slalomTimes !== 'object') prefs.slalomTimes = {};
  el('schoolTab').onclick = schoolMenu;
  el('slalomTab').onclick = slalomMenu;
}
function schoolMenu() {
  panel(
    'Школа пилота',
    [
      challengeCard(),
      line('01   Разгон', '60 км/ч'),
      line('02   Смена полосы', 'Влево'),
      line('03   Возвращение', 'Вправо'),
      line('04   Форсаж', 'Газ + Shift'),
      line('05   Торможение', 'До остановки'),
      para('Следуйте подсказкам на трассе. При выезде за пределы дороги нажмите R. Выйти можно через Esc.'),
      button(
        prefs.schoolDone ? 'Повторить обучение' : 'Начать обучение   ·   +75 ОП',
        () => beginActivity('learn'),
        true,
      ),
      button('Назад', closePanel),
    ],
    'club',
  );
}
function slalomKey() {
  return weatherKey() + partsId() + prefs.track + '/' + prefs.car;
}
function starsText(n) {
  return '★'.repeat(n) + '☆'.repeat(3 - n);
}
function challengeCard() {
  const header = document.createElement('div');
  header.className = 'challengeCard';
  header.style.backgroundImage =
    'linear-gradient(90deg,#090e19ef,#080a1170 65%,#080b1328),url(scenes/' + prefs.track + '.webp)';
  const title = document.createElement('b'),
    info = document.createElement('span');
  title.textContent = route.name;
  info.textContent = models[prefs.car].name + '  ·  ' + climateNames[skyMode()];
  header.append(title, info);
  header.insertAdjacentHTML('beforeend', routeShape(route));
  return header;
}
function challengeRoutes(out = false) {
  const back = out ? knockoutMenu : slalomMenu;
  const list = document.createElement('div');
  list.className = 'routeList starRoutes';
  routes.forEach((r, i) => {
    const tile = button(
      r.name,
      () => {
        prefs.track = i;
        save();
        garage(true);
        back();
      },
      prefs.track === i,
    );
    tile.classList.add('routeOption');
    tile.style.setProperty('--cover', 'url(scenes/' + i + '.webp)');
    const mark = document.createElement('small');
    mark.textContent = out ? (prefs.crowns[i] ? '★ Победа' : '—') : starsText(prefs.stars[i] || 0);
    tile.append(mark);
    tile.insertAdjacentHTML('beforeend', routeShape(r));
    list.append(tile);
  });
  panel(out ? 'Карта побед' : 'Слалом · выбор трассы', [list, button('Назад', back)], 'club');
}
function slalomMenu() {
  const best = prefs.slalomTimes[slalomKey()];
  panel(
    'Слалом',
    [
      challengeCard(),
      line('Звёзды на трассе', starsText(prefs.stars[prefs.track] || 0), true),
      line('Рекорд машины в этой погоде', best ? fmt(best) : '—'),
      line('Коллекция', prefs.stars.reduce((sum, n) => sum + (n || 0), 0) + ' / ' + routes.length * 3),
      para(
        'Один круг. Проезжайте между световыми стойками. Пропуск добавляет 3 секунды. За 8, 12 и 16 ворот даётся по звезде. Каждая новая звезда на трассе приносит 25 ОП.',
      ),
      button('Начать слалом', () => beginActivity('slalom'), true),
      button('Выбрать трассу', () => challengeRoutes(false)),
      button('Назад', closePanel),
    ],
    'club',
  );
}
function beginActivity(kind) {
  if (!activity) previousTrial = trial;
  trial = false;
  activity = kind;
  startRace();
}
function removeCourse() {
  if (course.group) disposeTree(course.group);
  course.group = null;
  course.gates = [];
}
function leaveActivity() {
  if (activity) trial = previousTrial;
  activity = '';
  removeCourse();
  el('coach').hidden = true;
  el('outHud').hidden = true;
  el('hud').classList.remove('special');
  el('schoolTab').classList.toggle('graduated', !!prefs.schoolDone);
}
function resetCourse() {
  removeCourse();
  Object.assign(course, { passed: 0, index: 0, held: 0, offset: 0, combo: 0, best: 0 });
  el('coach').hidden = !activity || activity === 'out';
  el('outHud').hidden = true;
  el('hud').classList.toggle('special', !!activity);
  if (!activity) return;
  if (activity === 'out') {
    resetKnockout();
    return;
  }
  human.d = 0;
  placeCar(human.o, human.s, 0);
  rush.energy = 1;
  if (specialDrive()) {
    resetDrive();
    return;
  }
  if (activity === 'learn') return;
  course.group = new T.Group();
  scene.add(course.group);
  const pole = new T.CylinderGeometry(0.065, 0.102, 2.85, 10),
    base = new T.CylinderGeometry(0.13, 0.33, 0.41, 12);
  const baseMat = mat(0x171b28);
  const rand = rng(189 + prefs.track);
  for (let i = 0; i < 16; i++) {
    const s = (length * (i + 0.58)) / 16,
      d = (i % 2 === 0 ? -1 : 1) * (2.2 + rand() * 1.37),
      q = at(s, d);
    const object = new T.Group();
    object.position.set(q.x, q.y + 0.05, q.z);
    object.rotation.y = q.yaw;
    const light = new T.MeshBasicMaterial({ color: new T.Color(0.12, 1.21, 1.62) });
    const film = new T.ShaderMaterial({
      transparent: true,
      side: T.DoubleSide,
      depthWrite: false,
      blending: T.AdditiveBlending,
      uniforms: { clock: breezeTime, tint: { value: light.color } },
      vertexShader:
        'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 v;uniform vec3 tint;uniform float clock;
    void main(){float edge=pow(abs(v.x-.5)*2.,9.);float scan=pow(fract(v.y*2.-clock*1.25),8.);
    gl_FragColor=vec4(tint,(.025+.24*edge+.069*scan+.28*exp(-16.*v.y))*(1.-smoothstep(.76,1.,v.y)));
    #include <colorspace_fragment>
    }`,
    });
    for (const side of [-1, 1]) {
      mesh(base, baseMat, object, side * 2.35, 0.2, 0);
      mesh(pole, light, object, side * 2.35, 1.52, 0);
      for (let j = 0; j < 2; j++) block(object, light, side * 2.35, 2.95 + j * 0.17, 0, 0.42, 0.072, 0.16);
    }
    block(object, light, 0, 0.044, 0, 4.7, 0.035, 0.15);
    mesh(new T.PlaneGeometry(4.7, 3), film, object, 0, 1.5, 0);
    course.group.add(object);
    course.gates.push({ s, d, object, light });
  }
}
function schoolStep(dt) {
  const c = human;
  if (course.index === 3 && !rush.active) rush.energy = 1;
  const done = [
    throttleOn() && c.v >= 60 / 3.6,
    steerValue() < -0.12 && c.v > 3 && c.d < course.offset - 0.85,
    steerValue() > 0.12 && c.v > 3 && c.d > course.offset + 0.85,
    rush.active,
    brakeOn() && c.v < 1,
  ][course.index];
  course.held = done ? course.held + dt : 0;
  if (course.held < (course.index === 3 ? 0.48 : 0.045)) return;
  course.index++;
  course.held = 0;
  course.offset = clamp(c.d, -4, 4);
  tone(480 + course.index * 105, 0.26);
  if (course.index === 5) endActivity();
}
function courseTick(dt) {
  if (activity === 'learn') {
    schoolStep(dt);
    return;
  }
  const gate = course.gates[course.index];
  if (gate && human.s >= gate.s) {
    const success = Math.abs(human.d - gate.d) <= 2.35;
    course.index++;
    if (success) {
      course.passed++;
      course.combo++;
      course.best = Math.max(course.combo, course.best);
    } else course.combo = 0;
    gate.object.visible = false;
    tone(success ? 710 + course.passed * 18 : 170, 0.22);
    message(
      success
        ? course.combo >= 3
          ? 'Серия ×' + course.combo
          : 'Ворота  ' + course.passed + ' / 16'
        : 'Пропуск   +3 с',
      0.79,
    );
  }
  if (human.s >= length) endActivity();
}
function activityHud() {
  const lesson = activity === 'learn',
    s = course.index,
    mouse = prefs.controls === 1;
  el('stormGoal').hidden = true;
  el('rankTitle').textContent = lesson ? 'ОБУЧЕНИЕ' : 'ВОРОТА';
  el('rank').textContent = (lesson ? s + 1 : course.passed) + (lesson ? ' / 5' : ' / 16');
  el('lap').textContent = lesson ? 'ШКОЛА ПИЛОТА' : 'ШТРАФ  +' + 3 * (s - course.passed) + ' с';
  el('sectorBar').style.setProperty('--progress', (100 * s) / (lesson ? 5 : 16) + '%');
  el('rushMeter').hidden = !lesson || s !== 3;
  const gas = mouse ? 'ЛКМ' : 'W / ↑';
  const tasks = [
    [gas, 'Разгонитесь до 60 км/ч'],
    [mouse ? 'Мышь влево' : 'A / ←', 'Сместитесь влево на ходу'],
    [mouse ? 'Мышь вправо' : 'D / →', 'Теперь поверните вправо'],
    [gas + ' + Shift', 'Удерживайте форсаж полсекунды от 36 км/ч'],
    [mouse ? 'ПКМ' : 'S / ↓', 'Отпустите газ и остановитесь'],
  ];
  const next = course.gates[s];
  if (lesson && (s === 1 || s === 2) && human.v < 3) tasks[s] = [gas, 'Разгонитесь и продолжайте поворот'];
  if (lesson && s === 3 && human.v < 10) tasks[s] = [gas, 'Наберите 36 км/ч для форсажа'];
  const [control, label] = lesson
    ? tasks[s]
    : next
      ? [Math.ceil(next.s - human.s) + ' м', next.d < 0 ? '←  Ворота слева' : 'Ворота справа  →']
      : ['Финиш', 'Пересеките линию старта'];
  el('coachKey').textContent = control;
  el('coachText').textContent = label;
  if (next) next.light.color.setRGB(1.02, 1.66 + 0.36 * Math.sin(6 * breezeTime.value), 0.056);
}
function endActivity() {
  mode = 'complete';
  const lesson = activity === 'learn';
  let xp = 0,
    rows = [];
  if (lesson) {
    xp = prefs.schoolDone ? 0 : 75;
    prefs.schoolDone = true;
    rows = [line('Упражнения', '5 / 5', true), line('Максимум', Math.round(peakSpeed) + ' км/ч')];
  } else {
    const stars = Number(course.passed >= 8) + Number(course.passed >= 12) + Number(course.passed === 16);
    const previous = prefs.stars[prefs.track] || 0;
    xp = Math.max(0, stars - previous) * 25;
    prefs.stars[prefs.track] = Math.max(previous, stars);
    const penalty = (16 - course.passed) * 3,
      score = elapsed + penalty,
      key = slalomKey(),
      old = prefs.slalomTimes[key];
    prefs.slalomTimes[key] = Math.min(old || Infinity, score);
    rows = [
      line('Ворота', course.passed + ' / 16'),
      line('Лучшая серия', course.best),
      line('Время', fmt(elapsed)),
      line('Штраф', '+' + penalty + ' с'),
      line('Итог', fmt(score), true),
      line('Личный рекорд', fmt(prefs.slalomTimes[key])),
    ];
  }
  prefs.season.xp += xp;
  save();
  soundCue('finish');
  panel(
    lesson
      ? 'Обучение пройдено'
      : 'Слалом  ' +
          starsText(Number(course.passed >= 8) + Number(course.passed >= 12) + Number(course.passed === 16)),
    [
      ...rows,
      line('Опыт', '+' + xp + ' ОП'),
      button(lesson ? 'Перейти к слалому' : 'Повторить слалом', () => beginActivity('slalom'), true),
      ...(lesson ? [button('Повторить обучение', startRace)] : []),
      button('В главное меню', () => garage()),
    ],
    'activityResult',
  );
}
