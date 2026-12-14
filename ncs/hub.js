'use strict';
const required = [0, 0, 6, 2, 1, 3, 8, 4, 10];
const available = (id) => required[id] <= level();
let previewId = 0;
function enforceUnlocks() {
  if (!available(prefs.car)) {
    prefs.car = 0;
    save();
  }
}
function seasonHeader() {
  el('xp').textContent = 'УРОВЕНЬ ' + level() + '   /   ' + prefs.season.xp + ' ОП';
  el('levelInfo').textContent =
    level() === 10
      ? 'Все награды открыты'
      : 'Ещё ' + (150 - (prefs.season.xp % 150)) + ' ОП до ур. ' + (level() + 1);
  el('startCar').textContent = models[prefs.car].name;
  el('collection').textContent =
    'Гараж   ' + models.filter((_, i) => available(i)).length + ' / ' + models.length;
  el('cupStatus').textContent =
    prefs.cup?.round === cupSize()
      ? 'Итоги кубка'
      : prefs.cup
        ? 'Этап ' + (prefs.cup.round + 1) + ' из ' + cupSize()
        : 'Кубок NCS · 12 этапов';
}
function showHome() {
  refreshHome();
  inspection.yaw = 0;
  inspection.tilt = 1.52;
  inspection.zoom = 7.05;
  el('hub').hidden = false;
  el('showroom').hidden = true;
  document.body.classList.add('home');
}
function previewCar(id) {
  previewId = (id + models.length) % models.length;
  const spec = specs(previewId),
    owned = available(previewId);
  el('hub').hidden = true;
  const entering = el('showroom').hidden;
  el('showroom').hidden = false;
  if (entering) el('chooseCar').focus({ preventScroll: true });
  document.body.classList.remove('home');
  clearCars();
  human = newCar(previewId, owned ? palette[prefs.colors[previewId] || 0]?.[1] : null, 52, -1.7, 'Вы');
  displayModel();
  view(0, true);
  finishOptions(previewId, owned);
  el('carIndex').textContent = 'NCS    /    ' + (previewId + 1) + ' ИЗ ' + models.length;
  el('previewName').textContent = spec.name;
  el('carInfo').textContent =
    rarities[previewId] + ' · ' + spec.type + '  ·  ' + Math.round(spec.max * 3.6) + ' км/ч';
  el('carBars').replaceChildren();
  for (const [name, value] of [
    ['Скорость', spec.max / 90],
    ['Разгон', spec.acc / 18],
    ['Управляемость', spec.grip / 1.5],
  ]) {
    const row = document.createElement('label'),
      bar = document.createElement('progress');
    bar.max = 1;
    bar.value = value;
    row.append(name, bar);
    el('carBars').append(row);
  }
  el('condition').textContent = owned
    ? prefs.car === previewId
      ? 'Выбрано'
      : 'В гараже'
    : 'Откроется на уровне ' +
      required[previewId] +
      ' · осталось ' +
      (required[previewId] * 150 - prefs.season.xp) +
      ' ОП';
  el('chooseCar').textContent = owned ? 'Выбрать' : 'Пропуск';
}
function chooseTrack() {
  const rows = routes.map((r, i) => {
    const b = button(
      r.name,
      () => {
        prefs.track = i;
        save();
        garage(true);
      },
      i === prefs.track,
    );
    const caption = document.createElement('small');
    caption.textContent = r.place + (r.tube ? ' · Тоннель' : '');
    b.append(caption);
    b.classList.add('routeOption');
    b.style.setProperty('--cover', 'url(scenes/' + i + '.webp)');
    b.insertAdjacentHTML('beforeend', routeShape(r));
    b.setAttribute('aria-pressed', String(i === prefs.track));
    return b;
  });
  const weather = document.createElement('div');
  weather.className = 'weatherBar';
  climateNames.forEach((name, i) => {
    const b = button(
      name,
      () => {
        prefs.climate = i;
        save();
        garage(true);
        chooseTrack();
      },
      i === prefs.climate,
    );
    b.setAttribute('aria-pressed', i === prefs.climate);
    weather.append(b);
  });
  const list = document.createElement('div');
  list.className = 'routeList';
  list.append(...rows);
  panel(
    'Трассы',
    [
      list,
      weather,
      clockOptions(),
      para('Ливень · +60 ОП за подиум без возвратов. Переменно · дождь сменяется солнцем. В космосе сухо.'),
      button('Назад', closePanel),
    ],
    'club',
  );
}
function initHub() {
  initInterface();
  bindInspection();
  el('studioToggle').onclick = () => {
    prefs.outdoor = !prefs.outdoor;
    save();
    previewCar(previewId);
  };
  el('routePick').onclick = chooseTrack;
  el('homeTab').onclick = modePicker;
  el('garageTab').onclick = el('allCars').onclick = () => previewCar(prefs.car);
  el('seasonTab').onclick = showPass;
  el('carPrev').onclick = () => previewCar(previewId - 1);
  el('carNext').onclick = () => previewCar(previewId + 1);
  el('backHome').onclick = () => garage();
  el('chooseCar').onclick = () => {
    if (!available(previewId)) {
      garage();
      showPass();
      return;
    }
    prefs.car = previewId;
    save();
    garage();
  };
  el('stats').onclick = () => {
    const s = prefs.season;
    panel(
      'Статистика',
      [
        button('Достижения', () => trophyRoom(), true),
        button('Личные рекорды', recordBook),
        line('Кредиты', credits()),
        line('Финиши', s.races),
        line('Победы', s.wins),
        line('Подиумы', s.podium),
        line('Пройдено трасс', s.tracks.length + ' / ' + routes.length),
        line('Чемпионаты', s.cups),
        line('Максимальная скорость', Math.floor(s.peak) + ' км/ч'),
        button('Назад', closePanel, true),
      ],
      'club',
    );
  };
  el('keysHelp').onclick = () =>
    panel(
      'Управление',
      [
        line('Газ и тормоз', 'W / S или ↑ / ↓'),
        line('Поворот', 'A / D или ← / →'),
        line('Ручник', 'Пробел'),
        line('Форсаж с газом от 36 км/ч', 'Shift'),
        para(
          'Едьте за соперником для зарядки. Для включения нужно 18%. Каждый соперник даёт бонус один раз за гонку. Обгоните соперника с форсажем без контакта и получите 15 ОП на финише. В заезде на время форсаж отключён.',
        ),
        line('Возврат на трассу', 'R'),
        line('Смена камеры', 'C'),
        line('Компактные приборы', 'H'),
        line('Взгляд назад · Зеркало', 'V · B'),
        line('Телеметрия колёс', 'T'),
        line('Радио · удерживать и листать', 'Q + колесо мыши'),
        line('Музыка / следующий трек', 'M / N'),
        line('Пауза', 'Esc'),
        para(
          'В режиме мыши смещайте курсор от центра окна. Левая кнопка — газ, правая — тормоз, средняя — ручник.',
        ),
        button('Назад', closePanel, true),
      ],
      'club',
    );
  addEventListener('keydown', (e) => {
    if (mode !== 'garage' || modal || el('showroom').hidden) return;
    if (e.code === 'ArrowRight' || e.code === 'ArrowLeft') {
      e.preventDefault();
      previewCar(previewId + (e.code === 'ArrowRight' ? 1 : -1));
    }
  });
}
const inspection = { yaw: 0, zoom: 7.5, tilt: 2.05, pointer: null };
function bindInspection() {
  const stage = el('showroom');
  stage.addEventListener('pointerdown', (e) => {
    if (e.target !== stage || e.button !== 0) return;
    stage.setPointerCapture(e.pointerId);
    inspection.pointer = e.pointerId;
  });
  stage.addEventListener('pointermove', (e) => {
    if (inspection.pointer !== e.pointerId) return;
    inspection.yaw -= e.movementX * 0.009;
    inspection.tilt = clamp(inspection.tilt + e.movementY * 0.014, 0.85, 5.25);
  });
  stage.addEventListener('lostpointercapture', () => (inspection.pointer = null));
  stage.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      inspection.zoom = clamp(inspection.zoom + e.deltaY * 0.004, 5.8, 9.3);
    },
    { passive: false },
  );
}
const rimFinishes = [null, 0x15181f, 0xe8e5de, 0xba7b42, 0x888d99];
function bodyStyle(id) {
  const data = prefs.bodyStyles[id] || {};
  return {
    vinyl:
      data.vinyl === 4 && prefs.crowns.some(Boolean)
        ? 4
        : [0, 1, 2, 3, 5, 6, 7].includes(data.vinyl)
          ? data.vinyl
          : 0,
    entry:
      Number.isInteger(data.entry) && data.entry >= 0 && data.entry < raceNumbers.length
        ? data.entry
        : (id + 1) % raceNumbers.length,
    spokes: [1, 2, 3].includes(data.spokes) ? data.spokes : 0,
    rim: [0, 1, 2, 3, 4].includes(data.rim) ? data.rim : 0,
    finish: [0, 1, 2, 3].includes(data.finish) ? data.finish : 0,
    wing: id === 0 && data.wing === 1 ? 1 : 0,
  };
}
function applyLacquer(mat, finish) {
  if (!finish) return;
  if (finish === 3) {
    mat.metalness = 0.56;
    mat.roughness = 0.25;
    mat.clearcoat = 1;
    mat.clearcoatRoughness = 0.05;
    mat.iridescence = 0.48;
    mat.iridescenceIOR = 1.38;
    mat.iridescenceThicknessRange = [120, 386];
    return;
  }
  mat.roughness = finish === 1 ? 0.18 : 0.86;
  mat.metalness = finish === 1 ? 0.82 : 0.13;
  mat.clearcoat = finish === 1 ? 1 : 0.19;
  mat.clearcoatRoughness = finish === 1 ? 0.046 : 0.63;
  if (finish === 2) mat.roughnessMap = null;
}
function finishOptions(id, owned) {
  const root = el('bodyOptions');
  root.replaceChildren();
  if (!owned) return;
  const style = bodyStyle(id);
  function choice(key, title, list) {
    const b = button('', () => {
      do {
        style[key] = (style[key] + 1) % list.length;
      } while (!list[style[key]]);
      prefs.bodyStyles[id] = style;
      save();
      previewCar(id);
      el('style-' + key).focus({ preventScroll: true });
    });
    b.id = 'style-' + key;
    const text = document.createElement('span');
    text.textContent = title;
    const value = document.createElement('strong');
    value.textContent = list[style[key]] + '  ›';
    b.append(text, value);
    root.append(b);
  }
  choice('finish', 'Кузов', ['Заводской', 'Металлик', 'Сатин', 'Перламутр']);
  choice('vinyl', 'Ливрея', [
    'Нет',
    'Белые',
    'Графит',
    'Асимметрия',
    prefs.crowns.some(Boolean) ? 'Чемпион' : null,
    'Эндуро',
    'Ледник',
    'Импульс',
  ]);
  if (style.vinyl >= 5) choice('entry', 'Стартовый номер', raceNumbers);
  choice('spokes', 'Спицы', ['Стандарт', 'Двойные', 'Радиальные', 'Турбина']);
  choice('rim', 'Диски', ['Заводские', 'Обсидиан', 'Белые', 'Бронза', 'Титан']);
  if (id === 0) choice('wing', 'Антикрыло', ['Без крыла', 'GT']);
}
