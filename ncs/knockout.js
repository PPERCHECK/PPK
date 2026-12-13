'use strict';
// Standings use cumulative distance so the same event works on short and long circuits.
const knockout = { deadline: 15, warning: 0, out: [] };
function knockoutInit() {
  prefs.crowns = routes.map((_, i) => prefs.crowns?.[i] === true);
  el('outTab').onclick = knockoutMenu;
}
function knockoutMenu() {
  const won = prefs.crowns.filter(Boolean).length;
  panel(
    'На выбывание',
    [
      challengeCard(),
      line('Трассы с победой', won + ' / ' + routes.length, true),
      line('Соперники', ['Туризм', 'Спорт', 'Эксперт'][prefs.difficulty]),
      para(
        'Шесть машин. Через 15 секунд выбывает последний пилот, затем каждые 10 секунд выбывает ещё один. Продержитесь до конца. После каждой отсечки форсаж пополнится на 25%.',
      ),
      para(
        won
          ? 'В гараже доступна раскраска «Чемпион».'
          : 'Первая победа откроет раскраску «Чемпион» в гараже.',
      ),
      button('Начать заезд', () => beginActivity('out'), true),
      button('Карта побед', () => challengeRoutes(true)),
      button('Назад', closePanel),
    ],
    'club',
  );
}
function resetKnockout() {
  knockout.out = [];
  knockout.deadline = 15;
  knockout.warning = 6;
  el('outHud').hidden = false;
}
function gapDistance(a, b) {
  const gap = Math.abs(a.s - b.s);
  if (gap < 0.01) return '< 1 см';
  if (gap < 1) return Math.floor(gap * 100) + ' см';
  return (gap < 10 ? gap.toFixed(1).replace('.', ',') : Math.round(gap)) + ' м';
}
function knockoutTick() {
  const remain = knockout.deadline - elapsed;
  if (remain > 1e-6) {
    const sec = Math.ceil(remain);
    if (sec <= 5 && sec < knockout.warning) {
      knockout.warning = sec;
      tone(order().at(-1) === human ? 226 : 484, 0.15);
    }
    return;
  }
  const list = order(),
    last = list.at(-1);
  if (last === human || list.length === 2) {
    if (last !== human) knockout.out.push(last.name);
    endKnockout(last === human ? list.length : 1, last === human ? list.at(-2) : last);
    return;
  }
  knockout.out.push(last.name);
  last.finish = elapsed;
  rush.marked.delete(last);
  cars.splice(cars.indexOf(last), 1);
  disposeTree(last.o);
  rush.energy = Math.min(1, rush.energy + 0.25);
  knockout.deadline += 10;
  knockout.warning = 6;
  message('Выбывает  ·  ' + last.name + '   /   Осталось ' + cars.length, 1.9);
  tone(846, 0.24);
}
function knockoutHud() {
  const list = order(),
    place = list.indexOf(human) + 1,
    losing = place === list.length;
  const remaining = Math.max(0, knockout.deadline - elapsed),
    target = losing ? list.at(-2) : list.at(-1);
  const meter = el('outHud');
  meter.classList.toggle('danger', losing);
  meter.classList.toggle('urgent', remaining <= 5);
  meter.style.setProperty('--until', Math.min(1, remaining / (knockout.out.length ? 10 : 15)));
  el('outSeconds').textContent = remaining.toFixed(1).replace('.', ',') + ' с';
  el('outTarget').textContent = (losing ? 'Обгони · ' : 'Последний · ') + target.name;
  el('outGap').textContent = gapDistance(human, target);
  el('rank').textContent = place + ' / ' + list.length;
  el('lap').textContent = list.length === 2 ? 'ФИНАЛ' : 'ОТСЕЧКА  ' + (knockout.out.length + 1) + ' / 5';
  el('stormGoal').hidden = true;
  el('sectorBar').style.setProperty('--progress', (elapsed / 55) * 100 + '%');
}
function endKnockout(place, rival) {
  mode = 'complete';
  const firstWin = place === 1 && !prefs.crowns.some(Boolean);
  const newTrack = place === 1 && !prefs.crowns[prefs.track];
  if (place === 1) prefs.crowns[prefs.track] = true;
  const xp = (6 - place) * 20 + (newTrack ? 50 : 0) + rush.passes * 15;
  const pay = (6 - place) * 90;
  prefs.team.wallet += pay;
  prefs.season.xp += xp;
  save();
  if (place === 1) soundCue('finish');
  else tone(165, 0.52);
  const items = [
    challengeCard(),
    line('Время в гонке', fmt(elapsed)),
    line((place === 1 ? 'Отрыв' : 'Отставание') + ' · ' + rival.name, gapDistance(human, rival)),
    line('Пережито отсечек', 6 - place + ' / 5'),
    line('Чистые обгоны', rush.passes),
    line('Кредиты', '+' + credits(pay)),
    line('Опыт', '+' + xp + ' ОП', true),
  ];
  if (firstWin) items.push(para('Открыта золотая раскраска «Чемпион» для всех машин.'));
  else if (newTrack) items.push(para('Первая победа на трассе · +50 ОП включены.'));
  items.push(button('Повторить заезд', startRace, true));
  if (prefs.crowns.some(Boolean) && bodyStyle(prefs.car).vinyl !== 4)
    items.push(
      button('Установить «Чемпион»', () => {
        const id = prefs.car;
        garage();
        const old = bodyStyle(id);
        prefs.bodyStyles[id] = { ...old, vinyl: 4 };
        previewCar(id);
        save();
      }),
    );
  items.push(button('В главное меню', () => garage()));
  panel(place === 1 ? 'Победа!' : 'Выбывание · ' + place + ' место', items, 'activityResult');
}
