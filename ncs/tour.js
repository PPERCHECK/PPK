'use strict';
let careerStep = -1;
const chapters = ['Побережье', 'Высота', 'Ночные улицы', 'За горизонтом'];
const itinerary = [
  [0, 'Разогнаться до 160 км/ч', () => peakSpeed >= 160],
  [11, 'Финишировать без возвратов', () => returns === 0],
  [8, 'Войти в первую четвёрку', (place) => place <= 4],
  [2, 'Разогнаться до 205 км/ч', () => peakSpeed >= 205],
  [5, 'Проехать второй круг быстрее первого', () => human.finish - lastLap < lastLap],
  [1, 'Подняться на подиум', (place) => place <= 3],
  [7, 'Финишировать без возвратов', () => returns === 0],
  [3, 'Совершить чистый обгон с форсажем', () => rush.passes > 0],
  [6, 'Финишировать в первой двойке', (place) => place <= 2],
  [4, 'Без возвратов войти в тройку', (place) => place <= 3 && returns === 0],
  [9, 'Разогнаться до 220 км/ч', () => peakSpeed >= 220],
  [10, 'Выиграть без возвратов', (place) => place === 1 && returns === 0],
];
const parts = [
  ['Двигатель', '+4% к разгону и +2% к максимальной скорости'],
  ['Тормоза', '+6% к усилию торможения'],
  ['Шины', '+4% к сцеплению в поворотах'],
  ['Нитро', '+10% к тяге и −6% к расходу заряда'],
];
const costs = [400, 850, 1450];
const rating = () => prefs.team.stars.reduce((sum, n) => sum + n, 0);
const badges = [
  ['За рулём', 'Финишировать в первой гонке', () => prefs.season.races > 0],
  ['Вершина', 'Выиграть гонку', () => prefs.season.wins > 0],
  ['Траектория', 'Три финиша без возвратов', () => prefs.season.clean >= 3],
  ['Скорость', 'Достичь 240 км/ч в гонке', () => prefs.season.peak >= 240],
  ['Баланс', 'Набрать 1000 очков за дрифт', () => Object.values(prefs.team.slides).some((v) => v >= 1000)],
  ['Предел', 'Пережить все отсечки на выбывание', () => prefs.crowns.some(Boolean)],
  [
    'Мастерская',
    'Купить три улучшения для одной машины',
    () => prefs.team.parts.some((arr) => arr.reduce((s, n) => s + n, 0) >= 3),
  ],
  ['Коллекционер', 'Открыть все машины', () => models.every((_, i) => available(i))],
  ['Мировой тур', 'Финишировать на всех этапах карьеры', () => prefs.team.stars.every((n) => n > 0)],
  ['Абсолют', 'Собрать 36 звёзд карьеры', () => rating() === 36],
];
function initTour() {
  const data = prefs.team || {};
  const int = (n, max) => (Number.isInteger(n) ? clamp(n, 0, max) : 0);
  prefs.team = {
    wallet: int(data.wallet, 999999999),
    parts: models.map((_, i) => parts.map((_, j) => int(data.parts?.[i]?.[j], 3))),
    stars: itinerary.map((_, i) => int(data.stars?.[i], 3)),
    slides: data.slides && typeof data.slides === 'object' ? data.slides : {},
    driftXP: routes.map((_, i) => int(data.driftXP?.[i], 3)),
  };
  el('careerTab').onclick = careerMenu;
  el('wallet').onclick = upgrades;
}
function credits(n = prefs.team.wallet) {
  return Math.floor(n).toLocaleString('ru-RU') + ' КР';
}
function partsId() {
  const key = prefs.team.parts[prefs.car].join('');
  return key === '0000' ? '' : 'spec' + key + '/';
}
function upgrades() {
  const id = prefs.car,
    levels = prefs.team.parts[id];
  const rows = [
    line(models[id].name, credits(), true),
    para(
      'Кредиты дают за финиши. Каждая ступень действует только на выбранной машине и сохраняется автоматически.',
    ),
  ];
  parts.forEach(([label, info], i) => {
    const level = levels[i],
      cost = costs[level];
    if (level === 3) rows.push(line(label, 'III · Максимум', true));
    else {
      const b = button(
        label + '　' + ['I', 'II', 'III'][level] + '　 ·　 ' + credits(cost),
        () => {
          if (levels[i] !== level || prefs.team.wallet < cost) return;
          prefs.team.wallet -= cost;
          levels[i]++;
          save();
          tone(860, 0.21);
          garage();
          upgrades();
        },
        prefs.team.wallet >= cost,
      );
      b.disabled = prefs.team.wallet < cost;
      b.dataset.part = i;
      rows.push(b);
    }
    rows.push(para(info + ' за ступень.'));
  });
  rows.push(button('Настроить профиль', tuning), button('Готово', closePanel));
  panel('Улучшения', rows, 'club');
}
function trophyRoom(back = el('stats').onclick) {
  const count = badges.filter(([, , fn]) => fn()).length;
  panel(
    'Достижения',
    [
      line('Получено', count + ' / ' + badges.length, true),
      ...badges.map(([title, text, test]) => line((test() ? '★ ' : '☆ ') + title, text, test())),
      button('Назад', typeof back === 'function' ? back : el('stats').onclick),
    ],
    'club',
  );
}
function launchStage(i) {
  if (i > 0 && !prefs.team.stars[i - 1]) return;
  trial = false;
  careerStep = i;
  prefs.track = itinerary[i][0];
  save();
  landscape(prefs.track);
  startRace();
}
function careerMenu() {
  const stars = prefs.team.stars;
  const cards = document.createElement('div');
  cards.className = 'careerGrid';
  itinerary.forEach(([id, task], i) => {
    const locked = i > 0 && !stars[i - 1];
    const b = button('', () => stageBrief(i));
    b.style.animationDelay = (i % 3) * 48 + 'ms';
    b.disabled = locked;
    b.dataset.stage = i;
    b.style.setProperty('--shot', 'url(scenes/' + id + '.webp)');
    b.innerHTML =
      '<small>' +
      String(i + 1).padStart(2, '0') +
      '　' +
      chapters[Math.floor(i / 3)] +
      '</small><b>' +
      routes[id].name +
      '</b><span>' +
      (locked ? 'Пройдите этап ' + i : starsText(stars[i])) +
      '</span>';
    cards.append(b);
  });
  panel(
    'Карьера',
    [
      line('Мировой тур　 ·　 ' + rating() + ' / 36 ★', credits(), true),
      para(
        'Финиш открывает следующий этап. Победа и дополнительная цель дают ещё по звезде. Каждая новая звезда приносит 250 КР.',
      ),
      cards,
      button('Достижения', () => trophyRoom(careerMenu)),
      button('В меню', closePanel),
    ],
    'club',
  );
}
function stageBrief(i) {
  const [id, task] = itinerary[i];
  const header = document.createElement('div');
  header.className = 'challengeCard';
  header.style.backgroundImage = 'linear-gradient(90deg,#0b1021ed,transparent),url(scenes/' + id + '.webp)';
  header.innerHTML =
    '<b>' +
    routes[id].name +
    '</b><span>' +
    models[prefs.car].name +
    '　·　2 круга</span>' +
    routeShape(routes[id]);
  panel(
    'Этап ' + (i + 1) + '　/　' + itinerary.length,
    [
      header,
      line('Рекорд этапа', starsText(prefs.team.stars[i]), true),
      line('★', 'Финишировать'),
      line('★', task),
      line('★', 'Занять первое место'),
      button('Начать этап', () => launchStage(i), true),
      button('К карте карьеры', careerMenu),
    ],
    'club',
  );
}
function awardRace(place) {
  let pay = 300 + 60 * (6 - place) + rush.passes * 45 + raceDifficulty * 50;
  let note = '';
  if (careerStep >= 0) {
    const rating = 1 + Number(itinerary[careerStep][2](place)) + Number(place === 1);
    const best = prefs.team.stars[careerStep];
    pay += 250 * Math.max(0, rating - best);
    prefs.team.stars[careerStep] = Math.max(rating, best);
    note = 'Этап ' + (careerStep + 1) + '　' + starsText(rating) + '　 ·　 ';
  }
  prefs.team.wallet += pay;
  return note + '+' + credits(pay);
}
function nextStage() {
  const i = careerStep + 1;
  garage();
  if (i === itinerary.length) careerMenu();
  else stageBrief(i);
}
const driveSession = {};
function sessionKey() {
  return weatherKey() + partsId() + prefs.track + '/' + prefs.car;
}
function specialDrive() {
  return activity === 'free' || activity === 'drift';
}
function driveMenu(kind) {
  const drift = kind === 'drift';
  panel(
    drift ? 'Дрифт' : 'Свободная езда',
    [
      challengeCard(),
      ...(drift
        ? [
            line('Личный рекорд', prefs.team.slides[sessionKey()] || 0, true),
            para(
              'Один круг. Разгонитесь до 45 км/ч, поверните и коротко нажмите пробел. Держите скольжение тягой и контррулением. Связывайте заносы с паузой до 1,4 с. Для зачёта выровняйте машину. Контакт или съезд сжигают текущую серию.',
            ),
            para('По 25 ОП за первые 300, 1000 и 2500 очков на этой трассе.'),
          ]
        : [
            para(
              'Без соперников и финиша. Исследуйте трассу, тренируйте повороты и снимайте машину в фоторежиме. Заряд форсажа восстанавливается на ходу. Через Esc можно вернуться в меню.',
            ),
          ]),
      button('Начать заезд', () => beginActivity(kind), true),
      button('К режимам', modePicker),
    ],
    'club',
  );
}
function resetDrive() {
  Object.assign(driveSession, {
    score: 0,
    combo: 0,
    hold: 0,
    grace: 0,
    best: 0,
    laps: 0,
    breaks: 0,
    angle: 0,
  });
}
function breakChain() {
  const s = driveSession;
  if (s.combo >= 1) {
    s.breaks++;
    message('Серия потеряна', 0.85);
  }
  s.combo = s.grace = s.hold = 0;
}
function deposit() {
  const s = driveSession;
  if (s.combo >= 1) {
    s.score += Math.floor(s.combo);
    s.best = Math.max(s.best, Math.floor(s.combo));
    message('В зачёт　+' + Math.floor(s.combo), 0.82);
    tone(720, 0.13);
  }
  s.combo = s.hold = s.grace = 0;
}
function driveTick(dt) {
  const s = driveSession;
  if (!rush.active && human.v > 6) rush.energy = Math.min(1, rush.energy + 0.072 * dt);
  if (activity === 'free') {
    if (human.s >= length) {
      human.s -= length;
      s.laps++;
      message('Круг ' + s.laps + ' завершён');
    }
    return;
  }
  const angle = (human.slipAngle * 180) / Math.PI;
  s.angle = Math.round(angle);
  if (human.hit > 0 || Math.abs(human.d) > 7.3) breakChain();
  else if (human.v >= 12.5 && angle > 6 && human.s > 0) {
    s.hold += dt;
    s.grace = 1.4;
    s.combo += dt * Math.min(45, angle) * Math.min(80, human.v) * 0.62 * Math.min(4, 1 + s.hold * 0.48);
  } else if (s.grace > 0) {
    s.grace -= dt;
    if (s.grace <= 0) deposit();
  }
  if (human.s >= length) {
    deposit();
    mode = 'complete';
    const old = prefs.team.slides[sessionKey()] || 0;
    prefs.team.slides[sessionKey()] = Math.max(old, s.score);
    const reached = [300, 1000, 2500].filter((n) => n <= s.score).length;
    const xp = 25 * Math.max(0, reached - prefs.team.driftXP[prefs.track]);
    prefs.team.driftXP[prefs.track] = Math.max(reached, prefs.team.driftXP[prefs.track]);
    const pay = Math.min(550, Math.floor(s.score * 0.18));
    prefs.team.wallet += pay;
    prefs.season.xp += xp;
    save();
    soundCue('finish');
    panel(
      s.score > old ? 'Рекорд дрифта' : 'Дрифт · финиш',
      [
        challengeCard(),
        line('Очки', s.score, true),
        line('Лучшая серия', s.best),
        line('Потерянные серии', s.breaks),
        line('Личный рекорд', Math.max(old, s.score)),
        line('Награда', '+' + credits(pay) + '　+' + xp + ' ОП', true),
        button('Повторить заезд', startRace, true),
        button('В главное меню', () => garage()),
      ],
      'activityResult',
    );
  }
}
function driveHud() {
  const s = driveSession,
    drift = activity === 'drift';
  el('stormGoal').hidden = true;
  el('rankTitle').textContent = drift ? 'ДРИФТ' : 'ДИСТАНЦИЯ';
  el('rank').textContent = drift
    ? s.score
    : ((s.laps * length + Math.max(0, human.s)) / 1000).toFixed(2).replace('.', ',') + ' км';
  el('lap').textContent = drift
    ? 'РЕКОРД　' + (prefs.team.slides[sessionKey()] || 0)
    : 'КРУГ　' + (s.laps + 1);
  el('coachKey').textContent = drift ? '+' + Math.floor(s.combo) : Math.round(peakSpeed) + ' км/ч';
  el('coachText').textContent = drift
    ? s.combo
      ? '×' + Math.min(4, 1 + s.hold * 0.48).toFixed(1) + '　·　Угол ' + s.angle + '°'
      : 'Поворот + пробел'
    : 'Пиковая скорость';
  el('rushLabel').textContent = rush.active ? 'ФОРСАЖ' : 'SHIFT / ФОРСАЖ';
}
