'use strict';
const rarities = [
  'Редкая',
  'Редкая',
  'Мифическая',
  'Сверхредкая',
  'Редкая',
  'Супер',
  'Мифическая',
  'Эпическая',
  'Легендарная',
];
function coinStages(n = level()) {
  return [5, 7, 9].filter((i) => i <= n).length;
}
function coins() {
  return 100 * (coinStages() - prefs.season.custom.length);
}
function ownsPaint(i) {
  return i <= level() + 2 || prefs.season.custom.includes(i);
}
function shop() {
  const options = [13, 14, 15].map((i) => {
    const [name, color] = palette[i],
      owned = ownsPaint(i);
    const b = button(name + '　 ·　 ' + (owned ? 'Применить' : '100 монет'), () => {
      if (!ownsPaint(i)) {
        if (coins() < 100) return;
        prefs.season.custom.push(i);
      }
      prefs.colors[prefs.car] = i;
      save();
      garage();
      shop();
    });
    b.disabled = !owned && coins() < 100;
    const chip = document.createElement('i');
    chip.style.background = '#' + color.toString(16).padStart(6, '0');
    b.prepend(chip);
    b.classList.add('paintChoice');
    if (prefs.colors[prefs.car] === i) b.classList.add('current');
    return b;
  });
  panel(
    'Мастерская',
    [
      line('Монеты', coins(), true),
      para(
        'Краска откроется для всех машин и сразу появится на ' +
          models[prefs.car].name +
          '. Монеты выдают на этапах 5, 7 и 9.',
      ),
      ...options,
      button('К пропуску', showPass),
      button('Готово', closePanel, true),
    ],
    'club',
  );
}
function rewardView(i) {
  const id = required.indexOf(i),
    earned = i <= level();
  const title = id < 0 ? '100 монет' : models[id].name;
  const badge = rewardIcon(i);
  badge.classList.add('reveal');
  if (earned) badge.classList.add('opened');
  panel(
    title,
    [
      badge,
      line('Этап ' + i, earned ? 'Получено' : 'Ещё ' + (150 * i - prefs.season.xp) + ' ОП', earned),
      line('Краска', palette[i + 2][0]),
      ...(id < 0
        ? [button('Мастерская', shop, true)]
        : [
            line(rarities[id], Math.round(models[id].max * 3.6) + ' км/ч'),
            button(
              earned ? 'В гараж' : 'Осмотреть машину',
              () => {
                closePanel();
                previewCar(id);
              },
              true,
            ),
          ]),
      button('К пропуску', showPass),
    ],
    'club',
  );
  if (earned) tone(880, 0.32);
}
function rewardIcon(i) {
  const icon = document.createElement('span');
  icon.className = required.includes(i) ? 'crate' + (i >= 6 ? ' mega' : '') : 'token';
  icon.setAttribute('aria-hidden', 'true');
  icon.innerHTML = required.includes(i) ? '<i></i><b>❯❯</b>' : '✦';
  return icon;
}
function showPass() {
  const s = prefs.season,
    lv = level(),
    grid = document.createElement('div'),
    bar = document.createElement('progress');
  grid.className = 'prizes';
  bar.max = 150;
  bar.value = lv === 10 ? 150 : s.xp % 150;
  for (let i = 1; i <= 10; i++) {
    const id = required.indexOf(i),
      tile = button('', () => rewardView(i)),
      label = document.createElement('strong'),
      caption = document.createElement('small');
    label.textContent =
      (lv >= i ? '✓ ' : '') + i + ' · ' + (id < 0 ? 'Монеты' : i >= 6 ? 'Мегаящик' : 'Ящик');
    caption.textContent = id < 0 ? '+100' : models[id].name;
    tile.className = 'prize ' + (lv >= i ? 'earned' : lv + 1 === i ? 'coming' : '');
    tile.append(label, rewardIcon(i), caption);
    grid.append(tile);
  }
  panel(
    'Гоночный пропуск',
    [
      line(
        'Уровень ' + lv + ' / 10　 ·　 ' + coins() + ' монет',
        lv === 10 ? 'Сезон пройден' : 'До уровня ' + (lv + 1) + ' ещё ' + (150 - (s.xp % 150)) + ' ОП',
        true,
      ),
      bar,
      para(
        'Финиш в гонке даёт 75–125 ОП, каждый зачётный обгон ещё 15. За 150 ОП вы автоматически получаете приз и краску. Выберите этап, чтобы увидеть награды.',
      ),
      grid,
      button('Мастерская　 ·　 ' + coins() + ' монет', shop, true),
      ...missions.map(([text], i) => line(text, s.done.includes(i) ? '✓' : '+75 ОП', s.done.includes(i))),
      button('Окраска', paintShop),
      button('Назад', closePanel),
    ],
    'club',
  );
}
