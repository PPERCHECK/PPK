'use strict';
let inCup = false,
  peakSpeed = 0,
  returns = 0;
const stages = [0, 4, 2, 3, 1, 5, 7, 8, 6, 9, 10, 11];
function cupSize() {
  return prefs.cup ? ([10, 11, 12].includes(prefs.cup.total) ? prefs.cup.total : 6) : stages.length;
}
const finishes = [15, 11, 8, 6, 4, 2];
const palette = [
  ['Заводская', null],
  ['Полярный белый', 0xe8e8d8],
  ['Графит', 0x252a31],
  ['Солнечная вспышка', 0xffb117],
  ['Морская волна', 0x02878a],
  ['Малина', 0xc6295b],
  ['Ледник', 0x82c8e8],
  ['Индиго', 0x5049bf],
  ['Лайм', 0xb5e636],
  ['Медь', 0xba6636],
  ['Платина', 0xbbc5c9],
  ['Ультрафиолет', 0x8932c6],
  ['Клубное золото', 0xe7be55],
  ['Лазерный циан', 0x00ffea],
  ['Дикая орхидея', 0xcf31ff],
  ['Огненный апельсин', 0xff4305],
];
const missions = [
  ['Финишировать на трёх трассах', (s) => s.tracks.length >= 3],
  ['Разогнаться до 220 км/ч', (s) => s.peak >= 220],
  ['Финишировать без возврата', (s) => s.clean > 0],
  ['Подняться на подиум трижды', (s) => s.podium >= 3],
  ['Завершить чемпионат', (s) => s.cups > 0],
];
function level() {
  return Math.min(10, Math.floor(prefs.season.xp / 150));
}
function selectedPaint() {
  const i = prefs.colors[prefs.car] || 0;
  return ownsPaint(i) ? palette[i]?.[1] : null;
}
function initSeason() {
  if (!prefs.setups || typeof prefs.setups !== 'object') prefs.setups = {};
  for (let i = 0; i < models.length; i++)
    if (!Number.isInteger(prefs.setups[i]) || !setups[prefs.setups[i]]) prefs.setups[i] = 0;
  if (
    prefs.cup &&
    (!models[prefs.cup.car] ||
      !Number.isInteger(prefs.cup.round) ||
      prefs.cup.round < 0 ||
      prefs.cup.round > cupSize() ||
      !Array.isArray(prefs.cup.points) ||
      prefs.cup.points.length !== 6 ||
      !prefs.cup.points.every(Number.isFinite))
  )
    delete prefs.cup;

  prefs.season = {
    xp: 0,
    tracks: [],
    peak: 0,
    clean: 0,
    podium: 0,
    cups: 0,
    races: 0,
    wins: 0,
    done: [],
    ...prefs.season,
  };
  for (const k of ['tracks', 'done']) if (!Array.isArray(prefs.season[k])) prefs.season[k] = [];
  for (const k of ['xp', 'peak', 'races', 'clean', 'podium', 'wins', 'cups'])
    if (!Number.isFinite(prefs.season[k]) || prefs.season[k] < 0) prefs.season[k] = 0;
  if (!prefs.colors || typeof prefs.colors !== 'object') prefs.colors = {};
  prefs.season.custom = [13, 14, 15]
    .filter((i) => Array.isArray(prefs.season.custom) && prefs.season.custom.includes(i))
    .slice(0, coinStages());
  el('pass').onclick = showPass;
  el('cup').onclick = showCup;
  el('paint').onclick = paintShop;
}
function line(name, value, marked = false) {
  const r = document.createElement('div');
  r.className = 'row' + (marked ? ' mine' : '');
  for (const text of [name, value]) {
    const e = document.createElement('span');
    e.textContent = text;
    r.append(e);
  }
  return r;
}
function paintShop() {
  const choices = palette.flatMap(([name, value], i) => {
    if (!ownsPaint(i)) return [];
    const b = button(name, () => {
      prefs.colors[prefs.car] = i;
      save();
      garage();
    });
    const chip = document.createElement('i');
    chip.style.background = '#' + (value ?? models[prefs.car].paint).toString(16).padStart(6, '0');
    b.prepend(chip);
    b.classList.add('paintChoice');
    if (i === (prefs.colors[prefs.car] || 0)) b.classList.add('current');
    return b;
  });
  panel('Окраска · ' + models[prefs.car].name, [...choices, button('Назад', closePanel, true)], 'club');
}
function scoreRace(place) {
  const s = prefs.season,
    old = level();
  s.races++;
  if (place === 1) s.wins++;
  if (place <= 3) s.podium++;
  if (!returns) s.clean++;
  if (!s.tracks.includes(prefs.track)) s.tracks.push(prefs.track);
  s.peak = Math.max(s.peak, peakSpeed);
  if (inCup) {
    const cup = prefs.cup;
    order().forEach((c, i) => (cup.points[cars.indexOf(c)] += finishes[i]));
    cup.round++;
    if (cup.round === cupSize()) s.cups++;
  }
  const rainBonus = skyMode() === 3 && !returns && place <= 3 ? 60 : 0;
  let gain = rush.passes * 15 + rainBonus + 75 + (6 - place) * 10;
  missions.forEach(([, test], i) => {
    if (!s.done.includes(i) && test(s)) {
      s.done.push(i);
      gain += 75;
    }
  });
  s.xp += gain;
  save();
  const unlock = palette.slice(old + 3, level() + 3).map((p) => p[0]);
  if (coinStages() > coinStages(old)) unlock.push('+' + 100 * (coinStages() - coinStages(old)) + ' монет');
  models.forEach((m, i) => {
    if (required[i] > old && available(i)) unlock.push(m.name);
  });
  return (
    (rush.passes ? 'Обгоны +' + rush.passes * 15 + ' ОП включены  ·  ' : '') +
    (rainBonus ? 'Ливень +60 ОП включены  ·  ' : '') +
    '+' +
    gain +
    ' ОП  ·  Уровень ' +
    level() +
    (unlock.length ? '  ·  Открыто — ' + unlock.join(', ') : '')
  );
}
function showCup() {
  const cup = prefs.cup,
    round = cup?.round || 0;
  const completed = round === cupSize();
  const standings = cup
    ? cup.points
        .map((points, i) => ({ name: i ? aiNames[i - 1] : 'Вы', points }))
        .sort((a, b) => b.points - a.points)
    : [];
  const info = cup
    ? models[cup.car].name +
      ' · ' +
      (completed
        ? 'Итоги сезона'
        : 'Этап ' + (round + 1) + ' / ' + cupSize() + ' · ' + routes[stages[round]].name)
    : 'Двенадцать этапов на ' +
      models[prefs.car].name +
      '. За места с первого по шестое начисляется 15, 11, 8, 6, 4 и 2 очка. Порядок на финише игрока определяет очки этапа.';
  const rows = cup
    ? standings.map((v, i) => line(i + 1 + '. ' + v.name, v.points + ' очк.', v.name === 'Вы'))
    : stages.map((id, i) => line('Этап ' + (i + 1), routes[id].name));
  panel(
    completed ? 'Итоги чемпионата' : 'Кубок NCS',
    [
      para(info),
      ...rows,
      button(
        completed ? 'Новый чемпионат' : cup ? 'Продолжить чемпионат' : 'Начать чемпионат',
        () => {
          if (!cup || completed)
            prefs.cup = {
              car: prefs.car,
              difficulty: prefs.difficulty,
              round: 0,
              total: stages.length,
              points: Array(6).fill(0),
            };
          const c = prefs.cup;
          prefs.car = available(c.car) ? c.car : 0;
          c.car = prefs.car;
          prefs.difficulty = c.difficulty;
          prefs.track = stages[c.round];
          save();
          landscape(prefs.track);
          trial = false;
          inCup = true;
          startRace();
        },
        true,
      ),
      button('Назад', closePanel),
    ],
    'club',
  );
}
function cupResults() {
  garage();
  showCup();
}
